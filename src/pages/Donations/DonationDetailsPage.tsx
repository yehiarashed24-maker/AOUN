import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  Home,
  Info,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import { LocationMap } from '../../components/common/LocationMap';
import { useAoun } from '../../hooks/useAoun';

export const DonationDetailsPage: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const {
    language,
    donations,
    currentUser,
    savedDonationIds,
    toggleSaveDonation,
    requestPickup,
    pickupRequests,
    notify,
  } = useAoun();

  const donation = donations.find((d) => d.id === id);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [requesterName, setRequesterName] = useState(
    currentUser?.organization ||
      currentUser?.name ||
      (language === 'ar' ? 'جمعية الرحمة المجتمعية' : 'Al-Rahmah Community Relief')
  );
  const [requesterRole, setRequesterRole] = useState<'Charity / Organization' | 'Volunteer'>(
    currentUser?.role === 'volunteer' ? 'Volunteer' : 'Charity / Organization'
  );
  const [estimatedArrival, setEstimatedArrival] = useState(language === 'ar' ? '5:15 مساءً' : '5:15 PM');
  const [recipientCount, setRecipientCount] = useState(
    language === 'ar' ? 'الأسر المحلية في الحي' : 'Local neighborhood families'
  );
  const [notes, setNotes] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!donation) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <EmptyState title={t('foodRescue.emptyTitle')} description={t('foodRescue.emptyDesc')} />
        <div className="mt-6 text-center">
          <Link to="/food-rescue/donations">
            <Button variant="primary">{t('foodRescue.backToList')}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isSaved = savedDonationIds.includes(donation.id);
  const existingRequest = pickupRequests.find(
    (r) => r.donationId === donation.id && r.status !== 'declined'
  );

  const handleConfirmPickup = () => {
    requestPickup({
      donationId: donation.id,
      requesterName: requesterName.trim() || 'Volunteer',
      requesterRole,
      estimatedArrival: estimatedArrival.trim() || donation.pickupWindow,
      recipientCount: recipientCount.trim() || 'Community hub',
      notes: notes.trim(),
    });
    setConfirmOpen(false);
  };

  return (
    <div className="bg-[#F7FAFD] min-h-screen py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/food-rescue/donations"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1769AA] hover:text-[#102A43]"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
            {t('foodRescue.backToList')}
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toggleSaveDonation(donation.id);
              notify({
                type: 'info',
                title: isSaved
                  ? language === 'ar'
                    ? 'تمت الإزالة من المحفوظات'
                    : 'Removed from saved items'
                  : language === 'ar'
                    ? 'تم الحفظ في لوحة التحكم'
                    : 'Saved to dashboard',
              });
            }}
          >
            <Bookmark className="h-4 w-4" strokeWidth={1.6} fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? t('common.saved') : t('common.save')}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            {donation.images.length > 0 && (
              <div className="overflow-hidden rounded-xl border border-[#DCE7F2] bg-white">
                <div className="relative aspect-[16/10] bg-[#EAF4FC]">
                  <img
                    src={donation.images[activeImageIndex] || donation.images[0]}
                    alt={donation.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                {donation.images.length > 1 && (
                  <div className="flex gap-3 p-4 bg-[#F7FAFD] border-t border-[#EAF4FC]">
                    {donation.images.map((img, idx) => (
                      <button
                        key={`${donation.id}-img-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`overflow-hidden rounded-lg border-2 w-24 aspect-[4/3] ${
                          idx === activeImageIndex
                            ? 'border-[#1769AA]'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="rounded-xl border border-[#DCE7F2] bg-white p-6 sm:p-7 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge
                    tone={
                      donation.status === 'available'
                        ? 'success'
                        : donation.status === 'reserved'
                          ? 'warning'
                          : 'neutral'
                    }
                  >
                    {t(`status.${donation.status}`)}
                  </Badge>
                  <span className="text-xs font-medium text-[#1769AA]">
                    {t(`categories.${donation.category}`)}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl text-[#102A43]">{donation.title}</h1>
              </div>

              <p className="text-sm sm:text-base text-[#172B4D] leading-relaxed">
                {donation.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {donation.dietaryTags.map((tag) => (
                  <Badge key={tag} tone="blue">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="rounded-lg border border-[#C9E6D6] bg-[#ECF7F1] p-4 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-[#175B3A] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[#175B3A]">
                    {t('foodRescue.safetyHeading')}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#175B3A]/90 leading-relaxed">
                    {donation.safetyNotes}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#175B3A]">
                    {t('foodRescue.preparedLabel')}: {donation.preparedAt}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAF4FC]">
                <h2 className="font-sans text-base font-semibold text-[#102A43]">
                  {t('foodRescue.instructionsHeading')}
                </h2>
                <p className="mt-2 text-sm text-[#5B6E84] leading-relaxed">
                  {donation.pickupInstructions}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#DCE7F2] bg-white p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-sans text-base font-semibold text-[#102A43]">
                    {t('foodRescue.locationHeading')}
                  </h2>
                  <p className="text-sm text-[#5B6E84]">
                    {donation.address} • {donation.area}, {donation.city}
                  </p>
                </div>
                <Badge tone="neutral">{t('common.kmAway', { km: donation.distanceKm })}</Badge>
              </div>
              <LocationMap
                heightClass="h-[300px]"
                zoom={14}
                items={[
                  {
                    id: donation.id,
                    title: donation.donorName,
                    subtitle: t(`categories.${donation.category}`),
                    meta: donation.address,
                    coordinates: donation.coordinates,
                    accent: 'blue',
                  },
                ]}
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#DCE7F2] bg-white p-6 space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-[#EAF4FC]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF4FC] text-[#1769AA]">
                  <Home className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-sans text-base font-semibold text-[#102A43]">
                      {donation.donorName}
                    </h2>
                    {donation.donorVerified && (
                      <CheckCircle2 className="h-4 w-4 text-[#1769AA]" strokeWidth={1.8} />
                    )}
                  </div>
                  <p className="text-xs text-[#5B6E84]">
                    {t('common.verifiedDonor')} • {donation.area}
                  </p>
                </div>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Package className="h-4 w-4 text-[#5B6E84] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <dt className="text-xs text-[#5B6E84]">{t('foodRescue.quantityLabel')}</dt>
                    <dd className="font-medium text-[#102A43]">{donation.quantity}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#5B6E84] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <dt className="text-xs text-[#5B6E84]">{t('foodRescue.windowLabel')}</dt>
                    <dd className="font-medium text-[#102A43]">{donation.pickupWindow}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#5B6E84] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <dt className="text-xs text-[#5B6E84]">{t('foodRescue.areaLabel')}</dt>
                    <dd className="font-medium text-[#102A43]">
                      {donation.area}, {donation.city}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="rounded-lg bg-[#EAF4FC] border border-[#D3E6F6] p-3.5 text-xs text-[#102A43] flex items-start gap-2">
                <Info className="h-4 w-4 text-[#1769AA] shrink-0 mt-0.5" strokeWidth={1.6} />
                <span>{t('foodRescue.freeNotice')}</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#DCE7F2] bg-white p-6">
              {donation.status !== 'available' ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ECF7F1] text-[#175B3A] border border-[#C9E6D6]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#102A43]">
                        {donation.status === 'picked_up'
                          ? t('foodRescue.pickupCompleted')
                          : t('foodRescue.pickupInProgress')}
                      </h3>
                      {existingRequest && (
                        <p className="text-xs text-[#5B6E84] mt-1">
                          {existingRequest.requesterName} • {existingRequest.estimatedArrival}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <Link to="/dashboard?tab=pickup-requests" className="flex-1">
                      <Button variant="primary" size="sm" className="w-full">
                        {t('foodRescue.trackDashboard')}
                      </Button>
                    </Link>
                    <Link to="/food-rescue/donations" className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        {t('foodRescue.browseOthers')}
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setConfirmOpen(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-[#102A43]">
                      {t('foodRescue.coordinateTitle')}
                    </h3>
                    <p className="mt-1 text-xs text-[#5B6E84]">{t('foodRescue.coordinateSub')}</p>
                  </div>

                  <div>
                    <label htmlFor="pickup-org" className="block text-xs font-medium text-[#102A43] mb-1">
                      {t('foodRescue.requesterName')}
                    </label>
                    <input
                      id="pickup-org"
                      type="text"
                      value={requesterName}
                      onChange={(e) => setRequesterName(e.target.value)}
                      required
                      className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="pickup-role" className="block text-xs font-medium text-[#102A43] mb-1">
                        {t('foodRescue.requesterRole')}
                      </label>
                      <select
                        id="pickup-role"
                        value={requesterRole}
                        onChange={(e) =>
                          setRequesterRole(e.target.value as 'Charity / Organization' | 'Volunteer')
                        }
                        className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                      >
                        <option value="Charity / Organization">{t('roles.charity')}</option>
                        <option value="Volunteer">{t('roles.volunteer')}</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="pickup-eta" className="block text-xs font-medium text-[#102A43] mb-1">
                        {t('foodRescue.etaLabel')}
                      </label>
                      <input
                        id="pickup-eta"
                        type="text"
                        value={estimatedArrival}
                        onChange={(e) => setEstimatedArrival(e.target.value)}
                        required
                        className="w-full rounded-lg border border-[#CBDCEB] px-3 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pickup-recipients" className="block text-xs font-medium text-[#102A43] mb-1">
                      {t('foodRescue.recipientsLabel')}
                    </label>
                    <input
                      id="pickup-recipients"
                      type="text"
                      value={recipientCount}
                      onChange={(e) => setRecipientCount(e.target.value)}
                      required
                      className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="pickup-notes" className="block text-xs font-medium text-[#102A43] mb-1">
                      {t('foodRescue.notesLabel')}
                    </label>
                    <textarea
                      id="pickup-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    <Truck className="h-4 w-4" strokeWidth={1.6} />
                    {t('foodRescue.requestBtn')}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={t('foodRescue.confirmTitle')}
        description={t('foodRescue.confirmDesc', {
          title: donation.title,
          donor: donation.donorName,
          window: donation.pickupWindow,
        })}
        confirmLabel={t('foodRescue.confirmBtn')}
        onConfirm={handleConfirmPickup}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};
