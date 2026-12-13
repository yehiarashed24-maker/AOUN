import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  CalendarHeart,
  CalendarPlus,
  Check,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  PackagePlus,
  RefreshCw,
  Settings,
  ShieldCheck,
  Truck,
  X,
  type LucideIcon,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import { useAoun } from '../../hooks/useAoun';
import { formatDateReadable } from '../../utils/formatters';

type DashboardTab =
  | 'overview'
  | 'food-donations'
  | 'pickup-requests'
  | 'iftar-gatherings'
  | 'participation-requests'
  | 'saved'
  | 'settings';

const SIDEBAR_ITEMS: Array<{
  key: DashboardTab;
  icon: LucideIcon;
}> = [
  { key: 'overview', icon: LayoutDashboard },
  { key: 'food-donations', icon: Package },
  { key: 'pickup-requests', icon: Truck },
  { key: 'iftar-gatherings', icon: CalendarHeart },
  { key: 'participation-requests', icon: ClipboardList },
  { key: 'saved', icon: Bookmark },
  { key: 'settings', icon: Settings },
];

export const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as DashboardTab) || 'overview';

  const {
    language,
    currentUser,
    isAuthenticated,
    updateUserProfile,
    signOut,
    donations,
    pickupRequests,
    updatePickupRequestStatus,
    gatherings,
    participationRequests,
    updateParticipationStatus,
    savedDonationIds,
    savedGatheringIds,
    toggleSaveDonation,
    toggleSaveGathering,
    resetDemoState,
  } = useAoun();

  const [activeTab, setActiveTab] = useState<DashboardTab>(
    SIDEBAR_ITEMS.some((i) => i.key === initialTab) ? initialTab : 'overview'
  );
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profileArea, setProfileArea] = useState(currentUser?.area || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  const [profileBio, setProfileBio] = useState(currentUser?.bio || '');

  useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name);
      setProfileArea(currentUser.area);
      setProfilePhone(currentUser.phone);
      setProfileBio(currentUser.bio);
    }
  }, [currentUser]);

  const handleSelectTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  if (!isAuthenticated || !currentUser) {
    return (
      <div className="bg-[#F7FAFD] min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-xl border border-[#E2ECF5] bg-white p-8 text-center space-y-4">
          <h1 className="text-2xl text-[#102A43]">{t('dashboard.signedOutTitle')}</h1>
          <p className="text-sm text-[#5B6E84]">{t('dashboard.signedOutBody')}</p>
          <div className="flex justify-center gap-3 pt-2">
            <Link to="/auth/sign-in">
              <Button variant="primary">{t('nav.signIn')}</Button>
            </Link>
            <Link to="/auth/register">
              <Button variant="outline">{t('nav.join')}</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const savedDonations = donations.filter((d) => savedDonationIds.includes(d.id));
  const savedGatherings = gatherings.filter((g) => savedGatheringIds.includes(g.id));

  return (
    <div className="bg-[#F7FAFD] min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Unified Sidebar */}
          <aside className="lg:col-span-3 rounded-xl border border-[#E2ECF5] bg-white p-4 space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-[#EFF5FA]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#102A43] text-xs font-semibold text-[#E8B65A]">
                {currentUser.avatarInitials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#102A43] truncate">{currentUser.name}</p>
                <p className="text-[11px] text-[#5B6E84] truncate">
                  {t(`roles.${currentUser.role}`)}
                </p>
                {currentUser.verified && (
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#1769AA]">
                    <ShieldCheck className="h-3 w-3" strokeWidth={1.8} /> {t('common.verifiedMember')}
                  </span>
                )}
              </div>
            </div>

            <Link
              to="/auth/sign-in"
              className="block rounded-lg border border-[#E2ECF5] bg-[#F7FAFD] px-3 py-2 text-center text-xs font-medium text-[#1769AA] hover:bg-[#EAF4FC] transition-colors"
            >
              {language === 'ar' ? 'تبديل الحساب التجريبي' : 'Switch demo account'}
            </Link>

            <nav className="space-y-1" aria-label="Dashboard navigation">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleSelectTab(item.key)}
                    className={`w-full h-9 flex items-center justify-between gap-2.5 rounded-lg px-3 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#EAF4FC] text-[#1769AA]'
                        : 'text-[#172B4D] hover:bg-[#F7FAFD]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 truncate">
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                      <span className="truncate">{t(`dashboard.tabs.${item.key}`)}</span>
                    </span>
                    {item.key === 'pickup-requests' && pickupRequests.length > 0 && (
                      <span className="text-xs text-[#5B6E84] tabular-nums">
                        {pickupRequests.length}
                      </span>
                    )}
                    {item.key === 'participation-requests' && participationRequests.length > 0 && (
                      <span className="text-xs text-[#5B6E84] tabular-nums">
                        {participationRequests.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[#EFF5FA] space-y-1">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="w-full h-9 flex items-center gap-2.5 rounded-lg px-3 text-xs font-medium text-[#5B6E84] hover:bg-[#F7FAFD] hover:text-[#102A43]"
              >
                <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.6} />
                {t('dashboard.resetDemo')}
              </button>
              <button
                type="button"
                onClick={signOut}
                className="w-full h-9 flex items-center gap-2.5 rounded-lg px-3 text-xs font-medium text-[#9B2226] hover:bg-[#FDF0F0]"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.6} />
                {t('nav.signOut')}
              </button>
            </div>
          </aside>

          {/* Unified Main Panel */}
          <div className="lg:col-span-9 space-y-6">
            {activeTab === 'overview' && (
              <>
                <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl text-[#102A43]">
                      {language === 'ar' ? 'لوحة تحكم عَوْن' : 'AOUN Dashboard'}
                    </h1>
                    <p className="mt-1 text-sm text-[#5B6E84]">
                      {language === 'ar'
                        ? 'تابع تبرعات الطعام، طلبات الاستلام، وموائد الإفطار من مكان واحد.'
                        : 'Manage food donations, pickup requests, and Iftar gatherings in one place.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <Link to="/food-rescue/create">
                      <Button variant="primary" size="sm">
                        <PackagePlus className="h-4 w-4" strokeWidth={1.6} />
                        {t('foodRescue.ctaDonate')}
                      </Button>
                    </Link>
                    <Link to="/iftar/host">
                      <Button variant="navy" size="sm">
                        <CalendarPlus className="h-4 w-4 text-[#E8B65A]" strokeWidth={1.6} />
                        {t('iftar.ctaHost')}
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Unified 4-Stat Summary (Both Initiatives Together) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-[#E2ECF5] bg-white divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-[#E2ECF5]">
                  <div className="p-5">
                    <p className="text-xs text-[#5B6E84]">{t('foodRescue.listTitle')}</p>
                    <p className="mt-2 font-display text-3xl text-[#102A43] tabular-nums">
                      {donations.filter((d) => d.status === 'available').length}
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#5B6E84]">{t('dashboard.tabs.pickup-requests')}</p>
                    <p className="mt-2 font-display text-3xl text-[#102A43] tabular-nums">
                      {pickupRequests.length}
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#5B6E84]">{t('iftar.upcomingTitle')}</p>
                    <p className="mt-2 font-display text-3xl text-[#102A43] tabular-nums">
                      {gatherings.filter((g) => g.availableSeats > 0).length}
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#5B6E84]">{t('dashboard.tabs.participation-requests')}</p>
                    <p className="mt-2 font-display text-3xl text-[#102A43] tabular-nums">
                      {participationRequests.length}
                    </p>
                  </div>
                </div>

                {/* Both Initiatives Side-by-Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-sans text-base font-semibold text-[#102A43]">
                        {t('dashboard.foodSnapshot')}
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleSelectTab('pickup-requests')}
                        className="text-xs font-medium text-[#1769AA] hover:text-[#102A43]"
                      >
                        {t('common.open')}
                      </button>
                    </div>
                    <div className="divide-y divide-[#EFF5FA]">
                      {pickupRequests.slice(0, 3).map((req) => (
                        <div key={req.id} className="py-3 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#102A43] truncate">
                              {req.donationTitle}
                            </p>
                            <p className="text-xs text-[#5B6E84]">
                              {req.requesterName} • {req.estimatedArrival}
                            </p>
                          </div>
                          <Badge
                            tone={
                              req.status === 'confirmed' || req.status === 'completed'
                                ? 'success'
                                : req.status === 'declined'
                                  ? 'danger'
                                  : 'warning'
                            }
                          >
                            {t(`status.${req.status}`)}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-sans text-base font-semibold text-[#102A43]">
                        {t('dashboard.iftarSnapshot')}
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleSelectTab('participation-requests')}
                        className="text-xs font-medium text-[#1769AA] hover:text-[#102A43]"
                      >
                        {t('common.open')}
                      </button>
                    </div>
                    <div className="divide-y divide-[#EFF5FA]">
                      {participationRequests.slice(0, 3).map((req) => (
                        <div key={req.id} className="py-3 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#102A43] truncate">
                              {req.gatheringTitle}
                            </p>
                            <p className="text-xs text-[#5B6E84]">
                              {req.guestName} • {formatDateReadable(req.date, language)}
                            </p>
                          </div>
                          <Badge
                            tone={
                              req.status === 'accepted'
                                ? 'success'
                                : req.status === 'rejected'
                                  ? 'danger'
                                  : 'warning'
                            }
                          >
                            {t(`status.${req.status}`)}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'food-donations' && (
              <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl text-[#102A43]">{t('dashboard.myDonations')}</h2>
                  <Link to="/food-rescue/create">
                    <Button variant="primary" size="sm">
                      <PackagePlus className="h-4 w-4" strokeWidth={1.6} />
                      {t('dashboard.newDonation')}
                    </Button>
                  </Link>
                </div>

                <div className="divide-y divide-[#EFF5FA]">
                  {donations.map((d) => (
                    <div
                      key={d.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/food-rescue/donations/${d.id}`}
                          className="text-sm font-semibold text-[#102A43] hover:text-[#1769AA] truncate block"
                        >
                          {d.title}
                        </Link>
                        <p className="text-xs text-[#5B6E84] mt-0.5">
                          {d.donorName} • {d.quantity} • {d.area}
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <Badge
                          tone={
                            d.status === 'available'
                              ? 'success'
                              : d.status === 'reserved'
                                ? 'warning'
                                : 'neutral'
                          }
                        >
                          {t(`status.${d.status}`)}
                        </Badge>
                        <Link to={`/food-rescue/donations/${d.id}`}>
                          <Button variant="outline" size="sm">
                            {t('common.open')}
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'pickup-requests' && (
              <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 space-y-5">
                <h2 className="text-2xl text-[#102A43]">{t('dashboard.pickupRequestsTitle')}</h2>
                {pickupRequests.length === 0 ? (
                  <EmptyState
                    title={t('foodRescue.emptyTitle')}
                    description={t('foodRescue.emptyDesc')}
                  />
                ) : (
                  <div className="divide-y divide-[#EFF5FA]">
                    {pickupRequests.map((req) => (
                      <div
                        key={req.id}
                        className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <Badge
                            tone={
                              req.status === 'confirmed' || req.status === 'completed'
                                ? 'success'
                                : req.status === 'declined'
                                  ? 'danger'
                                  : 'warning'
                            }
                          >
                            {t(`status.${req.status}`)}
                          </Badge>
                          <p className="text-sm font-semibold text-[#102A43] pt-1">
                            {req.donationTitle}
                          </p>
                          <p className="text-xs text-[#5B6E84]">
                            {req.requesterName} • {req.estimatedArrival} • {req.location}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 shrink-0">
                          {req.status === 'pending' && (
                            <>
                              <Button
                                size="sm"
                                variant="primary"
                                onClick={() => updatePickupRequestStatus(req.id, 'confirmed')}
                              >
                                <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                                {t('common.confirm')}
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updatePickupRequestStatus(req.id, 'declined')}
                              >
                                <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                                {t('iftar.decline')}
                              </Button>
                            </>
                          )}
                          {req.status === 'confirmed' && (
                            <>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => updatePickupRequestStatus(req.id, 'completed')}
                              >
                                {t('dashboard.markPickedUp')}
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => updatePickupRequestStatus(req.id, 'declined')}
                              >
                                {t('common.cancel')}
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'iftar-gatherings' && (
              <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl text-[#102A43]">{t('dashboard.myGatherings')}</h2>
                  <Link to="/iftar/host">
                    <Button variant="navy" size="sm">
                      <CalendarPlus className="h-4 w-4 text-[#E8B65A]" strokeWidth={1.6} />
                      {t('iftar.ctaHost')}
                    </Button>
                  </Link>
                </div>
                <div className="divide-y divide-[#EFF5FA]">
                  {gatherings.map((g) => (
                    <div
                      key={g.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/iftar/gatherings/${g.id}`}
                          className="text-sm font-semibold text-[#102A43] hover:text-[#1769AA] truncate block"
                        >
                          {g.title}
                        </Link>
                        <p className="text-xs text-[#5B6E84] mt-0.5">
                          {formatDateReadable(g.date, language)} • {g.iftarTime} • {g.area}
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <Badge tone={g.availableSeats > 0 ? 'gold' : 'neutral'}>
                          {t('common.seatsOpen', {
                            available: g.availableSeats,
                            total: g.totalSeats,
                          })}
                        </Badge>
                        <Link to={`/iftar/gatherings/${g.id}`}>
                          <Button variant="outline" size="sm">
                            {t('common.view')}
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'participation-requests' && (
              <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl text-[#102A43]">{t('iftar.requestsTitle')}</h2>
                  <Link to="/iftar/requests">
                    <Button variant="outline" size="sm">
                      {t('common.open')}
                    </Button>
                  </Link>
                </div>

                <div className="divide-y divide-[#EFF5FA]">
                  {participationRequests.map((req) => (
                    <div
                      key={req.id}
                      className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <Badge
                          tone={
                            req.status === 'accepted'
                              ? 'success'
                              : req.status === 'rejected'
                                ? 'danger'
                                : 'warning'
                          }
                        >
                          {t(`status.${req.status}`)}
                        </Badge>
                        <p className="text-sm font-semibold text-[#102A43] pt-1">
                          {req.gatheringTitle}
                        </p>
                        <p className="text-xs text-[#5B6E84]">
                          {req.guestName} • {formatDateReadable(req.date, language)}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 shrink-0">
                        {req.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              variant="primary"
                              onClick={() => updateParticipationStatus(req.id, 'accepted')}
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                              {t('iftar.acceptSeat')}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateParticipationStatus(req.id, 'rejected')}
                            >
                              <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                              {t('iftar.decline')}
                            </Button>
                          </>
                        )}
                        {req.status === 'accepted' && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => updateParticipationStatus(req.id, 'rejected')}
                          >
                            {t('iftar.cancelSeat')}
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'saved' && (
              <div className="space-y-6">
                <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-sans text-base font-semibold text-[#102A43]">
                      {t('dashboard.savedDonations')}
                    </h2>
                    <span className="text-xs text-[#5B6E84] tabular-nums">
                      {savedDonations.length}
                    </span>
                  </div>
                  {savedDonations.length === 0 ? (
                    <EmptyState
                      title={
                        language === 'ar'
                          ? 'لا توجد تبرعات محفوظة'
                          : 'No saved food donations yet'
                      }
                      description={
                        language === 'ar'
                          ? 'يمكنك حفظ أي تبرع غذائي من صفحة التبرعات المتاحة للرجوع إليه لاحقاً.'
                          : 'Bookmark any listing in Food Rescue to find it quickly here.'
                      }
                    />
                  ) : (
                    <div className="divide-y divide-[#EFF5FA]">
                      {savedDonations.map((d) => (
                        <div key={d.id} className="py-3 flex items-center justify-between gap-3">
                          <div>
                            <Link
                              to={`/food-rescue/donations/${d.id}`}
                              className="text-sm font-medium text-[#102A43] hover:text-[#1769AA]"
                            >
                              {d.title}
                            </Link>
                            <p className="text-xs text-[#5B6E84]">
                              {d.donorName} • {d.pickupWindow}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleSaveDonation(d.id)}
                          >
                            {t('common.remove')}
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-sans text-base font-semibold text-[#102A43]">
                      {t('dashboard.savedGatherings')}
                    </h2>
                    <span className="text-xs text-[#5B6E84] tabular-nums">
                      {savedGatherings.length}
                    </span>
                  </div>
                  {savedGatherings.length === 0 ? (
                    <EmptyState
                      title={
                        language === 'ar'
                          ? 'لا توجد موائد إفطار محفوظة'
                          : 'No saved Iftar gatherings yet'
                      }
                      description={
                        language === 'ar'
                          ? 'احفظ أي مائدة إفطار قريبة لتتمكن من إرسال طلب انضمام بسهولة.'
                          : 'Bookmark any nearby gathering in Don\'t Iftar Alone to revisit it here.'
                      }
                    />
                  ) : (
                    <div className="divide-y divide-[#EFF5FA]">
                      {savedGatherings.map((g) => (
                        <div key={g.id} className="py-3 flex items-center justify-between gap-3">
                          <div>
                            <Link
                              to={`/iftar/gatherings/${g.id}`}
                              className="text-sm font-medium text-[#102A43] hover:text-[#1769AA]"
                            >
                              {g.title}
                            </Link>
                            <p className="text-xs text-[#5B6E84]">
                              {g.hostName} • {formatDateReadable(g.date, language)}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleSaveGathering(g.id)}
                          >
                            {t('common.remove')}
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="rounded-xl border border-[#E2ECF5] bg-white p-6 sm:p-7 space-y-5">
                <div>
                  <h2 className="text-2xl text-[#102A43]">{t('dashboard.profileTitle')}</h2>
                  <p className="text-xs text-[#5B6E84] mt-1">{t('dashboard.profileSub')}</p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    updateUserProfile({
                      name: profileName,
                      area: profileArea,
                      phone: profilePhone,
                      bio: profileBio,
                    });
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prof-name" className="block text-sm font-medium text-[#102A43] mb-1">
                        {t('auth.fullName')}
                      </label>
                      <input
                        id="prof-name"
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="prof-area" className="block text-sm font-medium text-[#102A43] mb-1">
                        {t('foodRescue.areaLabel')}
                      </label>
                      <input
                        id="prof-area"
                        type="text"
                        value={profileArea}
                        onChange={(e) => setProfileArea(e.target.value)}
                        className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prof-phone" className="block text-sm font-medium text-[#102A43] mb-1">
                      {t('contact.phoneLabel')}
                    </label>
                    <input
                      id="prof-phone"
                      type="text"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="prof-bio" className="block text-sm font-medium text-[#102A43] mb-1">
                      {language === 'ar' ? 'نبذة تعريفية' : 'Bio'}
                    </label>
                    <textarea
                      id="prof-bio"
                      rows={3}
                      value={profileBio}
                      onChange={(e) => setProfileBio(e.target.value)}
                      className="w-full rounded-lg border border-[#CBDCEB] px-3.5 py-2 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="primary">
                    {t('dashboard.saveProfile')}
                  </Button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title={t('dashboard.resetTitle')}
        description={t('dashboard.resetDesc')}
        confirmLabel={t('dashboard.resetDemo')}
        variant="danger"
        onConfirm={() => {
          resetDemoState();
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
