import { useEffect, useMemo, useState } from 'react';
import {
  Calculator,
  CheckSquare,
  Globe2,
  GraduationCap,
  Home,
  Info,
  Languages,
  MessageSquare,
  Moon,
  Newspaper,
  PenLine,
  Sun,
} from 'lucide-react';
import { AboutView } from './components/AboutView';
import { CalculatorView } from './components/CalculatorView';
import { ChecklistView } from './components/ChecklistView';
import { CollegesView } from './components/CollegesView';
import { CountriesView } from './components/CountriesView';
import { MentorView } from './components/MentorView';
import { NewsView } from './components/NewsView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OverviewView } from './components/OverviewView';
import { PracticeView } from './components/PracticeView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { DEFAULT_CHECKLIST } from './data/content';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from './data/translations';
import type { ChecklistItem, Lang, TabId, Theme } from './types';
import { calculateChecklistProgress } from './utils/uwcLogic';

const STORAGE_LANG = 'uwc-compass-lang';
const STORAGE_THEME = 'uwc-compass-theme';
const STORAGE_CHECKLIST_ITEMS = 'uwc-compass-checklist-items-v1';
const STORAGE_CHECKLIST_DONE = 'uwc-compass-checklist-done-v1';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG);
      const validLangs: Lang[] = ['ar', 'en', 'fr', 'es', 'hi', 'zh'];
      return validLangs.includes(saved as Lang) ? (saved as Lang) : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [now, setNow] = useState<Date>(() => new Date());
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [openCollegeId, setOpenCollegeId] = useState<string | null>(null);
  const [pendingMentorPrompt, setPendingMentorPrompt] = useState<string | null>(null);

  const [customItems, setCustomItems] = useState<ChecklistItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CHECKLIST_ITEMS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CHECKLIST_DONE);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const allChecklistItems = useMemo(
    () => [...DEFAULT_CHECKLIST, ...customItems],
    [customItems]
  );

  const checklistStats = useMemo(
    () => calculateChecklistProgress(allChecklistItems, completedIds),
    [allChecklistItems, completedIds]
  );

  const isAr = lang === 'ar';

  // Sync HTML dir/lang and theme class
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_LANG, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#091124' : '#F7F9FC');
    }
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHECKLIST_ITEMS, JSON.stringify(customItems));
    } catch {
      // ignore storage errors
    }
  }, [customItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHECKLIST_DONE, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  // Refresh clock every 60 seconds for live countdown
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const navigate = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleCompare = (collegeId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(collegeId)) return prev.filter((id) => id !== collegeId);
      if (prev.length >= 3) return prev;
      return [...prev, collegeId];
    });
  };

  const handleOpenCollegeFromOverview = (collegeId: string) => {
    setOpenCollegeId(collegeId);
    navigate('colleges');
  };

  const handleAskMentor = (prompt: string) => {
    setPendingMentorPrompt(prompt);
    navigate('mentor');
  };

  const handleToggleChecklistItem = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAddChecklistItem = (title: string, category: ChecklistItem['category']) => {
    const newItem: ChecklistItem = {
      id: `custom-${Date.now()}`,
      category,
      titleAr: title,
      titleEn: title,
      descAr: '',
      descEn: '',
      isCustom: true,
    };
    setCustomItems((prev) => [...prev, newItem]);
  };

  const handleDeleteChecklistItem = (id: string) => {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
    setCompletedIds((prev) => prev.filter((x) => x !== id));
  };

  const handleResetChecklist = () => {
    setCompletedIds([]);
    setCustomItems([]);
  };

  const navTexts = TRANSLATIONS[lang].nav;

  const desktopNav: Array<{ id: TabId; label: string }> = [
    { id: 'countries', label: navTexts.countries },
    { id: 'colleges', label: navTexts.colleges },
    { id: 'calculator', label: navTexts.calculator },
    { id: 'practice', label: navTexts.practice },
    { id: 'mentor', label: navTexts.mentor },
    { id: 'news', label: navTexts.news },
    { id: 'about', label: navTexts.about },
  ];

  const mobileTabs: Array<{ id: TabId; label: string; Icon: typeof Home }> = [
    { id: 'overview', label: navTexts.overview, Icon: Home },
    { id: 'countries', label: navTexts.countries, Icon: Globe2 },
    { id: 'colleges', label: navTexts.colleges, Icon: GraduationCap },
    { id: 'calculator', label: navTexts.calculator, Icon: Calculator },
    { id: 'about', label: navTexts.about, Icon: Info },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 dark:bg-[#091124] dark:text-slate-100 transition-colors duration-200 flex flex-col">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-30 h-14 md:h-16 border-b border-slate-200 dark:border-slate-800/80 bg-[#F7F9FC]/92 dark:bg-[#091124]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigate('overview')}
            className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
          >
            UWC Compass
          </button>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden md:flex items-center gap-5 text-sm font-medium"
          >
            {desktopNav.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'border-teal-600 dark:border-teal-400 text-teal-700 dark:text-teal-300 font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => navigate('checklist')}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-600 transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            <CheckSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{navTexts.checklist}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8 pt-4 pb-safe-mobile md:pb-16">
        {/* Workspace Utility Strip: 6-Language, Theme, Install & News shortcut on mobile */}
        <div className="mb-6 flex items-center justify-between gap-2 border-b border-slate-200/80 dark:border-slate-800/70 pb-3 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* 6-Language Select */}
            <div className="relative inline-flex items-center">
              <label htmlFor="language-select" className="sr-only">
                Language
              </label>
              <Languages className="pointer-events-none absolute start-2.5 h-3.5 w-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <select
                id="language-select"
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="appearance-none rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] py-1.5 ps-8 pe-7 text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600/50 focus:border-teal-600 focus:outline-none min-h-[36px] cursor-pointer"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.native} ({opt.id.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? TRANSLATIONS[lang].theme.switchToLight : TRANSLATIONS[lang].theme.switchToDark}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600/50 transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              )}
              <span>
                {theme === 'dark'
                  ? TRANSLATIONS[lang].theme.light
                  : TRANSLATIONS[lang].theme.dark}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('news')}
              className="md:hidden inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0 min-h-[36px]"
            >
              <Newspaper className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>{isAr ? 'الأخبار' : 'News'}</span>
            </button>
            <PWAInstallButton lang={lang} />
          </div>
        </div>

        {/* Active View */}
        {activeTab === 'overview' && (
          <OverviewView
            lang={lang}
            now={now}
            checklistPercent={checklistStats.percent}
            checklistDone={checklistStats.completed}
            checklistTotal={checklistStats.total}
            onNavigate={navigate}
            onOpenCollege={handleOpenCollegeFromOverview}
          />
        )}

        {activeTab === 'countries' && (
          <CountriesView lang={lang} onAskMentor={handleAskMentor} />
        )}

        {activeTab === 'colleges' && (
          <CollegesView
            lang={lang}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            onClearCompare={() => setCompareIds([])}
            openCollegeId={openCollegeId}
            onSetOpenCollegeId={setOpenCollegeId}
            onAskMentor={handleAskMentor}
          />
        )}

        {activeTab === 'news' && (
          <NewsView lang={lang} now={now} onRefreshClock={() => setNow(new Date())} />
        )}

        {activeTab === 'calculator' && (
          <CalculatorView
            lang={lang}
            onNavigateToChecklist={() => navigate('checklist')}
            onNavigateToPractice={() => navigate('practice')}
          />
        )}

        {activeTab === 'practice' && <PracticeView lang={lang} />}

        {activeTab === 'mentor' && (
          <MentorView
            lang={lang}
            pendingPrompt={pendingMentorPrompt}
            onClearPendingPrompt={() => setPendingMentorPrompt(null)}
          />
        )}

        {activeTab === 'checklist' && (
          <ChecklistView
            lang={lang}
            items={allChecklistItems}
            completedIds={completedIds}
            onToggleItem={handleToggleChecklistItem}
            onAddItem={handleAddChecklistItem}
            onDeleteItem={handleDeleteChecklistItem}
            onReset={handleResetChecklist}
          />
        )}

        {activeTab === 'about' && (
          <AboutView
            lang={lang}
            onNavigateTab={(tab) => navigate(tab)}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="hidden md:block border-t border-slate-200 dark:border-slate-800/80 py-6 mt-auto">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 lg:px-8 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span>
              {isAr
                ? 'منصة UWC Compass — مبادرة طلابية مستقلة أسسها الطالب زناتي عبدالسلام.'
                : 'UWC Compass — independent student initiative founded by Zanati Abdulsalam.'}
            </span>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="text-teal-700 dark:text-teal-400 font-semibold hover:underline"
            >
              {navTexts.about}
            </button>
          </div>
          <a
            href="https://www.uwc.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-teal-700 dark:text-teal-300 hover:underline whitespace-nowrap"
          >
            uwc.org
          </a>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (64px + 56px top bar = 120px <= 15% of 844px) */}
      <nav
        aria-label={isAr ? 'شريط التنقل السفلي' : 'Mobile navigation'}
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-16 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1427]/95 backdrop-blur-md grid grid-cols-5 items-center"
      >
        {mobileTabs.map((item) => {
          const active = activeTab === item.id;
          const Icon = item.Icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center justify-center gap-1 h-full min-h-[44px] transition-colors ${
                active
                  ? 'text-teal-700 dark:text-teal-400 font-bold'
                  : 'text-slate-500 dark:text-slate-400 font-medium'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="text-[11px] leading-none whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      <OfflineIndicator lang={lang} />
    </div>
  );
}
