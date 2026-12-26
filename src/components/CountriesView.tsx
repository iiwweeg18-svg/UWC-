import { useMemo, useState } from 'react';
import { CheckCircle2, Compass, ExternalLink, MessageSquare, Search, ShieldCheck, X } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import type { Country, EligibilityStatus, Lang, Region } from '../types';
import { filterCountries, getFlagEmoji } from '../utils/uwcLogic';

interface Props {
  lang: Lang;
  onAskMentor: (prompt: string) => void;
}

const REGION_OPTIONS: Array<{ id: Region | 'All' | 'Arab'; ar: string; en: string }> = [
  { id: 'All', ar: 'الكل', en: 'All' },
  { id: 'Arab', ar: 'الدول العربية', en: 'Arab League' },
  { id: 'Africa', ar: 'أفريقيا', en: 'Africa' },
  { id: 'Asia', ar: 'آسيا', en: 'Asia' },
  { id: 'Europe', ar: 'أوروبا', en: 'Europe' },
  { id: 'Americas', ar: 'الأمريكتان', en: 'Americas' },
  { id: 'Oceania', ar: 'أوقيانوسيا', en: 'Oceania' },
];

export function CountriesView({ lang, onAskMentor }: Props) {
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<Region | 'All' | 'Arab'>('All');
  const [statusFilter, setStatusFilter] = useState<EligibilityStatus | 'All'>('All');
  const [selected, setSelected] = useState<Country | null>(null);

  const filtered = useMemo(
    () => filterCountries(COUNTRIES, { query, region, status: statusFilter }),
    [query, region, statusFilter]
  );

  const statusCounts = useMemo(
    () => ({
      nc: COUNTRIES.filter((c) => c.status === 'nc').length,
      gsp: COUNTRIES.filter((c) => c.status === 'gsp').length,
      special: COUNTRIES.filter((c) => c.status === 'special').length,
    }),
    []
  );

  const getStatusMeta = (status: EligibilityStatus) => {
    if (status === 'nc') {
      return {
        label: isAr ? 'لجنة وطنية نشطة' : 'Active National Committee',
        short: isAr ? 'لجنة وطنية' : 'NC Active',
        colorClass: 'text-teal-700 dark:text-teal-300',
        Icon: CheckCircle2,
      };
    }
    if (status === 'gsp') {
      return {
        label: isAr ? 'المسار العالمي للاختيار (GSP)' : 'Global Selection Programme',
        short: isAr ? 'مسار GSP' : 'GSP Pathway',
        colorClass: 'text-amber-700 dark:text-amber-300',
        Icon: Compass,
      };
    }
    return {
      label: isAr ? 'مسار بديل / مبادرة اللاجئين' : 'Alternative / Refugee Pathway',
      short: isAr ? 'مسار بديل' : 'Alt Pathway',
      colorClass: 'text-sky-700 dark:text-sky-300',
      Icon: ShieldCheck,
    };
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50">
          {isAr ? 'محرك الأهلية العالمي (199 دولة وإقليماً)' : 'Global Eligibility Directory (199 Countries)'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
          {isAr
            ? 'لا تستبعد حركة UWC أي جنسية. ليبيا وجميع الدول العربية الـ22 مثبتة في الأعلى لسهولة الوصول، ويمكنك البحث بالعربية أو الإنجليزية أو رمز الدولة.'
            : 'UWC bans no nationality. Libya and all 22 Arab League nations are pinned at the top for fast access—search in Arabic, English, or ISO code.'}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
          <span>
            <strong className="text-teal-700 dark:text-teal-300">{statusCounts.nc}</strong>{' '}
            {isAr ? 'لجنة وطنية نشطة' : 'National Committees'}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-amber-700 dark:text-amber-300">{statusCounts.gsp}</strong>{' '}
            {isAr ? 'مسار GSP' : 'GSP Countries'}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-sky-700 dark:text-sky-300">{statusCounts.special}</strong>{' '}
            {isAr ? 'مسار بديل / لاجئين' : 'Alternative / Refugee'}
          </span>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="country-search" className="sr-only">
              {isAr ? 'ابحث عن دولة' : 'Search country'}
            </label>
            <input
              id="country-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? 'ابحث بالاسم (مثال: ليبيا، مصر، Canada, LY)...' : 'Search by name or code (e.g. Libya, Canada, LY)...'}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111C34] py-2.5 ps-10 pe-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30 min-h-[44px]"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0D162B] overflow-x-auto no-scrollbar">
            {([
              { id: 'All', ar: 'الكل', en: 'All Pathways' },
              { id: 'nc', ar: 'لجنة وطنية', en: 'NC' },
              { id: 'gsp', ar: 'GSP', en: 'GSP' },
              { id: 'special', ar: 'بديل', en: 'Alternative' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                  statusFilter === opt.id
                    ? 'bg-white dark:bg-[#182848] text-slate-900 dark:text-slate-50 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {isAr ? opt.ar : opt.en}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {REGION_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setRegion(opt.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                region === opt.id
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              {isAr ? opt.ar : opt.en}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
        {isAr
          ? `عرض ${filtered.length} من أصل ${COUNTRIES.length} دولة وإقليماً`
          : `Showing ${filtered.length} of ${COUNTRIES.length} countries & territories`}
      </p>

      {/* Country Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] p-12 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {isAr ? 'لم يتم العثور على دولة مطابقة لبحثك.' : 'No matching country found.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setRegion('All');
              setStatusFilter('All');
            }}
            className="text-sm font-semibold text-teal-700 dark:text-teal-300 hover:underline"
          >
            {isAr ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((country) => {
            const meta = getStatusMeta(country.status);
            const StatusIcon = meta.Icon;
            return (
              <button
                key={country.code}
                type="button"
                onClick={() => setSelected(country)}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] p-4 text-start hover:border-teal-600/50 dark:hover:border-teal-400/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 min-h-[68px]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                    {getFlagEmoji(country.code)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-50 truncate">
                      {isAr ? country.ar : country.en}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {isAr ? country.en : country.ar} · {country.code}
                    </p>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${meta.colorClass}`}>
                  <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{meta.short}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Eligibility Detail - INLINE DOSSIER (NO POPUP MODAL) */}
      {selected && (
        <section
          id="country-dossier"
          className="rounded-2xl border-2 border-teal-500 bg-white dark:bg-[#111C34] p-6 sm:p-8 shadow-xl space-y-6 animate-fadeIn"
        >
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl leading-none" aria-hidden="true">
                {getFlagEmoji(selected.code)}
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50">
                  {isAr ? selected.ar : selected.en}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr ? selected.en : selected.ar} · {selected.region} · {selected.code}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={isAr ? 'إغلاق التفاصيل' : 'Close details'}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
            >
              <X className="h-4 w-4" />
              <span>{isAr ? 'إغلاق الملف' : 'Close'}</span>
            </button>
          </div>

          {(() => {
            const meta = getStatusMeta(selected.status);
            const StatusIcon = meta.Icon;
            return (
              <div className="space-y-4">
                <div className={`flex items-center gap-2 text-sm font-bold ${meta.colorClass}`}>
                  <StatusIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{meta.label}</span>
                </div>

                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selected.status === 'nc'
                    ? isAr
                      ? `يتاح للطلاب من ${selected.ar} التقديم عبر اللجنة الوطنية النشطة، مع إمكانية الحصول على منحة مالية جزئية أو كاملة تصل إلى 100% بناءً على حاجة الأسرة.`
                      : `Applicants from ${selected.en} apply directly through the active National Committee, with need-based scholarships covering up to 100% of tuition and boarding.`
                    : selected.status === 'gsp'
                      ? isAr
                        ? `لا توجد لجنة وطنية نشطة محلياً حالياً في ${selected.ar}، لكن يمكنك التقديم عبر البرنامج العالمي للاختيار (UWC GSP) أو التقديم المباشر للكليات المشاركة.`
                        : `There is currently no local National Committee operating in ${selected.en}. Applicants can apply through the Global Selection Programme (GSP) or direct college entry.`
                      : isAr
                        ? `بسبب الظروف الإنسانية أو توقف العمليات المحلية، يظل الطلاب من ${selected.ar} مؤهلين بالكامل عبر مبادرة UWC للاجئين والمسارات البديلة. لا تُمنع أي جنسية.`
                        : `Due to local disruption or displacement context, students from ${selected.en} remain fully eligible via the UWC Refugee Initiative and alternative pathways. No nationality is barred.`}
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-slate-200 dark:border-slate-800 py-4 text-sm">
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60">
                    <dt className="text-xs text-slate-500 dark:text-slate-400">
                      {isAr ? 'الفئة العمرية المعتادة' : 'Typical Age Window'}
                    </dt>
                    <dd className="font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                      {isAr ? '16–18 سنة (IBDP)' : '16–18 years (IBDP)'}
                    </dd>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60">
                    <dt className="text-xs text-slate-500 dark:text-slate-400">
                      {isAr ? 'تغطية المنح' : 'Scholarship Aid'}
                    </dt>
                    <dd className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {selected.status === 'nc'
                        ? isAr ? 'حسب الحاجة حتى 100%' : 'Need-based up to 100%'
                        : selected.status === 'special'
                          ? isAr ? 'منح لاجئين ومسارات كاملة' : 'Refugee & full-aid options'
                          : isAr ? 'محدودة / دفع كامل غالباً' : 'Limited aid / fee-paying mix'}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={
                      selected.status === 'nc'
                        ? 'https://www.uwc.org/how-to-apply'
                        : selected.status === 'gsp'
                          ? 'https://www.uwc.org/gsp'
                          : 'https://www.uwc.org/refugee-initiative'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-500 transition-colors min-h-[42px] shadow-sm"
                  >
                    <span>{isAr ? 'بوابة التقديم الرسمية' : 'Official Pathway Portal'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href="https://apply.uwc.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-teal-500/30 bg-teal-500/10 px-4 py-2.5 text-sm font-semibold text-teal-700 dark:text-teal-300 hover:bg-teal-500/20 transition-colors min-h-[42px]"
                  >
                    <span>apply.uwc.org</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      const q = isAr
                        ? `ما هي خطوات التقديم والمنح لمتقدم من ${selected.ar}؟`
                        : `What are the application steps and scholarship options for an applicant from ${selected.en}?`;
                      setSelected(null);
                      onAskMentor(q);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[42px]"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                    <span>{isAr ? 'اسأل المرشد' : 'Ask Mentor'}</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </section>
      )}
    </div>
  );
}
