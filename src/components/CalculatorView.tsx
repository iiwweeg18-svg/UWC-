import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  DollarSign,
  Globe2,
  HelpCircle,
  Sparkles,
  User,
} from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { TRANSLATIONS } from '../data/translations';
import type { Country, Lang } from '../types';
import { getFlagEmoji } from '../utils/uwcLogic';

interface Props {
  lang: Lang;
  onNavigateToChecklist?: () => void;
  onNavigateToPractice?: () => void;
}

type IncomeTier = 'low' | 'modest' | 'moderate' | 'high';

export function CalculatorView({
  lang,
  onNavigateToChecklist,
  onNavigateToPractice,
}: Props) {
  const isAr = lang === 'ar';
  const t = TRANSLATIONS[lang].calculator;

  const [selectedCountryCode, setSelectedCountryCode] = useState<string>('LY'); // Libya default
  const [age, setAge] = useState<number>(16);
  const [incomeTier, setIncomeTier] = useState<IncomeTier>('low');
  const [copied, setCopied] = useState<boolean>(false);

  const selectedCountry = useMemo<Country>(() => {
    return COUNTRIES.find((c) => c.code === selectedCountryCode) ?? COUNTRIES[0];
  }, [selectedCountryCode]);

  // Eligibility evaluation logic
  const evaluation = useMemo(() => {
    const isAgeIdeal = age >= 16 && age <= 17;
    const isAgeBorderline = age === 15 || age === 18;
    const isAgeOutOfRange = age < 15 || age > 18;

    let pathwayKey = 'nc';
    let pathwayTitle = isAr ? 'اللجنة الوطنية (NC)' : 'National Committee (NC)';
    let pathwayDesc = isAr
      ? 'المسار الأساسي لتقديم المنح المبنية على الحاجة حتى 100%.'
      : 'The primary route offering up to 100% need-based scholarships.';

    if (selectedCountry.status === 'special') {
      pathwayKey = 'special';
      pathwayTitle = isAr
        ? 'لجنة وطنية / مبادرة دعم خاصة'
        : 'National Committee & Special Humanitarian Initiative';
      pathwayDesc = isAr
        ? 'تشمل مسارات خاصة للمناطق ذات الظروف الاستثنائية ومبادرات دعم اللاجئين.'
        : 'Includes targeted assistance for conflict-affected zones and refugee initiatives.';
    } else if (selectedCountry.status === 'gsp') {
      pathwayKey = 'gsp';
      pathwayTitle = isAr ? 'برنامج الاختيار العالمي (GSP)' : 'Global Selection Programme (GSP)';
      pathwayDesc = isAr
        ? 'مسار مباشر متاح للمتقدمين القادرين على تسديد الرسوم أو الراغبين في اختيار كلية محددة.'
        : 'Direct application route for fee-paying candidates or specific single-campus choice.';
    }

    let aidPercentage = '100%';
    let aidCategoryAr = 'منحة كاملة 100% (تشمل الدراسة والإقامة والطعام)';
    let aidCategoryEn = 'Full 100% Need-Based Scholarship (Tuition, Room & Board)';
    let aidBadgeBg = 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30';

    if (incomeTier === 'modest') {
      aidPercentage = '70% – 100%';
      aidCategoryAr = 'منحة شبه كاملة أو كبيرة وفق تقييم اللجنة للاحتياج';
      aidCategoryEn = 'Substantial to Full Need-Based Aid (70% – 100%)';
      aidBadgeBg = 'bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-500/30';
    } else if (incomeTier === 'moderate') {
      aidPercentage = '30% – 60%';
      aidCategoryAr = 'منحة جزئية مبنية على الحاجة ومساهمة أسرية مرنة';
      aidCategoryEn = 'Partial Need-Based Grant (30% – 60%) + Family Contribution';
      aidBadgeBg = 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30';
    } else if (incomeTier === 'high') {
      aidPercentage = '0% – 20%';
      aidCategoryAr = 'مقعد مدفوع بالكامل (عبر GSP أو اللجنة الوطنية)';
      aidCategoryEn = 'Full-Fee Placement (via GSP or National Committee)';
      aidBadgeBg = 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30';
    }

    return {
      isAgeIdeal,
      isAgeBorderline,
      isAgeOutOfRange,
      pathwayKey,
      pathwayTitle,
      pathwayDesc,
      aidPercentage,
      aidCategory: isAr ? aidCategoryAr : aidCategoryEn,
      aidBadgeBg,
    };
  }, [age, incomeTier, selectedCountry, isAr]);

  const handleCopySummary = async () => {
    const countryName = isAr ? selectedCountry.ar : selectedCountry.en;
    const summary = `${isAr ? 'تقرير تقدير منحة UWC Compass' : 'UWC Compass Scholarship Evaluation'}:
- ${isAr ? 'البلد' : 'Country'}: ${getFlagEmoji(selectedCountry.code)} ${countryName}
- ${isAr ? 'العمر' : 'Age'}: ${age}
- ${isAr ? 'مستوى الدخل' : 'Income Tier'}: ${t.incomes[incomeTier]}
- ${isAr ? 'الدعم التقديري' : 'Estimated Aid'}: ${evaluation.aidCategory} (${evaluation.aidPercentage})
- ${isAr ? 'المسار الموصى به' : 'Recommended Route'}: ${evaluation.pathwayTitle}
- ${window.location.origin}`;

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Title */}
      <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-50/70 dark:bg-teal-950/40 px-3.5 py-1 text-xs font-semibold text-teal-800 dark:text-teal-300">
          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isAr ? 'ميزة حصرية تفاعلية' : 'Interactive Estimator'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50">
          {t.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Form Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D182E] p-6 sm:p-7 shadow-xs">
          {/* 1. Country Selection */}
          <div className="space-y-2">
            <label
              htmlFor="country-select"
              className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100"
            >
              <Globe2 className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>{t.countryLabel}</span>
            </label>
            <select
              id="country-select"
              value={selectedCountryCode}
              onChange={(e) => setSelectedCountryCode(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#111C34] py-2.5 px-3 text-sm font-medium text-slate-900 dark:text-slate-100 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30 min-h-[44px]"
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {getFlagEmoji(c.code)} {isAr ? c.ar : c.en} {c.arab ? (isAr ? '⭐ (عربية)' : '⭐ (Arab)') : ''}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Age Selection */}
          <div className="space-y-2">
            <label
              htmlFor="age-range"
              className="flex items-center justify-between text-sm font-bold text-slate-900 dark:text-slate-100"
            >
              <span className="flex items-center gap-2">
                <User className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <span>{t.ageLabel}</span>
              </span>
              <span className="text-base font-extrabold text-teal-700 dark:text-teal-300 tabular-nums">
                {age} {isAr ? 'سنة' : 'years'}
              </span>
            </label>
            <input
              id="age-range"
              type="range"
              min="14"
              max="20"
              step="1"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>14</span>
              <span>16 (مثالي / Ideal)</span>
              <span>17</span>
              <span>20</span>
            </div>
          </div>

          {/* 3. Income Tier Selection */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <DollarSign className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>{t.incomeLabel}</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['low', 'modest', 'moderate', 'high'] as IncomeTier[]).map((tier) => {
                const active = incomeTier === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setIncomeTier(tier)}
                    className={`flex items-start gap-2.5 rounded-xl border p-3 text-start transition-all min-h-[48px] ${
                      active
                        ? 'border-teal-600 bg-teal-50/50 dark:bg-teal-950/30 text-teal-950 dark:text-teal-100 ring-2 ring-teal-500/30'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#111C34] text-slate-700 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        active
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-400 dark:border-slate-600'
                      }`}
                    >
                      {active && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </div>
                    <span className="text-xs font-semibold leading-snug">
                      {t.incomes[tier]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results Output Column (5 cols) */}
        <div className="lg:col-span-5 space-y-5 rounded-2xl border border-teal-200 dark:border-teal-900/60 bg-gradient-to-br from-white via-teal-50/30 to-white dark:from-[#0D182E] dark:via-[#10223D] dark:to-[#091124] p-6 sm:p-7 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              {t.resultTitle}
            </span>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span className="text-emerald-600">{isAr ? 'تم النسخ!' : 'Copied!'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAr ? 'نسخ التقرير' : 'Copy'}</span>
                </>
              )}
            </button>
          </div>

          {/* Aid Tier Card */}
          <div className="space-y-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {t.aidEstimate}
            </span>
            <div className={`rounded-xl border p-4 ${evaluation.aidBadgeBg}`}>
              <div className="text-2xl font-black tabular-nums">
                {evaluation.aidPercentage}
              </div>
              <p className="text-xs font-bold mt-1 leading-snug">
                {evaluation.aidCategory}
              </p>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
              {t.aidDesc}
            </p>
          </div>

          {/* Pathway recommendation */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#111C34]/80 p-4 space-y-1.5">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {t.recommendedPathway}
            </span>
            <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {evaluation.pathwayTitle}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {evaluation.pathwayDesc}
            </p>
          </div>

          {/* Age Status Warning / Notice */}
          <div className="space-y-1">
            {evaluation.isAgeIdeal && (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'عمرك مثالي تماماً للالتحاق بدورة البكالوريا الدولية (16-17 سنة).'
                    : 'Your age is in the ideal window for IB Diploma entry (16–17).'}
                </span>
              </div>
            )}
            {evaluation.isAgeBorderline && (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'عمرك مؤهل، ولكن راجع متطلبات لجنتك الوطنية الدقيقة لمطابقة تاريخ الميلاد.'
                    : 'Eligible window, but verify your National Committee’s exact cutoff date.'}
                </span>
              </div>
            )}
            {evaluation.isAgeOutOfRange && (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'العمر خارج النطاق المعتاد لدبلوم IB (يمكن مراجعة كليات تقبل أعمار أصغر مثل وترفورد).'
                    : 'Outside typical 16–18 IB window. Check campuses with younger grades like Waterford.'}
                </span>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="pt-2 flex flex-col gap-2">
            {onNavigateToChecklist && (
              <button
                type="button"
                onClick={onNavigateToChecklist}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-600 transition-colors min-h-[42px]"
              >
                <span>{isAr ? 'الانتقال إلى قائمة الجاهزية' : 'Open Application Checklist'}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </button>
            )}
            {onNavigateToPractice && (
              <button
                type="button"
                onClick={onNavigateToPractice}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111C34] px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-teal-600 transition-colors min-h-[42px]"
              >
                <span>{isAr ? 'كتابة المقال والتدريب' : 'Draft Motivation Essay'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
