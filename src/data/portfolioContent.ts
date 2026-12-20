import {
  ABOUT_PARAGRAPHS,
  CASE_STUDIES,
  CONTACT_COPY,
  CREATIVA_CAPTION,
  EDUCATION_ITEMS,
  HERO_COPY,
  IDENTITY,
  PROCESS_INTRO,
  PROCESS_STEPS,
  SKILL_GROUPS,
  TOOLS_AND_META,
  type CaseStudy,
  type EducationItem,
  type ProcessStep,
  type SkillGroup,
} from './portfolioData';

export type Lang = 'en' | 'ar';

export interface NavLinkItem {
  href: string;
  label: string;
}

export interface PortfolioContent {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  skipToContent: string;
  switchLangLabel: string;
  switchLangAria: string;
  themeToLightAria: string;
  themeToDarkAria: string;
  openMenuAria: string;
  closeMenuAria: string;
  backToTopAria: string;
  navLinks: NavLinkItem[];
  contactCtaShort: string;
  identity: {
    name: string;
    title: string;
    locationShort: string;
    locationCompact: string;
    email: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    linkedin: string;
    behance: string;
    kafiil: string;
  };
  hero: {
    badge: string;
    greeting: string;
    headlineLines: string[];
    subheadline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    roleLabel: string;
    locationLabel: string;
    portraitAlt: string;
  };
  ribbonItems: string[];
  about: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    portraitAlt: string;
  };
  skills: {
    kicker: string;
    heading: string;
    note: string;
    groups: SkillGroup[];
    toolsAndMeta: SkillGroup[];
  };
  process: {
    kicker: string;
    heading: string;
    intro: string;
    steps: ProcessStep[];
  };
  work: {
    kicker: string;
    heading: string;
    note: string;
    individualLabel: string;
    teamTrainingLabel: string;
    teamBadge: string;
    uxWorkLabel: string;
    uxProcessHeading: string;
    uiProcessHeading: string;
    screensHeading: string;
    slidesHint: (count: number) => string;
    readCaseStudy: string;
    viewAllSlides: (count: number) => string;
    inspectScreens: string;
    pdfShort: string;
    closeCaseStudyAria: string;
    eduviaPreviewLabels: string[];
    mandelyThumbLabels: { shop: string; flow: string };
    caseStudies: CaseStudy[];
  };
  education: {
    kicker: string;
    heading: string;
    items: EducationItem[];
    creativaCaption: string;
    creativaAlt: string;
    viewFullPhotoAria: string;
  };
  contact: {
    kicker: string;
    heading: string;
    locationLine: string;
    availabilityLine: string;
    emailCta: string;
    copyEmail: string;
    emailCopied: string;
    emailCopiedAria: string;
    emailLabel: string;
    whatsappLabel: string;
    whatsappCta: string;
    linkedinLabel: string;
    behanceLabel: string;
    kafiilLabel: string;
  };
  services: {
    kicker: string;
    heading: string;
    intro: string;
    jumpToPackages: string;
    items: Array<{
      number: string;
      icon: 'research' | 'structure' | 'ui';
      title: string;
      summary: string;
      idealForLabel: string;
      idealFor: string;
    }>;
    proofNote: string;
  };
  packages: {
    kicker: string;
    heading: string;
    note: string;
    startingFromLabel: string;
    whoForLabel: string;
    deliverablesLabel: string;
    deliveryLabel: string;
    revisionsLabel: string;
    inquireCta: string;
    optionalBadge: string;
    kafiilCta: string;
    disclaimer: string;
    ctaLine: string;
    items: Array<{
      id: string;
      number: string;
      title: string;
      description: string;
      whoFor: string;
      deliverables: string[];
      deliveryTime: string;
      revisions: string;
      price: string;
      whatsappMessage: string;
    }>;
    fullPackage: {
      id: string;
      title: string;
      description: string;
      whoFor: string;
      deliverables: string[];
      deliveryTime: string;
      revisions: string;
      price: string;
      whatsappMessage: string;
    };
  };
  cv: {
    modalKicker: string;
    printCta: string;
    closeAria: string;
    summaryHeading: string;
    projectsHeading: string;
    skillsHeading: string;
    educationHeading: string;
  };
  lightbox: {
    closeAria: string;
    prevAria: string;
    nextAria: string;
    previewPrefix: string;
  };
}

const CONTENT_EN: PortfolioContent = {
  lang: 'en',
  dir: 'ltr',
  skipToContent: 'Skip to content',
  switchLangLabel: 'العربية',
  switchLangAria: 'Switch language to Arabic',
  themeToLightAria: 'Switch to light mode',
  themeToDarkAria: 'Switch to dark mode',
  openMenuAria: 'Open navigation menu',
  closeMenuAria: 'Close navigation menu',
  backToTopAria: 'Ayaat Abdelhadi — back to top',
  navLinks: [
    { href: '#top', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#process', label: 'Process' },
    { href: '#work', label: 'Work' },
    { href: '#services', label: 'Services' },
    { href: '#education', label: 'Education' },
  ],
  contactCtaShort: 'Contact me',
  identity: {
    name: IDENTITY.name,
    title: IDENTITY.title,
    locationShort: IDENTITY.locationShort,
    locationCompact: 'Egypt · Remote',
    email: IDENTITY.email,
    whatsappDisplay: IDENTITY.whatsappDisplay,
    whatsappUrl: IDENTITY.whatsappUrl,
    linkedin: IDENTITY.linkedin,
    behance: IDENTITY.behance,
    kafiil: IDENTITY.kafiil,
  },
  hero: {
    badge: HERO_COPY.badge,
    greeting: 'Hello to my world',
    headlineLines: [
      'I design smooth',
      'user journeys that',
      'help businesses grow.',
    ],
    subheadline: HERO_COPY.subheadline,
    intro: HERO_COPY.intro,
    primaryCta: 'View CV',
    secondaryCta: HERO_COPY.primaryCta,
    roleLabel: 'Role',
    locationLabel: 'Location',
    portraitAlt: 'Portrait of Ayaat Abdelhadi, Junior UI/UX Designer',
  },
  ribbonItems: [
    'User Research',
    'Wireframing',
    'User Flows',
    'Journey Mapping',
    'Prototyping',
    'UI Design',
    'Design Systems',
    'RTL Interfaces',
  ],
  about: {
    kicker: 'About',
    heading: 'About Me',
    paragraphs: ABOUT_PARAGRAPHS,
    portraitAlt: 'Ayaat Abdelhadi smiling in a cream blazer and hijab',
  },
  skills: {
    kicker: 'Capabilities',
    heading: 'Skills & Tools',
    note: 'Research-first UX foundations paired with structured UI craft and clear team communication.',
    groups: SKILL_GROUPS,
    toolsAndMeta: TOOLS_AND_META,
  },
  process: {
    kicker: 'Methodology',
    heading: 'My Design Process',
    intro: PROCESS_INTRO,
    steps: PROCESS_STEPS,
  },
  work: {
    kicker: 'Case Studies',
    heading: 'Selected Work',
    note: 'Select a case study to read the full UX/UI process, or click any screen to view it full screen.',
    individualLabel: 'Individual project',
    teamTrainingLabel: 'Team training project',
    teamBadge: 'Team project.',
    uxWorkLabel: 'UX work',
    uxProcessHeading: 'UX Process & Deliverables',
    uiProcessHeading: 'UI Design, Outcome & Next Steps',
    screensHeading: 'Screens & deliverables',
    slidesHint: (count) =>
      `${count} slides · Select any image to inspect full screen`,
    readCaseStudy: 'Read case study',
    viewAllSlides: (count) => `View all ${count} slides`,
    inspectScreens: 'Inspect screens',
    pdfShort: 'PDF',
    closeCaseStudyAria: 'Close case study',
    eduviaPreviewLabels: ['Sitemap', 'User flows', 'Wireframes', 'Final UI'],
    mandelyThumbLabels: {
      shop: 'Shop page mockup',
      flow: 'Team user flow',
    },
    caseStudies: CASE_STUDIES,
  },
  education: {
    kicker: 'Background',
    heading: 'Education & Learning',
    items: EDUCATION_ITEMS,
    creativaCaption: CREATIVA_CAPTION,
    creativaAlt:
      'Group photo of Digital Egypt Youth UI/UX trainees standing in front of the Creativa Innovation Hubs wall sign',
    viewFullPhotoAria: `View full photo: ${CREATIVA_CAPTION}`,
  },
  contact: {
    kicker: 'Contact',
    heading: CONTACT_COPY.heading,
    locationLine: CONTACT_COPY.locationLine,
    availabilityLine: CONTACT_COPY.availabilityLine,
    emailCta: CONTACT_COPY.emailCta,
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    emailCopiedAria: `${IDENTITY.email} copied to clipboard`,
    emailLabel: 'Email',
    whatsappLabel: 'WhatsApp',
    whatsappCta: 'WhatsApp',
    linkedinLabel: 'LinkedIn',
    behanceLabel: 'Behance',
    kafiilLabel: 'Kafiil',
  },
  services: {
    kicker: 'Services',
    heading: 'How I Can Help',
    intro:
      'I am a junior UI/UX designer based in Egypt, trained through the National Telecommunication Institute (NTI), with a marketing background and a strong focus on UX research. All design work is delivered in Figma.',
    jumpToPackages: 'View packages & pricing',
    items: [
      {
        number: '01',
        icon: 'research',
        title: 'UX Research',
        summary:
          'Understand your users and competitors before designing screens, so your product starts with clear direction.',
        idealForLabel: 'Best for',
        idealFor: 'Early ideas and startups exploring user needs.',
      },
      {
        number: '02',
        icon: 'structure',
        title: 'UX Structure',
        summary:
          'Turn your idea into clear user flows, a logical sitemap, and simple low-fidelity wireframes.',
        idealForLabel: 'Best for',
        idealFor: 'Projects ready to organize pages before visual design.',
      },
      {
        number: '03',
        icon: 'ui',
        title: 'UI Design + Prototype',
        summary:
          'Design clean high-fidelity screens with a basic design system and a clickable Figma prototype.',
        idealForLabel: 'Best for',
        idealFor: 'Teams with wireframes ready to move to final visuals.',
      },
    ],
    proofNote:
      'Hands-on foundation from a full solo educational mobile app (30 screens in Figma) and team UI design for a kids’ toys e-commerce website.',
  },
  packages: {
    kicker: 'Packages',
    heading: 'Service Packages',
    note: 'Clear, starter-friendly packages designed around my core UX and UI skills in Figma.',
    startingFromLabel: 'Starting from',
    whoForLabel: 'Who it’s for',
    deliverablesLabel: 'What you get',
    deliveryLabel: 'Delivery',
    revisionsLabel: 'Revisions',
    inquireCta: 'Inquire on WhatsApp',
    optionalBadge: 'Optional Complete Package',
    kafiilCta: 'View on Kafiil',
    disclaimer:
      'Prices and delivery times are starting estimates and may vary depending on platform (mobile app or website) and screen count.',
    ctaLine:
      'Have a project idea or need help improving your user experience? Feel free to reach out and let’s discuss your details.',
    items: [
      {
        id: 'ux-research',
        number: '01',
        title: 'UX Research Package',
        description:
          'Understand your users and competitors clearly before you start designing screens.',
        whoFor:
          'Founders and early-stage projects that need clear research before building.',
        deliverables: [
          'User research (desk research or simple survey)',
          'Competitor analysis (up to 3 competitors)',
          'User personas (2 personas)',
          'Clear research summary & initial notes',
        ],
        deliveryTime: '4–6 days',
        revisions: '2 revisions',
        price: '$40',
        whatsappMessage:
          'Hi Ayaat, I am interested in the UX Research Package.',
      },
      {
        id: 'ux-structure',
        number: '02',
        title: 'UX Structure Package',
        description:
          'Turn your idea into a clear map and simple flow that makes navigation easy.',
        whoFor:
          'Projects with an idea or research ready that need page structure before UI design.',
        deliverables: [
          'User flows',
          'App or website sitemap',
          'Low-fidelity wireframes in Figma (up to 8–10 screens)',
        ],
        deliveryTime: '5–7 days',
        revisions: '2 revisions',
        price: '$50',
        whatsappMessage:
          'Hi Ayaat, I am interested in the UX Structure Package.',
      },
      {
        id: 'ui-prototype',
        number: '03',
        title: 'UI Design + Prototype',
        description:
          'Turn your wireframes into clean screens and a clickable Figma prototype.',
        whoFor:
          'Projects with ready wireframes that need final visuals before development.',
        deliverables: [
          'High-fidelity screens in Figma (up to 8–10 screens)',
          'Basic design system (colors, typography, core components)',
          'Clickable Figma prototype',
        ],
        deliveryTime: '7–10 days',
        revisions: '3 revisions',
        price: '$80',
        whatsappMessage:
          'Hi Ayaat, I am interested in the UI Design + Prototype Package.',
      },
    ],
    fullPackage: {
      id: 'full-ux-ui',
      title: 'Full UX/UI Package',
      description:
        'Go from early idea and research all the way to final screens and a clickable prototype in Figma.',
      whoFor:
        'New product ideas looking for UX research, structure, and UI design with one designer.',
      deliverables: [
        'Full UX Research Package deliverables',
        'Full UX Structure Package deliverables',
        'High-fidelity UI screens in Figma (up to 10 screens, custom quote for more)',
        'Basic design system & clickable Figma prototype',
      ],
      deliveryTime: '14–21 days',
      revisions: '2–3 revisions per phase',
      price: '$150',
      whatsappMessage:
        'Hi Ayaat, I am interested in the Full UX/UI Package.',
    },
  },
  cv: {
    modalKicker: 'Curriculum Vitae',
    printCta: 'Print / Save PDF',
    closeAria: 'Close CV viewer',
    summaryHeading: 'Summary',
    projectsHeading: 'Selected Projects',
    skillsHeading: 'Skills & Tools',
    educationHeading: 'Education & Training',
  },
  lightbox: {
    closeAria: 'Close image viewer',
    prevAria: 'Previous image',
    nextAria: 'Next image',
    previewPrefix: 'Image preview',
  },
};

const CONTENT_AR: PortfolioContent = {
  lang: 'ar',
  dir: 'rtl',
  skipToContent: 'انتقل إلى المحتوى',
  switchLangLabel: 'EN',
  switchLangAria: 'التبديل إلى اللغة الإنجليزية',
  themeToLightAria: 'التبديل إلى الوضع الفاتح',
  themeToDarkAria: 'التبديل إلى الوضع الداكن',
  openMenuAria: 'فتح قائمة التنقل',
  closeMenuAria: 'إغلاق قائمة التنقل',
  backToTopAria: 'آيات عبد الهادي — العودة للأعلى',
  navLinks: [
    { href: '#top', label: 'الرئيسية' },
    { href: '#about', label: 'عني' },
    { href: '#skills', label: 'المهارات' },
    { href: '#process', label: 'المنهجية' },
    { href: '#work', label: 'الأعمال' },
    { href: '#services', label: 'الخدمات' },
    { href: '#education', label: 'التعليم' },
  ],
  contactCtaShort: 'تواصل معي',
  identity: {
    name: 'آيات عبد الهادي',
    title: 'مصممة واجهة وتجربة مستخدم مبتدئة (UI/UX)',
    locationShort: 'مصر · متاحة للعمل عن بُعد في مصر والخليج',
    locationCompact: 'مصر · عمل عن بُعد',
    email: IDENTITY.email,
    whatsappDisplay: IDENTITY.whatsappDisplay,
    whatsappUrl: IDENTITY.whatsappUrl,
    linkedin: IDENTITY.linkedin,
    behance: IDENTITY.behance,
    kafiil: IDENTITY.kafiil,
  },
  hero: {
    badge: 'متاحة لوظائف دوام كامل ومشاريع العمل الحر',
    greeting: 'أهلاً بكم في عالمي',
    headlineLines: [
      'أصمّم رحلات مستخدم',
      'سلسة تساعد',
      'الأعمال على النمو.',
    ],
    subheadline:
      'مواقع إلكترونية وتطبيقات موبايل واضحة ومتمحورة حول المستخدم، مع خبرة في التجارة الإلكترونية والتعليم.',
    intro:
      'أنا مصممة UI/UX مبتدئة أبدأ كل مشروع بفهم الأشخاص الذين سيستخدمونه. هدفي أن أجعل رحلة كل مستخدم داخل المنتج بسيطة وسلسة، مع دعم أهداف العمل خلفه مثل زيادة المبيعات وبناء منتج موثوق. منفتحة على الفرص مع الشركات الصغيرة والمؤسسات في مصر ومنطقة الخليج.',
    primaryCta: 'السيرة الذاتية',
    secondaryCta: 'شاهد أعمالي',
    roleLabel: 'الدور الوظيفي',
    locationLabel: 'الموقع',
    portraitAlt: 'صورة شخصية لآيات عبد الهادي، مصممة UI/UX',
  },
  ribbonItems: [
    'أبحاث المستخدمين',
    'التخطيط المبدئي (Wireframes)',
    'تدفق المستخدم',
    'خرائط رحلة المستخدم',
    'النماذج التفاعلية',
    'تصميم الواجهات',
    'أنظمة التصميم',
    'واجهات RTL العربية',
  ],
  about: {
    kicker: 'نبذة',
    heading: 'عني',
    paragraphs: [
      'بدأت رحلتي في مجال UI/UX من مزيج بين التكنولوجيا والتسويق. تخرجت عام 2024 من كلية التربية النوعية بجامعة الزقازيق، تخصص تكنولوجيا التعليم، مما نمّى اهتمامي بكيفية تفاعل الناس مع الأدوات الرقمية. وبجانب ذلك، كنت دائمًا منجذبة إلى الأسواق والعملاء وأهداف العمل وأستمتع بالتحليل. انتقلت إلى التصميم لأنني أردت تحويل هذا الفهم إلى منتجات وخدمات رقمية حقيقية يسهل على الناس استخدامها.',
      'أتدرب حاليًا في مجال تصميم UI/UX من خلال برنامج شباب مصر الرقمية (DEY) في مراكز إبداع مصر الرقمية (Creativa Innovation Hubs)، وأكملت دورات تدريبية ذاتية عبر الإنترنت في UI/UX. كما أعمل حاليًا على شهادة Google UX Design الاحترافية لتقوية أساسيات تجربة المستخدم.',
      'أكثر ما أستمتع به هو جانب تجربة المستخدم (UX)، خصوصًا إعداد الإطارات السلكية (Wireframes). وأركز حاليًا على تطوير مهاراتي في تصميم الواجهات (UI): جعل الواجهات أكثر متعة، وأسرع في الاستخدام، وأسهل في التسليم للمطورين لبنائها بسلاسة.',
      'بعيدًا عن التصميم، يظل التسويق من أهم اهتماماتي، ويستمر في تشكيل طريقتي في التفكير حول المستخدمين وأهداف العمل.',
    ],
    portraitAlt: 'آيات عبد الهادي تبتسم مرتدية بليزر كريمي وحجاب',
  },
  skills: {
    kicker: 'القدرات',
    heading: 'المهارات والأدوات',
    note: 'أساسيات UX قائمة على البحث، مقترنة بتنظيم واضح لتصميم الواجهات وتواصل فعّال مع الفريق.',
    groups: [
      {
        id: 'ux',
        title: 'مهارات UX',
        layout: 'list',
        items: [
          'أبحاث المستخدمين (استبيانات الفريق، التحليل التنافسي، تحليل SWOT، أبحاث مجتمعية غير رسمية)',
          'شخصيات المستخدمين (Personas)',
          'خرائط التعاطف (Empathy maps)',
          'تدفق المستخدم (User flows)',
          'خرائط رحلة المستخدم (Journey mapping)',
          'الإطارات السلكية (Wireframing)',
          'النماذج التفاعلية (Prototyping)',
          'اختبار سهولة الاستخدام الداخلي',
        ],
      },
      {
        id: 'ui',
        title: 'مهارات UI',
        layout: 'list',
        items: [
          'مبادئ التصميم البصري (التسلسل الهرمي، الألوان، الخطوط، المساحات البيضاء)',
          'أنماط النصوص والألوان',
          'التخطيط التلقائي (Auto layout)',
          'المكوّنات (Components)',
          'أساسيات أنظمة التصميم (Design systems)',
          'الأيقونات',
          'التفاعلات والتفاعلات الدقيقة (Micro-interactions)',
          'التصميم المتجاوب (Responsive design)',
          'تسليم التصميم للمطورين (Design handoff)',
        ],
      },
      {
        id: 'also',
        title: 'مهارات أخرى',
        layout: 'list',
        items: [
          'تصميم الواجهات العربية (RTL)',
          'أساسيات HTML و CSS',
          'التعاون مع المطورين',
          'التسويق وتحليل السوق',
          'التفكير التحليلي',
        ],
      },
      {
        id: 'professional',
        title: 'المهارات المهنية',
        layout: 'list',
        items: [
          'عرض ومناقشة أعمال التصميم',
          'تواصل واضح مع أعضاء الفريق والمدربين',
          'تخطيط الجداول الزمنية للمشاريع',
          'توزيع المهام وتنسيق الفريق',
          'الالتزام بالمواعيد والتعهدات',
        ],
      },
    ],
    toolsAndMeta: [
      {
        id: 'tools',
        title: 'الأدوات',
        layout: 'inline',
        items: [
          'Figma (أساسي)',
          'Figma Make',
          'موارد Figma Community',
          'FigJam',
          'Miro',
          'Canva',
          'Adobe Photoshop',
          'Adobe Illustrator',
        ],
      },
      {
        id: 'inspiration',
        title: 'مصادر الإلهام',
        layout: 'inline',
        items: ['Behance', 'Pinterest'],
      },
      {
        id: 'languages',
        title: 'اللغات',
        layout: 'inline',
        items: ['العربية (لغة أم)', 'الإنجليزية (متوسط، B1)'],
      },
    ],
  },
  process: {
    kicker: 'المنهجية',
    heading: 'منهجية التصميم',
    intro:
      'أتبع عملية منظمة متمحورة حول المستخدم قائمة على التفكير التصميمي (Design Thinking). كل خطوة تساعدني على فهم الأشخاص الذين سيستخدمون المنتج والأهداف خلفه، ليخرج التصميم واضحًا وسهل الاستخدام ويدعم نتائج العمل.',
    steps: [
      {
        number: '01',
        title: 'فهم المشروع',
        description:
          'أتعرف على ما يقدمه المنتج، ومن يخدمه، وما المشكلة التي يحلها. في المشاريع الواقعية أجتمع أيضًا مع أصحاب المصلحة لفهم أهدافهم.',
      },
      {
        number: '02',
        title: 'التعاطف مع المستخدم',
        description:
          'بناء شخصيات المستخدمين (Personas) وخرائط الرحلة والتعاطف لدراسة احتياجات المستخدمين وسلوكهم.',
      },
      {
        number: '03',
        title: 'تحديد المشكلة',
        description:
          'تحويل نتائج البحث إلى بيان مشكلة واضح وقصص مستخدمين (User stories).',
      },
      {
        number: '04',
        title: 'توليد الأفكار',
        description:
          'تحليل تنافسي، تحليل SWOT، لوحات القصة (Storyboarding)، وCrazy 8s بحسب طبيعة المشروع، ثم أسلوب SCAMPER لتطوير الأفكار.',
      },
      {
        number: '05',
        title: 'هيكلة التجربة',
        description:
          'فرز البطاقات (Card sorting)، وتدفقات المستخدم (User flows)، وخريطة الموقع (Sitemap) لضمان تنقل بسيط ومنطقي.',
      },
      {
        number: '06',
        title: 'الإطارات السلكية والاختبار',
        description:
          'بناء إطارات سلكية خطوة بخطوة واختبارها مبكرًا. في مشاريع التدريب تم الاختبار داخليًا مع أعضاء الفريق.',
      },
      {
        number: '07',
        title: 'تصميم الواجهة',
        description:
          'تحديد أسلوب الهوية البصرية، والمنصة المستهدفة، والمكونات مع متغيراتها (Variants)، ونظام الشبكة، وبناء الشاشات وفق مبادئ التصميم الأساسية.',
      },
      {
        number: '08',
        title: 'التسليم للمطورين',
        description:
          'ملف Figma منظم؛ أسلوبي هو مشاركة الشاشات على دفعات من 5 إلى 10 شاشات تقريبًا ليتمكن التطوير من البدء مبكرًا.',
      },
      {
        number: '09',
        title: 'المتابعة بعد التسليم',
        description:
          'أحرص على البقاء على تواصل مع المطورين بعد التسليم للتأكد من مطابقة المنتج النهائي للتصميم.',
      },
    ],
  },
  work: {
    kicker: 'دراسات الحالة',
    heading: 'مختارات من الأعمال',
    note: 'اختر أي مشروع لقراءة تفاصيل تجربة وتصميم الواجهة بالكامل، أو اضغط على أي شاشة لعرضها بالحجم الكامل.',
    individualLabel: 'مشروع فردي',
    teamTrainingLabel: 'مشروع تدريبي جماعي',
    teamBadge: 'مشروع جماعي.',
    uxWorkLabel: 'أعمال الـ UX',
    uxProcessHeading: 'عملية ومخرجات تجربة المستخدم (UX)',
    uiProcessHeading: 'تصميم الواجهة، النتائج والخطوات القادمة',
    screensHeading: 'الشاشات والمخرجات',
    slidesHint: (count) =>
      `${count} شريحة · اضغط على أي صورة لعرضها بالحجم الكامل`,
    readCaseStudy: 'قراءة دراسة الحالة',
    viewAllSlides: (count) => `عرض كل الشرائح (${count})`,
    inspectScreens: 'عرض الشاشات',
    pdfShort: 'PDF',
    closeCaseStudyAria: 'إغلاق دراسة الحالة',
    eduviaPreviewLabels: [
      'خريطة الموقع',
      'تدفق المستخدم',
      'الإطارات السلكية',
      'الواجهة النهائية',
    ],
    mandelyThumbLabels: {
      shop: 'تصميم صفحة المتجر',
      flow: 'تدفق المستخدم للفريق',
    },
    caseStudies: [
      {
        ...CASE_STUDIES[0],
        title: 'Eduvia',
        subtitle: 'تطبيق تعلّم الرياضيات للأطفال',
        summary:
          'إيدوفيا هو تطبيق موبايل يعلّم الرياضيات للأطفال من الصف الأول حتى التاسع وفق المنهج المصري. يشاهد الأطفال دروس فيديو قصيرة، ويتدربون بتمارين تفاعلية، ويكسبون النجوم والشارات، ويحجزون مدرسين أونلاين عند الحاجة. ويتابع أولياء الأمور التقدم عبر لوحة تحكم مخصصة.',
        uxHighlights: [
          'مراجعة مكتبية لـ 4 أنواع من المنتجات التعليمية وشخصيتي مستخدم مبدئيتين (عمر 9 سنوات وولي أمره)',
          '4 مبادئ تصميمية، وخريطة موقع (8 أقسام، 31 شاشة)، و4 مسارات مستخدم',
          'إطارات سلكية منخفضة الدقة لـ 5 شاشات رئيسية قبل تصميم الواجهة البصرية',
        ],
        meta: [
          { label: 'المنصة', value: 'تطبيق موبايل (iOS و Android)' },
          {
            label: 'الدور',
            value: 'أبحاث UX، تصميم UX، تصميم UI، الهوية البصرية',
          },
          { label: 'النطاق', value: '8 أقسام، 31 شاشة، نظام تصميم' },
        ],
        details: [
          {
            label: 'المشكلة',
            text: 'تعلّم الرياضيات موزّع في أماكن كثيرة: الدروس منفصلة عن التمارين، والممارسة تبدو مملة، وإيجاد مدرس جيد أمر صعب، وأولياء الأمور لا يعرفون بدقة مستوى أطفالهم.',
            phase: 'ux',
          },
          {
            label: 'الهدف والجمهور المستهدف',
            text: 'أن يتعلّم الطفل ويتدرب ويحصل على المساعدة في مكان واحد، بينما يتابع ولي الأمر تقدمه بسهولة. موجّه للأطفال من عمر 7 إلى 16 سنة (الصفوف 1 إلى 9)، وأولياء الأمور، والمدرسين.',
            phase: 'ux',
          },
          {
            label: 'البحث وشخصيات المستخدمين',
            text: 'مراجعة مكتبية لأربعة أنواع من المنصات التعليمية (منصات الفيديو، تطبيقات الاختبارات والألعاب، منصات حجز المدرسين، بوابات المدارس) وبناء شخصيتي مستخدم مبدئيتين: عمر (9 سنوات، الصف الرابع) وولي أمره.',
            phase: 'ux',
          },
          {
            label: 'أربعة مبادئ تصميمية',
            text: 'ودود وليس طفوليًا. هدف واحد في كل شاشة. مكافأة المحاولة (نجوم وشارات وسلاسل إنجاز). ووضوح تام لأولياء الأمور بأرقام بسيطة ونقاط قوة كل موضوع دون مصطلحات معقدة.',
            phase: 'ux',
          },
          {
            label: 'هيكلة المعلومات وتدفقات المستخدم',
            text: 'خريطة موقع من 8 أقسام و31 شاشة، وأربعة مسارات مستخدم تفصيلية (التسجيل والتهيئة، تعلّم درس، حجز مدرس، متابعة ولي الأمر) شاملة حالات الخطأ وإعادة المحاولة.',
            phase: 'ux',
          },
          {
            label: 'الإطارات السلكية (Wireframes)',
            text: 'تخطيطات منخفضة الدقة لخمس شاشات أساسية (الرئيسية، تفاصيل الدرس، التمرين، ملف المدرس، تقدم ولي الأمر) لضبط التسلسل الهرمي أولاً: كتلة رئيسية واحدة، إجراء واضح واحد، وشريط تنقل سفلي.',
            phase: 'ux',
          },
          {
            label: 'الواجهة والهوية ونظام التصميم',
            text: 'لوحة ألوان تشمل Eduvia Blue (#3D5AFE) وMidnight Ink (#11163A) والنعناع والمشمش والمرجاني، وخطوط Baloo 2 وPlus Jakarta Sans، وشخصية البومة Edu، ومكونات قابلة لإعادة الاستخدام، و36 أيقونة خطية دائرية (512×512).',
            phase: 'ui',
          },
          {
            label: 'النتيجة',
            text: '31 شاشة عبر 8 أقسام من البداية حتى المساعدة، ونظام تصميم متكامل جاهز للتسليم للمطورين، وهوية بصرية محببة للأطفال.',
            phase: 'ui',
          },
          {
            label: 'الخطوات القادمة',
            text: 'إجراء اختبارات سهولة الاستخدام مع الأطفال وأولياء الأمور، وإضافة النسخة العربية بتخطيط RTL، ونموذج تفاعلي بحركات انتقال للدروس والمكافآت.',
            phase: 'ui',
          },
        ],
        pdfLabel: 'فتح ملف الـ PDF الكامل (31 صفحة)',
        cover: {
          ...CASE_STUDIES[0].cover!,
          alt: 'غلاف تطبيق Eduvia',
          caption: 'Eduvia — تطبيق لتعلّم الرياضيات من الصف 1 إلى 9 بأسلوب ممتع',
        },
        images: [
          {
            ...CASE_STUDIES[0].images[0],
            alt: 'غلاف تطبيق Eduvia',
            caption: 'الغلاف — تطبيق تعلّم الرياضيات للصفوف من 1 إلى 9',
          },
          {
            ...CASE_STUDIES[0].images[1],
            alt: 'شاشات التهيئة وتسجيل الدخول في Eduvia',
            caption: 'الواجهة النهائية 1 من 7 — التهيئة وتسجيل الدخول مع البومة Edu',
          },
          {
            ...CASE_STUDIES[0].images[2],
            alt: 'شاشات الرئيسية والاستكشاف في Eduvia',
            caption: 'الواجهة النهائية 2 من 7 — الرئيسية، اختيار الصف، والبحث',
          },
          {
            ...CASE_STUDIES[0].images[3],
            alt: 'شاشات مسار التعلّم في Eduvia',
            caption: 'الواجهة النهائية 3 من 7 — التعلّم: الصف، الوحدة، الفيديو، والتمرين',
          },
          {
            ...CASE_STUDIES[0].images[4],
            alt: 'شاشات التقدم والمكافآت في Eduvia',
            caption: 'الواجهة النهائية 4 من 7 — التقدم، الاحتفاء بالإنجاز، والشارات',
          },
          {
            ...CASE_STUDIES[0].images[5],
            alt: 'شاشات البحث وحجز مدرس في Eduvia',
            caption: 'الواجهة النهائية 5 من 7 — البحث عن مدرس مع الملفات والتقييمات',
          },
          {
            ...CASE_STUDIES[0].images[6],
            alt: 'شاشات جدولة وتأكيد حجز المدرس في Eduvia',
            caption: 'الواجهة النهائية 5 من 7 (تابع) — اختيار الموعد وتأكيد الحجز',
          },
          {
            ...CASE_STUDIES[0].images[7],
            alt: 'لوحة تحكم ولي الأمر والتقارير في Eduvia',
            caption: 'الواجهة النهائية 6 من 7 — لوحة ولي الأمر والتقارير الأسبوعية',
          },
          {
            ...CASE_STUDIES[0].images[8],
            alt: 'شاشات الحساب والإشعارات والمساعدة في Eduvia',
            caption: 'الواجهة النهائية 7 من 7 — الحساب، الإعدادات، الإشعارات، والمساعدة',
          },
          {
            ...CASE_STUDIES[0].images[9],
            alt: 'خريطة موقع تطبيق Eduvia بـ 8 أقسام و31 شاشة',
            caption: 'هيكلة المعلومات — خريطة الموقع: 8 أقسام و31 شاشة',
          },
          {
            ...CASE_STUDIES[0].images[10],
            alt: 'ثلاث رحلات مستخدم رئيسية في Eduvia',
            caption: 'تدفقات المستخدم — تعلّم درس، حجز مدرس، ومتابعة ولي الأمر',
          },
          {
            ...CASE_STUDIES[0].images[11],
            alt: 'الإطارات السلكية لخمس شاشات رئيسية في Eduvia',
            caption: 'الإطارات السلكية — الرئيسية، تفاصيل الدرس، التمرين، ملف المدرس، متابعة ولي الأمر',
          },
          {
            ...CASE_STUDIES[0].images[12],
            alt: 'لوحة الألوان والخطوط لتطبيق Eduvia',
            caption: 'الهوية البصرية — ألوان Eduvia وخطوط Baloo 2 وPlus Jakarta Sans',
          },
          {
            ...CASE_STUDIES[0].images[13],
            alt: 'مكونات نظام التصميم لتطبيق Eduvia',
            caption: 'نظام التصميم — الأزرار، الحقول، مؤشرات التقدم، وشريط التنقل السفلي',
          },
          {
            ...CASE_STUDIES[0].images[14],
            alt: 'مجموعة 36 أيقونة خطية لتطبيق Eduvia',
            caption: 'الأيقونات — 36 أيقونة خطية دائرية (512×512) بلون Eduvia Blue',
          },
          {
            ...CASE_STUDIES[0].images[15],
            alt: 'نتائج دراسة حالة Eduvia والخطوات القادمة',
            caption: 'النتيجة — 31 شاشة ونظام تصميم موحّد والخطوات القادمة',
          },
        ],
      },
      {
        ...CASE_STUDIES[1],
        title: 'Mandely Toys',
        subtitle: 'متجر إلكتروني للألعاب التعليمية',
        groupNote:
          'مشروع تدريبي جماعي تم إنجازه خلال أسبوع واحد ضمن مبادرة شباب مصر الرقمية (4 أعضاء). أُجري البحث داخليًا مع الفريق.',
        summary:
          'ماندلي تويز هو متجر إلكتروني يبيع ألعابًا تنمّي المهارات للفئة العمرية من 8 إلى 22 سنة. يمكن للمتسوقين التصفح حسب العمر، أو المهارة المطلوب تطويرها، أو لمن تناسب اللعبة.',
        uxHighlights: [
          'البحث والتحليل: تحليل SWOT، تحليل تنافسي، خريطة رحلة المستخدم، واستبيانات الفريق',
          'مخرجات UX كاملة: خريطة الموقع، تدفق المستخدم، الإطارات السلكية، ونموذج تفاعلي',
          'تنظيم التصفح حسب العمر والمهارة لمساعدة أولياء الأمور في اتخاذ القرار بسرعة',
        ],
        meta: [
          {
            label: 'النوع',
            value: 'مشروع تدريبي جماعي، شباب مصر الرقمية (4 أعضاء، أسبوع واحد)',
          },
          {
            label: 'دوري',
            value: 'تصميم UX كامل، وتصميم UI لشاشات مختارة',
          },
          {
            label: 'النطاق',
            value: 'الصفحة الرئيسية والأقسام المساندة',
          },
        ],
        details: [
          {
            label: 'المشكلة',
            text: 'يقضي الأطفال وقتًا طويلاً أمام الشاشات والمحتوى الرقمي السلبي. طرح المشروع تساؤلاً حول كيفية تقديم بديل أفضل عبر متجر إلكتروني يبيع منتجات تنمّي المهارات وتُبقي الأطفال مستمتعين بعيدًا عن الشاشات.',
            phase: 'ux',
          },
          {
            label: 'البحث والتحليل',
            text: 'تحليل SWOT، وتحليل تنافسي، وخريطة رحلة المستخدم، واستبيانات الفريق.',
            phase: 'ux',
          },
          {
            label: 'مخرجات الـ UX',
            text: 'خريطة الموقع (Sitemap)، وتدفق المستخدم (User flow)، والإطارات السلكية (Wireframes)، والنموذج التفاعلي.',
            phase: 'ux',
          },
          {
            label: 'التحدي',
            text: 'ربط قلق حقيقي — وهو الإفراط في وقت الشاشات — بتجربة تسوق إلكتروني. بنينا عرض المنتجات والتصفح حول تطوير المهارات والعمر ليسهل على أولياء الأمور العثور على اللعبة المناسبة بسرعة.',
            phase: 'ux',
          },
          {
            label: 'أعمال الـ UI',
            text: 'صممت شاشات مختارة للصفحة الرئيسية وأقسامها، مع تطبيق أسلوب الهوية البصرية والمكوّنات.',
            phase: 'ui',
          },
          {
            label: 'القيود والخطوات القادمة',
            text: 'كان هذا مشروعًا تدريبيًا لمدة أسبوع واحد، وأُجري البحث داخليًا مع الفريق. الخطوة القادمة هي اختبار النموذج التفاعلي مع أولياء أمور وأطفال حقيقيين.',
            phase: 'ui',
          },
        ],
        pdfLabel: 'فتح ملف دراسة الحالة (PDF)',
        cover: {
          ...CASE_STUDIES[1].cover!,
          alt: 'تصميم صفحة متجر Mandely Toys',
          caption: 'Mandely Toys — صفحة المتجر مع فلاتر العمر والمهارة',
        },
        images: [
          {
            ...CASE_STUDIES[1].images[0],
            alt: 'تصميم صفحة متجر Mandely Toys',
            caption: 'تصميم صفحة المتجر — تصفية الألعاب التعليمية حسب المهارة والعمر',
          },
          {
            ...CASE_STUDIES[1].images[1],
            alt: 'مخطط تدفق المستخدم لمشروع Mandely Toys',
            caption: 'تدفق المستخدم — من فتح الموقع حتى تأكيد الطلب',
          },
        ],
      },
    ],
  },
  education: {
    kicker: 'الخلفية الأكاديمية',
    heading: 'التعليم والتعلّم المستمر',
    items: [
      {
        title: 'بكالوريوس تكنولوجيا التعليم',
        detail: 'كلية التربية النوعية، جامعة الزقازيق. دفعة 2024.',
        status: '2024',
      },
      {
        title: 'مسار تصميم UI/UX',
        detail: 'مبادرة شباب مصر الرقمية (DEY)، مراكز إبداع مصر الرقمية (Creativa Innovation Hubs).',
        status: 'قيد الدراسة',
      },
      {
        title: 'شهادة Google الاحترافية في تصميم UX',
        detail: 'تعزيز أساسيات أبحاث المستخدمين، الإطارات السلكية، واختبار سهولة الاستخدام.',
        status: 'قيد الدراسة',
      },
      {
        title: 'دورات ذاتية عبر الإنترنت في UI/UX',
        detail: 'دورات مكتملة عبر الإنترنت. فعاليات تم حضورها: UI/UX Breakfast.',
        status: 'مكتمل',
      },
    ],
    creativaCaption: 'التدريب في مراكز إبداع مصر الرقمية، شباب مصر الرقمية',
    creativaAlt:
      'صورة جماعية لمتدربي UI/UX بمبادرة شباب مصر الرقمية أمام شعار مراكز إبداع مصر الرقمية Creativa',
    viewFullPhotoAria:
      'عرض الصورة الكاملة: التدريب في مراكز إبداع مصر الرقمية، شباب مصر الرقمية',
  },
  contact: {
    kicker: 'تواصل',
    heading: 'تواصل معي',
    locationLine:
      'مقيمة في مصر ومتاحة للعمل عن بُعد مع العملاء والفرق في مصر ومنطقة الخليج.',
    availabilityLine: 'متاحة لوظائف دوام كامل ومشاريع العمل الحر. يسعدني تواصلك.',
    emailCta: 'راسلني عبر البريد',
    copyEmail: 'نسخ البريد',
    emailCopied: 'تم نسخ البريد',
    emailCopiedAria: `تم نسخ ${IDENTITY.email} إلى الحافظة`,
    emailLabel: 'البريد الإلكتروني',
    whatsappLabel: 'واتساب',
    whatsappCta: 'واتساب',
    linkedinLabel: 'لينكدإن',
    behanceLabel: 'بيهانس',
    kafiilLabel: 'كفيل',
  },
  services: {
    kicker: 'الخدمات',
    heading: 'كيف أساعدك في مشروعك',
    intro:
      'أنا مصممة UI/UX مبتدئة من مصر، تدربت في المعهد القومي للاتصالات (NTI)، ولدي خلفية في التسويق تساعدني على فهم أهداف المشروع واحتياجات المستخدمين. تركيزي الأقوى هو أبحاث تجربة المستخدم (UX Research)، وأعمل على Figma.',
    jumpToPackages: 'تصفح الباقات والأسعار',
    items: [
      {
        number: '01',
        icon: 'research',
        title: 'أبحاث تجربة المستخدم',
        summary:
          'أساعدك على فهم المستخدمين والمنافسين قبل بدء التصميم حتى تبني فكرتك على أساس واضح.',
        idealForLabel: 'مناسبة لـ',
        idealFor: 'الأفكار الجديدة والمشاريع الناشئة قبل التنفيذ.',
      },
      {
        number: '02',
        icon: 'structure',
        title: 'هيكلة تجربة المستخدم',
        summary:
          'أحوّل فكرتك إلى مسارات واضحة وخريطة موقع وهيكل مبدئي بسيط يسهّل التنقل داخل المنتج.',
        idealForLabel: 'مناسبة لـ',
        idealFor: 'المشاريع التي تحتاج تنظيم الصفحات قبل التصميم النهائي.',
      },
      {
        number: '03',
        icon: 'ui',
        title: 'تصميم الواجهات + نموذج تفاعلي',
        summary:
          'أصمّم شاشات واضحة وجذابة مع نظام تصميم أساسي ونموذج تفاعلي قابل للنقر على Figma.',
        idealForLabel: 'مناسبة لـ',
        idealFor: 'المشاريع التي لديها Wireframes جاهزة للتنفيذ البصري.',
      },
    ],
    proofNote:
      'خبرة عملية من مشروع فردي كامل لتطبيق تعليمي للموبايل (30 شاشة على Figma)، ومشاركة كمصممة UI ضمن فريق في موقع تجارة إلكترونية لألعاب الأطفال.',
  },
  packages: {
    kicker: 'الباقات',
    heading: 'باقات العمل',
    note: 'باقات واضحة ومناسبة للبداية مبنية على مهاراتي الأساسية في الـ UX والـ UI على Figma.',
    startingFromLabel: 'يبدأ من',
    whoForLabel: 'لمن هذه الباقة',
    deliverablesLabel: 'ماذا ستحصل عليه',
    deliveryLabel: 'مدة التسليم',
    revisionsLabel: 'عدد التعديلات',
    inquireCta: 'اطلب عبر واتساب',
    optionalBadge: 'باقة اختيارية شاملة',
    kafiilCta: 'تصفح عبر كفيل',
    disclaimer:
      'الأسعار ومدة التسليم مبدئية وتختلف حسب نوع المشروع (تطبيق موبايل أو موقع ويب) وعدد الشاشات المطلوبة.',
    ctaLine:
      'هل لديك فكرة مشروع أو تحتاج مساعدة في تحسين تجربة المستخدم؟ يسعدني التواصل معك ومناقشة تفاصيل مشروعك!',
    items: [
      {
        id: 'ux-research',
        number: '01',
        title: 'باقة أبحاث تجربة المستخدم',
        description:
          'أساعدك على فهم المستخدمين والمنافسين قبل بدء التصميم حتى تبني فكرتك على أساس واضح.',
        whoFor:
          'أصحاب الأفكار والمشاريع الناشئة الذين يريدون فهم المستخدمين والسوق قبل التنفيذ.',
        deliverables: [
          'بحث مستخدمين (بحث مكتبي أو استبيان بسيط)',
          'تحليل للمنافسين (حتى 3 منافسين)',
          'شخصيات المستخدمين (Personas) — شخصيتان',
          'ملخص واضح لنتائج البحث والتوصيات الأولية',
        ],
        deliveryTime: '4 إلى 6 أيام',
        revisions: 'تعديلان',
        price: '40$',
        whatsappMessage:
          'أهلًا آيات، أريد الاستفسار عن باقة أبحاث تجربة المستخدم (UX Research).',
      },
      {
        id: 'ux-structure',
        number: '02',
        title: 'باقة هيكلة تجربة المستخدم',
        description:
          'أحوّل فكرتك إلى خريطة واضحة وهيكل بسيط يسهّل على المستخدم التنقل داخل المنتج.',
        whoFor:
          'أصحاب المشاريع الذين لديهم فكرة أو أبحاث جاهزة ويحتاجون تنظيم الصفحات قبل التصميم النهائي.',
        deliverables: [
          'مسارات المستخدم (User Flows)',
          'خريطة الموقع أو التطبيق (Sitemap)',
          'تصميمات مبدئية (Wireframes) على Figma (حتى 8–10 شاشات)',
        ],
        deliveryTime: '5 إلى 7 أيام',
        revisions: 'تعديلان',
        price: '50$',
        whatsappMessage:
          'أهلًا آيات، أريد الاستفسار عن باقة هيكلة تجربة المستخدم (UX Structure).',
      },
      {
        id: 'ui-prototype',
        number: '03',
        title: 'باقة تصميم الواجهات + نموذج تفاعلي',
        description:
          'أصمّم شاشات واضحة وجذابة على Figma مع نموذج تفاعلي يوضح طريقة عمل المشروع قبل البرمجة.',
        whoFor:
          'أصحاب المشاريع الذين لديهم الـ Wireframes جاهزة ويريدون تحويلها إلى تصميم نهائي.',
        deliverables: [
          'شاشات عالية الدقة على Figma (حتى 8–10 شاشات)',
          'نظام تصميم أساسي (الألوان، الخطوط، والعناصر)',
          'نموذج تفاعلي قابل للنقر على Figma',
        ],
        deliveryTime: '7 إلى 10 أيام',
        revisions: '3 تعديلات',
        price: '80$',
        whatsappMessage:
          'أهلًا آيات، أريد الاستفسار عن باقة تصميم الواجهات + نموذج تفاعلي.',
      },
    ],
    fullPackage: {
      id: 'full-ux-ui',
      title: 'الباقة الشاملة (Full UX/UI)',
      description:
        'أرافقك من فهم الفكرة والبحث وحتى تسليم تصميم نهائي ونموذج تفاعلي جاهز على Figma.',
      whoFor:
        'أصحاب الأفكار الجديدة الذين يريدون تنفيذ مراحل تجربة وواجهة المستخدم كاملة مع مصمم واحد.',
      deliverables: [
        'كل مخرجات باقة أبحاث تجربة المستخدم (UX Research)',
        'كل مخرجات باقة هيكلة تجربة المستخدم (UX Structure)',
        'شاشات UI عالية الدقة على Figma (حتى 10 شاشات، أو سعر مخصص للعدد الأكبر)',
        'نظام تصميم أساسي ونموذج تفاعلي قابل للنقر على Figma',
      ],
      deliveryTime: '14 إلى 21 يومًا',
      revisions: 'تعديلان إلى 3 تعديلات لكل مرحلة',
      price: '150$',
      whatsappMessage:
        'أهلًا آيات، أريد الاستفسار عن الباقة الشاملة (Full UX/UI).',
    },
  },
  cv: {
    modalKicker: 'السيرة الذاتية (CV)',
    printCta: 'طباعة / حفظ PDF',
    closeAria: 'إغلاق السيرة الذاتية',
    summaryHeading: 'نبذة مهنية',
    projectsHeading: 'أبرز المشاريع',
    skillsHeading: 'المهارات والأدوات',
    educationHeading: 'التعليم والتدريب',
  },
  lightbox: {
    closeAria: 'إغلاق عرض الصورة',
    prevAria: 'الصورة السابقة',
    nextAria: 'الصورة التالية',
    previewPrefix: 'معاينة الصورة',
  },
};

export function getPortfolioContent(lang: Lang): PortfolioContent {
  return lang === 'ar' ? CONTENT_AR : CONTENT_EN;
}
