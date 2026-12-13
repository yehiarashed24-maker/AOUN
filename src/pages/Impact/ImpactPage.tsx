import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight } from 'lucide-react';
import {
  CommunityRolesChart,
  FoodRescuedTrendChart,
  IftarEngagementChart,
} from '../../components/charts/ImpactCharts';
import { AnimatedCounter } from '../../components/common/AnimatedCounter';
import { Button } from '../../components/common/Button';
import { DEMO_HEADLINE_STATS, DONATION_CATEGORY_BREAKDOWN } from '../../data/mockImpact';
import { useAoun } from '../../hooks/useAoun';
import { formatNumber } from '../../utils/formatters';

export const ImpactPage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useAoun();

  const maxCategoryCount = Math.max(...DONATION_CATEGORY_BREAKDOWN.map((c) => c.count));

  const categoryLabel = (cat: string) => {
    if (cat === 'Packaged Goods') return t('categories.Packaged & Dry Goods');
    return t(`categories.${cat}`, { defaultValue: cat });
  };

  return (
    <div>
      {/* Header */}
      <section className="aoun-navy-band text-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl text-white leading-tight">{t('impact.title')}</h1>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">{t('impact.desc')}</p>
            </div>
            <div className="rounded-lg border border-white/15 bg-[#1B3B5A] px-4 py-3 text-xs text-slate-200 max-w-md flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 text-[#E8B65A] shrink-0 mt-0.5" strokeWidth={1.6} />
              <span>{t('impact.demoNotice')}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F7FAFD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Compact 4-stat horizontal ledger (unslop: numbers with quiet labels, no icons/sparklines) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-[#DCE7F2] bg-white divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-[#DCE7F2]">
            {[
              { label: t('home.statMeals'), value: DEMO_HEADLINE_STATS.mealsRescued, sub: t('nav.foodRescue') },
              { label: t('home.statDonations'), value: DEMO_HEADLINE_STATS.foodDonations, sub: t('nav.foodRescue') },
              { label: t('home.statVolunteers'), value: DEMO_HEADLINE_STATS.activeVolunteers, sub: t('common.sampleDataBadge') },
              { label: t('home.statIftars'), value: DEMO_HEADLINE_STATS.sharedIftars, sub: t('nav.iftar') },
            ].map((item) => (
              <div key={item.label} className="p-6">
                <p className="text-xs text-[#5B6E84]">{item.sub}</p>
                <p className="mt-2 font-display text-3xl sm:text-4xl text-[#102A43]">
                  <AnimatedCounter value={item.value} />
                </p>
                <p className="mt-1 text-sm font-medium text-[#172B4D]">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Asymmetric Row 1: Wide primary chart (8 cols) + Ranked Category Bar List (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 rounded-xl border border-[#DCE7F2] bg-white p-6">
              <div className="mb-5">
                <h2 className="text-xl text-[#102A43]">{t('impact.trendTitle')}</h2>
                <p className="text-xs text-[#5B6E84] mt-1">{t('impact.trendSub')}</p>
              </div>
              <FoodRescuedTrendChart />
            </div>

            <div className="lg:col-span-4 rounded-xl border border-[#DCE7F2] bg-white p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-xl text-[#102A43]">{t('impact.catTitle')}</h2>
                <p className="text-xs text-[#5B6E84] mt-1">{t('impact.catSub')}</p>

                <ul className="mt-6 space-y-4">
                  {DONATION_CATEGORY_BREAKDOWN.map((item) => {
                    const pct = Math.round((item.count / maxCategoryCount) * 100);
                    return (
                      <li key={item.category} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#102A43]">
                            {categoryLabel(item.category)}
                          </span>
                          <span className="text-[#5B6E84] tabular-nums">
                            {formatNumber(item.count, language)}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#EAF4FC] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#1769AA]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <p className="mt-6 text-[11px] text-[#5B6E84] border-t border-[#EAF4FC] pt-3">
                {t('common.sampleDataBadge')}
              </p>
            </div>
          </div>

          {/* Asymmetric Row 2: Iftar Weekly Comparison (7 cols) + Role Mix (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-xl border border-[#DCE7F2] bg-white p-6">
              <div className="mb-5">
                <h2 className="text-xl text-[#102A43]">{t('impact.iftarTitle')}</h2>
                <p className="text-xs text-[#5B6E84] mt-1">{t('impact.iftarSub')}</p>
              </div>
              <IftarEngagementChart />
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#DCE7F2] bg-white p-6">
              <div className="mb-4">
                <h2 className="text-xl text-[#102A43]">{t('impact.rolesTitle')}</h2>
                <p className="text-xs text-[#5B6E84] mt-1">{t('impact.rolesSub')}</p>
              </div>
              <CommunityRolesChart />
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-xl border border-[#DCE7F2] bg-white p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-[#102A43]">{t('impact.ctaTitle')}</h3>
              <p className="text-sm text-[#5B6E84] mt-1">{t('impact.ctaDesc')}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/food-rescue/create">
                <Button variant="primary">{t('foodRescue.ctaDonate')}</Button>
              </Link>
              <Link to="/iftar/host">
                <Button variant="navy">
                  {t('iftar.ctaHost')}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
