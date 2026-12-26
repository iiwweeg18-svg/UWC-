import { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  Compass,
  Copy,
  Globe,
  GraduationCap,
  Heart,
  Info,
  Layers,
  MessageSquare,
  Share2,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { Lang } from '../types';

interface Props {
  lang: Lang;
  onNavigateTab?: (tab: 'countries' | 'colleges' | 'calculator' | 'practice') => void;
}

export function AboutView({ lang, onNavigateTab }: Props) {
  const t = TRANSLATIONS[lang].about;
  const isAr = lang === 'ar';
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'UWC Compass',
          text: t.subtitle,
          url,
        });
        return;
      } catch {
        // Fall back to clipboard if dismissed or unsupported
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Hero Header */}
      <div className="text-center space-y-4 pt-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-50/80 dark:bg-teal-950/40 px-4 py-1.5 text-xs font-semibold text-teal-800 dark:text-teal-300">
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>{t.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          {t.title}
        </h1>
        <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      {/* Creator Spotlight Card */}
      <section
        aria-labelledby="creator-heading"
        className="relative overflow-hidden rounded-2xl border border-teal-200/80 dark:border-teal-900/50 bg-gradient-to-br from-white via-teal-50/30 to-white dark:from-[#0F1C36] dark:via-[#10223D] dark:to-[#0B1528] p-6 sm:p-8 lg:p-10 shadow-sm"
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
          {/* Avatar / Monogram Badge */}
          <div className="relative shrink-0">
            <div className="flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-2xl bg-gradient-to-tr from-teal-700 via-teal-600 to-cyan-500 text-white shadow-lg shadow-teal-700/20 ring-4 ring-white dark:ring-[#0F1C36]">
              <span className="text-2xl sm:text-3xl font-black tracking-wider">ZA</span>
            </div>
            <div className="absolute -bottom-2 -end-2 flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white shadow ring-2 ring-white dark:ring-[#0F1C36]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>

          {/* Bio text */}
          <div className="space-y-4 text-center md:text-start flex-1">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {t.creatorTitle}
              </span>
              <h2
                id="creator-heading"
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100"
              >
                {t.creatorName}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {t.creatorBio}
            </p>

            {/* Quick Share action button */}
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-teal-600 transition-colors min-h-[42px]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{isAr ? 'تم نسخ الرابط بنجاح!' : 'Link copied to clipboard!'}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>{isAr ? 'مشاركة رابط المنصة مع زملائك' : 'Share platform link'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Banner */}
      <section
        aria-labelledby="mission-heading"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D182E] p-6 sm:p-8 space-y-3"
      >
        <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
          <Heart className="h-5 w-5 fill-teal-600/20" aria-hidden="true" />
          <h2 id="mission-heading" className="text-xl font-bold text-slate-900 dark:text-slate-100">
            {t.missionTitle}
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.missionDesc}
        </p>
      </section>

      {/* 3 Core Pillars */}
      <section aria-labelledby="pillars-heading" className="space-y-4">
        <h2 id="pillars-heading" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
          {t.featuresTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Pillar 1 */}
          <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D182E] p-6 space-y-3 shadow-xs hover:border-teal-500/40 transition-colors">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300">
              <Globe className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t.feature1Title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
              {t.feature1Desc}
            </p>
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab('countries')}
                className="mt-2 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1 self-start"
              >
                <span>{isAr ? 'عرض دليل الدول ←' : 'Browse countries →'}</span>
              </button>
            )}
          </div>

          {/* Pillar 2 */}
          <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D182E] p-6 space-y-3 shadow-xs hover:border-teal-500/40 transition-colors">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t.feature2Title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
              {t.feature2Desc}
            </p>
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab('colleges')}
                className="mt-2 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1 self-start"
              >
                <span>{isAr ? 'استكشاف الكليات الـ18 ←' : 'Explore colleges →'}</span>
              </button>
            )}
          </div>

          {/* Pillar 3 */}
          <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D182E] p-6 space-y-3 shadow-xs hover:border-teal-500/40 transition-colors">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t.feature3Title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
              {t.feature3Desc}
            </p>
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab('calculator')}
                className="mt-2 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1 self-start"
              >
                <span>{isAr ? 'حاسبة المنح ←' : 'Scholarship calculator →'}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Independent Platform Disclaimer */}
      <section
        aria-labelledby="disclaimer-heading"
        className="rounded-xl border border-slate-300/80 dark:border-slate-800 bg-slate-50 dark:bg-[#081020] p-5 text-xs text-slate-600 dark:text-slate-400 space-y-1.5"
      >
        <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-300">
          <Info className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <h3 id="disclaimer-heading">{t.disclaimerTitle}</h3>
        </div>
        <p className="leading-relaxed">{t.disclaimerDesc}</p>
      </section>
    </div>
  );
}
