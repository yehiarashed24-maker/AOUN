import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, RotateCcw, Send, ShieldCheck, X } from 'lucide-react';
import { useAoun } from '../../hooks/useAoun';

interface AssistantLink {
  label: string;
  to: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  suggestions?: AssistantLink[];
  isError?: boolean;
}

const ALLOWED_ROUTE_PREFIXES = [
  '/food-rescue',
  '/iftar',
  '/dashboard',
  '/impact',
  '/about',
  '/contact',
];

function isSafeInternalRoute(path: unknown): path is string {
  if (typeof path !== 'string') return false;
  if (!path.startsWith('/') || path.startsWith('//')) return false;
  return ALLOWED_ROUTE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export const AounAssistant: React.FC = () => {
  const { t } = useTranslation();
  const { language, donations, gatherings } = useAoun();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const starterPrompts = t('assistant.prompts', { returnObjects: true }) as string[];

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim().slice(0, 600);
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      // Only send non-PII public fields to our same-origin server proxy
      const publicContext = {
        donations: donations.slice(0, 10).map((d) => ({
          id: d.id,
          title: d.title,
          area: d.area,
          category: d.category,
          status: d.status,
          pickupWindow: d.pickupWindow,
        })),
        gatherings: gatherings.slice(0, 10).map((g) => ({
          id: g.id,
          title: g.title,
          area: g.area,
          date: g.date,
          iftarTime: g.iftarTime,
          availableSeats: g.availableSeats,
          totalSeats: g.totalSeats,
          gatheringType: g.gatheringType,
        })),
      };

      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          messages: nextHistory
            .filter((m) => !m.isError)
            .slice(-8)
            .map((m) => ({ role: m.role, text: m.text })),
          context: publicContext,
        }),
      });

      if (res.status === 429) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'model',
            text: t('assistant.rateLimited'),
            isError: true,
          },
        ]);
        return;
      }

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'model',
            text: t('assistant.errorGeneric'),
            isError: true,
          },
        ]);
        return;
      }

      const data = (await res.json()) as {
        reply?: unknown;
        suggestions?: Array<{ label?: unknown; to?: unknown }>;
      };

      const replyText =
        typeof data.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : t('assistant.errorGeneric');

      const safeSuggestions: AssistantLink[] = Array.isArray(data.suggestions)
        ? data.suggestions
            .filter(
              (s): s is { label: string; to: string } =>
                typeof s?.label === 'string' &&
                s.label.trim().length > 0 &&
                isSafeInternalRoute(s?.to)
            )
            .slice(0, 2)
        : [];

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: replyText,
          suggestions: safeSuggestions,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'model',
          text: t('assistant.errorGeneric'),
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 end-5 z-40">
      {open ? (
        <section
          role="dialog"
          aria-label={t('assistant.title')}
          className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[560px] flex flex-col overflow-hidden rounded-xl border border-[#DCE7F2] bg-white shadow-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-[#102A43] px-4 py-3.5 text-white">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-[#E8B65A] shrink-0" strokeWidth={1.7} />
                <h2 className="font-sans text-sm font-semibold text-white truncate">
                  {t('assistant.title')}
                </h2>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-300 truncate">
                {t('assistant.subtitle')}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                  aria-label={t('assistant.clear')}
                  title={t('assistant.clear')}
                >
                  <RotateCcw className="h-4 w-4" strokeWidth={1.6} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                aria-label={t('assistant.close')}
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto bg-[#F7FAFD] p-4 space-y-3 min-h-[260px] max-h-[370px]"
          >
            {/* Welcome Bubble */}
            <div className="rounded-xl border border-[#E2ECF5] bg-white p-3.5 text-xs sm:text-sm text-[#172B4D] leading-relaxed">
              {t('assistant.welcome')}
            </div>

            {/* Starter Prompts when chat is empty */}
            {messages.length === 0 && (
              <div className="space-y-1.5 pt-1">
                {starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(prompt)}
                    className="w-full rounded-lg border border-[#DCE7F2] bg-white px-3 py-2 text-start text-xs text-[#1769AA] hover:border-[#1769AA] hover:bg-[#EAF4FC]/60 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Conversation History (strict plain text rendering, zero dangerouslySetInnerHTML) */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words ${
                    msg.role === 'user'
                      ? 'bg-[#1769AA] text-white'
                      : msg.isError
                        ? 'border border-[#F1CCCC] bg-[#FDF0F0] text-[#9B2226]'
                        : 'border border-[#E2ECF5] bg-white text-[#172B4D]'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.suggestions.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#CFE2F3] bg-[#EAF4FC] px-2.5 py-1 text-[11px] font-medium text-[#12548A] hover:bg-[#DBEBF8] transition-colors"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="h-3 w-3 rtl:rotate-180" strokeWidth={1.7} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E2ECF5] bg-white px-3.5 py-2 text-xs text-[#5B6E84]">
                <span className="h-3 w-3 rounded-full border-2 border-[#1769AA] border-t-transparent animate-spin" />
                <span>{t('assistant.thinking')}</span>
              </div>
            )}
          </div>

          {/* Input & Privacy Note */}
          <div className="border-t border-[#E2ECF5] bg-white p-3 space-y-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <label htmlFor="aoun-assistant-input" className="sr-only">
                {t('assistant.placeholder')}
              </label>
              <input
                ref={inputRef}
                id="aoun-assistant-input"
                name="assistant-message"
                type="text"
                maxLength={600}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('assistant.placeholder')}
                disabled={loading}
                autoComplete="off"
                className="flex-1 min-w-0 h-10 rounded-lg border border-[#CBDCEB] bg-[#F7FAFD] px-3 text-sm text-[#172B4D] placeholder:text-[#5B6E84] focus:bg-white focus:border-[#1769AA] focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label={t('assistant.send')}
                className="h-10 w-10 shrink-0 inline-flex items-center justify-center rounded-lg bg-[#1769AA] text-white hover:bg-[#12548A] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-4 w-4 rtl:rotate-180" strokeWidth={1.7} />
              </button>
            </form>
            <p className="flex items-center gap-1.5 text-[10px] text-[#5B6E84]">
              <ShieldCheck className="h-3 w-3 text-[#1769AA] shrink-0" strokeWidth={1.7} />
              <span>{t('assistant.privacyNote')}</span>
            </p>
          </div>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t('assistant.buttonLabel')}
          className="inline-flex items-center gap-2 rounded-full bg-[#102A43] px-4 py-3 text-sm font-medium text-white shadow-lg border border-white/10 hover:bg-[#1B3B5A] transition-colors"
        >
          <MessageSquare className="h-4 w-4 text-[#E8B65A]" strokeWidth={1.8} />
          <span>{t('assistant.buttonLabel')}</span>
        </button>
      )}
    </div>
  );
};
