import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Clock, MapPin, Package } from 'lucide-react';
import { useAoun } from '../../hooks/useAoun';
import type { FoodDonation } from '../../types';
import { Badge } from '../common/Badge';

interface DonationCardProps {
  donation: FoodDonation;
}

export const DonationCard: React.FC<DonationCardProps> = ({ donation }) => {
  const { t } = useTranslation();
  const { language, savedDonationIds, toggleSaveDonation, notify } = useAoun();
  const isSaved = savedDonationIds.includes(donation.id);

  const statusTone =
    donation.status === 'available'
      ? 'success'
      : donation.status === 'reserved'
        ? 'warning'
        : 'neutral';

  const hasUploadedPhoto = donation.images.length > 0 && Boolean(donation.images[0]);

  return (
    <article className="aoun-card-link flex flex-col overflow-hidden rounded-xl border border-[#E2ECF5] bg-white">
      {hasUploadedPhoto && (
        <div className="aspect-[16/9] overflow-hidden bg-[#EAF4FC] border-b border-[#E2ECF5]">
          <img
            src={donation.images[0]}
            alt={donation.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <Badge tone={statusTone}>{t(`status.${donation.status}`)}</Badge>
          <button
            type="button"
            onClick={() => {
              toggleSaveDonation(donation.id);
              notify({
                type: 'info',
                title: isSaved
                  ? language === 'ar'
                    ? 'تمت الإزالة من المحفوظات'
                    : 'Removed from saved'
                  : language === 'ar'
                    ? 'تم الحفظ'
                    : 'Saved',
              });
            }}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
              isSaved
                ? 'bg-[#EAF4FC] text-[#1769AA]'
                : 'text-[#64748B] hover:bg-[#F7FAFD] hover:text-[#102A43]'
            }`}
            aria-label={isSaved ? t('common.saved') : t('common.save')}
          >
            <Bookmark className="h-4 w-4" strokeWidth={1.6} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <h3 className="mt-4 text-[17px] font-semibold text-[#102A43] leading-snug line-clamp-2">
          <Link
            to={`/food-rescue/donations/${donation.id}`}
            className="hover:text-[#1769AA] transition-colors"
          >
            {donation.title}
          </Link>
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#5B6E84]">
          <span className="font-medium text-[#172B4D]">{donation.donorName}</span>
          {donation.donorVerified && (
            <CheckCircle2 className="h-3.5 w-3.5 text-[#1769AA] shrink-0" strokeWidth={1.8} />
          )}
        </p>

        <dl className="mt-5 space-y-2 text-xs text-[#5B6E84] flex-1">
          <div className="flex items-center gap-2">
            <Package className="h-3.5 w-3.5 text-[#64748B] shrink-0" strokeWidth={1.5} />
            <dd className="text-[#172B4D] truncate">{donation.quantity}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-[#64748B] shrink-0" strokeWidth={1.5} />
            <dd className="truncate">{donation.pickupWindow}</dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#64748B] shrink-0" strokeWidth={1.5} />
            <dd className="truncate">
              {donation.area}, {donation.city}
            </dd>
          </div>
        </dl>

        <div className="mt-6 pt-4 border-t border-[#EFF5FA] flex items-center justify-between gap-2">
          <span className="text-xs text-[#175B3A] font-medium">{t('common.freeDonation')}</span>
          <Link
            to={`/food-rescue/donations/${donation.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1769AA] hover:text-[#102A43]"
          >
            {t('common.viewDetails')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </article>
  );
};
