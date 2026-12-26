import { useEffect, useRef, useState } from 'react';
import { AlertCircle, BookOpen, Loader2, Send, Trash2 } from 'lucide-react';
import type { ChatMessage, Lang } from '../types';
import { getOfflineMentorReply } from '../utils/uwcLogic';

interface Props {
  lang: Lang;
  pendingPrompt: string | null;
  onClearPendingPrompt: () => void;
}

type MentorMode = 'offline' | 'live';

const STARTERS: Record<Lang, string[]> = {
  ar: [
    'من هو صانع ومؤسس هذه المنصة وما قصته؟',
    'ما هي مميزات المنصة وكيف استخدمها للتقديم؟',
    'كيف تعمل المنح الكاملة 100% المبنية على الحاجة؟',
    'ما هي روابط وبوابات التقديم والتسجيل الرسمية للكليات؟',
    'كيف أكتب مقال قبول صادق ومميز لـ UWC؟',
    'ما هي خطوات التقديم والمنح لمتقدم من ليبيا والعالم العربي؟',
  ],
  en: [
    'Who created this platform and why was it made?',
    'What features does UWC Compass offer and how do I use them?',
    'How do 100% need-based scholarships work across UWC?',
    'Where are the official direct application portals?',
    'How do I write an authentic UWC admissions essay?',
    'How do I apply without a local committee or as a refugee?',
  ],
  fr: [
    'Qui a créé cette plateforme et quelle est son histoire ?',
    'Comment fonctionnent les bourses à 100% basées sur les besoins ?',
    'Quelles sont les fonctionnalités offertes par la plateforme ?',
    'Où trouver les portails officiels de candidature directe ?',
  ],
  es: [
    '¿Quién creó esta plataforma y cuál es su misión?',
    '¿Cómo funcionan las becas del 100% basadas en necesidad económica?',
    '¿Cuáles son las características principales de la plataforma?',
    '¿Cuáles son los portales oficiales de inscripción?',
  ],
  hi: [
    'इस मंच का निर्माण किसने किया और इसका उद्देश्य क्या है?',
    '100% आवश्यकता-आधारित छात्रवृत्ति कैसे प्राप्त करें?',
    'UWC में प्रवेश के लिए आधिकारिक आवेदन पोर्टल कौन से हैं?',
    'आवेदन निबंध और साक्षात्कार की तैयारी कैसे करें?',
  ],
  zh: [
    '是谁创立并开发了这个 UWC 平台？其创办背景是什么？',
    '如何申请高达 100% 的全额经济需求奖学金？',
    'UWC 官方报名申请入口与全国委员会网关在哪里？',
    '如何撰写高质量且打动招生委员会的个人申请文书？',
  ],
};

const WELCOME_MESSAGES: Record<Lang, string> = {
  ar: 'مرحباً بك في مرشد UWC Compass الذكي! المنصة صممها الطالب زناتي عبدالسلام لتمكينك من كل أسرار القبول والمنح في 18 كلية عبر 199 دولة. اسألني عن المؤسس، المنح، الكليات، أو المقابلات!',
  en: 'Welcome to the UWC Compass AI Mentor! Engineered by student founder Zanati Abdulsalam to empower applicants across 199 countries. Ask me about the founder, 100% need-based scholarships, the 18 colleges, or interview prep!',
  fr: 'Bienvenue sur le Mentor IA UWC Compass ! Conçu par l’étudiant fondateur Zanati Abdulsalam pour vous guider vers les 18 collèges et les bourses.',
  es: '¡Bienvenido al Mentor IA de UWC Compass! Desarrollado por el estudiante fundador Zanati Abdulsalam para orientarte sobre las 18 escuelas y becas.',
  hi: 'UWC Compass AI मेंटर में आपका स्वागत है! छात्र संस्थापक ज़नाती अब्दुलसलाम द्वारा 199 देशों के आवेदकों की सहायता हेतु निर्मित।',
  zh: '欢迎使用 UWC Compass 智能导师！本平台由学生创办者 Zanati Abdulsalam 倾力打造，为全球199个国家学子提供全方位申请咨询。',
};

export function MentorView({ lang, pendingPrompt, onClearPendingPrompt }: Props) {
  const isAr = lang === 'ar';
  const [mode, setMode] = useState<MentorMode>('offline');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorState, setErrorState] = useState<{ message: string; lastQuery: string } | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      source: 'offline',
      timestamp: Date.now(),
      text: WELCOME_MESSAGES[lang] || WELCOME_MESSAGES.en,
    },
  ]);

  const endRef = useRef<HTMLDivElement | null>(null);

  const sendMessage = async (textToSend: string, overrideMode?: MentorMode) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    const activeMode = overrideMode ?? mode;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setErrorState(null);

    if (activeMode === 'offline') {
      const reply = getOfflineMentorReply(trimmed, lang);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now() + 1}`,
          role: 'assistant',
          source: 'offline',
          text: reply,
          timestamp: Date.now(),
        },
      ]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, language: lang, mode: 'chat' }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorState({
          message: data?.error || (isAr ? 'تعذر الحصول على رد من المرشد الحي.' : 'Could not get a reply from the live mentor.'),
          lastQuery: trimmed,
        });
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            source: 'gemini',
            text: data.reply,
            timestamp: Date.now(),
          },
        ]);
      }
    } catch {
      setErrorState({
        message: isAr
          ? 'تعذر الاتصال بالخادم. يمكنك الإجابة عن نفس السؤال فوراً عبر الدليل المدمج.'
          : 'Unable to reach the server. You can answer this question immediately using the Built-in Guide.',
        lastQuery: trimmed,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (pendingPrompt) {
      sendMessage(pendingPrompt);
      onClearPendingPrompt();
    }
  }, [pendingPrompt]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setErrorState(null);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        source: 'offline',
        timestamp: Date.now(),
        text: isAr
          ? 'تم بدء محادثة جديدة. ما السؤال الذي يدور في ذهنك حول UWC؟'
          : 'Started a fresh conversation. What would you like to ask about UWC?',
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {isAr ? 'المرشد الذكي للقبول (UWC Mentor)' : 'UWC Admissions Mentor'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            {isAr
              ? 'احصل على إجابات موثوقة بالعربية والإنجليزية حول الأهلية، المنح، المقالات، والمقابلات — سواء عبر الدليل المدمج الفوري أو المرشد الحي.'
              : 'Get clear Arabic or English guidance on eligibility, scholarships, essays, and interviews—using either the instant Built-in Guide or the Live AI Mentor.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0D162B]">
            <button
              type="button"
              onClick={() => setMode('offline')}
              className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[36px] ${
                mode === 'offline'
                  ? 'bg-white dark:bg-[#182848] text-slate-900 dark:text-slate-50 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {isAr ? 'الدليل المدمج' : 'Built-in Guide'}
            </button>
            <button
              type="button"
              onClick={() => setMode('live')}
              className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[36px] ${
                mode === 'live'
                  ? 'bg-white dark:bg-[#182848] text-slate-900 dark:text-slate-50 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {isAr ? 'المرشد الحي' : 'Live AI'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            aria-label={isAr ? 'مسح المحادثة' : 'Clear conversation'}
            className="rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[42px] min-w-[42px] flex items-center justify-center"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Starter prompts */}
      <div className="flex flex-wrap gap-2">
        {(STARTERS[lang] || STARTERS.en).map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendMessage(prompt)}
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C34] px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-600/50 dark:hover:border-teal-400/50 transition-colors text-start"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Conversation shell */}
      <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111C34] overflow-hidden">
        <div className="max-h-[480px] min-h-[300px] overflow-y-auto p-5 sm:p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 dark:bg-[#182644] text-slate-800 dark:text-slate-100'
                }`}
              >
                {msg.role === 'assistant' && msg.source && (
                  <p className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 mb-1">
                    {msg.source === 'gemini'
                      ? isAr ? 'المرشد الحي' : 'Live AI'
                      : isAr ? 'الدليل المدمج' : 'Built-in Guide'}
                  </p>
                )}
                <p>{msg.text}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 dark:bg-[#182644] px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                <Loader2 className="h-4 w-4 animate-spin text-teal-600" aria-hidden="true" />
                <span>{isAr ? 'جاري صياغة الرد...' : 'Preparing response...'}</span>
              </div>
            </div>
          )}

          {errorState && (
            <div
              role="alert"
              className="rounded-xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/35 p-4 text-sm text-amber-900 dark:text-amber-200 space-y-3"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <p>{errorState.message}</p>
              </div>
              <button
                type="button"
                onClick={() => sendMessage(errorState.lastQuery, 'offline')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isAr ? 'أجب عبر الدليل المدمج الآن' : 'Answer with Built-in Guide'}</span>
              </button>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-slate-200 dark:border-slate-800 p-3 sm:p-4 bg-slate-50 dark:bg-[#0C162B]"
        >
          <label htmlFor="mentor-input" className="sr-only">
            {isAr ? 'اكتب سؤالك للمرشد' : 'Ask the mentor a question'}
          </label>
          <input
            id="mentor-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isAr
                ? 'اسأل عن ليبيا، المنح، المقالات، الكليات الـ18...'
                : 'Ask about eligibility, scholarships, essays, or colleges...'
            }
            className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111C34] px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30 min-h-[44px]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-600 disabled:opacity-50 transition-colors min-h-[44px] shrink-0"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{isAr ? 'إرسال' : 'Send'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
