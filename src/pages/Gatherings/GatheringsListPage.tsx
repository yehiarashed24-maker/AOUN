import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  CalendarPlus,
  ClipboardList,
  LayoutGrid,
  Map as MapIcon,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { GatheringCard } from '../../components/cards/GatheringCard';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { LocationMap } from '../../components/common/LocationMap';
import { useAoun } from '../../hooks/useAoun';
import type { GatheringType } from '../../types';

const GATHERING_TYPES: Array<'All' | GatheringType> = [
  'All',
  'Family Home',
  'Community Center',
  'Local Mosque',
  'Student & Youth Circle',
  'Neighborhood Courtyard',
];

export const GatheringsListPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, gatherings } = useAoun();
  const [search, setSearch] = useState('');
  const [area, setArea] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [maxDistance, setMaxDistance] = useState('All');
  const [gatheringType, setGatheringType] = useState<'All' | GatheringType>('All');
  const [minSeats, setMinSeats] = useState('1');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const uniqueAreas = useMemo(
    () => ['All', ...Array.from(new Set(gatherings.map((g) => g.area)))],
    [gatherings]
  );

  const uniqueDates = useMemo(
    () => ['All', ...Array.from(new Set(gatherings.map((g) => g.date))).sort()],
    [gatherings]
  );

  const filtered = useMemo(() => {
    return gatherings.filter((item) => {
      const q = search.trim().toLowerCase();
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.hostName.toLowerCase().includes(q) &&
        !item.area.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (area !== 'All' && item.area !== area) return false;
      if (dateFilter !== 'All' && item.date !== dateFilter) return false;
      if (maxDistance !== 'All' && item.distanceKm > Number(maxDistance)) return false;
      if (gatheringType !== 'All' && item.gatheringType !== gatheringType) return false;
      if (minSeats !== 'All' && item.availableSeats < Number(minSeats)) return false;
      return true;
    });
  }, [gatherings, search, area, dateFilter, maxDistance, gatheringType, minSeats]);

  const activeExtraCount = [
    dateFilter !== 'All',
    maxDistance !== 'All',
    gatheringType !== 'All',
    minSeats !== '1',
  ].filter(Boolean).length;

  const resetFilters = () => {
    setSearch('');
    setArea('All');
    setDateFilter('All');
    setMaxDistance('All');
    setGatheringType('All');
    setMinSeats('1');
  };

  return (
    <div className="bg-[#F7FAFD] min-h-screen">
      <section className="bg-white border-b border-[#E5EEF6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl text-[#102A43] leading-tight">
                {t('iftar.listTitle')}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#5B6E84] max-w-xl">
                {t('iftar.listDesc')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link to="/iftar/requests">
                <Button variant="outline" size="sm">
                  <ClipboardList className="h-4 w-4" strokeWidth={1.6} />
                  {t('iftar.requestsTitle')}
                </Button>
              </Link>
              <Link to="/iftar/host">
                <Button variant="navy" size="sm">
                  <CalendarPlus className="h-4 w-4" strokeWidth={1.6} />
                  {t('iftar.ctaHost')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-xl border border-[#E2ECF5] bg-white p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
            <div className="relative flex-1">
              <Search
                className="h-4 w-4 text-[#5B6E84] absolute start-3.5 top-1/2 -translate-y-1/2"
                strokeWidth={1.6}
              />
              <input
                id="gatherings-search"
                name="search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('iftar.searchPlaceholder')}
                aria-label={t('iftar.searchPlaceholder')}
                className="w-full h-10 rounded-lg border border-[#CBDCEB] bg-[#F7FAFD] ps-10 pe-4 text-sm text-[#172B4D] placeholder:text-[#5B6E84] focus:bg-white focus:border-[#1769AA] focus:outline-none"
              />
            </div>

            <select
              id="gatherings-area"
              name="area"
              aria-label={t('iftar.filterArea')}
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="h-10 rounded-lg border border-[#CBDCEB] bg-white px-3.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none md:w-44"
            >
              {uniqueAreas.map((a) => (
                <option key={a} value={a}>
                  {a === 'All' ? `${t('foodRescue.filterArea')}: ${t('common.all')}` : a}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowMoreFilters((prev) => !prev)}
              className={`h-10 inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                showMoreFilters || activeExtraCount > 0
                  ? 'border-[#102A43] bg-[#EAF4FC] text-[#102A43]'
                  : 'border-[#CBDCEB] bg-white text-[#172B4D] hover:bg-[#F7FAFD]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{language === 'ar' ? 'تصفية إضافية' : 'Filters'}</span>
              {activeExtraCount > 0 && (
                <span className="rounded-full bg-[#102A43] text-white px-1.5 py-0.5 text-[10px] tabular-nums">
                  {activeExtraCount}
                </span>
              )}
            </button>

            <div className="inline-flex h-10 rounded-lg border border-[#DCE7F2] bg-[#F7FAFD] p-1 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors ${
                  viewMode === 'list' ? 'bg-white text-[#102A43] shadow-xs' : 'text-[#5B6E84]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.6} />
                {t('common.listView')}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors ${
                  viewMode === 'map' ? 'bg-white text-[#102A43] shadow-xs' : 'text-[#5B6E84]'
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" strokeWidth={1.6} />
                {t('common.mapView')}
              </button>
            </div>
          </div>

          {showMoreFilters && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-[#EFF5FA]">
              <div>
                <label htmlFor="iftar-type" className="block text-xs text-[#5B6E84] mb-1">
                  {t('iftar.filterType')}
                </label>
                <select
                  id="iftar-type"
                  value={gatheringType}
                  onChange={(e) => setGatheringType(e.target.value as 'All' | GatheringType)}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3 py-2 text-xs text-[#172B4D]"
                >
                  {GATHERING_TYPES.map((gt) => (
                    <option key={gt} value={gt}>
                      {gt === 'All' ? t('common.all') : t(`gatheringTypes.${gt}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="iftar-date" className="block text-xs text-[#5B6E84] mb-1">
                  {t('iftar.filterDate')}
                </label>
                <select
                  id="iftar-date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3 py-2 text-xs text-[#172B4D]"
                >
                  {uniqueDates.map((d) => (
                    <option key={d} value={d}>
                      {d === 'All' ? t('common.all') : d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="iftar-distance" className="block text-xs text-[#5B6E84] mb-1">
                  {t('iftar.filterDistance')}
                </label>
                <select
                  id="iftar-distance"
                  value={maxDistance}
                  onChange={(e) => setMaxDistance(e.target.value)}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3 py-2 text-xs text-[#172B4D]"
                >
                  <option value="All">{t('common.all')}</option>
                  <option value="2">≤ 2 km</option>
                  <option value="4">≤ 4 km</option>
                  <option value="6">≤ 6 km</option>
                </select>
              </div>

              <div>
                <label htmlFor="iftar-seats" className="block text-xs text-[#5B6E84] mb-1">
                  {t('iftar.filterSeats')}
                </label>
                <select
                  id="iftar-seats"
                  value={minSeats}
                  onChange={(e) => setMinSeats(e.target.value)}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3 py-2 text-xs text-[#172B4D]"
                >
                  <option value="All">{t('common.all')}</option>
                  <option value="1">1+</option>
                  <option value="3">3+</option>
                  <option value="10">10+</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-[#5B6E84]">
          <span className="tabular-nums">
            {t('iftar.showingCount', { shown: filtered.length, total: gatherings.length })}
          </span>
          {(search || area !== 'All' || activeExtraCount > 0) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#1769AA] hover:text-[#102A43]"
            >
              {t('common.resetFilters')}
            </button>
          )}
        </div>

        <div className="mt-6">
          {filtered.length === 0 ? (
            <EmptyState
              title={t('iftar.emptyTitle')}
              description={t('iftar.emptyDesc')}
              actionLabel={t('common.resetFilters')}
              onAction={resetFilters}
            />
          ) : viewMode === 'map' ? (
            <div className="space-y-6">
              <LocationMap
                heightClass="h-[440px]"
                items={filtered.map((item) => ({
                  id: item.id,
                  title: item.title,
                  subtitle: t(`gatheringTypes.${item.gatheringType}`),
                  meta: `${item.area} • ${item.iftarTime}`,
                  coordinates: item.coordinates,
                  href: `/iftar/gatherings/${item.id}`,
                  accent: 'gold',
                }))}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((g) => (
                  <GatheringCard key={g.id} gathering={g} />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((g) => (
                <GatheringCard key={g.id} gathering={g} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
