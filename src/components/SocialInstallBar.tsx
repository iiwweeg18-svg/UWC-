import { useState } from 'react';
import {
  Download,
  Share2,
  Copy,
  Check,
  Smartphone,
  ExternalLink,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Lang } from '../types';

interface Props {
  lang: Lang;
}

export function SocialInstallBar({ lang }: Props) {
  const isAr = lang === 'ar';
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [copied, setCopied] = useState(false);
  const [showInstallTip, setShowInstallTip] = useState(false);

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://ais-pre-xvicfq3dnor277reqkrq62-9912029181.europe-west2.run.app';

  const shareTextByLang: Record<Lang, string> = {
    ar: 'منصة بوصلة UWC العالمية — صنعها الطالب زناتي عبدالسلام لتسهيل التقديم لكليات العالم المتحد لـ 199 دولة، مع دليل الكليات الـ18 وحاسبة المنح والمرشد الذكي: ',
    en: 'UWC Compass Super-App — Built by student Zanati Abdulsalam to make applying to United World Colleges accessible for 199 countries with an 18-college directory, scholarship calculator & AI mentor: ',
    fr: 'UWC Compass — Créé par l’étudiant Zanati Abdulsalam pour rendre la candidature aux United World Colleges accessible à 199 pays : ',
    es: 'UWC Compass — Creado por el estudiante Zanati Abdulsalam para facilitar la postulación a United World Colleges en 199 países : ',
    hi: 'UWC Compass — छात्र ज़नाती अब्दुलसलाम द्वारा 199 देशों के लिए छात्रवृत्ति आवेदन आसान बनाने हेतु निर्मित: ',
    zh: 'UWC Compass 超级平台 — 由学生 Zanati Abdulsalam 创立，助全球199个国家学子申请世界联合学院（UWC）奖学金与全额资助：',
  };

  const shareText = (shareTextByLang[lang] || shareTextByLang.en) + currentUrl;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'UWC Global Compass',
          text: shareTextByLang[lang] || shareTextByLang.en,
          url: currentUrl,
        });
      } catch {
        // user cancelled
      }
    } else {
      handleCopyLink();
    }
  };

  const handleInstall = () => {
    if (isInstallable) {
      install();
    } else {
      setShowInstallTip((prev) => !prev);
    }
  };

  return (
    <section className="relative overflow-hidden rounded-2xl border-2 border-teal-500/40 bg-gradient-to-br from-teal-950/40 via-slate-900 to-[#0F172A] p-6 sm:p-8 shadow-xl text-white space-y-6">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-bold text-teal-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{isAr ? 'تثبيت مباشر ومشاركة المنصة' : 'Direct Install & Social Sharing'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            {isAr ? 'ثبّت التطبيق مباشرة وانشر المنصة للطلاب' : 'Install Directly & Share UWC Compass'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isAr
              ? 'تطبيق ويب تقدمي (PWA) فوري وسريع يعمل بدون اتصال، صممه الطالب زناتي عبدالسلام لتمكين جميع المتقدمين في 199 دولة.'
              : 'Zero-friction Progressive Web App working seamlessly offline, engineered by student Zanati Abdulsalam to empower applicants worldwide.'}
          </p>
        </div>

        {/* Action Buttons: Direct Install & Social Icons */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Direct Install Button */}
          {isInstalled ? (
            <div className="inline-flex items-center gap-2 rounded-xl bg-teal-600/30 border border-teal-400/40 px-4 py-2.5 text-xs font-bold text-teal-200">
              <Check className="h-4 w-4 text-teal-400" />
              <span>{isAr ? 'التطبيق مثبت بجهازك' : 'Installed on Device'}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleInstall}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg transition-transform active:scale-95 min-h-[46px] flex-1 sm:flex-initial"
            >
              <Download className="h-4 w-4 animate-bounce" />
              <span>{isAr ? 'تثبيت التطبيق مباشرة' : 'Install App Directly'}</span>
            </button>
          )}

          {/* Native Web Share */}
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-teal-500/40 bg-teal-500/10 hover:bg-teal-500/20 px-4 py-3 text-xs font-bold text-teal-200 transition-colors min-h-[46px]"
          >
            <Share2 className="h-4 w-4" />
            <span>{isAr ? 'مشاركة' : 'Share'}</span>
          </button>

          {/* Copy Link Button */}
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 px-4 py-3 text-xs font-bold text-white transition-colors min-h-[46px]"
          >
            {copied ? <Check className="h-4 w-4 text-teal-400" /> : <Copy className="h-4 w-4 text-slate-300" />}
            <span>{copied ? (isAr ? 'تم نسخ الرابط!' : 'Copied!') : (isAr ? 'نسخ الرابط' : 'Copy Link')}</span>
          </button>
        </div>
      </div>

      {/* Social Platforms Links */}
      <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs font-semibold text-slate-400">
          {isAr ? 'انشر عبر شبكات التواصل:' : 'Share across social media:'}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {/* WhatsApp */}
          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 px-3 py-1.5 text-xs font-bold text-[#25D366] transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          {/* Telegram */}
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareTextByLang[lang] || shareTextByLang.en)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#229ED9]/20 hover:bg-[#229ED9]/30 border border-[#229ED9]/40 px-3 py-1.5 text-xs font-bold text-[#229ED9] transition-colors"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Telegram</span>
          </a>

          {/* X / Twitter */}
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTextByLang[lang] || shareTextByLang.en)}&url=${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 text-xs font-bold text-white transition-colors"
          >
            <span>𝕏 / Twitter</span>
          </a>

          {/* Facebook */}
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1877F2]/20 hover:bg-[#1877F2]/30 border border-[#1877F2]/40 px-3 py-1.5 text-xs font-bold text-[#1877F2] transition-colors"
          >
            <span>Facebook</span>
          </a>
        </div>
      </div>

      {/* Inline Installation Helper (NO POPUP MODAL) */}
      {showInstallTip && (
        <div className="rounded-xl border border-teal-500/40 bg-teal-950/60 p-4 text-xs text-slate-200 space-y-2 animate-fadeIn">
          <p className="font-bold text-teal-300">
            {isAr ? 'كيفية تثبيت التطبيق بنقرة واحدة مباشرة من المتصفح:' : 'Direct One-Click Installation Instructions:'}
          </p>
          <p className="leading-relaxed">
            {isIOS
              ? isAr
                ? 'على أجهزة Apple (iPhone / iPad): اضغط على زر المشاركة (Share) في شريط Safari بالأسفل، ثم مرر واختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).'
                : 'On Apple devices (iPhone / iPad): Tap the Share button in Safari, then choose "Add to Home Screen".'
              : isAr
                ? 'على متصفح Chrome أو Edge أو أندرويد: انقر على قائمة الخيارات (⋮) أعلى يمين المتصفح واختر "تثبيت التطبيق" (Install App).'
                : 'In Chrome, Edge or Android: Click the three-dots menu (⋮) and choose "Install App" or "Add to Home screen".'}
          </p>
          <button
            type="button"
            onClick={() => setShowInstallTip(false)}
            className="text-[11px] font-bold text-teal-400 hover:underline"
          >
            {isAr ? 'إخفاء الإرشادات' : 'Dismiss tip'}
          </button>
        </div>
      )}
    </section>
  );
}
