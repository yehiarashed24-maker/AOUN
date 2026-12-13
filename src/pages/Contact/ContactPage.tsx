import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useAoun } from '../../hooks/useAoun';

const contactSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  topic: z.string(),
  message: z.string().min(10),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, notify } = useAoun();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      topic: 'general',
    },
  });

  const onSubmit = () => {
    setSubmitted(true);
    notify({
      type: 'success',
      title: t('contact.sentTitle'),
    });
    reset();
  };

  return (
    <div>
      <section className="aoun-navy-band text-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl text-white leading-tight">{t('contact.title')}</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            {t('contact.desc')}
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F7FAFD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#DCE7F2] bg-white p-6 space-y-5">
                <h2 className="text-2xl text-[#102A43]">{t('contact.deskTitle')}</h2>
                <p className="text-sm text-[#5B6E84] leading-relaxed">{t('contact.deskDesc')}</p>

                <dl className="space-y-4 pt-3 border-t border-[#EAF4FC] text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[#1769AA] shrink-0 mt-1" strokeWidth={1.6} />
                    <div>
                      <dt className="font-semibold text-[#102A43]">{t('contact.hubLabel')}</dt>
                      <dd className="text-[#5B6E84]">{t('contact.hubValue')}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-[#1769AA] shrink-0 mt-1" strokeWidth={1.6} />
                    <div>
                      <dt className="font-semibold text-[#102A43]">{t('contact.emailLabel')}</dt>
                      <dd className="text-[#5B6E84]">hello@aoun-community.org</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-[#1769AA] shrink-0 mt-1" strokeWidth={1.6} />
                    <div>
                      <dt className="font-semibold text-[#102A43]">{t('contact.phoneLabel')}</dt>
                      <dd className="text-[#5B6E84]" dir="ltr">
                        +20 2 2735 0190 ({language === 'ar' ? 'تجريبي' : 'Demo placeholder'})
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-[#1769AA] shrink-0 mt-1" strokeWidth={1.6} />
                    <div>
                      <dt className="font-semibold text-[#102A43]">{t('contact.hoursLabel')}</dt>
                      <dd className="text-[#5B6E84]">{t('contact.hoursValue')}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#DCE7F2] bg-white p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ECF7F1] text-[#175B3A] border border-[#C9E6D6]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h2 className="text-2xl text-[#102A43]">{t('contact.sentTitle')}</h2>
                    <p className="mx-auto max-w-md text-sm text-[#5B6E84]">{t('contact.sentBody')}</p>
                    <Button variant="secondary" onClick={() => setSubmitted(false)}>
                      {t('contact.sendAnother')}
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    <div>
                      <h2 className="text-2xl text-[#102A43]">{t('contact.formTitle')}</h2>
                      <p className="mt-1 text-sm text-[#5B6E84]">{t('contact.formSub')}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-[#102A43] mb-1.5">
                          {t('contact.name')}
                        </label>
                        <input
                          id="contact-name"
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
                        <label htmlFor="contact-email" className="block text-sm font-medium text-[#102A43] mb-1.5">
                          {t('contact.email')}
                        </label>
                        <input
                          id="contact-email"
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
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-sm font-medium text-[#102A43] mb-1.5">
                        {t('contact.topic')}
                      </label>
                      <select
                        id="contact-topic"
                        {...register('topic')}
                        className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                      >
                        <option value="donor">{t('contact.topics.donor')}</option>
                        <option value="charity">{t('contact.topics.charity')}</option>
                        <option value="iftar">{t('contact.topics.iftar')}</option>
                        <option value="safety">{t('contact.topics.safety')}</option>
                        <option value="general">{t('contact.topics.general')}</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-[#102A43] mb-1.5">
                        {t('contact.message')}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        {...register('message')}
                        placeholder={t('contact.messagePlaceholder')}
                        className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-rose-600">
                          {language === 'ar'
                            ? 'يرجى كتابة رسالة لا تقل عن 10 أحرف'
                            : 'Write at least 10 characters'}
                        </p>
                      )}
                    </div>

                    <Button type="submit" variant="primary" loading={isSubmitting}>
                      <Send className="h-4 w-4" strokeWidth={1.6} />
                      {t('contact.submit')}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
