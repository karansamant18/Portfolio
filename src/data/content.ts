// All site content lives here. Search for REPLACE_ME to find values you still need to fill in.

export const PLACEHOLDER = 'REPLACE_ME';

/** True when a URL has been filled in (i.e. is not empty or a REPLACE_ME placeholder). */
export const isSet = (value?: string | null): value is string =>
  !!value && !value.includes(PLACEHOLDER);

export const links = {
  email: 'samant.karan3@gmail.com',
  phone: '+91-9568269319',
  linkedin: 'https://www.linkedin.com/in/karan-samant-794b259a/',
  github: 'https://github.com/karansamant18',
  cv: '/Karan_Samant_CV.pdf',
};

export const openToWork = true;

export const site = {
  name: 'Karan Samant',
  title: 'Karan Samant — Full-Stack Developer',
  description:
    'AI-native Full-Stack Developer in Mumbai building fintech and AI products with Flutter, Next.js & Claude. 3+ years shipping production trading apps.',
  location: 'Mumbai, India',
  company: 'JM Financial Services',
  tagline: 'AI-native Full-Stack Developer.',
  support:
    'Solid foundations in Flutter and Next.js, accelerated by Claude. I build fintech and AI products, from real-time trading apps to LLM chatbots.',
  year: 2026,
};

export const navItems = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const about = {
  paragraph:
    "I'm an AI-native Full-Stack Developer based in Mumbai with 3+ years of experience building production-grade fintech applications. At JM Financial Services, I've built and scaled trading apps used on Android and iOS, with real-time market data, secure payments, and clean, maintainable architecture. I pair strong engineering fundamentals, including Clean Architecture, SOLID and BLoC, with Claude to build and ship faster. I engineer AI-powered applications leveraging LLMs, RAG pipelines, and agentic workflows. I care about performance, stability, and shipping features fast.",
  stats: [
    { value: '2', label: 'Production fintech apps shipped' },
    { value: '~25%', label: 'Fewer UI production issues' },
    { value: '~20%', label: 'Reduction in crash rates' },
  ],
};

export interface Role {
  title: string;
  company: string;
  location: string;
  dates: string;
  bullets: string[];
  /** Number of bullets visible before the "Show more" toggle. */
  visibleBullets?: number;
  chips: string[];
  showApps?: boolean;
}

export const experience: Role[] = [
  {
    title: 'Full-Stack Developer',
    company: 'JM Financial Services Limited',
    location: 'Mumbai, MH',
    dates: 'May 2023 – Present',
    visibleBullets: 4,
    showApps: true,
    bullets: [
      'Developed and scaled 2 production-grade fintech mobile apps (**JM Pro** and **Edge**) in Flutter for Android & iOS, supporting real-time trading workflows; managed App Store & Play Store deployment, build configs, versioning and releases.',
      'Designed frontend architecture using Clean Architecture, Micro Frontend patterns and SOLID principles, enabling faster feature development and smoother release cycles.',
      'Implemented state management with BLoC and Provider, reducing UI-related production issues by ~25%.',
      'Integrated order placement, portfolio streaming and WebSocket-based real-time market data, plus authentication, session management, deep linking, onboarding and navigation flows.',
      'Integrated payments and subscriptions with Razorpay, Cashfree and Zoho Subscriptions, supporting secure transactions and multiple subscription models.',
      'Instrumented Firebase Auth, Crashlytics and Performance Monitoring, contributing to a ~20% reduction in crash rates.',
      'Built and maintained a Next.js CMS platform (Redux, Material-UI, Tailwind CSS), with live production support, CI/CD and code reviews.',
      'Used AI-powered development tools to speed up feature work and debugging (~30% faster development).',
    ],
    chips: [
      'Flutter',
      'Dart',
      'BLoC',
      'Provider',
      'WebSockets',
      'Firebase',
      'Razorpay',
      'Cashfree',
      'Next.js',
      'Redux',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Intern',
    company: 'Persistent Systems',
    location: 'Pune, MH',
    dates: 'Jan 2023 – May 2023',
    bullets: [
      'Completed a 3-month intensive web development training covering ReactJS, OOP and Node.js.',
      'Built a dynamic RESTful API in Node.js with wildcard-based endpoint routing.',
    ],
    chips: ['ReactJS', 'Node.js', 'REST APIs', 'OOP'],
  },
];

export interface WorkApp {
  name: string;
  logo: string | null;
  description: string;
  images: string[];
  /** How many images show in the inline gallery; the lightbox shows all. */
  featuredCount: number;
  /** True when the screenshots already include a phone bezel, so no extra frame is drawn. */
  hasFrame: boolean;
  chips: string[];
  links: {
    website?: string;
    appStore?: string;
    playStore?: string;
  };
}

// Order = the five strongest screens first (overview, watchlist, charts, quick order, portfolio).
const jmProOrder = [1, 2, 3, 8, 9, 4, 5, 6, 7, 10];

export const workApps: WorkApp[] = [
  {
    name: 'Blinkx Edge',
    logo: '/images/edge/edge-icon.svg',
    description:
      'All-in-one investing app built in Flutter for Android & iOS, with four modules: XResearch (expert investment calls with live potential tracking), XKart (a marketplace for financial tools, research reports and bundles), XTrade (live market indices and trading tools) and FnO, plus OTP-based mobile login.',
    images: [
      '/images/edge/edge-2-xresearch.webp',
      '/images/edge/edge-3-xkart.webp',
      '/images/edge/edge-4-xtrade.webp',
      '/images/edge/edge-1-login.webp',
    ],
    featuredCount: 4,
    hasFrame: true,
    chips: ['XResearch', 'XKart', 'XTrade', 'FnO', 'Live indices', 'OTP login', 'Flutter'],
    links: {
      appStore: 'REPLACE_ME',
      playStore: 'REPLACE_ME',
    },
  },
  {
    name: 'JM Pro',
    logo: '/images/jmpro/jmpro-icon.webp',
    description:
      "JM Financial's flagship trading platform for web and mobile, with a personalised dashboard, real-time portfolio, 25+ pre-built watchlists, trading from charts and a 2-click order journey.",
    images: jmProOrder.map((n) => `/images/jmpro/jmpro-${n}.webp`),
    featuredCount: 5,
    hasFrame: true,
    chips: [
      'Real-time portfolio',
      'Watchlists',
      'Chart trading',
      'MTF',
      'Equity SIP',
      'Mutual Funds',
      'IPO',
      'Bonds',
    ],
    links: {
      website: 'https://www.jmfinancialservices.in/trading-platform-jm-pro',
      appStore: 'https://apps.apple.com/in/app/jm-pro-stocks-ipo-mf/id6670433605',
      playStore: 'https://play.google.com/store/apps/details?id=com.jmfs.jmpro&hl=en_IN',
    },
  },
];

/** Alt text per image, keyed by file path. */
export const imageAlts: Record<string, string> = {
  '/images/jmpro/jmpro-1.webp': 'JM Pro app overview showing stocks, F&O, IPO, mutual funds, bonds and commodities',
  '/images/jmpro/jmpro-2.webp': 'JM Pro watchlist screen with buy and sell actions',
  '/images/jmpro/jmpro-3.webp': 'JM Pro candlestick chart with buy and sell buttons for trading from charts',
  '/images/jmpro/jmpro-4.webp': 'JM Pro margin trading facility with margin calculator',
  '/images/jmpro/jmpro-5.webp': 'JM Pro F&O Insta Trade screen for trending options',
  '/images/jmpro/jmpro-6.webp': 'JM Pro enhanced option chain with calls, strikes and puts',
  '/images/jmpro/jmpro-7.webp': 'JM Pro IPO list with bid dates and apply button',
  '/images/jmpro/jmpro-8.webp': 'JM Pro quick order panel over market depth',
  '/images/jmpro/jmpro-9.webp': 'JM Pro consolidated portfolio with total value and profit and loss',
  '/images/jmpro/jmpro-10.webp': 'JM Pro mutual funds explorer with top performing funds',
  '/images/edge/edge-1-login.webp': 'Blinkx Edge mobile number and OTP login screen',
  '/images/edge/edge-2-xresearch.webp': 'Blinkx Edge XResearch screen listing expert investment calls',
  '/images/edge/edge-3-xkart.webp': 'Blinkx Edge XKart marketplace of financial products',
  '/images/edge/edge-4-xtrade.webp': 'Blinkx Edge XTrade market indices dashboard',
};

export const skills = [
  { group: 'Languages', items: ['Dart', 'TypeScript', 'JavaScript (ES6+)', 'Java', 'HTML5', 'CSS3'] },
  {
    group: 'Frameworks & Libraries',
    items: ['Flutter', 'ReactJS', 'Next.js', 'Node.js', 'Tailwind CSS', 'Material-UI'],
  },
  {
    group: 'Architecture',
    items: [
      'Clean Architecture',
      'MVVM',
      'MVP',
      'MVC',
      'Feature-First',
      'Micro Frontend',
      'SOLID',
      'Dependency Injection',
    ],
  },
  {
    group: 'AI & LLMs',
    items: [
      'Claude API',
      'LLM Integration',
      'Prompt Engineering',
      'Structured JSON Outputs',
      'RAG (Retrieval-Augmented Generation)',
      'AI Chatbots',
      'Conversational UI',
      'AI Evaluation Pipelines',
      'AI-assisted Development',
    ],
  },
  { group: 'State Management', items: ['BLoC', 'Provider', 'Redux'] },
  { group: 'Databases', items: ['MySQL', 'MongoDB', 'NoSQL'] },
  {
    group: 'Cloud & Backend',
    items: [
      'Google Cloud Platform',
      'Firebase (Auth, Firestore, Crashlytics, Performance, Analytics)',
    ],
  },
  {
    group: 'Practices & Tools',
    items: [
      'Mobile & Cross-platform Development',
      'Performance Optimization',
      'REST APIs',
      'WebSockets',
      'CI/CD',
      'Git',
      'Postman',
      'OOP',
      'DSA',
      'Agile/Scrum',
    ],
  },
  { group: 'MarTech & Payments', items: ['Adjust', 'MoEngage', 'Razorpay', 'Cashfree'] },
];

export interface Project {
  title: string;
  description: string;
  chips: string[];
  platforms?: string[];
  badge?: { label: string; href: string };
  note?: string;
  links?: { github?: string; live?: string; appStore?: string; playStore?: string };
}

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Short tab label (web screens only). */
  label?: string;
}

export const featuredProject: Project & { webImages: GalleryImage[]; mobileImages: GalleryImage[] } = {
  title: 'GrowthLens',
  description:
    'An AI-powered reading assessment for children aged 6–14. After a book, Claude writes ten age-appropriate questions, the child answers by text or voice, and parents get a clear report on comprehension, vocabulary and thinking, with a next step and a book suggestion. Under the hood, three prompt-engineered Claude calls with strict JSON output contracts generate the questions, score each answer against a rubric and write the parent report. It also includes an AI chatbot where parents can ask questions like "summarise my child\'s performance", answered from the child\'s assessment data using retrieval-augmented generation (RAG). Available as a website and a cross-platform mobile app built with Flutter.',
  platforms: ['Web', 'Android', 'iOS'],
  chips: [
    'Flutter',
    'Dart',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'Supabase',
    'Claude API',
    'Prompt Engineering',
    'LLM Evaluation',
    'Structured Outputs',
    'RAG',
    'AI Chatbot',
    'Conversational AI',
  ],
  links: {
    live: 'REPLACE_ME',
    playStore: 'REPLACE_ME',
    appStore: 'REPLACE_ME',
    github: 'REPLACE_ME',
  },
  webImages: [
    {
      src: '/images/growthlens/web-dashboard.webp',
      label: 'Dashboard',
      alt: 'GrowthLens parent dashboard with reading stats, latest report and recent books',
      width: 1280,
      height: 820,
    },
    {
      src: '/images/growthlens/web-report.webp',
      label: 'Report',
      alt: 'GrowthLens assessment report with skill breakdown, observations and a suggested next book',
      width: 1280,
      height: 820,
    },
    {
      src: '/images/growthlens/web-progress.webp',
      label: 'Progress',
      alt: 'GrowthLens progress page with an overall score trend across six books',
      width: 1280,
      height: 820,
    },
  ],
  mobileImages: [
    {
      src: '/images/growthlens/app-question.webp',
      alt: 'GrowthLens child question screen with a text answer box and voice option',
      width: 780,
      height: 1688,
    },
    {
      src: '/images/growthlens/app-done.webp',
      alt: 'GrowthLens completion screen celebrating a finished check-in',
      width: 780,
      height: 1688,
    },
    {
      src: '/images/growthlens/app-report.webp',
      alt: 'GrowthLens parent report on mobile with domain scores and a next action',
      width: 780,
      height: 1688,
    },
  ],
};

export const otherProjects: Project[] = [
  {
    title: 'Bharat Play — Voice-Controlled Radio App',
    description:
      'Cross-platform radio app built with Flutter and Alan AI, enabling hands-free voice navigation between stations, with high voice-command accuracy tuned for music and radio interactions.',
    chips: ['Flutter', 'Dart', 'Alan AI', 'Android Studio'],
    badge: {
      label: 'Award-winning research',
      href: 'https://www.riverpublishers.com/pdf/ebook/chapter/RP_P9788770229852C9.pdf',
    },
  },
  {
    title: 'Dynamic REST API',
    note: 'Internship',
    description:
      'Node.js RESTful API with wildcard-based endpoint routing, built during training at Persistent Systems.',
    chips: ['Node.js', 'REST'],
  },
];

export const education = {
  degree: 'Bachelor of Technology — Computer Science',
  school: 'Symbiosis International University, Pune',
  dates: '2019 – 2023',
  grade: 'CGPA 7.63',
};

export const achievement = {
  title: 'Best Research Paper — Sesmic Conference 2023',
  description: '"AI-Controlled Radio using Alan AI" — awarded Best Research Paper.',
  href: 'https://www.riverpublishers.com/pdf/ebook/chapter/RP_P9788770229852C9.pdf',
};

export const contact = {
  heading: "Let's work together",
  line: "I'm open to new opportunities and collaborations. My inbox is always open.",
  location: 'Mumbai, Maharashtra, India',
};
