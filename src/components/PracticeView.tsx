import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Save, Send } from 'lucide-react';
import { PRACTICE_PROMPTS } from '../data/content';
import type { Lang } from '../types';
import { countWords } from '../utils/uwcLogic';

interface Props {
  lang: Lang;
}

const DRAFTS_KEY = 'uwc-compass-practice-drafts-v1';

export function PracticeView({ lang }: Props) {
  const isAr = lang === 'ar';
  const [typeFilter, setTypeFilter] = useState<'all' | 'essay' | 'interview'>('all');
  const [selectedId, setSelectedId] = useState(PRACTICE_PROMPTS[0].id);
  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [checkedRubric, setCheckedRubric] = useState<Record<string, boolean>>({});
  const [savedNotice, setSavedNotice] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error?: boolean } | null>(null);
  const [loading, setLoading] = useState(false);

  const visiblePrompts = useMemo(
    () => PRACTICE_PROMPTS.filter((p) => typeFilter === 'all' || p.type === typeFilter),
    [typeFilter]
  );

  const activePrompt = useMemo(
    () => PRACTICE_PROMPTS.find((p) => p.id === selectedId) ?? visiblePrompts[0] ?? PRACTICE_PROMPTS[0],
    [selectedId, visiblePrompts]
  );

  const currentText = drafts[activePrompt.id] ?? '';
  const wordCount = countWords(currentText);

  useEffect(() => {
    setFeedback(null);
    setSavedNotice(false);
  }, [activePrompt.id]);

  const handleSave = () => {
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    } catch {
      setSavedNotice(false);
    }
  };

  const handleRequestFeedback = async () => {
    const trimmed = currentText.trim();
    if (trimmed.length < 20) {
      setFeedback({
        text: isAr
          ? 'اكتب 20 حرفاً على الأقل قبل طلب ملاحظات المرشد الذكي.'
          : 'Write at least 20 characters before requesting AI feedback.',
        error: true,
      });
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language: lang,
          mode: activePrompt.type,
          context: isAr ? activePrompt.promptAr : activePrompt.promptEn,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          text: data?.error || (isAr ? 'تعذر الاتصال بالمرشد الذكي.' : 'Could not reach the AI mentor.'),
          error: true,
        });
      } else {
        setFeedback({ text: data.reply, error: false });
      }
    } catch {
      setFeedback({
        text: isAr
          ? 'لا يوجد اتصال بالخادم حالياً. يمكنك مراجعة إجابتك باستخدام معايير التقييم الذاتي أدناه.'
          : 'Unable to reach the server right now. Use the self-check rubric below to review your response.',
        error: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const ratio = Math.min(100, Math.round((wordCount / activePrompt.suggestedWords) * 100));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {isAr ? 'محاكي المقالات والمقابلات' : 'Essay & Interview Simulator'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            {isAr
              ? 'اختر سؤالاً من أسئلة القبول الشائعة، اكتب مسودتك، احفظها محلياً، واستخدم معايير التقييم الذاتي أو اطلب مراجعة ذكية.'
              : 'Pick a real selection prompt, write and save your draft locally, review against the self-check rubric, or request live AI feedback.'}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0D162B] w-fit">
          {([
            { id: 'all', ar: 'الكل', en: 'All' },
            { id: 'essay', ar: 'مقالات', en: 'Essays' },
            { id: 'interview', ar: 'مقابلات', en: 'Interviews' },
          ] as const).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTypeFilter(opt.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[36px] ${
                typeFilter === opt.id
                  ? 'bg-white dark:bg-[#182848] text-slate-900 dark:text-slate-50 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {isAr ? opt.ar : opt.en}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Prompt selector list */}
        <aside className="lg:col-span-4 space-y-2.5">
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
            {isAr ? 'اختر سؤال التدريب' : 'Select a Prompt'}
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] overflow-hidden">
            {visiblePrompts.map((p) => {
              const isActive = p.id === activePrompt.id;
              const words = countWords(drafts[p.id] ?? '');
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-start p-4 transition-colors space-y-1.5 ${
                    isActive
                      ? 'bg-teal-50 dark:bg-teal-950/35 text-slate-900 dark:text-slate-50'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className={isActive ? 'text-teal-700 dark:text-teal-300 font-semibold' : ''}>
                      {isAr ? p.categoryAr : p.categoryEn}
                    </span>
                    {words > 0 && <span className="tabular-nums">{words} {isAr ? 'كلمة' : 'w'}</span>}
                  </div>
                  <p className="text-sm font-semibold line-clamp-2">
                    {isAr ? p.promptAr : p.promptEn}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active editor + rubric */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                {activePrompt.type === 'essay'
                  ? isAr ? 'تمرين مقال' : 'Essay Prompt'
                  : isAr ? 'تمرين مقابلة' : 'Interview Prompt'}{' '}
                · {isAr ? activePrompt.categoryAr : activePrompt.categoryEn}
              </p>
              <h2 className="text-xl font-bold leading-snug text-slate-900 dark:text-slate-50">
                {isAr ? activePrompt.promptAr : activePrompt.promptEn}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? activePrompt.tipAr : activePrompt.tipEn}
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="practice-response" className="sr-only">
                {isAr ? 'إجابتك أو مسودتك' : 'Your draft response'}
              </label>
              <textarea
                id="practice-response"
                rows={8}
                value={currentText}
                onChange={(e) => setDrafts((prev) => ({ ...prev, [activePrompt.id]: e.target.value }))}
                placeholder={
                  isAr
                    ? 'اكتب مسودتك أو النقاط الرئيسية لإجابتك هنا...'
                    : 'Write your draft or speaking notes here...'
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1427] p-4 text-sm sm:text-base leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                  <span>
                    <strong className="text-slate-900 dark:text-slate-100">{wordCount}</strong> / {activePrompt.suggestedWords}{' '}
                    {isAr ? 'كلمة مقترحة' : 'suggested words'}
                  </span>
                  <div className="h-1.5 w-24 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-teal-600 transition-all duration-200"
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[40px]"
                  >
                    {savedNotice ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                    ) : (
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {savedNotice
                        ? isAr ? 'تم الحفظ' : 'Saved'
                        : isAr ? 'حفظ المسودة' : 'Save Draft'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleRequestFeedback}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-600 disabled:opacity-60 transition-colors min-h-[40px]"
                  >
                    {loading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{isAr ? 'مراجعة ذكية' : 'Get AI Feedback'}</span>
                  </button>
                </div>
              </div>
            </div>

            {feedback && (
              <div
                role="status"
                className={`rounded-xl border p-4 text-sm leading-relaxed whitespace-pre-line ${
                  feedback.error
                    ? 'border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                    : 'border-teal-500/40 bg-teal-50 dark:bg-teal-950/30 text-slate-800 dark:text-slate-100'
                }`}
              >
                <div className="flex items-start gap-2">
                  {feedback.error && <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />}
                  <p>{feedback.text}</p>
                </div>
              </div>
            )}
          </div>

          {/* Self-Check Rubric */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              {isAr ? 'معايير التقييم الذاتي' : 'Self-Check Rubric'}
            </h3>
            <ul className="space-y-3">
              {(isAr ? activePrompt.rubricAr : activePrompt.rubricEn).map((criterion, idx) => {
                const key = `${activePrompt.id}-${idx}`;
                return (
                  <li key={key}>
                    <label className="flex items-start gap-3 cursor-pointer text-sm text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={Boolean(checkedRubric[key])}
                        onChange={() =>
                          setCheckedRubric((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className="mt-1 h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-teal-700 focus:ring-teal-500"
                      />
                      <span className={checkedRubric[key] ? 'line-through text-slate-400' : ''}>
                        {criterion}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
