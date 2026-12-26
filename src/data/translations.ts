import type { Lang } from '../types';

export interface AppTranslations {
  appName: string;
  tagline: string;
  nav: {
    overview: string;
    countries: string;
    colleges: string;
    calculator: string;
    news: string;
    practice: string;
    mentor: string;
    checklist: string;
    about: string;
  };
  theme: {
    light: string;
    dark: string;
    switchToLight: string;
    switchToDark: string;
  };
  install: {
    button: string;
    iosButton: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    close: string;
  };
  offlineNotice: string;
  about: {
    badge: string;
    title: string;
    subtitle: string;
    creatorTitle: string;
    creatorName: string;
    creatorBio: string;
    missionTitle: string;
    missionDesc: string;
    featuresTitle: string;
    feature1Title: string;
    feature1Desc: string;
    feature2Title: string;
    feature2Desc: string;
    feature3Title: string;
    feature3Desc: string;
    disclaimerTitle: string;
    disclaimerDesc: string;
  };
  calculator: {
    title: string;
    subtitle: string;
    countryLabel: string;
    ageLabel: string;
    incomeLabel: string;
    incomes: {
      low: string;
      modest: string;
      moderate: string;
      high: string;
    };
    resultTitle: string;
    aidEstimate: string;
    aidDesc: string;
    recommendedPathway: string;
    actionAdvice: string;
  };
  overview: {
    heroTitle: string;
    heroSubtitle: string;
    checkEligibility: string;
    exploreColleges: string;
    statCountries: string;
    statCountriesSub: string;
    statColleges: string;
    statCollegesSub: string;
    statScholarships: string;
    statScholarshipsSub: string;
    statReadiness: string;
    statReadinessSub: string;
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllColleges: string;
    latestNewsTitle: string;
    allNews: string;
    startPrepTitle: string;
  };
}

export const TRANSLATIONS: Record<Lang, AppTranslations> = {
  ar: {
    appName: 'UWC Compass',
    tagline: 'البوابة العالمية الشاملة لكليات العالم المتحد',
    nav: {
      overview: 'الرئيسية',
      countries: 'الدول والأهلية',
      colleges: 'الكليات الـ18',
      calculator: 'حاسبة المنح',
      news: 'الأخبار',
      practice: 'التدريب',
      mentor: 'المرشد الذكي',
      checklist: 'قائمة الجاهزية',
      about: 'من نحن',
    },
    theme: {
      light: 'نهاري',
      dark: 'ليلي',
      switchToLight: 'التبديل إلى الوضع النهاري',
      switchToDark: 'التبديل إلى الوضع الليلي',
    },
    install: {
      button: 'تثبيت التطبيق',
      iosButton: 'تثبيت على iOS',
      iosTitle: 'تثبيت UWC Compass على iPhone / iPad',
      iosStep1: 'اضغط على زر المشاركة (Share) في شريط Safari.',
      iosStep2: 'مرّر لأسفل واضغط على «إضافة إلى الشاشة الرئيسية».',
      close: 'فهمت',
    },
    offlineNotice: 'وضع عدم الاتصال — يتم استخدام البيانات المحفوظة محلياً.',
    about: {
      badge: 'نبذة عن المنصة والمطور',
      title: 'من نحن — منصة UWC Compass',
      subtitle: 'مبادرة تعليمية مستقلة صُممت لتمكين جميع الطلاب حول العالم من خوض تجربة كليات العالم المتحد بكل وضوح وثقة.',
      creatorTitle: 'مؤسس ومطوّر المنصة',
      creatorName: 'زناتي عبدالسلام (Zanati Abdulsalam)',
      creatorBio: 'أنا طالب شغوف بالتعليم الدولي وبناء جسور السلام والحوار بين الثقافات. طوّرت منصة UWC Compass بدافع شخصي لتيسير رحلة البحث والتقديم، بعدما لمست بنفسي مقدار التشتت وصعوبة الوصول للمعلومات الدقيقة حول اللجان الوطنية والمنح المالية للطلاب في منطقتنا وحول العالم.',
      missionTitle: 'رسالتنا وهدفنا',
      missionDesc: 'جعل التقديم على كليات العالم المتحد سهلاً، عادلاً، ومفهوماً لكل طالب في جميع دول العالم الـ199 دون استثناء، وتوضيح أن الظروف المادية لا تقف عائقاً أمام المنح المبنية على الحاجة.',
      featuresTitle: 'أركان المنصة الأساسية',
      feature1Title: 'تغطية عالمية شاملة (199 دولة)',
      feature1Desc: 'تحديد دقيق للمسار (لجان وطنية NC، برنامج عالمي GSP، مسارات بديلة للاجئين) مع تثبيت ليبيا وجميع الدول العربية الـ22 في الواجهة.',
      feature2Title: 'دليل الكليات الـ18 ومقارنة ثلاثية',
      feature2Desc: 'بيانات موثوقة وصور حقيقية للمرافق الخارجية والداخلية ومقارنة متزامنة للمناهج والبيئة والمناخ وبرامج CAS.',
      feature3Title: 'مرشد ذكي ومحاكي تدريب متعدد اللغات',
      feature3Desc: 'تدريب تفاعلي على المقالات والمقابلات مع تقييم ذاتي ودعم لـ6 لغات عالمية لخدمة كل طالب أينما كان.',
      disclaimerTitle: 'تنويه استقلالية',
      disclaimerDesc: 'منصة UWC Compass هي أداة مساعدة وإرشادية غير ربحية طورها الطالب زناتي عبدالسلام، وليست ممثلاً رسمياً قانونياً لحركة UWC. يُرجى دائماً مراجعة موقع لجنتك الوطنية المعتمد للتأكد من المواعيد النهائية.',
    },
    calculator: {
      title: 'حاسبة تقدير المنح والأهلية',
      subtitle: 'اكتشف مسار التقديم الأنسب ونسبة التغطية المالية التقديرية بناءً على وضعك وظروف أسرتك.',
      countryLabel: 'اختر بلدك أو إقامتك:',
      ageLabel: 'الفئة العمرية عند بدء الدراسة:',
      incomeLabel: 'مستوى الدخل السنوي للأسرة التقديري:',
      incomes: {
        low: 'محدود / دخل منخفض (يحتاج دعم كامل)',
        modest: 'متوسط بسيط (يحتاج منحة جزئية أو كاملة)',
        moderate: 'متوسط مستقر (قادر على مساهمة جزئية)',
        high: 'مرتفع (قادر على تحمل تكاليف كاملة)',
      },
      resultTitle: 'المسار والمنحة التقديرية لك',
      aidEstimate: 'تقدير الدعم المالي: حتى 100% (تغطية كاملة)',
      aidDesc: 'تقوم اللجان الوطنية (NC) بتقييم القبول بناءً على الشخصية والإمكانات أولاً، ثم تُمنح المنح الدراسية لتغطية الرسوم والسكن والطعام وفق الحاجة المثبتة.',
      recommendedPathway: 'المسار الموصى به:',
      actionAdvice: 'نصيحة البدء: جهّز كشوف درجات السنتين الأخيرتين وابدأ بكتابة مسودة مقالك في قسم التدريب.',
    },
    overview: {
      heroTitle: 'بوصلتك الشاملة للتقديم على كليات العالم المتحد (UWC)',
      heroSubtitle: 'تحقق من أهليتك في 199 دولة وإقليماً، قارن الكليات الـ18 جنباً إلى جنب، تابع آخر أخبار الدورة خلال 48 ساعة، وتدرّب على المقالات والمقابلات مع مرشد ذكي بالعربية والإنجليزية.',
      checkEligibility: 'تحقق من أهلية بلدك',
      exploreColleges: 'استكشف الكليات الـ18',
      statCountries: 'الدول والأقاليم المشمولة',
      statCountriesSub: 'تشمل ليبيا و22 دولة عربية',
      statColleges: 'الكليات العالمية',
      statCollegesSub: 'عبر 4 قارات مختلفة',
      statScholarships: 'المنح المبنية على الحاجة',
      statScholarshipsSub: 'تصل إلى تغطية كاملة عبر اللجان',
      statReadiness: 'تقدم قائمة الجاهزية',
      statReadinessSub: 'مهام مكتملة',
      featuredTitle: 'لمحة من الكليات العالمية',
      featuredSubtitle: 'بيئات سكنية متنوعة تجمع طلاب البكالوريا الدولية من أكثر من 90 جنسية.',
      viewAllColleges: 'عرض الكليات الـ18',
      latestNewsTitle: 'آخر التحديثات (48 ساعة)',
      allNews: 'كل الأخبار',
      startPrepTitle: 'ابدأ رحلتك الآن',
    },
  },

  en: {
    appName: 'UWC Compass',
    tagline: 'Global Navigator for United World Colleges',
    nav: {
      overview: 'Home',
      countries: 'Countries & Eligibility',
      colleges: '18 Colleges',
      calculator: 'Scholarship Estimator',
      news: 'News',
      practice: 'Practice',
      mentor: 'AI Mentor',
      checklist: 'Checklist',
      about: 'About Us',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
    },
    install: {
      button: 'Install App',
      iosButton: 'Install on iOS',
      iosTitle: 'Install UWC Compass on iPhone / iPad',
      iosStep1: 'Tap the Share button in the Safari toolbar.',
      iosStep2: 'Scroll down and tap “Add to Home Screen”.',
      close: 'Got it',
    },
    offlineNotice: 'Offline mode — showing cached local data.',
    about: {
      badge: 'About the Platform & Founder',
      title: 'About Us — UWC Compass',
      subtitle: 'An independent educational platform engineered to empower prospective students worldwide with transparent, accessible UWC guidance.',
      creatorTitle: 'Founder & Lead Developer',
      creatorName: 'Zanati Abdulsalam (زناتي عبدالسلام)',
      creatorBio: 'I am a passionate student devoted to international education, cross-cultural dialogue, and educational equity. I built UWC Compass to simplify the admissions journey for aspiring scholars everywhere, having witnessed firsthand how difficult it can be for youth from diverse backgrounds to navigate national committees, scholarship requirements, and campus fit.',
      missionTitle: 'Our Purpose',
      missionDesc: 'To make the United World Colleges admissions journey clear, equitable, and reachable for students across all 199 countries and territories—proving that financial circumstances should never prevent a qualified young leader from applying.',
      featuresTitle: 'Core Capabilities',
      feature1Title: 'Comprehensive 199-Country Directory',
      feature1Desc: 'Accurate pathways across National Committees (NC), the Global Selection Programme (GSP), and Refugee Initiatives, with Libya and 22 Arab League nations pinned first.',
      feature2Title: 'All 18 Colleges & 3-Way Comparator',
      feature2Desc: 'Rich campus photography of both exteriors and interior student life, paired with side-by-side IB curriculum, climate, and CAS comparisons.',
      feature3Title: 'Multi-Language Mentor & Simulator',
      feature3Desc: 'An essay and interview practice arena equipped with live word counters, self-check rubrics, and multilingual support across 6 major global languages.',
      disclaimerTitle: 'Independent Platform Notice',
      disclaimerDesc: 'UWC Compass is an independent informational project developed by student Zanati Abdulsalam. It is not an official legal affiliate of the UWC International Organization. Always check your verified National Committee portal for official deadlines.',
    },
    calculator: {
      title: 'Scholarship & Eligibility Estimator',
      subtitle: 'Estimate your financial aid tier, eligibility window, and optimal pathway based on family context.',
      countryLabel: 'Select your country of residence or nationality:',
      ageLabel: 'Age upon starting the IB Diploma Programme:',
      incomeLabel: 'Estimated annual household income tier:',
      incomes: {
        low: 'Limited / Low income (Needs 100% full aid)',
        modest: 'Modest income (Needs substantial or full aid)',
        moderate: 'Moderate income (Able to contribute partially)',
        high: 'High income (Able to cover standard fees)',
      },
      resultTitle: 'Estimated Aid Tier & Pathway',
      aidEstimate: 'Estimated Aid: Up to 100% Need-Based Coverage',
      aidDesc: 'National Committees evaluate admissions on merit, character, and values first. Financial aid is determined afterward according to demonstrated need.',
      recommendedPathway: 'Recommended Pathway:',
      actionAdvice: 'Next Step: Gather two years of school transcripts and draft your motivation essay in the Practice tab.',
    },
    overview: {
      heroTitle: 'Your complete compass to United World Colleges',
      heroSubtitle: 'Check your eligibility across 199 countries and territories, compare all 18 colleges side by side, follow 48-hour admissions updates, and sharpen your essays and interviews in 6 languages.',
      checkEligibility: 'Check Country Eligibility',
      exploreColleges: 'Explore 18 Colleges',
      statCountries: 'Countries & Territories',
      statCountriesSub: 'Includes Libya & 22 Arab states',
      statColleges: 'UWC Colleges Worldwide',
      statCollegesSub: 'Spanning 4 continents',
      statScholarships: 'Need-Based Scholarships',
      statScholarshipsSub: 'Up to full tuition & boarding',
      statReadiness: 'Checklist Readiness',
      statReadinessSub: 'tasks completed',
      featuredTitle: 'Featured Campuses',
      featuredSubtitle: 'Distinct residential campuses bringing IB Diploma scholars from 90+ nationalities together.',
      viewAllColleges: 'View all 18',
      latestNewsTitle: 'Latest 48h Updates',
      allNews: 'All updates',
      startPrepTitle: 'Start Preparing',
    },
  },

  fr: {
    appName: 'UWC Compass',
    tagline: 'Guide Mondial des Collèges du Monde Uni',
    nav: {
      overview: 'Accueil',
      countries: 'Pays et Éligibilité',
      colleges: 'Les 18 Collèges',
      calculator: 'Calculateur de Bourses',
      news: 'Actualités',
      practice: 'Entraînement',
      mentor: 'Mentor IA',
      checklist: 'Liste de Préparation',
      about: 'À Propos',
    },
    theme: {
      light: 'Clair',
      dark: 'Sombre',
      switchToLight: 'Passer au mode clair',
      switchToDark: 'Passer au mode sombre',
    },
    install: {
      button: 'Installer l’application',
      iosButton: 'Installer sur iOS',
      iosTitle: 'Installer UWC Compass sur iPhone / iPad',
      iosStep1: 'Appuyez sur le bouton Partager dans Safari.',
      iosStep2: 'Faites défiler vers le bas et appuyez sur « Sur l’écran d’accueil ».',
      close: 'Compris',
    },
    offlineNotice: 'Mode hors ligne — utilisation des données locales.',
    about: {
      badge: 'À propos de la plateforme et du créateur',
      title: 'À Propos — UWC Compass',
      subtitle: 'Une initiative éducative indépendante conçue pour rendre la candidature aux UWC accessible et claire pour les étudiants du monde entier.',
      creatorTitle: 'Fondateur et Développeur',
      creatorName: 'Zanati Abdulsalam (زناتي عبدالسلام)',
      creatorBio: 'Je suis un étudiant passionné par l’éducation internationale, la paix et le dialogue interculturel. J’ai conçu UWC Compass pour simplifier le parcours des candidats de tous horizons, en constatant la difficulté d’accès aux informations fiables sur les comités nationaux et les bourses d’études.',
      missionTitle: 'Notre Mission',
      missionDesc: 'Rendre la candidature aux 18 collèges UWC simple, équitable et compréhensible pour les étudiants de 199 pays et territoires, en rappelant que les ressources financières ne doivent jamais être un frein.',
      featuresTitle: 'Fonctionnalités Clés',
      feature1Title: 'Répertoire mondial de 199 pays',
      feature1Desc: 'Comités nationaux (NC), Programme de sélection mondial (GSP) et initiatives pour réfugiés.',
      feature2Title: 'Comparateur des 18 collèges',
      feature2Desc: 'Photos des extérieurs et de la vie intérieure, programmes IB et engagements communautaires.',
      feature3Title: 'Mentor IA et simulateur multilingue',
      feature3Desc: 'Préparez vos essais et entretiens avec retour d’expérience et auto-évaluation.',
      disclaimerTitle: 'Mention d’indépendance',
      disclaimerDesc: 'UWC Compass est un projet d’information indépendant créé par l’étudiant Zanati Abdulsalam. Il ne représente pas juridiquement l’organisation officielle UWC.',
    },
    calculator: {
      title: 'Calculateur d’Éligibilité et de Bourses',
      subtitle: 'Estimez vos options d’aide financière et la voie recommandée selon votre situation.',
      countryLabel: 'Sélectionnez votre pays de résidence ou nationalité :',
      ageLabel: 'Âge prévu à l’entrée en Baccalauréat International (IB) :',
      incomeLabel: 'Niveau estimé de revenus du foyer :',
      incomes: {
        low: 'Revenus modestes (Besoin d’une bourse à 100%)',
        modest: 'Revenus intermédiaires (Besoin d’une aide majeure)',
        moderate: 'Revenus stables (Possibilité de contribution partielle)',
        high: 'Revenus aisés (Capacité de prise en charge complète)',
      },
      resultTitle: 'Estimation de Bourse et Voie Conseillée',
      aidEstimate: 'Aide estimée : Jusqu’à 100% selon les besoins',
      aidDesc: 'Les comités nationaux évaluent d’abord le mérite et les valeurs, puis attribuent l’aide financière nécessaire.',
      recommendedPathway: 'Voie recommandée :',
      actionAdvice: 'Prochaine étape : Préparez vos bulletins scolaires des 2 dernières années et rédigez votre essai.',
    },
    overview: {
      heroTitle: 'Votre boussole complète pour les United World Colleges',
      heroSubtitle: 'Vérifiez votre éligibilité dans 199 pays, comparez les 18 collèges, suivez l’actualité en temps réel et préparez vos essais en 6 langues.',
      checkEligibility: 'Vérifier l’éligibilité de mon pays',
      exploreColleges: 'Explorer les 18 collèges',
      statCountries: 'Pays et Territoires',
      statCountriesSub: 'Inclut la Libye et les 22 pays arabes',
      statColleges: 'Collèges dans le monde',
      statCollegesSub: 'Sur 4 continents',
      statScholarships: 'Bourses selon les besoins',
      statScholarshipsSub: 'Jusqu’à prise en charge totale',
      statReadiness: 'Préparation du dossier',
      statReadinessSub: 'tâches terminées',
      featuredTitle: 'Campus en Vedette',
      featuredSubtitle: 'Des environnements d’apprentissage multiculturels réunissant plus de 90 nationalités.',
      viewAllColleges: 'Voir les 18 collèges',
      latestNewsTitle: 'Dernières 48 heures',
      allNews: 'Toutes les actualités',
      startPrepTitle: 'Commencer la préparation',
    },
  },

  es: {
    appName: 'UWC Compass',
    tagline: 'Guía Global de Colegios del Mundo Unido',
    nav: {
      overview: 'Inicio',
      countries: 'Países y Requisitos',
      colleges: '18 Colegios',
      calculator: 'Calculadora de Becas',
      news: 'Noticias',
      practice: 'Práctica',
      mentor: 'Mentor IA',
      checklist: 'Lista de Preparación',
      about: 'Sobre Nosotros',
    },
    theme: {
      light: 'Claro',
      dark: 'Oscuro',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
    },
    install: {
      button: 'Instalar Aplicación',
      iosButton: 'Instalar en iOS',
      iosTitle: 'Instalar UWC Compass en iPhone / iPad',
      iosStep1: 'Toca el botón Compartir en la barra de Safari.',
      iosStep2: 'Desplázate hacia abajo y toca "Añadir a pantalla de inicio".',
      close: 'Entendido',
    },
    offlineNotice: 'Modo sin conexión — usando datos almacenados localmente.',
    about: {
      badge: 'Sobre la plataforma y el fundador',
      title: 'Sobre Nosotros — UWC Compass',
      subtitle: 'Una plataforma educativa independiente creada para empoderar a estudiantes de todo el mundo a postular a UWC con claridad.',
      creatorTitle: 'Fundador y Desarrollador',
      creatorName: 'Zanati Abdulsalam (زناتي عبدالسلام)',
      creatorBio: 'Soy un estudiante apasionado por la educación global y la paz intercultural. Desarrollé UWC Compass para facilitar el proceso de postulación a jóvenes de todos los orígenes, eliminando las dudas sobre comités nacionales y becas.',
      missionTitle: 'Nuestra Misión',
      missionDesc: 'Hacer que la postulación a los Colegios del Mundo Unido sea clara, justa y accesible para estudiantes de 199 países y territorios sin que el dinero sea un impedimento.',
      featuresTitle: 'Pilares del Sistema',
      feature1Title: 'Directorio global de 199 países',
      feature1Desc: 'Comités Nacionales (NC), Programa de Selección Global (GSP) e iniciativas para refugiados.',
      feature2Title: 'Los 18 colegios y comparador triple',
      feature2Desc: 'Fotografías de exteriores y vida interior, enfoque pedagógico IB y actividades CAS.',
      feature3Title: 'Mentor IA y simulador en 6 idiomas',
      feature3Desc: 'Practica ensayos y entrevistas con retroalimentación y contador de palabras.',
      disclaimerTitle: 'Aviso de Independencia',
      disclaimerDesc: 'UWC Compass es un proyecto informativo independiente del estudiante Zanati Abdulsalam y no una entidad legal oficial de UWC.',
    },
    calculator: {
      title: 'Estimador de Becas y Elegibilidad',
      subtitle: 'Conoce tu nivel estimado de beca y vía de postulación según la situación económica familiar.',
      countryLabel: 'Selecciona tu país de residencia o nacionalidad:',
      ageLabel: 'Edad prevista al iniciar el Bachillerato Internacional (IB):',
      incomeLabel: 'Nivel estimado de ingresos familiares anuales:',
      incomes: {
        low: 'Bajos ingresos (Necesidad de beca del 100%)',
        modest: 'Ingresos modestos (Beca sustancial o completa)',
        moderate: 'Ingresos medios (Aporte familiar parcial)',
        high: 'Ingresos altos (Capacidad de pago regular)',
      },
      resultTitle: 'Resultado Estimado de Beca',
      aidEstimate: 'Ayuda estimada: Hasta el 100% según necesidad',
      aidDesc: 'Los Comités Nacionales evalúan primero el mérito y la personalidad, y luego asignan las becas requeridas.',
      recommendedPathway: 'Vía recomendada:',
      actionAdvice: 'Siguiente paso: Reúne las calificaciones de los últimos dos años y practica tus ensayos.',
    },
    overview: {
      heroTitle: 'Tu brújula completa para los Colegios del Mundo Unido',
      heroSubtitle: 'Comprueba tu elegibilidad en 199 países, compara los 18 colegios, sigue noticias en vivo y entrena tus ensayos en 6 idiomas.',
      checkEligibility: 'Consultar Elegibilidad de País',
      exploreColleges: 'Explorar los 18 Colegios',
      statCountries: 'Países y Territorios',
      statCountriesSub: 'Incluye Libia y 22 naciones árabes',
      statColleges: 'Colegios en el Mundo',
      statCollegesSub: 'En 4 continentes',
      statScholarships: 'Becas según Necesidad',
      statScholarshipsSub: 'Hasta cobertura total de gastos',
      statReadiness: 'Progreso de Preparación',
      statReadinessSub: 'tareas completadas',
      featuredTitle: 'Colegios Destacados',
      featuredSubtitle: 'Comunidades residenciales que reúnen a estudiantes de más de 90 nacionalidades.',
      viewAllColleges: 'Ver los 18 colegios',
      latestNewsTitle: 'Últimas 48 horas',
      allNews: 'Todas las noticias',
      startPrepTitle: 'Comenzar a prepararse',
    },
  },

  hi: {
    appName: 'UWC Compass',
    tagline: 'यूनाइटेड वर्ल्ड कॉलेजेस के लिए वैश्विक मार्गदर्शक',
    nav: {
      overview: 'होम',
      countries: 'देश और पात्रता',
      colleges: '18 कॉलेज',
      calculator: 'छात्रवृत्ति कैलकुलेटर',
      news: 'समाचार',
      practice: 'अभ्यास',
      mentor: 'एआई मेंटर',
      checklist: 'चेकलिस्ट',
      about: 'हमारे बारे में',
    },
    theme: {
      light: 'लाइट',
      dark: 'डार्क',
      switchToLight: 'लाइट थीम में बदलें',
      switchToDark: 'डार्क थीम में बदलें',
    },
    install: {
      button: 'ऐप इंस्टॉल करें',
      iosButton: 'iOS पर इंस्टॉल करें',
      iosTitle: 'iPhone / iPad पर UWC Compass इंस्टॉल करें',
      iosStep1: 'Safari टूलबार में शेयर बटन पर टैप करें।',
      iosStep2: 'नीचे स्क्रॉल करें और "होम स्क्रीन में जोड़ें" चुनें।',
      close: 'समझ गया',
    },
    offlineNotice: 'ऑफ़लाइन मोड — स्थानीय डेटा प्रदर्शित किया जा रहा है।',
    about: {
      badge: 'प्लेटफ़ॉर्म और संस्थापक के बारे में',
      title: 'हमारे बारे में — UWC Compass',
      subtitle: 'दुनिया भर के छात्रों को यूनाइटेड वर्ल्ड कॉलेजेस में आवेदन करने में सक्षम बनाने के लिए बनाया गया स्वतंत्र शैक्षणिक मंच।',
      creatorTitle: 'संस्थापक और डेवलपर',
      creatorName: 'ज़नाती अब्दूसलाम (Zanati Abdulsalam)',
      creatorBio: 'मैं अंतर्राष्ट्रीय शिक्षा और सांस्कृतिक संवाद के प्रति समर्पित एक छात्र हूँ। मैंने UWC Compass की रचना इसलिए की ताकि किसी भी देश के युवा के लिए UWC की जानकारी और छात्रवृत्ति प्रक्रिया पूरी तरह सरल और पारदर्शी बन सके।',
      missionTitle: 'हमारा उद्देश्य',
      missionDesc: '199 देशों और क्षेत्रों के छात्रों के लिए आवेदन को निष्पक्ष और सुलभ बनाना, ताकि वित्तीय स्थिति कभी किसी योग्य छात्र की राह में रुकावट न बने।',
      featuresTitle: 'मुख्य विशेषताएँ',
      feature1Title: '199 देशों की पूरी सूची',
      feature1Desc: 'राष्ट्रीय समितियां (NC), वैश्विक चयन कार्यक्रम (GSP) और शरणार्थी पहल।',
      feature2Title: 'सभी 18 कॉलेज और तुलना',
      feature2Desc: 'परिसर के बाहरी और भीतरी दृश्य, आईबी पाठ्यक्रम और सामाजिक सेवा (CAS) की जानकारी।',
      feature3Title: '6 भाषाओं में एआई मेंटर और सिमुलेटर',
      feature3Desc: 'निबंध और साक्षात्कार की वास्तविक तैयारी तथा आत्म-मूल्यांकन।',
      disclaimerTitle: 'स्वतंत्र मंच सूचना',
      disclaimerDesc: 'UWC Compass छात्र ज़नाती अब्दूसलाम द्वारा निर्मित एक स्वतंत्र गैर-लाभकारी मार्गदर्शक है, न कि UWC का कानूनी प्रतिनिधि।',
    },
    calculator: {
      title: 'छात्रवृत्ति और पात्रता कैलकुलेटर',
      subtitle: 'अपनी पारिवारिक स्थिति के अनुसार अनुमानित वित्तीय सहायता और सही मार्ग जानें।',
      countryLabel: 'अपना निवास या नागरिकता का देश चुनें:',
      ageLabel: 'आईबी डिप्लोमा शुरू करते समय आयु:',
      incomeLabel: 'वार्षिक पारिवारिक आय स्तर:',
      incomes: {
        low: 'कम आय (100% पूर्ण छात्रवृत्ति की आवश्यकता)',
        modest: 'मध्यम सीमित आय (अधिकतम वित्तीय सहायता)',
        moderate: 'स्थिर मध्यम आय (आंशिक योगदान संभव)',
        high: 'उच्च आय (पूर्ण शुल्क वहन करने में सक्षम)',
      },
      resultTitle: 'अनुमानित सहायता और मार्ग',
      aidEstimate: 'अनुमानित सहायता: आवश्यकतानुसार 100% तक',
      aidDesc: 'राष्ट्रीय समितियां पहले योग्यता और चरित्र का आकलन करती हैं, फिर पारिवारिक आवश्यकता के आधार पर छात्रवृत्ति देती हैं।',
      recommendedPathway: 'अनुशंसित मार्ग:',
      actionAdvice: 'पहला कदम: पिछले 2 वर्षों की अंकतालिकाएं तैयार करें और अभ्यास अनुभाग में निबंध लिखें।',
    },
    overview: {
      heroTitle: 'यूनाइटेड वर्ल्ड कॉलेजेस के लिए आपका संपूर्ण कम्पास',
      heroSubtitle: '199 देशों में पात्रता जांचें, 18 कॉलेजों की तुलना करें, 48 घंटे के समाचार देखें और 6 भाषाओं में अभ्यास करें।',
      checkEligibility: 'देश की पात्रता जांचें',
      exploreColleges: '18 कॉलेज देखें',
      statCountries: 'देश और क्षेत्र',
      statCountriesSub: 'लीबिया और 22 अरब देश शामिल',
      statColleges: 'वैश्विक कॉलेज',
      statCollegesSub: '4 महाद्वीपों में फैले',
      statScholarships: 'आवश्यकता-आधारित छात्रवृत्ति',
      statScholarshipsSub: '100% तक शुल्क व आवास कवर',
      statReadiness: 'तैयारी प्रगति',
      statReadinessSub: 'कार्य पूरे हुए',
      featuredTitle: 'प्रमुख परिसर',
      featuredSubtitle: '90 से अधिक देशों के छात्रों को एक साथ लाने वाले आवासीय परिसर।',
      viewAllColleges: 'सभी 18 कॉलेज देखें',
      latestNewsTitle: 'ताजा 48 घंटे के अपडेट',
      allNews: 'सभी अपडेट',
      startPrepTitle: 'तैयारी शुरू करें',
    },
  },

  zh: {
    appName: 'UWC Compass',
    tagline: '世界联合学院全球申请指南',
    nav: {
      overview: '首页',
      countries: '国家与资格',
      colleges: '18所分校',
      calculator: '奖学金评估器',
      news: '最新动态',
      practice: '申请模拟',
      mentor: 'AI导师',
      checklist: '准备清单',
      about: '关于我们',
    },
    theme: {
      light: '浅色',
      dark: '深色',
      switchToLight: '切换至浅色模式',
      switchToDark: '切换至深色模式',
    },
    install: {
      button: '安装应用',
      iosButton: '在iOS上安装',
      iosTitle: '在 iPhone / iPad 上安装 UWC Compass',
      iosStep1: '在 Safari 工具栏中点击“分享”按钮。',
      iosStep2: '向下滑动并点击“添加到主屏幕”。',
      close: '明白',
    },
    offlineNotice: '离线模式 — 正在使用本地缓存数据。',
    about: {
      badge: '平台与开发者介绍',
      title: '关于我们 — UWC Compass',
      subtitle: '由学生打造的独立国际教育指南，旨在帮助全球各国青年清晰、平等地申请世界联合学院（UWC）。',
      creatorTitle: '创始人与开发者',
      creatorName: '扎纳蒂·阿卜杜勒萨拉姆 (Zanati Abdulsalam)',
      creatorBio: '我是一名热爱国际教育与跨文化交流的学生。我亲手开发了 UWC Compass 平台，源于我深知来自不同背景和国家的青年在了解各国选拔委员会、助学金申请以及学院选择时所面临的信息壁垒。',
      missionTitle: '我们的使命',
      missionDesc: '让全球199个国家和地区的所有学生都能轻松、透明地申请世界联合学院，消除经济和地理壁垒，让真正有志向的青年不被学费阻碍。',
      featuresTitle: '平台核心支柱',
      feature1Title: '涵盖全球199个国家和地区',
      feature1Desc: '国家选拔委员会（NC）、全球选拔项目（GSP）及难民倡议全覆盖，利比亚及22个阿拉伯国家优先置顶。',
      feature2Title: '18所分校三向全景对比',
      feature2Desc: '真实校园外景与学生内部生活图景，深入比对IB课程、气候环境与CAS社区实践。',
      feature3Title: '六种语言AI导师与文书面试模拟',
      feature3Desc: '交互式文书与面试实战练习，实时字数统计、自我评估量表及智能辅导。',
      disclaimerTitle: '独立平台声明',
      disclaimerDesc: 'UWC Compass 是由学生 Zanati Abdulsalam 独立发起的公益教育项目，并非 UWC 官方法定机构。最终申请截止日期请以您所在的国家委员会官方网站为准。',
    },
    calculator: {
      title: '奖学金与申请资格评估器',
      subtitle: '根据您的家庭经济情况与国籍，快速估算适用的奖学金梯队与最佳申请路径。',
      countryLabel: '选择您的居住国或国籍：',
      ageLabel: '入学IB文凭课程时的预期年龄：',
      incomeLabel: '家庭年均收入水平（估算）：',
      incomes: {
        low: '低收入家庭（需要全额 100% 助学金）',
        modest: '工薪/一般收入（需要大部分助学金支持）',
        moderate: '中等收入（家庭可承担部分费用）',
        high: '良好收入（可承担常规全额学费）',
      },
      resultTitle: '您的评估结果与建议路径',
      aidEstimate: '预估资助：最高可达 100% 全额需要型奖学金',
      aidDesc: 'UWC国家选拔委员会首先基于学生个人品格与价值观决定录取，随后按家庭实际需要匹配学费及食宿资助。',
      recommendedPathway: '建议申请路径：',
      actionAdvice: '下一步行动：准备过去2年的成绩单，并在“申请模拟”板块撰写首篇个人动机文书。',
    },
    overview: {
      heroTitle: '开启世界联合学院（UWC）之旅的全球全能指南',
      heroSubtitle: '查询全球199个国家和地区申请资格，三向横向比对18所学院，追踪48小时招生动态，并在6种语言下模拟文书与面试。',
      checkEligibility: '查询我的国家资格',
      exploreColleges: '探索全部18所分校',
      statCountries: '涵盖国家与地区',
      statCountriesSub: '含利比亚及22个阿拉伯国家',
      statColleges: '全球UWC分校',
      statCollegesSub: '横跨全球四大洲',
      statScholarships: '需要型助学金',
      statScholarshipsSub: '选拔委员会最高资助100%',
      statReadiness: '申请准备进度',
      statReadinessSub: '项已完成',
      featuredTitle: '精选特色校园',
      featuredSubtitle: '汇聚来自90多个国家和地区IB文凭学子的多元文化居住校园。',
      viewAllColleges: '浏览全部18所学院',
      latestNewsTitle: '48小时最新动态',
      allNews: '全部动态',
      startPrepTitle: '立即开始备考',
    },
  },
};

export const LANGUAGE_OPTIONS: Array<{
  id: Lang;
  label: string;
  native: string;
  dir: 'rtl' | 'ltr';
}> = [
  { id: 'ar', label: 'Arabic', native: 'العربية', dir: 'rtl' },
  { id: 'en', label: 'English', native: 'English', dir: 'ltr' },
  { id: 'fr', label: 'French', native: 'Français', dir: 'ltr' },
  { id: 'es', label: 'Spanish', native: 'Español', dir: 'ltr' },
  { id: 'hi', label: 'Hindi', native: 'हिन्दी', dir: 'ltr' },
  { id: 'zh', label: 'Chinese', native: '中文', dir: 'ltr' },
];
