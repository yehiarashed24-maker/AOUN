import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList } from 'lucide-react';
import { IMAGES } from '../../assets/images';
import { GatheringCard } from '../../components/cards/GatheringCard';
import { Button } from '../../components/common/Button';
import { SectionHeader } from '../../components/common/SectionHeader';
import { useAoun } from '../../hooks/useAoun';

export const IftarLandingPage: React.FC = () => {
  const { t } = useTranslation();
  const { gatherings } = useAoun();
  const upcomingGatherings = gatherings.filter((g) => g.availableSeats > 0).slice(0, 3);
  const steps = t('home.howIftarSteps', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;

  return (
    <div>
      {/* Hero */}
      <section className="aoun-navy-band text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="text-4xl sm:text-5xl text-white leading-[1.12]">
                {t('iftar.heroTitle')}
              </h1>
              <p className="text-base text-slate-300 leading-relaxed">{t('iftar.heroDesc')}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/iftar/gatherings">
                  <Button variant="gold" size="lg">
                    {t('iftar.ctaFind')}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                  </Button>
                </Link>
                <Link to="/iftar/host">
                  <Button
                    variant="outline"
                    size="lg"
                    className="bg-transparent text-white border-white/35 hover:bg-white/10"
                  >
                    {t('iftar.ctaHost')}
                  </Button>
                </Link>
              </div>
              <div className="pt-1">
                <Link
                  to="/iftar/requests"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#E8B65A] hover:underline"
                >
                  <ClipboardList className="h-4 w-4" strokeWidth={1.6} />
                  {t('iftar.manageRequests')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-white/15">
                <img
                  src={IMAGES.iftarTable}
                  alt={t('iftar.heroTitle')}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Inclusive Note + 3 Steps */}
      <section className="py-16 bg-[#F7FAFD]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            title={t('iftar.inclusiveTitle')}
            description={t('iftar.inclusiveBody')}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {steps.map((item, idx) => (
              <div key={item.title} className="rounded-xl border border-[#E2ECF5] bg-white p-6">
                <span className="font-display text-2xl text-[#8C6115] tabular-nums">0{idx + 1}</span>
                <h3 className="mt-3 text-base font-semibold text-[#102A43]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#5B6E84] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Gatherings */}
      <section className="py-16 bg-white border-t border-[#E5EEF6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeader
              title={t('iftar.upcomingTitle')}
              description={t('iftar.upcomingDesc')}
            />
            <Link to="/iftar/gatherings">
              <Button variant="outline" size="sm">
                {t('iftar.viewAll', { count: gatherings.length })}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingGatherings.map((gathering) => (
              <GatheringCard key={gathering.id} gathering={gathering} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
