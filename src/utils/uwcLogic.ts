import type { ChecklistItem, Country, EligibilityStatus, Lang, Region } from '../types';

/** Converts a 2-letter ISO code into a regional indicator flag emoji. */
export function getFlagEmoji(code: string): string {
  if (!code || code.length !== 2) return '🌍';
  const upper = code.toUpperCase();
  if (!/^[A-Z]{2}$/.test(upper)) return '🌍';
  const base = 127397;
  return String.fromCodePoint(upper.charCodeAt(0) + base, upper.charCodeAt(1) + base);
}

export interface CountryFilterOptions {
  query?: string;
  region?: Region | 'All' | 'Arab';
  status?: EligibilityStatus | 'All';
}

/** Filters and orders countries keeping pinned Arab League nations first. */
export function filterCountries(countries: Country[], opts: CountryFilterOptions): Country[] {
  const q = (opts.query ?? '').trim().toLowerCase();
  const region = opts.region ?? 'All';
  const status = opts.status ?? 'All';

  return countries
    .filter((c) => {
      if (region === 'Arab' && !c.arab) return false;
      if (region !== 'All' && region !== 'Arab' && c.region !== region) return false;
      if (status !== 'All' && c.status !== status) return false;
      if (q) {
        const hay = `${c.ar} ${c.en} ${c.code} ${c.region}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .slice()
    .sort((a, b) => {
      const pa = a.pinOrder ?? 9999;
      const pb = b.pinOrder ?? 9999;
      if (pa !== pb) return pa - pb;
      return a.en.localeCompare(b.en);
    });
}

export interface CycleCountdown {
  targetYear: number;
  cohortLabel: string;
  milestoneAr: string;
  milestoneEn: string;
  daysLeft: number;
  hoursLeft: number;
  phase: 'opening' | 'peak' | 'interviews' | 'results';
}

/**
 * Computes the next UWC annual admissions milestone deterministically relative to `now`.
 */
export function computeCycleCountdown(now: Date = new Date()): CycleCountdown {
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth(); // 0 = Jan ... 11 = Dec

  let targetDate: Date;
  let milestoneAr: string;
  let milestoneEn: string;
  let phase: CycleCountdown['phase'];
  let targetYear = y;

  if (m < 2) {
    // Jan - Feb: peak interview season -> Decisions March 31
    targetDate = new Date(Date.UTC(y, 2, 31, 23, 59, 0));
    milestoneAr = 'إعلان نتائج الترشيح في أغلب اللجان';
    milestoneEn = 'Most National Committee offers released';
    phase = 'interviews';
    targetYear = y;
  } else if (m < 7) {
    // Mar - Jul: next cycle opens Sept 1
    targetDate = new Date(Date.UTC(y, 8, 1, 0, 0, 0));
    milestoneAr = 'بداية فتح بوابة الدورة القادمة للجان الوطنية';
    milestoneEn = 'Next admissions cycle opens across committees';
    phase = 'results';
    targetYear = y + 1;
  } else if (m < 10) {
    // Aug - Oct: early deadlines Nov 15
    targetDate = new Date(Date.UTC(y, 10, 15, 23, 59, 0));
    milestoneAr = 'الموجة الأولى من مواعيد إغلاق التقديم';
    milestoneEn = 'First major wave of application deadlines';
    phase = 'opening';
    targetYear = y + 1;
  } else {
    // Nov - Dec: winter deadlines Jan 31 next year
    targetDate = new Date(Date.UTC(y + 1, 0, 31, 23, 59, 0));
    milestoneAr = 'الموجة الشتوية لإغلاق ملفات القبول';
    milestoneEn = 'Winter deadline wave for National Committees';
    phase = 'peak';
    targetYear = y + 1;
  }

  const diffMs = Math.max(0, targetDate.getTime() - now.getTime());
  const daysLeft = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hoursLeft = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  return {
    targetYear,
    cohortLabel: `${targetYear}–${targetYear + 2}`,
    milestoneAr,
    milestoneEn,
    daysLeft,
    hoursLeft,
    phase,
  };
}

export function calculateChecklistProgress(items: ChecklistItem[], completedIds: string[]): {
  completed: number;
  total: number;
  percent: number;
} {
  const total = items.length;
  if (total === 0) return { completed: 0, total: 0, percent: 0 };
  const set = new Set(completedIds);
  const completed = items.filter((item) => set.has(item.id)).length;
  return {
    completed,
    total,
    percent: Math.round((completed / total) * 100),
  };
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function formatRelativeHours(hoursAgo: number, lang: Lang): string {
  if (hoursAgo < 1) return lang === 'ar' ? 'الآن' : 'Just now';
  if (hoursAgo < 24) {
    if (lang === 'ar') {
      if (hoursAgo === 1) return 'منذ ساعة';
      if (hoursAgo === 2) return 'منذ ساعتين';
      if (hoursAgo <= 10) return `منذ ${hoursAgo} ساعات`;
      return `منذ ${hoursAgo} ساعة`;
    }
    return `${hoursAgo}h ago`;
  }
  const days = Math.floor(hoursAgo / 24);
  if (lang === 'ar') {
    if (days === 1) return 'منذ يوم واحد';
    if (days === 2) return 'منذ يومين';
    if (days <= 10) return `منذ ${days} أيام`;
    return `منذ ${days} يوماً`;
  }
  return days === 1 ? '1 day ago' : `${days} days ago`;
}

/**
 * Deterministic built-in bilingual UWC Mentor guide (works offline with zero API calls).
 */
export function getOfflineMentorReply(question: string, lang: Lang): string {
  const q = question.toLowerCase();

  // Founder & Platform Creator Intelligence
  if (/زناتي|عبدالسلام|عبد السلام|zanati|abdulsalam|صنع|مؤسس|صاحب|من قام|من نحن|creator|founder|who made|who built|créateur|créé|cree|fondateur|qui a|fundador|creador|निर्माता|संस्थापक|谁创立|创办人|作者/i.test(q)) {
    if (lang === 'ar') {
      return 'تم ابتكار وتطوير منصة بوصلة UWC العالمية بالكامل بواسطة الطالب زناتي عبدالسلام (Zanati Abdulsalam). صممت هذه المنصة كمبادرة طلابية مستقلة لكسر حواجز المعلومات وتسهيل التقديم لكليات العالم المتحد مجاناً لكل الطلاب في 199 دولة وإقليماً، مع توفير دليل الكليات الـ18 بصور واقعية، وحاسبة المنح، ومحاكي المقابلات، بدون أي نوافذ منبثقة مزعجة.';
    }
    if (lang === 'fr') {
      return 'La plateforme UWC Compass a été conçue et créée par l’étudiant Zanati Abdulsalam. Cette initiative vise à démocratiser l’accès aux bourses UWC pour les étudiants de 199 pays, avec des outils d’éligibilité, des simulations d’entretien et un simulateur de bourses.';
    }
    if (lang === 'es') {
      return 'La plataforma UWC Compass fue creada por el estudiante Zanati Abdulsalam para facilitar el acceso gratuito y transparente a las 18 escuelas UWC y sus becas para postulantes de 199 países.';
    }
    if (lang === 'hi') {
      return 'UWC Compass मंच का निर्माण छात्र ज़नाती अब्दुलसलाम (Zanati Abdulsalam) द्वारा किया गया है, ताकि 199 देशों के छात्रों के लिए छात्रवृत्ति आवेदन पारदर्शी और निःशुल्क हो सके।';
    }
    if (lang === 'zh') {
      return 'UWC Compass 全球超级平台由学生 Zanati Abdulsalam 独立构想与开发。其初衷是打破信息壁垒，为全球199个国家和地区的学生提供透明、免费的世界联合学院申请向导与100%全额奖学金规划。';
    }
    return 'The UWC Compass platform was created and built by student Zanati Abdulsalam. It was developed as a student-led initiative to democratize access to United World Colleges for applicants across all 199 countries, providing transparent guidance, verified college imagery, scholarship calculations, and interview coaching for free.';
  }

  // Platform Features & Capabilities
  if (/مميزات|خصائص|كيف استخدم|كيف أستخدم|features|what is this|platform|super-app|تطبيق/.test(q)) {
    return lang === 'ar'
      ? 'منصة UWC Compass تقدم لك حزمة متكاملة: (1) مسح أهلية 199 دولة مع تصنيف اللجان الوطنية، (2) دليل الكليات الـ18 مع صور حقيقية للحرم الخارجي والمرافق الداخلية وروابط التسجيل المباشرة، (3) حاسبة الدعم المالي والمنح المبنية على الحاجة، (4) محاكي المقابلات ومراجع المقالات، (5) قائمة جاهزية من 8 مراحل، و(6) تحديث إخباري حي كل 48 ساعة.'
      : 'UWC Compass provides: (1) Eligibility scanner for 199 countries, (2) 18 Colleges guide with real exterior & interior photography and direct application portals, (3) Need-based scholarship calculator, (4) Interview simulator and essay coach, (5) 8-stage readiness checklist, and (6) 48-hour live news intelligence hub.';
  }

  // Registration & Portals
  if (/تسجيل|تقديم|بوابة|رابط|بوابات|portal|apply|registration|link/.test(q)) {
    return lang === 'ar'
      ? 'يمكنك التقديم عبر مسارين رسميين: (1) بوابة التقديم المركزية الموحدة (apply.uwc.org) لمعظم اللجان الوطنية والمسار المباشر، و(2) مسار الاختيار العالمي (uwc.org/gsp) للتقديم المباشر للكليات بدون لجان وطنية. راجع أيضاً قسم الكليات الـ18 لتجد رابط التقديم المباشر الخاص بكل كلية.'
      : 'You can apply via: (1) Central UWC Application Portal (apply.uwc.org) for most National Committees and direct pathways, and (2) Global Selection Programme (uwc.org/gsp) for direct college choice. Visit the 18 Colleges tab for individual direct application links.';
  }
  if (/ليبيا|libya|شمال أفريقيا|مصر|تونس|الجزائر|المغرب|egypt|tunisia|algeria|morocco/.test(q)) {
    return lang === 'ar'
      ? 'تضم ليبيا ومعظم دول شمال أفريقيا والمشرق لجاناً وطنية نشطة (NC). يمكنك التقديم مباشرة عبر موقع اللجنة الوطنية في بلدك، وتبدأ أغلب الدورات بين الخريف والشتاء. القبول مبني على شخصيتك وقيمك ثم تُحدد المنحة المالية (قد تصل إلى 100%) حسب حاجة الأسرة. خطوتك الأولى: تحقق من شرط العمر في لجنتك وجهز كشوف آخر سنتين ومقالاتك الشخصية.'
      : 'Libya and most North African & Levant countries have active National Committees (NC). Apply directly through your country’s committee portal—windows typically run from autumn to winter. Selection focuses on character and potential first, followed by need-based scholarships up to 100%. Start by verifying your age eligibility window, gathering two years of transcripts, and drafting authentic essays.';
  }

  if (/منح|تكاليف|فلوس|مجاني|financial|scholarship|cost|fee|money|aid/.test(q)) {
    return lang === 'ar'
      ? 'منح UWC مبنية على الحاجة المالية الفعلية (Need-Based) وليس على القدرة على الدفع. أغلب اللجان الوطنية توفر منحاً جزئية أو كاملة تصل إلى 100% وتشمل الرسوم الدراسية والسكن والطعام (وأحياناً السفر). نصيحة: لا تتردد في التقديم بسبب الظروف المادية، وكن واضحاً ودقيقاً عند ملء استمارة الأسرة بعد اجتياز المرحلة الأولى.'
      : 'UWC scholarships through National Committees are strictly need-based. Over 70–80% of NC-selected scholars receive partial to full funding (up to 100% covering tuition, boarding, meals, and often travel). Never hold back because of finances—keep household documentation clear and accurate for the aid review stage.';
  }

  if (/مقابل|interview|سؤال|اسئل|لجنة/.test(q)) {
    return lang === 'ar'
      ? 'لإنجاح مقابلة UWC: (1) استمع للسؤال كاملاً ولا تتسرع في الإجابة، (2) شارك قصصاً واقعية من حياتك بدلاً من الكلام الإنشائي، (3) عند سؤالك عن موضوع جدلي أظهر قدرة على رؤية أكثر من زاوية، (4) جهّز سؤالين ذكيين لطرحهما على اللجنة في نهاية المقابلة. جرّب قسم «التدريب والمحاكاة» في التطبيق للتمرين.'
      : 'To excel in a UWC interview: (1) listen fully and pause briefly before answering, (2) anchor points in real personal stories rather than clichés, (3) show nuance when discussing controversial issues, and (4) prepare 2 thoughtful questions for your panel at the end. Practice in the Simulator tab to sharpen your timing.';
  }

  if (/مقال|essay|كتابة|تعبير|write/.test(q)) {
    return lang === 'ar'
      ? 'أفضل مقالات UWC تكون صادقة، محددة، ومركّزة على الوعي بالذات. استخدم قاعدة (موقف → تصرّف → ما تعلمته). تجنب سرد جميع إنجازاتك في فقرة واحدة، وركّز على تجربة واحدة غيّرت نظرتك لنفسك أو لمجتمعك. لا تطلب من أحد أن يكتب المقال بدلاً منك لأن صوتك الشخصي هو ما تبحث عنه اللجنة.'
      : 'The strongest UWC essays are honest, specific, and reflective. Follow the arc: Moment → Action → Reflection. Instead of listing every award, zoom in on one experience that shifted how you see yourself or your community. Keep your authentic voice—panels immediately spot over-edited essays.';
  }

  if (/كلي|مدرس|أفضل كلية|best college|compare|مقارنة|atlantic|adriatic|mahindra|pearson|dilijan|mostar|bosch/.test(q)) {
    return lang === 'ar'
      ? 'لا توجد كلية واحدة "أفضل" للجميع؛ بل توجد كلية أنسب لشخصيتك وأهدافك. على سبيل المثال: أدرياتيك تشتهر بالموسيقى، روبرت بوش بالاستدامة والطاقة، بيرسون بعلوم البحار، موستار ببناء السلام، وماهيندرا بالعمل الريفي والبيئي. افتح قسم «الكليات الـ18» واختر حتى 3 كليات للمقارنة المباشرة.'
      : 'There is no single “best” UWC—every college has a distinct rhythm. For instance, Adriatic shines in chamber music, Robert Bosch in renewable sustainability, Pearson in marine science, Mostar in post-conflict reconciliation, and Mahindra in rural service. Open the 18 Colleges tab and compare up to 3 side by side.';
  }

  if (/لاجئ|سودان|سوريا|يمن|صومال|حرب|refugee|sudan|syria|yemen|somalia|no committee|gsp/.test(q)) {
    return lang === 'ar'
      ? 'حركة UWC لا تمنع أي جنسية من التقديم. إذا كانت لجنتك الوطنية متوقفة مؤقتاً بسبب نزاع أو لا توجد لجنة في بلدك، يمكنك التقديم عبر «مبادرة UWC للاجئين» أو «البرنامج العالمي للاختيار (GSP)». راجع حالة بلدك داخل قسم الدول للحصول على خطوات المسار البديل.'
      : 'UWC excludes no nationality. If your local National Committee is paused due to conflict or your country has none, you can apply through the UWC Refugee Initiative or the Global Selection Programme (GSP). Check your country inside the Countries tab for exact alternative pathway guidance.';
  }

  if (/لغة|إنجليزي|انجليزي|english|ielts|toefl/.test(q)) {
    return lang === 'ar'
      ? 'لا تشترط أغلب اللجان الوطنية شهادة IELTS أو TOEFL عند التقديم المبدئي. الأهم هو قدرتك على التعبير بوضوح وفهم الأفكار الأساسية، وتقدم الكليات دعماً لغوياً (English B / الدعم الأكاديمي) بعد القبول للطلاب القادمين من أنظمة تعليم غير ناطقة بالإنجليزية.'
      : 'Most National Committees do not require IELTS or TOEFL scores during initial applications. What matters is clear expression and willingness to learn—UWC colleges also provide structured IB language support after admission.';
  }

  if (/عمر|سن|age|ib|بكالوريا/.test(q)) {
    return lang === 'ar'
      ? 'البرنامج الأساسي في UWC هو دبلوم البكالوريا الدولية (IBDP) ومدته سنتان، ويقبل عادةً الطلاب بين 16 و18 عاماً عند بداية الدراسة (وتختلف حدود تاريخ الميلاد قليلاً من لجنة وطنية لأخرى، لذلك راجع موقع لجنتك للتأكيد الدقيق).'
      : 'The core UWC offering is the two-year IB Diploma Programme (IBDP), generally for students aged 16–18 upon entry. Exact birth-date cutoffs vary slightly by National Committee, so always verify your local committee portal.';
  }

  return lang === 'ar'
    ? 'أهلاً بك! بصفتي دليلك السريع داخل UWC Compass، يمكنني مساعدتك في: (1) الأهلية والتقديم حسب بلدك (مثل ليبيا والدول العربية)، (2) المنح المبنية على الحاجة، (3) مقارنة الكليات الـ18، (4) نصائح المقالات والمقابلات، و(5) متطلبات اللغة والعمر. اكتب سؤالك بتحديد أكثر وسأعطيك خطوة عملية واضحة.'
    : 'Welcome! I can help you right away with: (1) country eligibility & pathways, (2) need-based scholarships, (3) comparing the 18 UWC colleges, (4) essay and interview tips, and (5) age or English requirements. Ask a specific question for a tailored, practical answer.';
}
