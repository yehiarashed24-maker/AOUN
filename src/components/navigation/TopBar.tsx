import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { useAoun } from '../../hooks/useAoun';

export const TopBar: React.FC = () => {
  const { t } = useTranslation();
  const { language, setLanguage } = useAoun();

  return (
    <div className="bg-[#102A43] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 py-2 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#E8B65A] shrink-0">
              {language === 'ar' ? 'نسخة تجريبية' : 'Demo Mode'}
            </span>
            <p className="truncate text-slate-300">{t('topBar.ramadan')}</p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-md bg-white/10 p-0.5 shrink-0">
            <Globe className="h-3.5 w-3.5 text-[#E8B65A] ms-1.5" strokeWidth={1.5} aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                language === 'en' ? 'bg-white text-[#102A43]' : 'text-slate-200 hover:text-white'
              }`}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              className={`rounded px-2 py-0.5 text-[11px] font-arabic font-medium transition-colors ${
                language === 'ar' ? 'bg-white text-[#102A43]' : 'text-slate-200 hover:text-white'
              }`}
              aria-pressed={language === 'ar'}
            >
              العربية
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
