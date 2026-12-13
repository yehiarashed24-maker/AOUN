import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { LayoutGrid, Map as MapIcon, PackagePlus, Search, SlidersHorizontal } from 'lucide-react';
import { DonationCard } from '../../components/cards/DonationCard';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { LocationMap } from '../../components/common/LocationMap';
import { useAoun } from '../../hooks/useAoun';
import type { DonationStatus, FoodCategory } from '../../types';

const CATEGORIES: Array<'All' | FoodCategory> = [
  'All',
  'Prepared Meals',
  'Bakery & Bread',
  'Fresh Produce',
  'Catering Trays',
  'Packaged & Dry Goods',
  'Dairy & Beverages',
];

export const DonationsListPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, donations } = useAoun();
  const [search, setSearch] = useState('');
  const [area, setArea] = useState('All');
  const [category, setCategory] = useState<'All' | FoodCategory>('All');
  const [pickupSlot, setPickupSlot] = useState('All');
  const [maxDistance, setMaxDistance] = useState('All');
  const [availability, setAvailability] = useState<'All' | DonationStatus>('All');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const uniqueAreas = useMemo(
    () => ['All', ...Array.from(new Set(donations.map((d) => d.area)))],
    [donations]
  );

  const filtered = useMemo(() => {
    return donations.filter((item) => {
      const q = search.trim().toLowerCase();
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.donorName.toLowerCase().includes(q) &&
        !item.area.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (area !== 'All' && item.area !== area) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (pickupSlot !== 'All' && item.pickupSlot !== pickupSlot) return false;
      if (maxDistance !== 'All' && item.distanceKm > Number(maxDistance)) return false;
      if (availability !== 'All' && item.status !== availability) return false;
      return true;
    });
  }, [donations, search, area, category, pickupSlot, maxDistance, availability]);

  const activeExtraCount = [
    category !== 'All',
    pickupSlot !== 'All',
    maxDistance !== 'All',
    availability !== 'All',
  ].filter(Boolean).length;

  const resetFilters = () => {
    setSearch('');
    setArea('All');
    setCategory('All');
    setPickupSlot('All');
    setMaxDistance('All');
    setAvailability('All');
  };

  return (
    <div className="bg-[#F7FAFD] min-h-screen">
      <section className="bg-white border-b border-[#E5EEF6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl text-[#102A43] leading-tight">
                {t('foodRescue.listTitle')}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#5B6E84] max-w-xl">
                {t('foodRescue.listDesc')}
              </p>
            </div>
            <Link to="/food-rescue/create" className="shrink-0">
              <Button variant="primary">
                <PackagePlus className="h-4 w-4" strokeWidth={1.6} />
                {t('foodRescue.ctaDonate')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Clean single-row toolbar */}
        <div className="rounded-xl border border-[#E2ECF5] bg-white p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
            <div className="relative flex-1">
              <Search
                className="h-4 w-4 text-[#5B6E84] absolute start-3.5 top-1/2 -translate-y-1/2"
                strokeWidth={1.6}
              />
              <input
                id="donations-search"
                name="search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('foodRescue.searchPlaceholder')}
                aria-label={t('foodRescue.searchPlaceholder')}
                className="w-full h-10 rounded-lg border border-[#CBDCEB] bg-[#F7FAFD] ps-10 pe-4 text-sm text-[#172B4D] placeholder:text-[#5B6E84] focus:bg-white focus:border-[#1769AA] focus:outline-none"
              />
            </div>

            <select
              id="donations-area"
              name="area"
              aria-label={t('foodRescue.filterArea')}
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="h-10 rounded-lg border border-[#CBDCEB] bg-white px-3.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:outline-none md:w-44"
            >
              {uniqueAreas.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? `${t('foodRescue.filterArea')}: ${t('common.all')}` : item}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowMoreFilters((prev) => !prev)}
              className={`h-10 inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                showMoreFilters || activeExtraCount > 0
                  ? 'border-[#1769AA] bg-[#EAF4FC] text-[#1769AA]'
                  : 'border-[#CBDCEB] bg-white text-[#172B4D] hover:bg-[#F7FAFD]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{language === 'ar' ? 'تصفية إضافية' : 'Filters'}</span>
              {activeExtraCount > 0 && (
                <span className="rounded-full bg-[#1769AA] text-white px-1.5 py-0.5 text-[10px] tabular-nums">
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
                <label htmlFor="filter-category" className="block text-xs text-[#5B6E84] mb-1">
                  {t('foodRescue.filterCategory')}
                </label>
                <select
                  id="filter-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as 'All' | FoodCategory)}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3 py-2 text-xs text-[#172B4D]"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? t('common.all') : t(`categories.${cat}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-slot" className="block text-xs text-[#5B6E84] mb-1">
                  {t('foodRescue.filterSlot')}
                </label>
                <select
                  id="filter-slot"
                  value={pickupSlot}
                  onChange={(e) => setPickupSlot(e.target.value)}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3 py-2 text-xs text-[#172B4D]"
                >
                  <option value="All">{t('common.all')}</option>
                  {(['Morning', 'Afternoon', 'Evening', 'Late Night'] as const).map((slot) => (
                    <option key={slot} value={slot}>
                      {t(`slots.${slot}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-distance" className="block text-xs text-[#5B6E84] mb-1">
                  {t('foodRescue.filterDistance')}
                </label>
                <select
                  id="filter-distance"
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
                <label htmlFor="filter-status" className="block text-xs text-[#5B6E84] mb-1">
                  {t('foodRescue.filterStatus')}
                </label>
                <select
                  id="filter-status"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value as 'All' | DonationStatus)}
                  className="w-full rounded-lg border border-[#CBDCEB] bg-white px-3 py-2 text-xs text-[#172B4D]"
                >
                  <option value="All">{t('common.all')}</option>
                  <option value="available">{t('status.available')}</option>
                  <option value="reserved">{t('status.reserved')}</option>
                  <option value="picked_up">{t('status.picked_up')}</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-[#5B6E84]">
          <span className="tabular-nums">
            {t('foodRescue.showingCount', { shown: filtered.length, total: donations.length })}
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
              title={t('foodRescue.emptyTitle')}
              description={t('foodRescue.emptyDesc')}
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
                  subtitle: `${t(`categories.${item.category}`)} • ${item.donorName}`,
                  meta: `${item.area} • ${item.pickupWindow}`,
                  coordinates: item.coordinates,
                  href: `/food-rescue/donations/${item.id}`,
                  accent: 'blue',
                }))}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((donation) => (
                  <DonationCard key={donation.id} donation={donation} />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((donation) => (
                <DonationCard key={donation.id} donation={donation} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
