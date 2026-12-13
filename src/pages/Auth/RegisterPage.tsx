import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Info } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Button } from '../../components/common/Button';
import { useAoun } from '../../hooks/useAoun';

const registerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  city: z.string().min(2),
  password: z.string().min(6),
});

type RegisterForm = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, signInAsRole } = useAoun();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      city: language === 'ar' ? 'مدينتك' : 'Your City',
    },
  });

  const onSubmit = (values: RegisterForm) => {
    signInAsRole('individual', {
      name: values.fullName,
      email: values.email,
      city: values.city,
    });
    navigate('/dashboard');
  };

  return (
    <div className="bg-[#F7FAFD] min-h-[calc(100vh-140px)] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogo size="md" />
          </div>
          <h1 className="text-3xl text-[#102A43] pt-2">{t('auth.registerTitle')}</h1>
          <p className="text-sm text-[#5B6E84]">
            {language === 'ar'
              ? 'حساب واحد يتيح لك المشاركة في إنقاذ الطعام ولا تفطر وحدك.'
              : 'One account lets you participate in both Food Rescue and Don\'t Iftar Alone.'}
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-xl border border-[#E2ECF5] bg-white p-6 sm:p-8 space-y-4"
          noValidate
        >
          <div className="rounded-lg border border-[#D3E6F6] bg-[#EAF4FC] p-3.5 text-xs text-[#102A43] flex items-start gap-2.5">
            <Info className="h-4 w-4 text-[#1769AA] shrink-0 mt-0.5" strokeWidth={1.6} />
            <span>{t('auth.demoBanner')}</span>
          </div>

          <div>
            <label htmlFor="reg-name" className="block text-sm font-medium text-[#102A43] mb-1.5">
              {t('auth.fullName')}
            </label>
            <input
              id="reg-name"
              type="text"
              {...register('fullName')}
              className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-rose-600">
                {language === 'ar' ? 'يرجى إدخال الاسم الكامل' : 'Enter your name'}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-sm font-medium text-[#102A43] mb-1.5">
              {t('auth.email')}
            </label>
            <input
              id="reg-email"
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
            <label htmlFor="reg-city" className="block text-sm font-medium text-[#102A43] mb-1.5">
              {t('auth.city')}
            </label>
            <input
              id="reg-city"
              type="text"
              {...register('city')}
              className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="reg-pass" className="block text-sm font-medium text-[#102A43] mb-1.5">
              {t('auth.password')}
            </label>
            <input
              id="reg-pass"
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
            {t('nav.join')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
          </Button>

          <div className="pt-4 border-t border-[#EFF5FA] text-center text-sm text-[#5B6E84]">
            {t('auth.haveAccount')}{' '}
            <Link to="/auth/sign-in" className="font-medium text-[#1769AA] hover:text-[#102A43]">
              {t('nav.signIn')}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
