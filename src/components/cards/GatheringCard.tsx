import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useAoun } from '../../hooks/useAoun';
import type { IftarGathering } from '../../types';
import { formatDateReadable } from '../../utils/formatters';
import { Badge } from '../common/Badge';

interface GatheringCardProps {
  gathering: IftarGathering;
}

export const GatheringCard: React.FC<GatheringCardProps> = ({ gathering }) => {
  const { t } = useTranslation();
  const { language, savedGatheringIds, toggleSaveGathering, notify } = useAoun();
  const isSaved = savedGatheringIds.includes(gathering.id);
  const seatsFull = gathering.availableSeats === 0;
  const hasUploadedPhoto = gathering.images.length > 0 && Boolean(gathering.images[0]);

  return (
    <article className="aoun-card-link flex flex-col overflow-hidden rounded-xl border border-[#E2ECF5] bg-white">
      {hasUploadedPhoto && (
        <div className="aspect-[16/9] overflow-hidden bg-[#EAF4FC] border-b border-[#E2ECF5]">
          <img
            src={gathering.images[0]}
            alt={gathering.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <Badge tone="blue">{t(`gatheringTypes.${gathering.gatheringType}`)}</Badge>
          <button
            type="button"
            onClick={() => {
              toggleSaveGathering(gathering.id);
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
            to={`/iftar/gatherings/${gathering.id}`}
            className="hover:text-[#1769AA] transition-colors"
          >
            {gathering.title}
          </Link>
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#5B6E84]">
          <span className="font-medium text-[#172B4D] truncate">{gathering.hostName}</span>
          {gathering.hostVerified && (
            <ShieldCheck className="h-3.5 w-3.5 text-[#1769AA] shrink-0" strokeWidth={1.8} />
          )}
        </p>

        <dl className="mt-5 space-y-2 text-xs text-[#5B6E84] flex-1">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-[#64748B] shrink-0" strokeWidth={1.5} />
            <dd className="text-[#172B4D]">
              {formatDateReadable(gathering.date, language)} • {gathering.iftarTime}
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#64748B] shrink-0" strokeWidth={1.5} />
            <dd className="truncate">
              {gathering.area}, {gathering.city}
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-[#64748B] shrink-0" strokeWidth={1.5} />
            <dd
              className={
                seatsFull
                  ? 'text-[#9B2226] font-medium'
                  : 'text-[#175B3A] font-medium tabular-nums'
              }
            >
              {seatsFull
                ? t('common.tableFull')
                : t('common.seatsOpen', {
                    available: gathering.availableSeats,
                    total: gathering.totalSeats,
                  })}
            </dd>
          </div>
        </dl>

        <div className="mt-6 pt-4 border-t border-[#EFF5FA] flex items-center justify-between gap-2">
          <span className="text-xs text-[#8C6115] font-medium">{gathering.ramadanNight}</span>
          <Link
            to={`/iftar/gatherings/${gathering.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1769AA] hover:text-[#102A43]"
          >
            {seatsFull ? t('common.viewDetails') : t('iftar.requestSeat')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </article>
  );
};
