import { useMemo, useState } from 'react';
import {
  Check,
  ExternalLink,
  MessageSquare,
  Scale,
  Search,
  Volume2,
  VolumeX,
  X,
  Building,
  Sparkles,
  ArrowRight,
  Globe2,
  FileCheck2,
} from 'lucide-react';
import { COLLEGES } from '../data/colleges';
import type { College, Lang, Region } from '../types';
import { getFlagEmoji } from '../utils/uwcLogic';

interface Props {
  lang: Lang;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  openCollegeId: string | null;
  onSetOpenCollegeId: (id: string | null) => void;
  onAskMentor: (prompt: string) => void;
}

const REGIONS: Array<{ id: Region | 'All'; ar: string; en: string }> = [
  { id: 'All', ar: 'الكل (18)', en: 'All (18)' },
  { id: 'Europe', ar: 'أوروبا', en: 'Europe' },
  { id: 'Asia', ar: 'آسيا', en: 'Asia' },
  { id: 'Americas', ar: 'الأمريكتان', en: 'Americas' },
  { id: 'Africa', ar: 'أفريقيا', en: 'Africa' },
];

function CollegeArtwork({
  college,
  isAr,
  mode = 'exterior',
}: {
  college: College;
  isAr: boolean;
  mode?: 'exterior' | 'interior';
}) {
  const imgSrc = mode === 'interior' && college.interiorImage ? college.interiorImage : college.image;
  const isInterior = mode === 'interior' && Boolean(college.interiorImage);
  const badgeLabel = isInterior
    ? isAr ? 'المرافق والداخل' : 'Interior & Life'
    : isAr ? 'الحرم الخارجي' : 'Exterior';

  if (imgSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-slate-900">
        <img
          src={imgSrc}
          alt={`${isAr ? college.nameAr : college.nameEn} - ${badgeLabel}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-2.5 start-2.5 rounded-md bg-black/65 backdrop-blur-xs px-2 py-0.5 text-[10px] font-semibold text-white tracking-wide">
          {badgeLabel}
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${college.accentFrom}, ${college.accentTo})` }}
    >
      <div className="relative z-10 text-center text-white px-4">
        <p className="text-4xl font-extrabold tracking-wider opacity-95">{college.initials}</p>
        <p className="mt-1 text-xs font-medium text-white/80 tabular-nums">
          {isAr ? `تأسست ${college.founded}` : `Est. ${college.founded}`}
        </p>
      </div>
    </div>
  );
}

export function CollegesView({
  lang,
  compareIds,
  onToggleCompare,
  onClearCompare,
  openCollegeId,
  onSetOpenCollegeId,
  onAskMentor,
}: Props) {
  const isAr = lang === 'ar';
  const [region, setRegion] = useState<Region | 'All'>('All');
  const [query, setQuery] = useState('');
  const [showComparator, setShowComparator] = useState(false);
  const [viewMode, setViewMode] = useState<'exterior' | 'interior'>('exterior');
  const [dossierMode, setDossierMode] = useState<'exterior' | 'interior'>('exterior');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COLLEGES.filter((c) => {
      if (region !== 'All' && c.region !== region) return false;
      if (q) {
        const hay = `${c.nameAr} ${c.nameEn} ${c.countryAr} ${c.countryEn} ${c.cityEn} ${c.focusAr.join(' ')} ${c.focusEn.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [region, query]);

  const compareColleges = useMemo(
    () => compareIds.map((id) => COLLEGES.find((c) => c.id === id)).filter((c): c is College => Boolean(c)),
    [compareIds]
  );

  const activeCollege = openCollegeId ? COLLEGES.find((c) => c.id === openCollegeId) ?? null : null;

  const handleSpeak = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = isAr ? 'ar-SA' : 'en-US';
    utterance.rate = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {isAr ? 'دليل الكليات الـ18 وروابط التقديم والمقارنة' : 'All 18 UWC Colleges, Portals & Comparator'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            {isAr
              ? 'تصفّح صور الحرم الخارجي والداخلي لكل كلية، روابط التسجيل والتقديم المباشرة، وقارن حتى 3 كليات جنباً إلى جنب دون أي نوافذ منبثقة.'
              : 'Explore exterior & interior real campus photography, direct official application portals, and 3-way side-by-side comparison with zero modal popups.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowComparator((prev) => !prev)}
          disabled={compareColleges.length === 0}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
            compareColleges.length > 0
              ? 'bg-teal-700 text-white hover:bg-teal-600 shadow-sm'
              : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-500 cursor-not-allowed'
          }`}
        >
          <Scale className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-nums">
            {showComparator
              ? isAr ? 'إخفاء المقارنة' : 'Hide Comparator'
              : isAr ? `مقارنة الكليات (${compareColleges.length}/3)` : `Compare (${compareColleges.length}/3)`}
          </span>
        </button>
      </div>

      {/* Official Registration Portals Banner (No Popup - Direct in Page) */}
      <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-r from-teal-900/20 via-slate-900/40 to-cyan-900/20 p-5 sm:p-6 backdrop-blur-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600/20 text-teal-400">
              <FileCheck2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isAr ? 'بوابات التقديم والتسجيل الرسمية لكافة الكليات' : 'Official UWC Registration & Application Portals'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'الروابط المباشرة المعتمدة للتقديم على المنح والقبول لكافة دول العالم' : 'Verified direct registration links for all 199 countries & 18 colleges'}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-700 dark:text-teal-300">
            {isAr ? 'تسجيل مباشر 100%' : '100% Direct'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          <a
            href="https://apply.uwc.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-teal-500/30 bg-teal-600/10 hover:bg-teal-600/20 p-3.5 transition-colors text-slate-900 dark:text-slate-100 group"
          >
            <div>
              <p className="text-xs font-bold text-teal-600 dark:text-teal-400">{isAr ? 'البوابة المركزية' : 'Central Portal'}</p>
              <p className="text-sm font-semibold">apply.uwc.org</p>
            </div>
            <ExternalLink className="h-4 w-4 text-teal-400 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <a
            href="https://www.uwc.org/gsp"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-cyan-500/30 bg-cyan-600/10 hover:bg-cyan-600/20 p-3.5 transition-colors text-slate-900 dark:text-slate-100 group"
          >
            <div>
              <p className="text-xs font-bold text-cyan-600 dark:text-cyan-400">{isAr ? 'المسار العالمي المباشر' : 'Global Selection (GSP)'}</p>
              <p className="text-sm font-semibold">uwc.org/gsp</p>
            </div>
            <ExternalLink className="h-4 w-4 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <a
            href="https://www.uwc.org/national-committees"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-600/10 hover:bg-amber-600/20 p-3.5 transition-colors text-slate-900 dark:text-slate-100 group"
          >
            <div>
              <p className="text-xs font-bold text-amber-600 dark:text-amber-400">{isAr ? 'دليل اللجان الوطنية (منح كاملة)' : 'National Committees (Aid)'}</p>
              <p className="text-sm font-semibold">uwc.org/national-committees</p>
            </div>
            <ExternalLink className="h-4 w-4 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <a
            href="https://www.uwc.org/refugee-initiative"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-600/10 hover:bg-emerald-600/20 p-3.5 transition-colors text-slate-900 dark:text-slate-100 group"
          >
            <div>
              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{isAr ? 'مبادرة اللاجئين والنازحين' : 'Refugee Initiative'}</p>
              <p className="text-sm font-semibold">uwc.org/refugee-initiative</p>
            </div>
            <ExternalLink className="h-4 w-4 text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* 3-Way Comparator - INLINE SECTION (NO POPUP MODAL) */}
      {showComparator && (
        <section
          id="college-comparator"
          className="rounded-2xl border-2 border-teal-500/40 bg-white dark:bg-[#111C34] p-6 sm:p-8 shadow-xl space-y-6 animate-fadeIn"
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                <Scale className="h-5 w-5 text-teal-600" />
                <span>{isAr ? 'المقارنة الثلاثية المباشرة للكليات' : '3-Way College Comparator'}</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isAr ? `مقارنة تفصيلية لـ ${compareColleges.length} من أصل 3 كليات مختارة دون أي نوافذ منبثقة` : `Comparing ${compareColleges.length} of 3 selected colleges inline`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowComparator(false)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 text-xs font-semibold"
            >
              <X className="h-4 w-4" />
              <span>{isAr ? 'إغلاق المقارنة' : 'Close'}</span>
            </button>
          </div>

          {compareColleges.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {isAr ? 'اختر كلية واحدة على الأقل من القائمة أدناه لبدء المقارنة.' : 'Select at least one college from the cards below to compare.'}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="py-3 pe-4 text-start text-xs font-semibold text-slate-500 dark:text-slate-400 w-44">
                      {isAr ? 'المعيار' : 'Attribute'}
                    </th>
                    {compareColleges.map((c) => (
                      <th key={c.id} className="py-3 px-4 text-start align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-lg me-1.5" aria-hidden="true">{getFlagEmoji(c.countryCode)}</span>
                            <span className="font-bold text-slate-900 dark:text-slate-50">
                              {isAr ? c.nameAr : c.shortName}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleCompare(c.id)}
                            aria-label={isAr ? `إزالة ${c.nameAr}` : `Remove ${c.nameEn}`}
                            className="text-slate-400 hover:text-rose-500"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {([
                    { labelAr: 'الدولة والمدينة', labelEn: 'Location', render: (c: College) => isAr ? `${c.cityAr}، ${c.countryAr}` : `${c.cityEn}, ${c.countryEn}` },
                    { labelAr: 'سنة التأسيس', labelEn: 'Founded', render: (c: College) => String(c.founded) },
                    { labelAr: 'عدد الطلاب والأعمار', labelEn: 'Students', render: (c: College) => `${c.students} (${c.ageRange})` },
                    { labelAr: 'اللغات', labelEn: 'Languages', render: (c: College) => c.languages.join(' / ') },
                    { labelAr: 'البيئة والحرم', labelEn: 'Setting', render: (c: College) => isAr ? c.settingAr : c.settingEn },
                    { labelAr: 'المناخ', labelEn: 'Climate', render: (c: College) => isAr ? c.climateAr : c.climateEn },
                    { labelAr: 'نقاط التميز', labelEn: 'Focus Areas', render: (c: College) => (isAr ? c.focusAr : c.focusEn).join(' · ') },
                    { labelAr: 'CAS والخدمة', labelEn: 'CAS Highlight', render: (c: College) => isAr ? c.casHighlightAr : c.casHighlightEn },
                    { labelAr: 'السكن الداخلي', labelEn: 'Boarding', render: (c: College) => isAr ? c.boardingAr : c.boardingEn },
                    {
                      labelAr: 'روابط التقديم الرسمية',
                      labelEn: 'Official Apply Links',
                      render: (c: College) => (
                        <div className="flex flex-col gap-1.5">
                          <a
                            href={c.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline"
                          >
                            <span>{isAr ? 'تقديم رسمي للكلية' : 'Direct Apply'}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <a
                            href={c.portalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                          >
                            <span>apply.uwc.org</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      ),
                    },
                  ]).map((row) => (
                    <tr key={row.labelEn}>
                      <td className="py-3.5 pe-4 text-xs font-semibold text-slate-500 dark:text-slate-400 align-top">
                        {isAr ? row.labelAr : row.labelEn}
                      </td>
                      {compareColleges.map((c) => (
                        <td key={c.id} className="py-3.5 px-4 text-slate-800 dark:text-slate-200 align-top tabular-nums">
                          {row.render(c)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* INLINE COLLEGE DOSSIER (EXPANDED RIGHT IN PAGE - ZERO POPUP MODAL) */}
      {activeCollege && (
        <section
          id="college-dossier"
          className="rounded-2xl border-2 border-teal-500 bg-white dark:bg-[#111C34] overflow-hidden shadow-2xl space-y-0 transition-all animate-fadeIn"
        >
          {/* Hero Banner with Exterior/Interior switcher */}
          <div className="relative h-72 sm:h-96 w-full overflow-hidden">
            <CollegeArtwork college={activeCollege} isAr={isAr} mode={dossierMode} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20 pointer-events-none" />

            {/* Dossier Exterior / Interior switcher */}
            <div className="absolute top-4 start-4 z-10 flex items-center rounded-lg bg-black/75 backdrop-blur-xs p-1 text-xs font-semibold text-white shadow-lg">
              <button
                type="button"
                onClick={() => setDossierMode('exterior')}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  dossierMode === 'exterior' ? 'bg-teal-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isAr ? 'الحرم الخارجي' : 'Exterior'}
              </button>
              <button
                type="button"
                onClick={() => setDossierMode('interior')}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  dossierMode === 'interior' ? 'bg-teal-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isAr ? 'المرافق والداخل' : 'Interior & Life'}
              </button>
            </div>

            {/* Close Dossier Button */}
            <button
              type="button"
              onClick={() => onSetOpenCollegeId(null)}
              aria-label={isAr ? 'إغلاق الملف' : 'Close dossier'}
              className="absolute top-4 end-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-black/85 backdrop-blur-xs min-h-[36px]"
            >
              <X className="h-4 w-4" />
              <span>{isAr ? 'إغلاق الملف' : 'Close'}</span>
            </button>

            {/* Title & Location */}
            <div className="absolute bottom-5 inset-x-6 text-white space-y-1 z-10">
              <p className="text-xs text-teal-300 font-semibold tabular-nums">
                {getFlagEmoji(activeCollege.countryCode)} {isAr ? activeCollege.cityAr : activeCollege.cityEn} · {isAr ? activeCollege.countryAr : activeCollege.countryEn} · {isAr ? `تأسست ${activeCollege.founded}` : `Est. ${activeCollege.founded}`}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {isAr ? activeCollege.nameAr : activeCollege.nameEn}
              </h2>
            </div>
          </div>

          {/* Dossier Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 flex-1">
                {isAr ? activeCollege.summaryAr : activeCollege.summaryEn}
              </p>
              <button
                type="button"
                onClick={() => handleSpeak(isAr ? activeCollege.summaryAr : activeCollege.summaryEn)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 self-start"
              >
                {isSpeaking ? <VolumeX className="h-4 w-4 text-rose-500" /> : <Volume2 className="h-4 w-4 text-teal-600" />}
                <span>{isSpeaking ? (isAr ? 'إيقاف الصوت' : 'Stop Audio') : (isAr ? 'استمع للملخص' : 'Listen')}</span>
              </button>
            </div>

            {/* Interior Campus Highlight */}
            {activeCollege.interiorDescAr && (
              <div className="rounded-xl border border-teal-500/30 bg-teal-50/70 dark:bg-teal-950/30 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                  <Building className="h-4 w-4" />
                  <span>{isAr ? 'المرافق والحياة الداخلية والسكنية' : 'Campus Facilities & Student Life'}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isAr ? activeCollege.interiorDescAr : activeCollege.interiorDescEn}
                </p>
              </div>
            )}

            {/* Stats Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-slate-200 dark:border-slate-800 py-5 text-sm">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60">
                <dt className="text-xs text-slate-500 dark:text-slate-400">{isAr ? 'عدد الطلاب والأعمار' : 'Students & Age'}</dt>
                <dd className="font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                  {activeCollege.students} · {activeCollege.ageRange}
                </dd>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60">
                <dt className="text-xs text-slate-500 dark:text-slate-400">{isAr ? 'اللغات' : 'Languages'}</dt>
                <dd className="font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {activeCollege.languages.join(' / ')}
                </dd>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60">
                <dt className="text-xs text-slate-500 dark:text-slate-400">{isAr ? 'المناخ والبيئة' : 'Climate'}</dt>
                <dd className="font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {isAr ? activeCollege.climateAr : activeCollege.climateEn}
                </dd>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60">
                <dt className="text-xs text-slate-500 dark:text-slate-400">{isAr ? 'السكن الداخلي' : 'Boarding'}</dt>
                <dd className="font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {isAr ? activeCollege.boardingAr : activeCollege.boardingEn}
                </dd>
              </div>
              <div className="sm:col-span-2 lg:col-span-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60">
                <dt className="text-xs text-slate-500 dark:text-slate-400">{isAr ? 'أبرز أنشطة CAS والخدمة' : 'CAS & Service Highlight'}</dt>
                <dd className="font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {isAr ? activeCollege.casHighlightAr : activeCollege.casHighlightEn}
                </dd>
              </div>
            </dl>

            {/* Action Bar with Direct Official Registration Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={activeCollege.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-500 shadow-md min-h-[46px]"
              >
                <span>{isAr ? 'رابط التقديم والتسجيل الرسمي للكلية' : 'Official Direct Application Portal'}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={activeCollege.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-teal-500/40 bg-teal-500/10 px-4 py-3 text-sm font-semibold text-teal-700 dark:text-teal-300 hover:bg-teal-500/20 min-h-[46px]"
              >
                <span>{isAr ? 'بوابة UWC المركزية (apply.uwc.org)' : 'Central apply.uwc.org Portal'}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={activeCollege.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[46px]"
              >
                <span>{isAr ? 'موقع الكلية' : 'Website'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onToggleCompare(activeCollege.id)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[46px]"
              >
                <Scale className="h-4 w-4" aria-hidden="true" />
                <span>
                  {compareIds.includes(activeCollege.id)
                    ? isAr ? 'إزالة من المقارنة' : 'Remove from Compare'
                    : isAr ? 'أضف للمقارنة' : 'Add to Compare'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const name = isAr ? activeCollege.nameAr : activeCollege.nameEn;
                  onSetOpenCollegeId(null);
                  onAskMentor(
                    isAr
                      ? `ما هي مميزات وشروط القبول والمنح في ${name} وكيف استعد للتقديم إليها؟`
                      : `What are the admissions and scholarship criteria for ${name} and how should I prepare?`
                  );
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[46px]"
              >
                <MessageSquare className="h-4 w-4 text-teal-600" aria-hidden="true" />
                <span>{isAr ? 'اسأل المساعد الذكي عن الكلية' : 'Ask AI Mentor'}</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="college-search" className="sr-only">
            {isAr ? 'ابحث في الكليات' : 'Search colleges'}
          </label>
          <input
            id="college-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? 'ابحث بالاسم، الدولة، المدينة، التركيز...' : 'Search by name, country, city, focus...'}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111C34] py-2.5 ps-10 pe-4 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-teal-500 focus:outline-hidden focus:ring-1 focus:ring-teal-500 min-h-[42px]"
          />
        </div>

        {/* Global View Mode Switcher: Exterior vs Interior */}
        <div className="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111C34] p-1 text-xs font-semibold self-start md:self-auto shadow-xs">
          <button
            type="button"
            onClick={() => setViewMode('exterior')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              viewMode === 'exterior'
                ? 'bg-teal-700 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isAr ? 'الحرم الخارجي' : 'Exterior'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('interior')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              viewMode === 'interior'
                ? 'bg-teal-700 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isAr ? 'المرافق والداخل' : 'Interior & Life'}
          </button>
        </div>

        {/* Region tabs */}
        <div className="flex flex-wrap gap-1.5" role="tablist">
          {REGIONS.map((r) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={region === r.id}
              onClick={() => setRegion(r.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors min-h-[38px] ${
                region === r.id
                  ? 'bg-teal-700 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {isAr ? r.ar : r.en}
            </button>
          ))}
        </div>
      </div>

      {/* College Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((college) => {
          const isSelected = compareIds.includes(college.id);
          const compareDisabled = !isSelected && compareIds.length >= 3;
          const isCurrentlyActive = activeCollege?.id === college.id;

          return (
            <article
              key={college.id}
              className={`rounded-2xl border transition-all overflow-hidden flex flex-col ${
                isCurrentlyActive
                  ? 'border-teal-500 ring-2 ring-teal-500/30 bg-white dark:bg-[#111C34] shadow-lg'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] hover:shadow-md'
              }`}
            >
              <div className="relative h-48 w-full overflow-hidden">
                <CollegeArtwork college={college} isAr={isAr} mode={viewMode} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute top-3 end-3 flex items-center gap-1.5 z-10">
                  <span className="rounded-md bg-black/60 backdrop-blur-xs px-2 py-0.5 text-xs font-semibold text-white">
                    {college.founded}
                  </span>
                </div>

                <div className="absolute bottom-3 inset-x-4 text-white z-10">
                  <p className="text-xs text-slate-200 tabular-nums">
                    {getFlagEmoji(college.countryCode)} {isAr ? college.cityAr : college.cityEn} · {isAr ? college.countryAr : college.countryEn}
                  </p>
                  <h3 className="text-lg font-bold leading-tight mt-0.5">
                    {isAr ? college.nameAr : college.nameEn}
                  </h3>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {isAr ? college.summaryAr : college.summaryEn}
                  </p>
                  <p className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                    {(isAr ? college.focusAr : college.focusEn).join(' · ')}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSetOpenCollegeId(college.id);
                        // Smooth scroll to inline dossier
                        document.getElementById('college-dossier')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs font-bold text-teal-700 dark:text-teal-300 hover:underline min-h-[36px] flex items-center gap-1"
                    >
                      <span>{isAr ? 'فتح الملف والصور' : 'View dossier & photos'}</span>
                      <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                    </button>

                    <button
                      type="button"
                      disabled={compareDisabled}
                      onClick={() => onToggleCompare(college.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors min-h-[36px] ${
                        isSelected
                          ? 'bg-teal-700 text-white'
                          : compareDisabled
                            ? 'bg-slate-100 dark:bg-slate-800/60 text-slate-400 cursor-not-allowed'
                            : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {isSelected ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Scale className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>
                        {isSelected
                          ? isAr ? 'في المقارنة' : 'Added'
                          : isAr ? 'مقارنة' : 'Compare'}
                      </span>
                    </button>
                  </div>

                  {/* Direct Official Apply Link */}
                  <a
                    href={college.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-1 w-full rounded-lg bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900/50 px-3 py-1.5 text-xs font-bold text-teal-800 dark:text-teal-300 transition-colors"
                  >
                    <span>{isAr ? 'رابط التقديم الرسمي' : 'Official Apply Link'}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
