import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, CalendarHeart, Check, Clock, MapPin, Users, X } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { useAoun } from '../../hooks/useAoun';
import type { ParticipationStatus } from '../../types';
import { formatDateReadable } from '../../utils/formatters';

type TabKey = 'pending' | 'accepted' | 'rejected' | 'upcoming';

export const ParticipationRequestsPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, participationRequests, updateParticipationStatus } = useAoun();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('pending');

  const pending = participationRequests.filter((r) => r.status === 'pending');
  const accepted = participationRequests.filter((r) => r.status === 'accepted');
  const rejected = participationRequests.filter((r) => r.status === 'rejected');

  const listByTab = {
    pending,
    accepted,
    rejected,
    upcoming: accepted,
  }[activeTab];

  const statusTone = (status: ParticipationStatus) =>
    status === 'accepted' ? 'success' : status === 'rejected' ? 'danger' : 'warning';

  return (
    <div className="bg-[#F7FAFD] min-h-screen py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl text-[#102A43]">{t('iftar.requestsTitle')}</h1>
            <p className="mt-2 text-sm sm:text-base text-[#5B6E84] max-w-2xl">
              {t('iftar.requestsDesc')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link to="/iftar/gatherings">
              <Button variant="outline" size="sm">
                {t('iftar.ctaFind')}
              </Button>
            </Link>
            <Link to="/iftar/host">
              <Button variant="navy" size="sm">
                {t('iftar.ctaHost')}
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { key: 'pending' as const, label: t('iftar.tabPending'), count: pending.length },
            { key: 'accepted' as const, label: t('iftar.tabAccepted'), count: accepted.length },
            { key: 'rejected' as const, label: t('iftar.tabRejected'), count: rejected.length },
            { key: 'upcoming' as const, label: t('iftar.tabUpcoming'), count: accepted.length },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-xl border p-4 text-start transition-colors ${
                activeTab === tab.key
                  ? 'border-[#1769AA] bg-[#EAF4FC]'
                  : 'border-[#DCE7F2] bg-white hover:border-[#1769AA]/50'
              }`}
            >
              <p className="font-display text-2xl text-[#102A43] tabular-nums">{tab.count}</p>
              <p className="mt-1 text-xs font-medium text-[#5B6E84]">{tab.label}</p>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {listByTab.length === 0 ? (
            <EmptyState
              icon={<CalendarHeart className="h-6 w-6" strokeWidth={1.6} />}
              title={t('iftar.noRequestsTitle')}
              description={t('iftar.noRequestsDesc')}
              actionLabel={t('iftar.ctaFind')}
              onAction={() => navigate('/iftar/gatherings')}
            />
          ) : (
            listByTab.map((req) => (
              <div
                key={req.id}
                className="rounded-xl border border-[#DCE7F2] bg-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-2.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge tone={statusTone(req.status)}>{t(`status.${req.status}`)}</Badge>
                    <span className="text-xs text-[#5B6E84] tabular-nums">#{req.id}</span>
                  </div>

                  <h2 className="font-sans text-lg font-semibold text-[#102A43]">
                    <Link
                      to={`/iftar/gatherings/${req.gatheringId}`}
                      className="hover:text-[#1769AA]"
                    >
                      {req.gatheringTitle}
                    </Link>
                  </h2>

                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#5B6E84]">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#1769AA]" strokeWidth={1.6} />
                      <strong className="text-[#102A43]">{req.guestName}</strong> ({req.seatsRequested})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#1769AA]" strokeWidth={1.6} />
                      {formatDateReadable(req.date, language)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#1769AA]" strokeWidth={1.6} />
                      {req.iftarTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#1769AA]" strokeWidth={1.6} />
                      {req.location}
                    </span>
                  </div>

                  <p className="rounded-lg bg-[#F7FAFD] border border-[#EAF4FC] px-3.5 py-2.5 text-xs sm:text-sm text-[#172B4D]">
                    {req.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {req.status === 'pending' && (
                    <>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => updateParticipationStatus(req.id, 'accepted')}
                      >
                        <Check className="h-4 w-4" strokeWidth={1.8} />
                        {t('iftar.acceptSeat')}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateParticipationStatus(req.id, 'rejected')}
                      >
                        <X className="h-4 w-4" strokeWidth={1.8} />
                        {t('iftar.decline')}
                      </Button>
                    </>
                  )}
                  {req.status === 'accepted' && (
                    <div className="flex flex-wrap items-center gap-2">
                      <Link to={`/iftar/gatherings/${req.gatheringId}`}>
                        <Button variant="secondary" size="sm">
                          {t('iftar.viewArrival')}
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateParticipationStatus(req.id, 'rejected')}
                      >
                        {t('iftar.cancelSeat')}
                      </Button>
                    </div>
                  )}
                  {req.status === 'rejected' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateParticipationStatus(req.id, 'pending')}
                    >
                      {t('iftar.reopenPending')}
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
