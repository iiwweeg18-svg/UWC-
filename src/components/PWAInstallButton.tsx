import { useState } from 'react';
import { Download, Share2, X, Check } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Lang } from '../types';

interface Props {
  lang: Lang;
  className?: string;
  variant?: 'nav' | 'hero' | 'social';
}

export function PWAInstallButton({ lang, className = '', variant = 'nav' }: Props) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showInlineGuide, setShowInlineGuide] = useState(false);
  const isAr = lang === 'ar';

  const label = isAr ? 'تثبيت التطبيق' : 'Install App';

  if (isInstalled) {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-lg border border-teal-500/30 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 ${className}`}>
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{isAr ? 'مثبّت كـ تطبيق' : 'Installed'}</span>
      </span>
    );
  }

  const handleInstallClick = () => {
    if (isInstallable) {
      install();
    } else {
      // Toggle smooth inline instructions card (NO popup modal)
      setShowInlineGuide((prev) => !prev);
    }
  };

  return (
    <div className="relative inline-block text-start">
      <button
        type="button"
        onClick={handleInstallClick}
        className={`inline-flex items-center gap-2 rounded-lg font-semibold transition-all shadow-xs ${
          variant === 'hero'
            ? 'bg-teal-600 hover:bg-teal-500 text-white px-5 py-2.5 text-sm ring-2 ring-teal-400/20 shadow-md'
            : 'border border-teal-600/30 bg-teal-600/10 px-3 py-2 text-xs text-teal-700 hover:bg-teal-600/20 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300 dark:hover:bg-teal-400/20'
        } ${className}`}
      >
        <Download className="h-4 w-4 animate-bounce" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {/* Discreet Inline Dropdown Card (NO intrusive popup modal) */}
      {showInlineGuide && (
        <div className="absolute start-0 top-full mt-2 z-30 w-80 max-w-[90vw] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111C34] p-4 shadow-xl text-xs space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <span className="font-bold text-slate-900 dark:text-slate-100">
              {isAr ? 'تثبيت UWC Compass مباشرة' : 'Direct App Installation'}
            </span>
            <button
              type="button"
              onClick={() => setShowInlineGuide(false)}
              aria-label={isAr ? 'إغلاق' : 'Close'}
              className="rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {isIOS
              ? isAr
                ? 'على آيفون/آيباد: اضغط على زر المشاركة (Share) في شريط سفاري، ثم اختر «إضافة إلى الشاشة الرئيسية».'
                : 'On iOS: Tap Share in Safari toolbar, then choose "Add to Home Screen".'
              : isAr
                ? 'على كروم أو المتصفح: اضغط على قائمة الخيارات (⋮) أعلى المتصفح واختر «تثبيت التطبيق» أو «إضافة للشاشة الرئيسية».'
                : 'In Chrome/Edge: Open browser menu (⋮) and select "Install App" or "Add to Home Screen".'}
          </p>

          <button
            type="button"
            onClick={() => setShowInlineGuide(false)}
            className="w-full rounded-md bg-teal-700 py-1.5 font-semibold text-white hover:bg-teal-600 transition-colors"
          >
            {isAr ? 'تم، شكراً' : 'Got it, thanks'}
          </button>
        </div>
      )}
    </div>
  );
}
