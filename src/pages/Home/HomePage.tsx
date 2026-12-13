import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MapPin, X } from 'lucide-react';
import { IMAGES } from '../../assets/images';
import { AnimatedCounter } from '../../components/common/AnimatedCounter';
import { Button } from '../../components/common/Button';
import { SectionHeader } from '../../components/common/SectionHeader';
import { localizeStory } from '../../data/localizedData';
import { DEMO_HEADLINE_STATS, FEATURED_STORIES } from '../../data/mockImpact';
import { useAoun } from '../../hooks/useAoun';
import type { FeaturedStory } from '../../types';

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useAoun();
  const [howTab, setHowTab] = useState<'food' | 'iftar'>('food');
  const [activeStory, setActiveStory] = useState<FeaturedStory | null>(null);

  const stories = useMemo(
    () => FEATURED_STORIES.map((s) => localizeStory(s, language)),
    [language]
  );

  const init1Points = t('home.init1Points', { returnObjects: true }) as string[];
  const init2Points = t('home.init2Points', { returnObjects: true }) as string[];
  const foodSteps = t('home.howFoodSteps', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;
  const iftarSteps = t('home.howIftarSteps', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;

  const activeSteps = howTab === 'food' ? foodSteps : iftarSteps;

  return (
    <div>
      {/* 1. CALM HERO */}
      <section className="bg-white border-b border-[#E5EEF6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <h1 className="text-4xl sm:text-5xl text-[#102A43] leading-[1.12] tracking-[-0.02em]">
                {t('home.heroTitle')}
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#5B6E84] max-w-lg">
                {t('home.heroDesc')}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a href="#initiatives">
                  <Button variant="primary" size="lg">
                    {t('home.heroCtaPrimary')}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                  </Button>
                </a>
                <Link to="/auth/register">
                  <Button variant="outline" size="lg">
                    {t('home.heroCtaSecondary')}
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 flex items-center justify-center"
            >
              <img
                src={IMAGES.logoFull}
                alt="AOUN عَوْن - No One Alone. No Goodness Wasted."
                className="w-full max-w-[340px] sm:max-w-[400px] h-auto object-contain"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TWO INDEPENDENT INITIATIVES — Side-by-side so everything is clear at one glance */}
      <section id="initiatives" className="py-16 lg:py-24 bg-[#F7FAFD]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title={t('home.initiativesTitle')}
            description={t('home.initiativesDesc')}
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Initiative 1: Food Rescue */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-[#E2ECF5] bg-white">
              <div className="aspect-[16/10] overflow-hidden bg-[#EAF4FC]">
                <img
                  src={IMAGES.foodRescueBoxes}
                  alt={t('home.init1Title')}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <p className="text-xs font-medium text-[#1769AA]">{t('home.init1Tag')}</p>
                <h3 className="font-display mt-2 text-2xl sm:text-[28px] text-[#102A43] leading-snug">
                  {t('home.init1Title')}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#5B6E84] leading-relaxed">
                  {t('home.init1Desc')}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#EFF5FA] pt-5 flex-1">
                  {init1Points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-sm text-[#172B4D]">
                      <Check className="h-4 w-4 text-[#1769AA] shrink-0" strokeWidth={2} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link to="/food-rescue">
                    <Button variant="primary">
                      {t('home.init1Cta')}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Initiative 2: Don't Iftar Alone */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-[#E2ECF5] bg-white">
              <div className="aspect-[16/10] overflow-hidden bg-[#102A43]">
                <img
                  src={IMAGES.iftarTable}
                  alt={t('home.init2Title')}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <p className="text-xs font-medium text-[#8C6115]">{t('home.init2Tag')}</p>
                <h3 className="font-display mt-2 text-2xl sm:text-[28px] text-[#102A43] leading-snug">
                  {t('home.init2Title')}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#5B6E84] leading-relaxed">
                  {t('home.init2Desc')}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#EFF5FA] pt-5 flex-1">
                  {init2Points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-sm text-[#172B4D]">
                      <Check className="h-4 w-4 text-[#E8B65A] shrink-0" strokeWidth={2} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link to="/iftar">
                    <Button variant="navy">
                      {t('home.init2Cta')}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION — Quiet, breathable 2-idea band */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#E5EEF6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl text-[#102A43]">{t('home.missionTitle')}</h2>
            <p className="mt-3 text-base text-[#5B6E84] leading-relaxed">
              {t('home.missionIntro')}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-t border-[#1769AA] pt-5">
              <h3 className="text-base font-semibold text-[#102A43]">
                {t('home.missionIdea1Title')}
              </h3>
              <p className="mt-2 text-sm text-[#5B6E84] leading-relaxed">
                {t('home.missionIdea1Body')}
              </p>
            </div>

            <div className="border-t border-[#E8B65A] pt-5">
              <h3 className="text-base font-semibold text-[#102A43]">
                {t('home.missionIdea2Title')}
              </h3>
              <p className="mt-2 text-sm text-[#5B6E84] leading-relaxed">
                {t('home.missionIdea2Body')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW AOUN WORKS — Calm tabbed 3-step view (zero visual overload) */}
      <section className="py-16 lg:py-22 bg-[#F7FAFD]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeader title={t('home.howTitle')} description={t('home.howDesc')} />

            <div className="inline-flex rounded-lg border border-[#DCE7F2] bg-white p-1 self-start">
              <button
                type="button"
                onClick={() => setHowTab('food')}
                className={`rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                  howTab === 'food'
                    ? 'bg-[#1769AA] text-white'
                    : 'text-[#5B6E84] hover:text-[#102A43]'
                }`}
              >
                {t('nav.foodRescue')}
              </button>
              <button
                type="button"
                onClick={() => setHowTab('iftar')}
                className={`rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                  howTab === 'iftar'
                    ? 'bg-[#102A43] text-white'
                    : 'text-[#5B6E84] hover:text-[#102A43]'
                }`}
              >
                {t('nav.iftar')}
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {activeSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-xl border border-[#E2ECF5] bg-white p-6"
              >
                <span className="font-display text-2xl text-[#1769AA] tabular-nums">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[#102A43]">{step.title}</h3>
                <p className="mt-2 text-sm text-[#5B6E84] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. IMPACT NUMBERS — Clean calm strip */}
      <section className="aoun-navy-band py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: t('home.statMeals'), value: DEMO_HEADLINE_STATS.mealsRescued, suffix: '+' },
              { label: t('home.statDonations'), value: DEMO_HEADLINE_STATS.foodDonations, suffix: '' },
              { label: t('home.statVolunteers'), value: DEMO_HEADLINE_STATS.activeVolunteers, suffix: '+' },
              { label: t('home.statIftars'), value: DEMO_HEADLINE_STATS.sharedIftars, suffix: '' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl sm:text-4xl text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-sm text-[#E8B65A]">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-slate-400">{t('home.impactNote')}</p>
            <Link
              to="/impact"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8B65A] hover:underline shrink-0"
            >
              {t('home.impactLink')}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FEATURED STORIES — Quiet 3-column list */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title={t('home.storiesTitle')} />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {stories.map((story) => (
              <article key={story.id} className="flex flex-col border-t border-[#E5EEF6] pt-5">
                <p className="text-xs text-[#5B6E84] flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#1769AA]" strokeWidth={1.5} />
                  <span>{story.location}</span>
                </p>
                <h3 className="mt-2.5 text-base font-semibold text-[#102A43] leading-snug">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm text-[#5B6E84] leading-relaxed flex-1 line-clamp-3">
                  {story.excerpt}
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveStory(story)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1769AA] hover:text-[#102A43]"
                  >
                    {t('home.storyRead')}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SIMPLE CTA */}
      <section className="py-16 bg-[#F2F8FD] border-t border-[#E5EEF6]">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl text-[#102A43] leading-tight">
            {t('home.ctaTitle')}
          </h2>
          <p className="mt-3 text-base text-[#5B6E84] leading-relaxed">{t('home.ctaDesc')}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link to="/auth/register?role=volunteer">
              <Button variant="primary" size="lg">
                {t('home.ctaVolunteer')}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.6} />
              </Button>
            </Link>
            <Link to="/food-rescue/create">
              <Button variant="outline" size="lg">
                {t('home.ctaContribute')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Story Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-xl bg-white border border-[#DCE7F2] shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFF5FA]">
              <span className="text-xs font-medium text-[#1769AA]">{activeStory.location}</span>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="rounded p-1 text-[#5B6E84] hover:bg-[#EAF4FC]"
                aria-label={t('common.close')}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="font-display text-2xl text-[#102A43] leading-snug">
                {activeStory.title}
              </h3>
              <p className="text-sm sm:text-base text-[#172B4D] leading-relaxed">
                {activeStory.excerpt}
              </p>
              <div className="pt-4 border-t border-[#EFF5FA] flex items-center justify-between">
                <Link
                  to={activeStory.initiative === 'Food Rescue' ? '/food-rescue' : '/iftar'}
                  onClick={() => setActiveStory(null)}
                >
                  <Button variant="primary" size="sm">
                    {activeStory.initiative === 'Food Rescue'
                      ? t('home.init1Cta')
                      : t('home.init2Cta')}
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={() => setActiveStory(null)}>
                  {t('common.close')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
