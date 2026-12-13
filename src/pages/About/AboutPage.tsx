import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { SectionHeader } from '../../components/common/SectionHeader';

export const AboutPage: React.FC = () => {
  const { t } = useTranslation();
  const values = t('about.values', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;
  const foodRules = t('about.foodRules', { returnObjects: true }) as string[];
  const iftarRules = t('about.iftarRules', { returnObjects: true }) as string[];

  return (
    <div>
      {/* Header */}
      <section className="aoun-navy-band text-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl text-white leading-[1.12] tracking-[-0.02em]">
              {t('about.title')}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {t('about.intro')}
            </p>
          </div>
        </div>
      </section>

      {/* Story — Clean editorial columns (zero AI photo) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#DCE7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <SectionHeader title={t('about.storyTitle')} />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm sm:text-base text-[#172B4D] leading-relaxed">
                {t('about.storyP1')}
              </p>
              <p className="text-sm sm:text-base text-[#5B6E84] leading-relaxed">
                {t('about.storyP2')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-[#F7FAFD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="border-t border-[#1769AA] pt-6">
              <h2 className="text-2xl sm:text-3xl text-[#102A43]">{t('about.missionTitle')}</h2>
              <p className="mt-3 text-sm sm:text-base text-[#5B6E84] leading-relaxed">
                {t('about.missionBody')}
              </p>
            </div>
            <div className="border-t border-[#E8B65A] pt-6">
              <h2 className="text-2xl sm:text-3xl text-[#102A43]">{t('about.visionTitle')}</h2>
              <p className="mt-3 text-sm sm:text-base text-[#5B6E84] leading-relaxed">
                {t('about.visionBody')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white border-y border-[#DCE7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title={t('about.valuesTitle')} />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <div key={val.title} className="border-t border-[#DCE7F2] pt-5">
                <span className="text-xs font-medium text-[#1769AA] tabular-nums">0{idx + 1}</span>
                <h3 className="mt-2 text-base font-semibold text-[#102A43]">{val.title}</h3>
                <p className="mt-2 text-sm text-[#5B6E84] leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guidelines */}
      <section className="py-16 lg:py-20 bg-[#F7FAFD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title={t('about.guidelinesTitle')}
            description={t('about.guidelinesDesc')}
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-xl border border-[#DCE7F2] bg-white p-7">
              <h3 className="text-xl font-semibold text-[#102A43] pb-3 border-b border-[#EAF4FC]">
                {t('about.foodRulesTitle')}
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-[#5B6E84]">
                {foodRules.map((rule, i) => (
                  <li key={rule} className="flex gap-3">
                    <span className="font-semibold text-[#1769AA] tabular-nums">{i + 1}.</span>
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-[#DCE7F2] bg-white p-7">
              <h3 className="text-xl font-semibold text-[#102A43] pb-3 border-b border-[#EAF4FC]">
                {t('about.iftarRulesTitle')}
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-[#5B6E84]">
                {iftarRules.map((rule, i) => (
                  <li key={rule} className="flex gap-3">
                    <span className="font-semibold text-[#8C6115] tabular-nums">{i + 1}.</span>
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-[#DCE7F2] bg-white p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-[#102A43]">{t('about.readyTitle')}</h3>
              <p className="text-sm text-[#5B6E84] mt-1">{t('about.readyDesc')}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/food-rescue">
                <Button variant="primary" size="sm">
                  {t('nav.foodRescue')}
                </Button>
              </Link>
              <Link to="/iftar">
                <Button variant="navy" size="sm">
                  {t('nav.iftar')}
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
