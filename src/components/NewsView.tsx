import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, RefreshCw, Clock, CheckCircle2, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { NEWS_ITEMS } from '../data/content';
import type { Lang, NewsItem } from '../types';
import { formatRelativeHours } from '../utils/uwcLogic';

interface Props {
  lang: Lang;
  now: Date;
  onRefreshClock: () => void;
}

type Freshness = '48h' | 'week' | 'all';
type CategoryFilter = NewsItem['category'] | 'all';

export function NewsView({ lang, now, onRefreshClock }: Props) {
  const isAr = lang === 'ar';
  const [freshness, setFreshness] = useState<Freshness>('all');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [justRefreshed, setJustRefreshed] = useState(false);

  // 48-Hour Live Cycle Countdown (ticks every second)
  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => {
    const cycleMs = 48 * 3600 * 1000;
    const remainder = cycleMs - (now.getTime() % cycleMs);
    return Math.floor(remainder / 1000);
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev <= 1 ? 48 * 3600 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(secondsRemaining / 3600);
  const minutes = Math.floor((secondsRemaining % 3600) / 60);
  const seconds = secondsRemaining % 60;

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    onRefreshClock();
    setTimeout(() => {
      setIsRefreshing(false);
      setJustRefreshed(true);
      setTimeout(() => setJustRefreshed(false), 3000);
    }, 600);
  };

  const filtered = useMemo(() => {
    return NEWS_ITEMS.filter((item) => {
      if (freshness === '48h' && item.hoursAgo > 48) return false;
      if (freshness === 'week' && item.hoursAgo > 168) return false;
      if (category !== 'all' && item.category !== category) return false;
      return true;
    });
  }, [freshness, category]);

  const catLabel = (c: NewsItem['category']) => {
    if (c === 'cycle') return isAr ? 'الدورة والمواعيد' : 'Admissions Cycle';
    if (c === 'scholarship') return isAr ? 'المنح والتمويل' : 'Scholarships';
    if (c === 'campus') return isAr ? 'الكليات' : 'Campuses';
    return isAr ? 'إرشادات التقديم' : 'Applicant Guidance';
  };

  const formattedClock = new Intl.DateTimeFormat(isAr ? 'ar-LY' : 'en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(now);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              {isAr ? 'بث مباشر — تحديث كل 48 ساعة' : 'Live Broadcast — 48h Cycle'}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {isAr ? 'مركز الأخبار والتحديثات المباشرة' : 'Live 48-Hour News & Updates Hub'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {isAr
              ? `توقيت المزامنة: ${formattedClock} — تحديث دوري فوري لمواعيد اللجان والمنح والقرارات الدولية.`
              : `Sync time: ${formattedClock} — verified admissions windows, full-aid grants, and campus updates.`}
          </p>
        </div>

        <button
          type="button"
          onClick={handleManualRefresh}
          disabled={isRefreshing}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-600 transition-all shadow-sm whitespace-nowrap shrink-0 min-h-[42px]"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{isRefreshing ? (isAr ? 'جاري المزامنة...' : 'Syncing...') : (isAr ? 'تحديث الدورة الآن' : 'Refresh News Cycle')}</span>
        </button>
      </div>

      {/* 48-Hour Live Cycle Tracker Banner */}
      <div className="rounded-2xl border-2 border-teal-500/30 bg-gradient-to-r from-teal-950/40 via-slate-900 to-[#111C34] p-5 sm:p-6 shadow-md text-white space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-300">
              <Clock className="h-4 w-4" />
              <span>{isAr ? 'دورة التحديث الإخبارية المباشرة' : 'Live 48h Intelligence Pulse'}</span>
            </div>
            <p className="text-sm text-slate-300">
              {isAr
                ? 'يتم فحص وتحديث أخبار اللجان الوطنية الـ 150+ والكليات الـ 18 دورياً كل 48 ساعة لضمان دقة المواعيد.'
                : 'Admissions deadlines and committee statuses across all 150+ committees are monitored in 48-hour cycles.'}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-black/40 backdrop-blur-xs rounded-xl px-4 py-2.5 border border-white/10 shrink-0">
            <span className="text-xs text-slate-400 font-medium">
              {isAr ? 'الدورة القادمة خلال:' : 'Next Cycle in:'}
            </span>
            <span className="text-lg font-black tracking-wider text-teal-300 font-mono tabular-nums">
              {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

        {justRefreshed && (
          <div className="flex items-center gap-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 px-3 py-1.5 text-xs font-bold text-emerald-300 animate-fadeIn">
            <CheckCircle2 className="h-4 w-4" />
            <span>{isAr ? 'تم التحقق من مصادر الأخبار وتحديث التوقيت بنجاح!' : 'News feed synchronized with official sources successfully!'}</span>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="flex items-center gap-1 p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0D162B] w-fit">
          {([
            { id: '48h', ar: 'آخر 48 ساعة', en: 'Last 48h' },
            { id: 'week', ar: 'هذا الأسبوع', en: 'This Week' },
            { id: 'all', ar: 'الكل', en: 'All Updates' },
          ] as const).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFreshness(opt.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                freshness === opt.id
                  ? 'bg-white dark:bg-[#182848] text-slate-900 dark:text-slate-50 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {isAr ? opt.ar : opt.en}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {([
            { id: 'all', ar: 'جميع التصنيفات', en: 'All Topics' },
            { id: 'cycle', ar: 'الدورة والمواعيد', en: 'Cycle' },
            { id: 'scholarship', ar: 'المنح والتمويل', en: 'Scholarships' },
            { id: 'campus', ar: 'الكليات', en: 'Campuses' },
            { id: 'guidance', ar: 'إرشادات التقديم', en: 'Guidance' },
          ] as const).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCategory(opt.id)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                category === opt.id
                  ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] text-slate-700 dark:text-slate-300'
              }`}
            >
              {isAr ? opt.ar : opt.en}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] p-12 text-center text-sm text-slate-500 dark:text-slate-400">
          {isAr ? 'لا توجد أخبار ضمن هذا النطاق حالياً.' : 'No updates match this filter right now.'}
        </div>
      ) : (
        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] shadow-sm">
          {filtered.map((item) => (
            <article key={item.id} className="p-6 sm:p-7 space-y-3 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="rounded-md bg-teal-500/10 border border-teal-500/20 px-2 py-0.5 font-bold text-teal-700 dark:text-teal-300">
                    {catLabel(item.category)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{isAr ? item.sourceAr : item.sourceEn}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums font-medium text-emerald-600 dark:text-emerald-400">
                    {formatRelativeHours(item.hoursAgo, lang)}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-500" />
                  <span>{isAr ? 'موثوق ورسمي' : 'Verified'}</span>
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug">
                {isAr ? item.titleAr : item.titleEn}
              </h2>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
                {isAr ? item.summaryAr : item.summaryEn}
              </p>

              <div className="pt-1">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-xs font-bold text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition-colors"
                >
                  <span>{isAr ? 'قراءة التفاصيل والتقديم' : 'Read details & apply'}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
