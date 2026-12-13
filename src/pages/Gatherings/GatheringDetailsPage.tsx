import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CalendarHeart,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import { LocationMap } from '../../components/common/LocationMap';
import { useAoun } from '../../hooks/useAoun';
import { formatDateReadable } from '../../utils/formatters';

export const GatheringDetailsPage: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const {
    language,
    gatherings,
    currentUser,
    savedGatheringIds,
    toggleSaveGathering,
    requestJoinGathering,
    participationRequests,
    notify,
  } = useAoun();

  const gathering = gatherings.find((g) => g.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [guestName, setGuestName] = useState(currentUser?.name || 'Tariq El-Masry');
  const [seatsRequested, setSeatsRequested] = useState(1);
  const [message, setMessage] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    if (gathering && gathering.availableSeats > 0 && seatsRequested > gathering.availableSeats) {
      setSeatsRequested(gathering.availableSeats);
    }
  }, [gathering, seatsRequested]);

  if (!gathering) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <EmptyState title={t('iftar.emptyTitle')} description={t('iftar.emptyDesc')} />
        <div className="mt-6 text-center">
          <Link to="/iftar/gatherings">
            <Button variant="navy">{t('iftar.backToList')}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isSaved = savedGatheringIds.includes(gathering.id);
  const existingRequest = participationRequests.find(
    (r) =>
      r.gatheringId === gathering.id &&
      r.guestName.trim().toLowerCase() === guestName.trim().toLowerCase() &&
      r.status !== 'rejected'
  );
  const isFull = gathering.availableSeats <= 0;

  const handleConfirmJoin = () => {
    requestJoinGathering({
      gatheringId: gathering.id,
      guestName: guestName.trim() || 'Community Member',
      seatsRequested,
      message:
        message.trim() ||
        (language === 'ar'
          ? 'السلام عليكم، أقيم بمفردي في المنطقة ويسعدني مشاركتكم مائدة الإفطار.'
          : 'Hello, I am spending Ramadan alone nearby and would love to join your table.'),
    });
    setConfirmOpen(false);
    setMessage('');
  };

  return (
    <div className="bg-[#F7FAFD] min-h-screen py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/iftar/gatherings"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1769AA] hover:text-[#102A43]"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
            {t('iftar.backToList')}
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toggleSaveGathering(gathering.id);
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
            {gathering.images.length > 0 && (
              <div className="overflow-hidden rounded-xl border border-[#DCE7F2] bg-white">
                <div className="relative aspect-[16/10] bg-[#102A43]">
                  <img
                    src={gathering.images[activeImage] || gathering.images[0]}
                    alt={gathering.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                {gathering.images.length > 1 && (
                  <div className="flex gap-3 p-4 bg-[#F7FAFD] border-t border-[#EAF4FC]">
                    {gathering.images.map((img, idx) => (
                      <button
                        key={`${gathering.id}-img-${idx}`}
                        type="button"
                        onClick={() => setActiveImage(idx)}
                        className={`overflow-hidden rounded-lg border-2 w-24 aspect-[4/3] ${
                          idx === activeImage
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
                  <Badge tone="navy">{t(`gatheringTypes.${gathering.gatheringType}`)}</Badge>
                  <span className="text-xs font-medium text-[#8C6115]">{gathering.ramadanNight}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl text-[#102A43]">{gathering.title}</h1>
              </div>

              <p className="text-sm sm:text-base text-[#172B4D] leading-relaxed">
                {gathering.description}
              </p>

              <div className="rounded-lg bg-[#EAF4FC] border border-[#D3E6F6] p-4">
                <p className="text-xs font-semibold text-[#1769AA]">{t('iftar.whoWelcome')}</p>
                <p className="mt-1 text-sm text-[#102A43]">{gathering.welcomesText}</p>
              </div>

              <div className="pt-3 border-t border-[#EAF4FC]">
                <h2 className="font-sans text-base font-semibold text-[#102A43]">
                  {t('iftar.guidelinesHeading')}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#5B6E84]">
                  {gathering.guidelines.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#1769AA] shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-[#DCE7F2] bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-sans text-base font-semibold text-[#102A43]">
                    {t('iftar.areaHeading')}
                  </h2>
                  <p className="text-sm text-[#5B6E84]">
                    {gathering.area}, {gathering.city} ({gathering.address})
                  </p>
                </div>
                <Badge tone="neutral">{t('common.kmAway', { km: gathering.distanceKm })}</Badge>
              </div>

              <LocationMap
                heightClass="h-[290px]"
                zoom={14}
                items={[
                  {
                    id: gathering.id,
                    title: gathering.title,
                    subtitle: gathering.area,
                    meta: t('iftar.iftarAt', { time: gathering.iftarTime }),
                    coordinates: gathering.coordinates,
                    accent: 'gold',
                  },
                ]}
              />

              <div className="flex items-center gap-2 text-xs text-[#5B6E84]">
                <Lock className="h-3.5 w-3.5 text-[#1769AA] shrink-0" strokeWidth={1.6} />
                <span>{t('iftar.privacyNote')}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#DCE7F2] bg-white p-6 space-y-4">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#EAF4FC]">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-sans text-base font-semibold text-[#102A43]">
                      {gathering.hostName}
                    </h2>
                    {gathering.hostVerified && (
                      <ShieldCheck className="h-4 w-4 text-[#1769AA]" strokeWidth={1.8} />
                    )}
                  </div>
                  <p className="text-xs text-[#5B6E84] mt-0.5">{t('common.verifiedHost')}</p>
                </div>
                <Badge tone="gold">{t('common.verified')}</Badge>
              </div>

              <p className="text-xs sm:text-sm text-[#5B6E84] leading-relaxed">
                {gathering.hostBio}
              </p>

              <dl className="space-y-3 pt-2 text-sm border-t border-[#EAF4FC]">
                <div className="flex items-start gap-3">
                  <Calendar className="h-4 w-4 text-[#5B6E84] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <dt className="text-xs text-[#5B6E84]">{t('iftar.dateLabel')}</dt>
                    <dd className="font-medium text-[#102A43]">
                      {formatDateReadable(gathering.date, language)} ({gathering.ramadanNight})
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#5B6E84] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <dt className="text-xs text-[#5B6E84]">{t('iftar.timeLabel')}</dt>
                    <dd className="font-medium text-[#102A43]">{gathering.iftarTime}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#5B6E84] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <dt className="text-xs text-[#5B6E84]">{t('foodRescue.areaLabel')}</dt>
                    <dd className="font-medium text-[#102A43]">
                      {gathering.area}, {gathering.city}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-4 w-4 text-[#5B6E84] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <dt className="text-xs text-[#5B6E84]">{t('iftar.seatsLabel')}</dt>
                    <dd className={isFull ? 'font-medium text-[#9B2226]' : 'font-medium text-[#175B3A] tabular-nums'}>
                      {isFull
                        ? t('common.tableFull')
                        : t('common.seatsOpen', {
                            available: gathering.availableSeats,
                            total: gathering.totalSeats,
                          })}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-[#DCE7F2] bg-white p-6">
              {existingRequest ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF4FC] text-[#1769AA]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#102A43]">
                        {t('iftar.requestSentTitle', { status: t(`status.${existingRequest.status}`) })}
                      </h3>
                      <p className="mt-1 text-xs text-[#5B6E84]">
                        {formatDateReadable(gathering.date, language)} • {gathering.iftarTime}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <Link to="/iftar/requests" className="flex-1">
                      <Button variant="primary" size="sm" className="w-full">
                        {t('iftar.manageRequests')}
                      </Button>
                    </Link>
                    <Link to="/iftar/gatherings" className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        {t('iftar.ctaFind')}
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : isFull ? (
                <div className="text-center py-4 space-y-3">
                  <p className="text-base font-semibold text-[#102A43]">{t('common.tableFull')}</p>
                  <Link to="/iftar/gatherings">
                    <Button variant="primary" size="sm">
                      {t('iftar.ctaFind')}
                    </Button>
                  </Link>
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
                    <h3 className="text-lg font-semibold text-[#102A43]">{t('iftar.joinTitle')}</h3>
                    <p className="mt-1 text-xs text-[#5B6E84]">{t('iftar.joinSub')}</p>
                  </div>

                  <div>
                    <label htmlFor="guest-name" className="block text-xs font-medium text-[#102A43] mb-1">
                      {t('iftar.guestName')}
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      required
                      className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="seat-count" className="block text-xs font-medium text-[#102A43] mb-1">
                      {t('iftar.seatsNeeded')}
                    </label>
                    <select
                      id="seat-count"
                      value={seatsRequested}
                      onChange={(e) => setSeatsRequested(Number(e.target.value))}
                      className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                    >
                      {Array.from({ length: Math.min(3, gathering.availableSeats) }, (_, i) => i + 1).map(
                        (num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="guest-msg" className="block text-xs font-medium text-[#102A43] mb-1">
                      {t('iftar.greetingLabel')}
                    </label>
                    <textarea
                      id="guest-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t('iftar.greetingPlaceholder')}
                      className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="navy" size="lg" className="w-full">
                    <CalendarHeart className="h-4 w-4 text-[#E8B65A]" strokeWidth={1.6} />
                    {t('iftar.joinBtn')}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={t('iftar.confirmJoinTitle')}
        description={t('iftar.confirmJoinDesc', {
          seats: seatsRequested,
          host: gathering.hostName,
          date: formatDateReadable(gathering.date, language),
          time: gathering.iftarTime,
        })}
        confirmLabel={t('iftar.sendRequestBtn')}
        onConfirm={handleConfirmJoin}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};
