import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle2, Upload, X } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useAoun } from '../../hooks/useAoun';
import type { FoodCategory, FoodDonation } from '../../types';

const createDonationSchema = z.object({
  title: z.string().min(4),
  donorName: z.string().min(2),
  donorType: z.enum(['Family Home', 'Individual', 'Household Kitchen', 'Family Gathering', 'Neighborhood Group']),
  category: z.enum([
    'Prepared Meals',
    'Bakery & Bread',
    'Fresh Produce',
    'Packaged & Dry Goods',
    'Catering Trays',
    'Dairy & Beverages',
  ]),
  quantity: z.string().min(2),
  servingsEstimate: z.coerce.number().min(1).max(5000),
  preparedAt: z.string().min(2),
  pickupWindow: z.string().min(3),
  pickupSlot: z.enum(['Morning', 'Afternoon', 'Evening', 'Late Night']),
  city: z.string().min(2),
  area: z.string().min(2),
  address: z.string().min(4),
  description: z.string().min(15),
  safetyNotes: z.string().min(8),
  pickupInstructions: z.string().min(6),
  freeConfirmation: z.boolean().refine((val) => val === true),
});

type CreateDonationForm = z.infer<typeof createDonationSchema>;

export const CreateDonationPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, currentUser, createDonation } = useAoun();
  const isAr = language === 'ar';

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [createdDonation, setCreatedDonation] = useState<FoodDonation | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateDonationForm>({
    resolver: zodResolver(createDonationSchema),
    defaultValues: {
      donorName: currentUser?.organization || currentUser?.name || '',
      donorType: 'Family Home',
      category: 'Prepared Meals',
      servingsEstimate: 10,
      preparedAt: isAr ? 'اليوم، 2:00 ظهراً' : 'Today, 2:00 PM',
      pickupWindow: isAr ? 'اليوم، 6:00 حتى 8:00 مساءً' : 'Today, 6:00 PM to 8:00 PM',
      pickupSlot: 'Evening',
      city: isAr ? 'مدينتك' : currentUser?.city || 'Your City',
      area: isAr ? 'الحي الغربي' : currentUser?.area || 'West District',
      freeConfirmation: false,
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

  const onSubmit = (values: CreateDonationForm) => {
    const created = createDonation({
      title: values.title,
      description: values.description,
      donorName: values.donorName,
      donorType: values.donorType,
      category: values.category as FoodCategory,
      quantity: values.quantity,
      servingsEstimate: values.servingsEstimate,
      city: values.city,
      area: values.area,
      address: values.address,
      preparedAt: values.preparedAt,
      pickupWindow: values.pickupWindow,
      pickupSlot: values.pickupSlot,
      safetyNotes: values.safetyNotes,
      dietaryTags: isAr ? ['حلال', 'تبرع مجاني'] : ['Halal', 'Free donation'],
      pickupInstructions: values.pickupInstructions,
      images: imagePreview ? [imagePreview] : [],
    });
    setCreatedDonation(created);
    setImagePreview(null);
    reset();
  };

  if (createdDonation) {
    return (
      <div className="bg-[#F7FAFD] min-h-screen py-14">
        <div className="mx-auto max-w-2xl px-4">
          <div className="rounded-xl border border-[#DCE7F2] bg-white p-8 sm:p-10 text-center space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ECF7F1] border border-[#C9E6D6] text-[#175B3A]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1 className="text-3xl text-[#102A43]">{t('foodRescue.createdTitle')}</h1>
            <p className="text-sm sm:text-base text-[#5B6E84] leading-relaxed">
              {t('foodRescue.createdBody', {
                title: createdDonation.title,
                qty: createdDonation.quantity,
                area: createdDonation.area,
              })}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to={`/food-rescue/donations/${createdDonation.id}`}>
                <Button variant="primary">
                  {t('foodRescue.viewListing')}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                </Button>
              </Link>
              <Link to="/food-rescue/donations">
                <Button variant="outline">{t('foodRescue.ctaBrowse')}</Button>
              </Link>
              <Button variant="ghost" onClick={() => setCreatedDonation(null)}>
                {t('foodRescue.publishAnother')}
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
          <h1 className="text-3xl sm:text-4xl text-[#102A43]">{t('foodRescue.createTitle')}</h1>
          <p className="mt-2 text-sm sm:text-base text-[#5B6E84]">{t('foodRescue.createDesc')}</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-xl border border-[#DCE7F2] bg-white p-6 sm:p-8 space-y-6"
          noValidate
        >
          <div className="space-y-4">
            <h2 className="font-sans text-base font-semibold text-[#102A43] pb-2 border-b border-[#EAF4FC]">
              {isAr ? '1. تفاصيل الطعام والكمية' : '1. Food and quantity'}
            </h2>

            <div>
              <label htmlFor="food-title" className="block text-sm font-medium text-[#102A43] mb-1.5">
                {isAr ? 'اسم الطعام أو عنوان التبرع' : 'Food name'}
              </label>
              <input
                id="food-title"
                type="text"
                {...register('title')}
                placeholder={isAr ? 'مثال: علب أرز وفراخ مشوية مطبوخة بالبيت' : 'Home-cooked saffron rice and roasted chicken boxes'}
                className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-rose-600">
                  {isAr ? 'يرجى إدخال عنوان واضح للطعام' : 'Enter a descriptive food name'}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="donor-name" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {isAr ? 'اسم المتبرع أو الأسرة' : 'Your name or family name'}
                </label>
                <input
                  id="donor-name"
                  type="text"
                  {...register('donorName')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
                {errors.donorName && (
                  <p className="mt-1 text-xs text-rose-600">
                    {isAr ? 'يرجى إدخال اسمك أو اسم الأسرة' : 'Enter your name or family name'}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="food-category" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('foodRescue.filterCategory')}
                </label>
                <select
                  id="food-category"
                  {...register('category')}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                >
                  {(
                    [
                      'Prepared Meals',
                      'Bakery & Bread',
                      'Fresh Produce',
                      'Catering Trays',
                      'Packaged & Dry Goods',
                      'Dairy & Beverages',
                    ] as const
                  ).map((cat) => (
                    <option key={cat} value={cat}>
                      {t(`categories.${cat}`)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="food-qty" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('foodRescue.quantityLabel')}
                </label>
                <input
                  id="food-qty"
                  type="text"
                  {...register('quantity')}
                  placeholder={isAr ? 'مثال: 8 علب عائلية مغلقة' : '8 sealed family meal boxes'}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="food-servings" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {isAr ? 'العدد التقريبي للوجبات' : 'Estimated servings'}
                </label>
                <input
                  id="food-servings"
                  type="number"
                  min={1}
                  {...register('servingsEstimate')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="food-desc" className="block text-sm font-medium text-[#102A43] mb-1.5">
                {isAr ? 'وصف الطعام والتغليف' : 'Description'}
              </label>
              <textarea
                id="food-desc"
                rows={3}
                {...register('description')}
                className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-600">
                  {isAr ? 'يرجى إضافة وصف واضح (15 حرفاً على الأقل)' : 'Add a clear description (at least 15 characters)'}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-sans text-base font-semibold text-[#102A43] pb-2 border-b border-[#EAF4FC]">
              {isAr ? '2. وقت التحضير وموقع الاستلام' : '2. Preparation time and pickup location'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="prep-time" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('foodRescue.preparedLabel')}
                </label>
                <input
                  id="prep-time"
                  type="text"
                  {...register('preparedAt')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="pickup-window" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('foodRescue.windowLabel')}
                </label>
                <input
                  id="pickup-window"
                  type="text"
                  {...register('pickupWindow')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="pickup-slot" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('foodRescue.filterSlot')}
                </label>
                <select
                  id="pickup-slot"
                  {...register('pickupSlot')}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                >
                  {(['Morning', 'Afternoon', 'Evening', 'Late Night'] as const).map((slot) => (
                    <option key={slot} value={slot}>
                      {t(`slots.${slot}`)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="pickup-city" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('auth.city')}
                </label>
                <input
                  id="pickup-city"
                  type="text"
                  {...register('city')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="pickup-area" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('foodRescue.areaLabel')}
                </label>
                <input
                  id="pickup-area"
                  type="text"
                  {...register('area')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="pickup-address" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {isAr ? 'منطقة أو علامة قريبة للاستلام (بدون رقم الشقة)' : 'Approximate pickup area / landmark (no apartment #)'}
                </label>
                <input
                  id="pickup-address"
                  type="text"
                  {...register('address')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-rose-600">
                    {isAr ? 'يرجى إدخال عنوان الاستلام' : 'Enter pickup address'}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-sans text-base font-semibold text-[#102A43] pb-2 border-b border-[#EAF4FC]">
              {isAr ? '3. صورة الطعام وملاحظات السلامة' : '3. Photo and safety notes'}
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
                    {isAr ? 'رفع صورة حقيقية من جهازك (اختياري)' : 'Upload a real photo from your device (optional)'}
                  </span>
                  <span className="mt-0.5 text-xs text-[#5B6E84]">
                    {isAr ? 'JPG أو PNG تُعرض محلياً في المتصفح' : 'JPG or PNG, previewed locally'}
                  </span>
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                </label>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="safety-notes" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('foodRescue.safetyHeading')}
                </label>
                <textarea
                  id="safety-notes"
                  rows={3}
                  {...register('safetyNotes')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
                {errors.safetyNotes && (
                  <p className="mt-1 text-xs text-rose-600">
                    {isAr ? 'يرجى إضافة ملاحظات السلامة والحفظ' : 'Add food safety notes'}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="pickup-notes" className="block text-sm font-medium text-[#102A43] mb-1.5">
                  {t('foodRescue.instructionsHeading')}
                </label>
                <textarea
                  id="pickup-notes"
                  rows={3}
                  {...register('pickupInstructions')}
                  className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                />
                {errors.pickupInstructions && (
                  <p className="mt-1 text-xs text-rose-600">
                    {isAr ? 'يرجى إضافة تعليمات الاستلام' : 'Add pickup instructions'}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#D3E6F6] bg-[#EAF4FC] p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                {...register('freeConfirmation')}
                className="mt-1 h-4 w-4 rounded border-[#1769AA] text-[#1769AA]"
              />
              <span className="text-xs sm:text-sm text-[#102A43] leading-relaxed">
                {t('foodRescue.pledgeText')}
              </span>
            </label>
            {errors.freeConfirmation && (
              <p className="mt-2 text-xs text-rose-600">
                {isAr
                  ? 'يرجى تأكيد أن الطعام سليم ومجاني بالكامل'
                  : 'Confirm the food is safe and donated free of charge'}
              </p>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" variant="primary" size="lg" loading={isSubmitting}>
              {t('foodRescue.ctaDonate')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
