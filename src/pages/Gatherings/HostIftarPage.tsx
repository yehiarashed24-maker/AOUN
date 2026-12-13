import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle2, Upload, X } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useAoun } from '../../hooks/useAoun';
import type { GatheringType, IftarGathering } from '../../types';

const hostIftarSchema = z.object({
  title: z.string().min(4),
  hostName: z.string().min(2),
  hostRole: z.enum(['Verified Family', 'Verified Individual', 'Community Group', 'Neighborhood Center']),
  gatheringType: z.enum([
    'Family Home',
    'Community Center',
    'Local Mosque',
    'Student & Youth Circle',
    'Neighborhood Courtyard',
  ]),
  date: z.string().min(4),
  ramadanNight: z.string().min(2),
  iftarTime: z.string().min(3),
  totalSeats: z.coerce.number().min(1).max(200),
  city: z.string().min(2),
  area: z.string().min(2),
  address: z.string().min(4),
  contactPreference: z.enum([
    'In-Platform Coordination',
    'Phone Call After Approval',
    'WhatsApp After Approval',
  ]),
  description: z.string().min(15),
  guidelinesText: z.string().min(8),
});

type HostIftarForm = z.infer<typeof hostIftarSchema>;

export const HostIftarPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, currentUser, createGathering } = useAoun();
  const isAr = language === 'ar';

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [createdGathering, setCreatedGathering] = useState<IftarGathering | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HostIftarForm>({
    resolver: zodResolver(hostIftarSchema),
    defaultValues: {
      hostName: currentUser?.name || '',
      hostRole: 'Verified Family',
      gatheringType: 'Family Home',
      date: '2026-03-19',
      ramadanNight: isAr ? 'ليلة 21 رمضان' : '21st of Ramadan',
      iftarTime: isAr ? '6:08 مساءً' : '6:08 PM',
      totalSeats: 3,
      city: isAr ? 'مدينتك' : currentUser?.city || 'Your City',
      area: isAr ? 'الحي الجنوبي' : currentUser?.area || 'South District',
      contactPreference: 'In-Platform Coordination',
      guidelinesText: isAr
        ? 'الحضور قبل أذان المغرب بـ 15 دقيقة\nلا حاجة لإحضار طعام أو هدايا\nيُشارك العنوان الدقيق بعد الموافقة'
        : 'Arrive 15 minutes before Maghrib\nNo need to bring food or gifts\nExact address shared after approval',
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (values: HostIftarForm) => {
    const guidelines = values.guidelinesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const created = createGathering({
      title: values.title,
      description: values.description,
      hostName: values.hostName,
      hostRole: values.hostRole,
      hostBio:
        currentUser?.bio ||
        (isAr
          ? 'مضيف موثّق على عَوْن يرحب بالجيران المقيمين بمفردهم في رمضان.'
          : 'Verified AOUN host welcoming solo neighbors during Ramadan.'),
      city: values.city,
      area: values.area,
      address: values.address,
      date: values.date,
      ramadanNight: values.ramadanNight,
      iftarTime: values.iftarTime,
      totalSeats: values.totalSeats,
      gatheringType: values.gatheringType as GatheringType,
      welcomesText: isAr
        ? 'مفتوحة لكل من يعيش بمفرده ويرغب بصحبة طيبة وقت الإفطار.'
        : 'Open to anyone living alone seeking warm company at Iftar.',
      guidelines: guidelines.length > 0 ? guidelines : ['Arrive before Maghrib.'],
      contactPreference: values.contactPreference,
      images: imagePreview ? [imagePreview] : [],
    });
    setCreatedGathering(created);
    setImagePreview(null);
    reset();
  };

  if (createdGathering) {
    return (
      <div className="bg-[#F7FAFD] min-h-screen py-14">
        <div className="mx-auto max-w-2xl px-4">
          <div className="rounded-xl border border-[#DCE7F2] bg-white p-8 sm:p-10 text-center space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ECF7F1] border border-[#C9E6D6] text-[#175B3A]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1 className="text-3xl text-[#102A43]">{t('iftar.hostedTitle')}</h1>
            <p className="text-sm sm:text-base text-[#5B6E84] leading-relaxed">
              {t('iftar.hostedBody', {
                title: createdGathering.title,
                seats: createdGathering.totalSeats,
                date: createdGathering.date,
                area: createdGathering.area,
              })}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to={`/iftar/gatherings/${createdGathering.id}`}>
                <Button variant="navy">
                  {t('iftar.viewGathering')}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                </Button>
              </Link>
              <Link to="/iftar/requests">
                <Button variant="outline">{t('iftar.manageRequests')}</Button>
              </Link>
              <Button variant="ghost" onClick={() => setCreatedGathering(null)}>
                {t('iftar.hostAnother')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7FAFD] min-h-screen py-10 lg:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl text-[#102A43]">{t('iftar.hostTitle')}</h1>
          <p className="mt-2 text-sm sm:text-base text-[#5B6E84]">{t('iftar.hostDesc')}</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-xl border border-[#DCE7F2] bg-white p-6 sm:p-8 space-y-6"
          noValidate
        >
          <div className="space-y-4">
            <h2 className="font-sans text-base font-semibold text-[#102A43] pb-2 border-b border-[#EAF4FC]">
              {isAr ? '1. تفاصيل التجمع' : '1. Gathering overview'}
            </h2>

            <div>
              <label htmlFor="iftar-title" className="block text-sm font-medium text-[#102A43] mb-1.5">
                {isAr ? 'عنوان مائدة الإفطار' : 'Gathering title'}
              </label>
              <input
                id="iftar-title"
                type="text"
                {...register('title')}
                placeholder={isAr ? 'مثال: مائدة إفطار عائلية دافئة يوم الجمعة' : 'Warm Friday family Iftar table'}
                className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-rose-600">
                  {isAr ? 'يرجى كتابة عنوان واضح للتجمع' : 'Enter a gathering title'}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="host-name" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {isAr ? 'اسم المضيف أو الجهة المنظمة' : 'Host or organizer name'}
                </label>
                <input
                  id="host-name"
                  type="text"
                  {...register('hostName')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="g-type" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('iftar.filterType')}
                </label>
                <select
                  id="g-type"
                  {...register('gatheringType')}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                >
                  {(
                    [
                      'Family Home',
                      'Community Center',
                      'Local Mosque',
                      'Student & Youth Circle',
                      'Neighborhood Courtyard',
                    ] as const
                  ).map((gt) => (
                    <option key={gt} value={gt}>
                      {t(`gatheringTypes.${gt}`)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="g-desc" className="block text-sm font-medium text-[#102A43] mb-1.5">
                {isAr ? 'وصف المائدة والأجواء' : 'Description'}
              </label>
              <textarea
                id="g-desc"
                rows={3}
                {...register('description')}
                className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-600">
                  {isAr ? 'يرجى كتابة وصف مختصر للتجمع' : 'Write a brief description (at least 15 characters)'}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-sans text-base font-semibold text-[#102A43] pb-2 border-b border-[#EAF4FC]">
              {isAr ? '2. الموعد والمقاعد والموقع' : '2. Schedule, seats, and location'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label htmlFor="g-date" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('iftar.dateLabel')}
                </label>
                <input
                  id="g-date"
                  type="date"
                  {...register('date')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="g-ramadan" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {isAr ? 'ليلة رمضان' : 'Ramadan night'}
                </label>
                <input
                  id="g-ramadan"
                  type="text"
                  {...register('ramadanNight')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="g-time" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('iftar.timeLabel')}
                </label>
                <input
                  id="g-time"
                  type="text"
                  {...register('iftarTime')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="g-seats" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('iftar.filterSeats')}
                </label>
                <input
                  id="g-seats"
                  type="number"
                  min={1}
                  max={200}
                  {...register('totalSeats')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="g-city" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('auth.city')}
                </label>
                <input
                  id="g-city"
                  type="text"
                  {...register('city')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="g-area" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('foodRescue.areaLabel')}
                </label>
                <input
                  id="g-area"
                  type="text"
                  {...register('area')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="g-contact" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {isAr ? 'وسيلة التنسيق المفضلة' : 'Contact preference'}
                </label>
                <select
                  id="g-contact"
                  {...register('contactPreference')}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                >
                  <option value="In-Platform Coordination">
                    {isAr ? 'التنسيق عبر المنصة' : 'In-platform coordination'}
                  </option>
                  <option value="Phone Call After Approval">
                    {isAr ? 'اتصال هاتفي بعد الموافقة' : 'Phone call after approval'}
                  </option>
                  <option value="WhatsApp After Approval">
                    {isAr ? 'واتساب بعد الموافقة' : 'WhatsApp after approval'}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="g-address" className="block text-sm font-medium text-[#102A43] mb-1.5">
                {isAr ? 'وصف عام للمنطقة (العنوان الدقيق يبقى خاصاً)' : 'General neighborhood summary (exact address stays private)'}
              </label>
              <input
                id="g-address"
                type="text"
                {...register('address')}
                className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
              />
              {errors.address && (
                <p className="mt-1 text-xs text-rose-600">
                  {isAr ? 'يرجى كتابة وصف عام للموقع' : 'Enter a general area summary'}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-sans text-base font-semibold text-[#102A43] pb-2 border-b border-[#EAF4FC]">
              {isAr ? '3. صورة التجمع وإرشادات الضيافة' : '3. Photo and participation guidelines'}
            </h2>

            <div className="space-y-3">
              {imagePreview ? (
                <div className="relative max-w-sm overflow-hidden rounded-lg border border-[#DCE7F2]">
                  <img src={imagePreview} alt="" className="aspect-[16/10] w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImagePreview(null)}
                    className="absolute top-2 end-2 rounded-md bg-white/95 p-1 text-[#102A43] hover:bg-white shadow"
                    aria-label={t('common.remove')}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#CBDCEB] bg-[#F7FAFD] px-4 py-6 text-center hover:border-[#1769AA] cursor-pointer">
                  <Upload className="h-5 w-5 text-[#1769AA]" strokeWidth={1.6} />
                  <span className="mt-2 text-sm font-medium text-[#102A43]">
                    {isAr ? 'رفع صورة للمائدة أو المكان (اختياري)' : 'Upload a real photo of your space (optional)'}
                  </span>
                  <span className="mt-0.5 text-xs text-[#5B6E84]">
                    {isAr ? 'JPG أو PNG تُعرض محلياً في المتصفح' : 'JPG or PNG, previewed locally'}
                  </span>
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                </label>
              )}
            </div>

            <div>
              <label htmlFor="g-guidelines" className="block text-sm font-medium text-[#102A43] mb-1.5">
                {t('iftar.guidelinesHeading')}
              </label>
              <textarea
                id="g-guidelines"
                rows={3}
                {...register('guidelinesText')}
                className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2 border-t border-[#EAF4FC]">
            <Button type="submit" variant="navy" size="lg" loading={isSubmitting}>
              {t('iftar.ctaHost')}
              <ArrowRight className="h-4 w-4 text-[#E8B65A] rtl:rotate-180" strokeWidth={1.6} />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
