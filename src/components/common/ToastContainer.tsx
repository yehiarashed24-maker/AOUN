import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useAoun } from '../../hooks/useAoun';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useAoun();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 start-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)]"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'error'
              ? AlertCircle
              : Info;
        const iconColor =
          toast.type === 'success'
            ? 'text-emerald-600'
            : toast.type === 'error'
              ? 'text-rose-600'
              : 'text-[#1769AA]';

        return (
          <div
            key={toast.id}
            className="flex items-start gap-3 rounded-lg border border-[#D9E6F2] bg-white p-4 shadow-lg"
          >
            <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#102A43]">{toast.title}</p>
              {toast.message && (
                <p className="mt-0.5 text-xs text-[#64748B] leading-relaxed">{toast.message}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded p-0.5 text-[#64748B] hover:bg-[#EAF4FC] hover:text-[#102A43]"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
