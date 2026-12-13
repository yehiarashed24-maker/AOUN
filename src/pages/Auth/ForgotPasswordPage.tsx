import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Button } from '../../components/common/Button';
import { useAoun } from '../../hooks/useAoun';

export const ForgotPasswordPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, notify } = useAoun();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      notify({
        type: 'error',
        title: language === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Enter a valid email address',
      });
      return;
    }
    setSent(true);
    notify({
      type: 'info',
      title: t('auth.resetSentTitle'),
    });
  };

  return (
    <div className="bg-[#F7FAFD] min-h-[calc(100vh-140px)] py-12 px-4 flex items-center justify-center">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="flex justify-center">
            <BrandLogo />
          </div>
          <h1 className="mt-4 text-3xl text-[#102A43]">{t('auth.forgotTitle')}</h1>
          <p className="mt-1 text-sm text-[#5B6E84]">{t('auth.forgotSub')}</p>
        </div>

        <div className="rounded-xl border border-[#DCE7F2] bg-white p-6 sm:p-8">
          {sent ? (
            <div className="text-center space-y-4 py-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ECF7F1] text-[#175B3A] border border-[#C9E6D6]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="text-xl text-[#102A43]">{t('auth.resetSentTitle')}</h2>
              <p className="text-sm text-[#5B6E84]">{t('auth.resetSentBody', { email })}</p>
              <Link to="/auth/sign-in">
                <Button variant="primary" size="sm">
                  {t('auth.backSignIn')}
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="reset-email" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('auth.email')}
                </label>
                <div className="relative">
                  <Mail
                    className="h-4 w-4 text-[#5B6E84] absolute start-3.5 top-1/2 -translate-y-1/2"
                    strokeWidth={1.6}
                  />
                  <input
                    id="reset-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.org"
                    required
                    className="w-full rounded-lg border border-[#CBDCEB] ps-10 pe-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                  />
                </div>
              </div>

              <Button type="submit" variant="primary" className="w-full">
                {t('auth.sendResetBtn')}
              </Button>
            </form>
          )}

          <div className="mt-5 pt-4 border-t border-[#EAF4FC] text-center">
            <Link
              to="/auth/sign-in"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1769AA] hover:text-[#102A43]"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={1.6} />
              {t('auth.backSignIn')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
