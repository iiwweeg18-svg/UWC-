import { ArrowLeft, ArrowRight, Calendar, Clock, ExternalLink, GraduationCap } from 'lucide-react';
import { COLLEGES } from '../data/colleges';
import { NEWS_ITEMS } from '../data/content';
import { COUNTRIES } from '../data/countries';
import type { Lang, TabId } from '../types';
import { computeCycleCountdown, formatRelativeHours } from '../utils/uwcLogic';
import { SocialInstallBar } from './SocialInstallBar';

interface Props {
  lang: Lang;
  now: Date;
  checklistPercent: number;
  checklistDone: number;
  checklistTotal: number;
  onNavigate: (tab: TabId) => void;
  onOpenCollege: (collegeId: string) => void;
}

export function OverviewView({
  lang,
  now,
  checklistPercent,
  checklistDone,
  checklistTotal,
  onNavigate,
  onOpenCollege,
}: Props) {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const countdown = computeCycleCountdown(now);
  const featuredColleges = COLLEGES.filter((c) => ['adriatic', 'mahindra', 'pearson'].includes(c.id));
  const recentNews = NEWS_ITEMS.slice(0, 3);

  const formattedDate = new Intl.DateTimeFormat(isAr ? 'ar-LY' : 'en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(now);

  return (
    <div className="space-y-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-8 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] p-7 sm:p-10">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-teal-700 dark:text-teal-300">
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{formattedDate}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="tabular-nums">
                {isAr ? `دورة ${countdown.cohortLabel}` : `Cycle ${countdown.cohortLabel}`}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.18] tracking-tight text-slate-900 dark:text-slate-50">
              {isAr
                ? 'بوصلتك الشاملة للتقديم على كليات العالم المتحد (UWC)'
                : 'Your complete compass to United World Colleges'}
            </h1>

            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              {isAr
                ? 'تحقق من أهليتك في 199 دولة وإقليماً، قارن الكليات الـ18 جنباً إلى جنب، تابع آخر أخبار الدورة خلال 48 ساعة، وتدرّب على المقالات والمقابلات مع مرشد ذكي بالعربية والإنجليزية.'
                : 'Check your eligibility across 199 countries and territories, compare all 18 colleges side by side, follow 48-hour admissions updates, and sharpen your essays and interviews in Arabic or English.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('countries')}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 transition-colors whitespace-nowrap min-h-[44px]"
            >
              <span>{isAr ? 'تحقق من أهلية بلدك' : 'Check Country Eligibility'}</span>
              <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-teal-500/40 bg-teal-50/70 dark:bg-teal-950/40 px-4 py-3 text-sm font-semibold text-teal-800 dark:text-teal-200 hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors whitespace-nowrap min-h-[44px]"
            >
              <span>{isAr ? 'حاسبة المنح' : 'Scholarship Estimator'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('colleges')}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors whitespace-nowrap min-h-[44px]"
            >
              <span>{isAr ? 'استكشف الكليات الـ18' : 'Explore 18 Colleges'}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-slate-900 min-h-[280px] lg:min-h-full">
          <img
            src="/src/assets/images/hero_uwc_campus_1798188886336.jpg"
            alt={isAr ? 'حرم كلية ساحلية مطلة على المحيط الأطلسي عند الغروب' : 'Coastal sandstone college campus overlooking the Atlantic sea at golden hour'}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091124]/90 via-[#091124]/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? countdown.milestoneAr : countdown.milestoneEn}</span>
            </div>
            <p className="text-2xl font-bold tabular-nums">
              {isAr
                ? `${countdown.daysLeft} ${countdown.daysLeft >= 3 && countdown.daysLeft <= 10 ? 'أيام' : countdown.daysLeft === 1 ? 'يوم' : 'يوماً'} و ${countdown.hoursLeft} ${countdown.hoursLeft >= 3 && countdown.hoursLeft <= 10 ? 'ساعات' : 'ساعة'}`
                : `${countdown.daysLeft}d ${countdown.hoursLeft}h remaining`}
            </p>
            <p className="text-xs text-slate-300">
              {isAr
                ? 'كلية UWC أتلانتيك، ويلز — أولى كليات الحركة (1962)'
                : 'UWC Atlantic, Wales — founding campus (est. 1962)'}
            </p>
          </div>
        </div>
      </section>
      
      {/* Direct Install & Social Media Bar */}
      <SocialInstallBar lang={lang} />

      {/* Full-width 4-Column KPI Strip */}
      <section
        aria-label={isAr ? 'أرقام أساسية' : 'Key figures'}
        className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34]"
      >
        <div className="p-6 space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isAr ? 'الدول والأقاليم المشمولة' : 'Countries & Territories'}
          </p>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums">
            {COUNTRIES.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isAr ? 'تشمل ليبيا و22 دولة عربية' : 'Includes Libya & 22 Arab states'}
          </p>
        </div>

        <div className="p-6 space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isAr ? 'الكليات العالمية' : 'UWC Colleges Worldwide'}
          </p>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums">
            {COLLEGES.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isAr ? 'عبر 4 قارات مختلفة' : 'Spanning 4 continents'}
          </p>
        </div>

        <div className="p-6 space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isAr ? 'المنح المبنية على الحاجة' : 'Need-Based Scholarships'}
          </p>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums">
            100%
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isAr ? 'تصل إلى تغطية كاملة عبر اللجان' : 'Up to full tuition & boarding'}
          </p>
        </div>

        <div className="p-6 space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isAr ? 'تقدم قائمة الجاهزية' : 'Checklist Readiness'}
          </p>
          <p className="text-3xl font-extrabold text-teal-700 dark:text-teal-400 tabular-nums">
            {checklistPercent}%
          </p>
          <button
            type="button"
            onClick={() => onNavigate('checklist')}
            className="text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline"
          >
            {isAr
              ? `${checklistDone} من ${checklistTotal} مهام مكتملة`
              : `${checklistDone} of ${checklistTotal} tasks done`}
          </button>
        </div>
      </section>

      {/* Featured Campuses */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {isAr ? 'لمحة من الكليات العالمية' : 'Featured Campuses'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {isAr
                ? 'بيئات سكنية متنوعة تجمع طلاب البكالوريا الدولية من أكثر من 90 جنسية.'
                : 'Distinct residential campuses bringing IB Diploma scholars from 90+ nationalities together.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('colleges')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-300 hover:underline whitespace-nowrap shrink-0"
          >
            <span>{isAr ? 'عرض الكليات الـ18' : 'View all 18'}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredColleges.map((college) => (
            <button
              key={college.id}
              type="button"
              onClick={() => onOpenCollege(college.id)}
              className="group text-start flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] hover:border-teal-600/50 dark:hover:border-teal-400/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-800 relative">
                {college.image ? (
                  <img
                    src={college.image}
                    alt={isAr ? college.nameAr : college.nameEn}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <GraduationCap className="h-10 w-10 text-slate-400" />
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {isAr ? college.countryAr : college.countryEn} · {college.founded}
                </p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                  {isAr ? college.nameAr : college.nameEn}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                  {isAr ? college.settingAr : college.settingEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Latest Updates Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {isAr ? 'آخر التحديثات (48 ساعة)' : 'Latest 48h Updates'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="text-sm font-semibold text-teal-700 dark:text-teal-300 hover:underline whitespace-nowrap shrink-0"
            >
              {isAr ? 'كل الأخبار' : 'All updates'}
            </button>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34]">
            {recentNews.map((item) => (
              <article key={item.id} className="p-5 sm:p-6 space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{isAr ? item.sourceAr : item.sourceEn}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatRelativeHours(item.hoursAgo, lang)}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isAr ? item.summaryAr : item.summaryEn}
                </p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline pt-1"
                >
                  <span>{isAr ? 'المصدر الرسمي' : 'Official link'}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Fast Action Pathways */}
        <div className="lg:col-span-5 space-y-5">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {isAr ? 'ابدأ رحلتك الآن' : 'Start Preparing'}
            </h2>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34]">
            {[
              {
                tab: 'practice' as TabId,
                num: '01.',
                titleAr: 'محاكي المقالات والمقابلات',
                titleEn: 'Essay & Interview Simulator',
                descAr: 'تدرّب على أسئلة الاختيار الحقيقية مع عدّاد كلمات ومعايير تقييم فورية.',
                descEn: 'Practice real panel questions with live word count and self-check rubrics.',
              },
              {
                tab: 'mentor' as TabId,
                num: '02.',
                titleAr: 'المرشد الذكي (مباشر + مدمج)',
                titleEn: 'AI Mentor & Built-in Guide',
                descAr: 'احصل على إجابات فورية حول المنح، الأهلية، والاختيار بين الكليات الـ18.',
                descEn: 'Get practical guidance on scholarships, eligibility, and college fit.',
              },
              {
                tab: 'checklist' as TabId,
                num: '03.',
                titleAr: 'قائمة الجاهزية للتقديم',
                titleEn: 'Application Readiness Checklist',
                descAr: 'احفظ تقدمك تلقائياً وتابع مستنداتك وتوصياتك خطوة بخطوة.',
                descEn: 'Track documents, transcripts, and referee tasks locally with auto-save.',
              },
            ].map((step) => (
              <button
                key={step.tab}
                type="button"
                onClick={() => onNavigate(step.tab)}
                className="w-full text-start p-5 sm:p-6 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                    <span className="text-teal-700 dark:text-teal-400 tabular-nums me-2">{step.num}</span>{' '}
                    {isAr ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {isAr ? step.descAr : step.descEn}
                  </p>
                </div>
                <ArrowIcon className="h-4 w-4 shrink-0 mt-1 text-slate-400" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Creator Spotlight Banner */}
      <section className="rounded-2xl border border-teal-500/30 bg-gradient-to-r from-teal-50/70 via-white to-teal-50/50 dark:from-[#0F1C36] dark:via-[#111F3B] dark:to-[#0D182E] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-2 text-center md:text-start">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            {isAr ? 'مبادرة طلابية مستقلة' : 'Independent Student Initiative'}
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {isAr ? 'صُنعت المنصة بواسطة الطالب زناتي عبدالسلام' : 'Created by student Zanati Abdulsalam'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
            {isAr
              ? 'مبادرة تطوعية مستقلة تهدف لجعل التقديم على كليات العالم المتحد سهلاً وعادلاً ومفهوماً لكل طالب في جميع دول العالم الـ199.'
              : 'An independent student initiative engineered to make applying to United World Colleges transparent, fair, and accessible for scholars from all 199 countries.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-teal-600 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <span>{isAr ? 'اقرأ نبذة عني وعن المنصة' : 'About the Creator & Platform'}</span>
          <ArrowIcon className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
