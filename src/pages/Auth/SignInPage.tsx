import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Info } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Button } from '../../components/common/Button';
import { DEMO_USERS_BY_ROLE } from '../../data/mockUsers';
import { useAoun } from '../../hooks/useAoun';
import type { UserRole } from '../../types';

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type SignInForm = z.infer<typeof signInSchema>;

const DEMO_ACCOUNTS: UserRole[] = [
  'individual',
  'food_donor',
  'volunteer',
  'iftar_host',
  'charity',
];

export const SignInPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, signInAsRole } = useAoun();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: 'tariq@aoun-community.org',
      password: 'demo-password',
    },
  });

  const onSubmit = (values: SignInForm) => {
    signInAsRole('individual', { email: values.email });
    navigate('/dashboard');
  };

  const handleQuickDemo = (role: UserRole) => {
    signInAsRole(role);
    navigate('/dashboard');
  };

  return (
    <div className="bg-[#F7FAFD] min-h-[calc(100vh-140px)] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogo size="md" />
          </div>
          <h1 className="text-3xl text-[#102A43] pt-2">{t('auth.signInTitle')}</h1>
          <p className="text-sm text-[#5B6E84]">{t('auth.signInSub')}</p>
        </div>

        <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 sm:p-8 space-y-6">
          <div className="rounded-lg border border-[#D3E6F6] bg-[#EAF4FC] p-3.5 text-xs text-[#102A43] flex items-start gap-2.5">
            <Info className="h-4 w-4 text-[#1769AA] shrink-0 mt-0.5" strokeWidth={1.6} />
            <span>{t('auth.demoBanner')}</span>
          </div>

          {/* 1-Click Judge / Demo Accounts */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#102A43]">
              {language === 'ar'
                ? 'دخول سريع بحساب تجريبي (لعرض التحكيم)'
                : 'Quick demo accounts (one-click preview)'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((role) => {
                const account = DEMO_USERS_BY_ROLE[role];
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleQuickDemo(role)}
                    className="rounded-lg border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2.5 text-start hover:border-[#1769AA] hover:bg-[#EAF4FC]/60 transition-colors"
                  >
                    <p className="text-xs font-semibold text-[#102A43]">{t(`roles.${role}`)}</p>
                    <p className="text-[11px] text-[#5B6E84] truncate mt-0.5">
                      {account.organization || account.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-[#EFF5FA]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-[#5B6E84]">
                {language === 'ar' ? 'أو الدخول بالبريد التجريبي' : 'Or sign in with demo email'}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label htmlFor="signin-email" className="block text-sm font-medium text-[#102A43] mb-1.5">
                {t('auth.email')}
              </label>
              <input
                id="signin-email"
                type="email"
                {...register('email')}
                className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">
                  {language === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Enter a valid email'}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="signin-password" className="text-sm font-medium text-[#102A43]">
                  {t('auth.password')}
                </label>
                <Link
                  to="/auth/forgot-password"
                  className="text-xs font-medium text-[#1769AA] hover:text-[#102A43]"
                >
                  {t('auth.forgotLink')}
                </Link>
              </div>
              <input
                id="signin-password"
                type="password"
                {...register('password')}
                className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
              />
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">
                  {language === 'ar' ? 'كلمة المرور لا تقل عن 6 أحرف' : 'At least 6 characters'}
                </p>
              )}
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" loading={isSubmitting}>
              {t('auth.signInBtn')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
            </Button>
          </form>

          <div className="pt-4 border-t border-[#EFF5FA] text-center text-sm text-[#5B6E84]">
            {t('auth.noAccount')}{' '}
            <Link to="/auth/register" className="font-medium text-[#1769AA] hover:text-[#102A43]">
              {t('auth.createAccountLink')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
