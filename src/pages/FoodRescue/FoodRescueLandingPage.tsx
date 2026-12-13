import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, PackagePlus } from 'lucide-react';
import { IMAGES } from '../../assets/images';
import { DonationCard } from '../../components/cards/DonationCard';
import { Button } from '../../components/common/Button';
import { SectionHeader } from '../../components/common/SectionHeader';
import { useAoun } from '../../hooks/useAoun';

export const FoodRescueLandingPage: React.FC = () => {
  const { t } = useTranslation();
  const { donations } = useAoun();
  const featuredDonations = donations.filter((d) => d.status === 'available').slice(0, 3);
  const steps = t('home.howFoodSteps', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;

  return (
    <div>
      {/* Hero */}
      <section className="bg-white border-b border-[#E5EEF6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="text-4xl sm:text-5xl text-[#102A43] leading-[1.12]">
                {t('foodRescue.heroTitle')}
              </h1>
              <p className="text-base text-[#5B6E84] leading-relaxed">{t('foodRescue.heroDesc')}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/food-rescue/donations">
                  <Button variant="primary" size="lg">
                    {t('foodRescue.ctaBrowse')}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                  </Button>
                </Link>
                <Link to="/food-rescue/create">
                  <Button variant="outline" size="lg">
                    <PackagePlus className="h-4 w-4" strokeWidth={1.6} />
                    {t('foodRescue.ctaDonate')}
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#E2ECF5]">
                <img
                  src={IMAGES.foodRescueBoxes}
                  alt={t('foodRescue.heroTitle')}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple 3-Step Flow */}
      <section className="py-16 bg-[#F7FAFD]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title={t('foodRescue.howTitle')} />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {steps.map((item, idx) => (
              <div key={item.title} className="rounded-xl border border-[#E2ECF5] bg-white p-6">
                <span className="font-display text-2xl text-[#1769AA] tabular-nums">0{idx + 1}</span>
                <h3 className="mt-3 text-base font-semibold text-[#102A43]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#5B6E84] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Available Donations */}
      <section className="py-16 bg-white border-y border-[#E5EEF6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeader
              title={t('foodRescue.availableTitle')}
              description={t('foodRescue.availableDesc')}
            />
            <Link to="/food-rescue/donations">
              <Button variant="outline" size="sm">
                {t('foodRescue.viewAll', { count: donations.length })}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredDonations.map((donation) => (
              <DonationCard key={donation.id} donation={donation} />
            ))}
          </div>
        </div>
      </section>

      {/* Clean Dual CTAs */}
      <section className="py-16 bg-[#F7FAFD]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#E2ECF5] bg-white p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl text-[#102A43]">{t('foodRescue.donorCtaTitle')}</h3>
              <p className="mt-2.5 text-sm text-[#5B6E84] leading-relaxed">{t('foodRescue.donorCtaDesc')}</p>
            </div>
            <div className="mt-6">
              <Link to="/food-rescue/create">
                <Button variant="primary">
                  {t('foodRescue.ctaDonate')}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-[#102A43] bg-[#102A43] text-white p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl text-white">{t('foodRescue.charityCtaTitle')}</h3>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{t('foodRescue.charityCtaDesc')}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/auth/register?role=charity">
                <Button variant="gold">{t('foodRescue.charityCtaBtn')}</Button>
              </Link>
              <Link to="/auth/register?role=volunteer">
                <Button variant="outline" className="bg-transparent text-white border-white/30 hover:bg-white/10">
                  {t('home.ctaVolunteer')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
