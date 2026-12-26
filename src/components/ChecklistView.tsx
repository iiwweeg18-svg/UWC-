import { useMemo, useState } from 'react';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import type { ChecklistItem, Lang } from '../types';
import { calculateChecklistProgress } from '../utils/uwcLogic';

interface Props {
  lang: Lang;
  items: ChecklistItem[];
  completedIds: string[];
  onToggleItem: (id: string) => void;
  onAddItem: (title: string, category: ChecklistItem['category']) => void;
  onDeleteItem: (id: string) => void;
  onReset: () => void;
}

const CATEGORIES: Array<{ id: ChecklistItem['category'] | 'all'; ar: string; en: string }> = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'documents', ar: 'المستندات', en: 'Documents' },
  { id: 'academics', ar: 'الدراسة والتوصيات', en: 'Academics' },
  { id: 'essays', ar: 'المقالات', en: 'Essays' },
  { id: 'financial', ar: 'المنحة والمالية', en: 'Financial' },
  { id: 'interview', ar: 'المقابلة', en: 'Interview' },
];

export function ChecklistView({
  lang,
  items,
  completedIds,
  onToggleItem,
  onAddItem,
  onDeleteItem,
  onReset,
}: Props) {
  const isAr = lang === 'ar';
  const [catFilter, setCatFilter] = useState<ChecklistItem['category'] | 'all'>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState<ChecklistItem['category']>('documents');

  const progress = useMemo(
    () => calculateChecklistProgress(items, completedIds),
    [items, completedIds]
  );

  const visible = useMemo(
    () => items.filter((item) => catFilter === 'all' || item.category === catFilter),
    [items, catFilter]
  );

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAddItem(trimmed, newCat);
    setNewTitle('');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {isAr ? 'قائمة الجاهزية للتقديم' : 'Application Readiness Checklist'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            {isAr
              ? 'تابع خطوات تجهيز ملفك خطوة بخطوة. يتم حفظ تقدمك والمهام المخصصة تلقائياً على جهازك.'
              : 'Track every document, essay, and interview milestone. Your progress and custom tasks auto-save on this device.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isAr ? 'إعادة تعيين' : 'Reset Progress'}</span>
        </button>
      </div>

      {/* Progress panel */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] p-6 space-y-3">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isAr ? 'نسبة الإنجاز' : 'Overall Readiness'}
            </p>
            <p className="text-3xl font-extrabold text-teal-700 dark:text-teal-400 tabular-nums">
              {progress.percent}%
            </p>
          </div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300 tabular-nums">
            {isAr
              ? `${progress.completed} من ${progress.total} مهام مكتملة`
              : `${progress.completed} of ${progress.total} tasks completed`}
          </p>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-teal-600 transition-all duration-300"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
      </div>

      {/* Add custom task form */}
      <form
        onSubmit={handleAdd}
        className="flex flex-col sm:flex-row gap-3 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] p-4"
      >
        <label htmlFor="new-task-title" className="sr-only">
          {isAr ? 'عنوان المهمة الجديدة' : 'New task title'}
        </label>
        <input
          id="new-task-title"
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder={isAr ? 'أضف مهمة مخصصة (مثال: ترجمة شهادة الميلاد)...' : 'Add a custom task (e.g. Translate birth certificate)...'}
          className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1427] px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30 min-h-[44px]"
        />
        <label htmlFor="new-task-cat" className="sr-only">
          {isAr ? 'تصنيف المهمة' : 'Task category'}
        </label>
        <select
          id="new-task-cat"
          value={newCat}
          onChange={(e) => setNewCat(e.target.value as ChecklistItem['category'])}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1427] px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-teal-600 focus:outline-none min-h-[44px]"
        >
          {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
            <option key={c.id} value={c.id}>
              {isAr ? c.ar : c.en}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={!newTitle.trim()}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-600 disabled:opacity-50 transition-colors min-h-[44px] shrink-0"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{isAr ? 'إضافة مهمة' : 'Add Task'}</span>
        </button>
      </form>

      {/* Category tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setCatFilter(opt.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
              catFilter === opt.id
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] text-slate-700 dark:text-slate-300'
            }`}
          >
            {isAr ? opt.ar : opt.en}
          </button>
        ))}
      </div>

      {/* Checklist items */}
      <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34]">
        {visible.map((item) => {
          const done = completedSet.has(item.id);
          return (
            <div key={item.id} className="flex items-start justify-between gap-4 p-5">
              <label className="flex items-start gap-3.5 cursor-pointer flex-1 min-w-0">
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => onToggleItem(item.id)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-teal-700 focus:ring-teal-500 shrink-0"
                />
                <div className="space-y-1 min-w-0">
                  <p
                    className={`text-sm sm:text-base font-bold ${
                      done
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-900 dark:text-slate-50'
                    }`}
                  >
                    {isAr ? item.titleAr : item.titleEn}
                  </p>
                  {(item.descAr || item.descEn) && (
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {isAr ? item.descAr : item.descEn}
                    </p>
                  )}
                </div>
              </label>

              {item.isCustom && (
                <button
                  type="button"
                  onClick={() => onDeleteItem(item.id)}
                  aria-label={isAr ? `حذف ${item.titleAr}` : `Delete ${item.titleEn}`}
                  className="p-2 text-slate-400 hover:text-rose-500 shrink-0 min-h-[40px] min-w-[40px] flex items-center justify-center"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
