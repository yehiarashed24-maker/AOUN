import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone, Send, X } from 'lucide-react';
import { useAoun } from '../../hooks/useAoun';
import { BrandLogo } from '../common/BrandLogo';
import { Button } from '../common/Button';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const { language, notify } = useAoun();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      notify({
        type: 'error',
        title: language === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Enter a valid email address',
      });
      return;
    }
    setSubscribed(true);
    setEmail('');
    notify({ type: 'success', title: t('footer.subscribed') });
  };

  return (
    <footer className="bg-[#102A43] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link to="/" aria-label="AOUN Home">
              <BrandLogo variant="light" size="md" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300 max-w-xs">
              {t('footer.mission')}
            </p>
            <ul className="pt-2 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#E8B65A] shrink-0" strokeWidth={1.6} />
                <span>{t('contact.hubValue')}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#E8B65A] shrink-0" strokeWidth={1.6} />
                <span>hello@aoun-community.org</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#E8B65A] shrink-0" strokeWidth={1.6} />
                <span dir="ltr">+20 2 2735 0190</span>
                <span className="text-[10px] text-slate-400">
                  ({language === 'ar' ? 'تجريبي' : 'Demo'})
                </span>
              </li>
            </ul>
          </div>

          {/* Initiatives */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">{t('footer.initiatives')}</h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li>
                <Link to="/food-rescue" className="hover:text-white transition-colors">
                  {t('nav.foodRescue')}
                </Link>
              </li>
              <li>
                <Link to="/food-rescue/donations" className="hover:text-white transition-colors">
                  {t('foodRescue.listTitle')}
                </Link>
              </li>
              <li>
                <Link to="/iftar" className="hover:text-white transition-colors">
                  {t('nav.iftar')}
                </Link>
              </li>
              <li>
                <Link to="/iftar/gatherings" className="hover:text-white transition-colors">
                  {t('iftar.listTitle')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t('footer.platform')}</h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/impact" className="hover:text-white transition-colors">
                  {t('nav.impact')}
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  {t('nav.dashboard')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Simple Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">{t('footer.newsletterTitle')}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t('footer.newsletterDesc')}</p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{t('footer.subscribed')}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <label htmlFor="footer-newsletter" className="sr-only">
                  {t('contact.email')}
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.org"
                  className="w-full min-w-0 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[#E8B65A] focus:outline-none"
                  required
                />
                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  aria-label={language === 'ar' ? 'اشترك في النشرة' : 'Subscribe to newsletter'}
                >
                  <Send className="h-3.5 w-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {t('footer.copyright')}
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors"
            >
              {t('footer.privacy')}
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors"
            >
              {t('footer.terms')}
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/70 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-xl bg-white text-[#172B4D] shadow-2xl border border-[#DCE7F2] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAF4FC]">
              <h3 className="text-lg font-semibold text-[#102A43]">
                {legalModal === 'privacy' ? t('footer.privacy') : t('footer.terms')}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded p-1 text-[#5B6E84] hover:bg-[#EAF4FC]"
                aria-label={t('common.close')}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-6 py-5 space-y-3 text-sm leading-relaxed text-[#5B6E84]">
              {legalModal === 'privacy' ? (
                language === 'ar' ? (
                  <p>
                    لا تُنشر العناوين المنزلية الدقيقة لمضيفي مبادرة لا تفطر وحدك للعامة، بل تُشارك
                    فقط بعد موافقة المضيف. وتُحفظ بيانات الجلسة التجريبية محلياً في متصفحك.
                  </p>
                ) : (
                  <p>
                    Home addresses for Don&apos;t Iftar Alone hosts are shared privately only after
                    host approval. Demo state stays locally in your browser.
                  </p>
                )
              ) : language === 'ar' ? (
                <p>
                  جميع تبرعات إنقاذ الطعام مجانية بالكامل دون أي معاملات مالية، وموائد لا تفطر وحدك
                  مفتوحة بروح الاحترام والضيافة.
                </p>
              ) : (
                <p>
                  All Food Rescue listings are 100% free donations with no payments, and Don&apos;t
                  Iftar Alone tables follow respectful community hospitality guidelines.
                </p>
              )}
            </div>
            <div className="flex justify-end bg-[#F7FAFD] px-6 py-3.5 border-t border-[#EAF4FC]">
              <Button size="sm" onClick={() => setLegalModal(null)}>
                {t('common.close')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
