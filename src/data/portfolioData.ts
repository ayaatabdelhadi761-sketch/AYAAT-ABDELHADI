export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudyMeta {
  label: string;
  value: string;
}

export interface CaseStudyDetail {
  label: string;
  text: string;
  phase?: 'ux' | 'ui';
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  kind: 'individual' | 'group';
  groupNote?: string;
  summary: string;
  uxHighlights: string[];
  meta: CaseStudyMeta[];
  details: CaseStudyDetail[];
  cover?: GalleryImage;
  images: GalleryImage[];
  comingSoonText?: string;
  comingSoonSubtext?: string;
  pdfUrl?: string;
  pdfLabel?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
  layout?: 'list' | 'inline';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface EducationItem {
  title: string;
  detail: string;
  status: string;
}

export const ASSETS = {
  logo: '/assets/aistudio/f9efce97-f2b4-4ae5-95d2-a2be75e9eb0b_2636091b.png',
  portrait: '/assets/aistudio/d1656347-d5e4-43d3-894f-2a1eb9311d34_0bfed1d6.png',
  creativa:
    '/assets/aistudio/932663122_1848339289846891_5948001205512164527_n_0464f70c.jpg',
};

export const IDENTITY = {
  name: 'Ayaat Abdelhadi',
  title: 'Junior UI/UX Designer',
  location:
    'Egypt (open to remote work with clients and teams in Egypt and the Gulf region)',
  locationShort: 'Egypt · Remote, Egypt & the Gulf region',
  email: 'ayaatabdelhadi761@gmail.com',
  whatsappDisplay: '01024681007',
  whatsappUrl: 'https://wa.me/201024681007',
  linkedin: 'https://www.linkedin.com/in/ayaat-akr-9a26754',
  behance: 'https://www.behance.net/ayaatabdelhadi',
  kafiil: 'https://kafiil.com/u/ayaat_abdelhadi',
};

export const HERO_COPY = {
  badge: 'Available for full-time roles and freelance projects',
  headline: 'I design smooth user journeys that help businesses grow.',
  subheadline:
    'Clear, user-centered websites and mobile apps, with experience in e-commerce and education.',
  intro:
    "I'm a junior UI/UX designer who starts every project by understanding the people who will use it. My goal is to make each user's journey inside a product simple and smooth, while supporting the business goals behind it, like growing sales and building a reliable product. I'm open to opportunities with small businesses and national companies in Egypt and the Gulf region.",
  primaryCta: 'View my work',
  secondaryCta: 'Get in touch',
};

export const ABOUT_PARAGRAPHS = [
  'My path into UI/UX started with a combination of technology and marketing. I graduated in 2024 from the Faculty of Specific Education at Zagazig University, majoring in Educational Technology, which built my interest in how people interact with digital tools. Alongside that, I have always been drawn to markets, customers, and business goals, and I enjoy analysis. I moved into design because I wanted to turn that understanding into real products and digital services that people can use easily.',
  'I am currently training in UI/UX Design through the Digital Egypt Youth (DEY) program at Creativa Innovation Hubs, and I have completed self-paced online UI/UX courses. I am also working toward the Google UX Design Professional Certificate to strengthen my UX foundations.',
  'What I enjoy most is the UX side of the work, especially creating wireframes. Right now, I am focusing on improving my UI skills: making interfaces more enjoyable, faster to use, and easier to hand off, so developers can build from my designs smoothly.',
  'Outside of design, marketing remains one of my main interests, and it continues to shape how I think about users and business goals.',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ux',
    title: 'UX skills',
    layout: 'list',
    items: [
      'User research (team surveys, competitive audit, SWOT analysis, community-based informal research)',
      'Personas',
      'Empathy maps',
      'User flows',
      'Journey mapping',
      'Wireframing',
      'Prototyping',
      'Internal usability testing',
    ],
  },
  {
    id: 'ui',
    title: 'UI skills',
    layout: 'list',
    items: [
      'Visual design principles (hierarchy, color, typography, white space)',
      'Text and color styles',
      'Auto layout',
      'Components',
      'Design system fundamentals',
      'Icons',
      'UI interactions and micro-interactions',
      'Responsive design',
      'Design handoff',
    ],
  },
  {
    id: 'also',
    title: 'Also',
    layout: 'list',
    items: [
      'RTL (Arabic) interface design',
      'HTML and CSS fundamentals',
      'Developer collaboration',
      'Marketing and market analysis',
      'Analytical thinking',
    ],
  },
  {
    id: 'professional',
    title: 'Professional skills',
    layout: 'list',
    items: [
      'Presenting design work',
      'Clear communication with team members and mentors',
      'Project timeline planning',
      'Task distribution and team coordination',
      'Meeting deadlines and commitments',
    ],
  },
];

export const TOOLS_AND_META: SkillGroup[] = [
  {
    id: 'tools',
    title: 'Tools',
    layout: 'inline',
    items: [
      'Figma (primary)',
      'Figma Make',
      'Figma Community resources',
      'FigJam',
      'Miro',
      'Canva',
      'Adobe Photoshop',
      'Adobe Illustrator',
    ],
  },
  {
    id: 'inspiration',
    title: 'Inspiration',
    layout: 'inline',
    items: ['Behance', 'Pinterest'],
  },
  {
    id: 'languages',
    title: 'Languages',
    layout: 'inline',
    items: ['Arabic (Native)', 'English (Intermediate, B1)'],
  },
];

export const PROCESS_INTRO =
  'I follow a structured, user-centered process based on Design Thinking. Each step helps me understand the people who will use a product and the goals behind it, so the final design is clear, usable, and supports business results.';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand the Project',
    description:
      'I learn what the product offers, who it serves, and what problem it solves. In real projects, I also meet with stakeholders to understand their goals.',
  },
  {
    number: '02',
    title: 'Empathize',
    description:
      "Personas, journey maps, and empathy maps to study users' needs and behaviors.",
  },
  {
    number: '03',
    title: 'Define',
    description:
      'I turn research findings into a clear problem statement and user stories.',
  },
  {
    number: '04',
    title: 'Ideate',
    description:
      'Competitive audit, SWOT, storyboarding, and Crazy 8s, chosen to fit each project, then SCAMPER to improve ideas.',
  },
  {
    number: '05',
    title: 'Structure',
    description:
      'Card sorting, user flows, and a sitemap so navigation is simple and logical.',
  },
  {
    number: '06',
    title: 'Wireframe and Test',
    description:
      'Step-by-step wireframes tested early. In my training projects, testing was done internally with team members.',
  },
  {
    number: '07',
    title: 'Design the Interface',
    description:
      'Brand style, target platform, components with variants, a grid system, and screens built on core design principles.',
  },
  {
    number: '08',
    title: 'Hand Off',
    description:
      'An organized Figma file. My approach is to share screens in batches of about 5 to 10 so development can start early.',
  },
  {
    number: '09',
    title: 'Follow Up',
    description:
      'My approach is to stay in contact with developers after handoff to make sure the final product matches the design.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'eduvia',
    index: '01',
    title: 'Eduvia',
    subtitle: 'Math learning app',
    kind: 'individual',
    summary:
      'Eduvia is a mobile app that teaches math to children in grades 1 to 9, following the Egyptian curriculum. Kids watch short video lessons, practice with interactive exercises, earn stars and badges, and book online tutors when they need help. Parents follow progress in their own dashboard.',
    uxHighlights: [
      'Desk review of 4 learning product types and 2 proto-personas (Omar, 9, and his parent)',
      '4 design principles, sitemap (8 sections, 31 screens) and 4 user flows',
      'Low-fidelity wireframes for 5 key screens before visual UI design',
    ],
    meta: [
      { label: 'Platform', value: 'iOS and Android mobile app' },
      { label: 'Role', value: 'UX research, UX design, UI design, brand identity' },
      { label: 'Scope', value: '8 sections, 31 screens, design system' },
    ],
    details: [
      {
        label: 'The problem',
        text: 'Math is learned in too many places. Lessons and practice are split, practice feels like a chore, good tutors are hard to find, and parents are left guessing how their child is doing.',
        phase: 'ux',
      },
      {
        label: 'Design goal & audience',
        text: 'A child can learn, practice and get help in one place, and a parent can see how it is going. Built for children ages 7 to 16 (grades 1 to 9), parents, and tutors.',
        phase: 'ux',
      },
      {
        label: 'Research & proto-personas',
        text: 'A desk review of four types of learning products (video-first platforms, quiz and game apps, tutor marketplaces, school portals) and two proto-personas, Omar (9, Grade 4) and his parent, to be validated with user interviews.',
        phase: 'ux',
      },
      {
        label: 'Four design principles',
        text: 'Friendly, not childish. One goal per screen. Reward effort (stars, streaks and badges celebrate trying, not only getting it right). Clear for parents (plain numbers and topic strengths, with no jargon).',
        phase: 'ux',
      },
      {
        label: 'Information architecture & user flows',
        text: 'A sitemap of 8 sections and 31 screens, plus four detailed user flows (onboarding and sign-up, learn a lesson, book a tutor, and parent check-in) including error states and retry paths.',
        phase: 'ux',
      },
      {
        label: 'Wireframes',
        text: 'Low-fidelity layouts for five key screens (Home, Lesson details, Exercise, Tutor profile, and Parent progress) to fix hierarchy first: one main block, one clear action, and a bottom navigation bar.',
        phase: 'ux',
      },
      {
        label: 'UI, brand & design system',
        text: 'Eduvia Blue (#3D5AFE), Midnight Ink (#11163A), Mint, Sunny, and Coral palette; Baloo 2 headings and Plus Jakarta Sans body; Edu the owl mascot; reusable components; and 36 rounded line icons (512×512).',
        phase: 'ui',
      },
      {
        label: 'Outcome',
        text: '31 screens across 8 sections from onboarding to help, one consistent design system ready for developer hand-off, and a bright brand kids remember.',
        phase: 'ui',
      },
      {
        label: 'Next steps',
        text: 'Usability tests with children and parents, adding Arabic and right-to-left layouts, and a prototype with motion for lessons and rewards.',
        phase: 'ui',
      },
    ],
    pdfUrl: '/assets/aistudio/Eduvia-Case-Study-Ayaat_052c09a1.pdf',
    pdfLabel: 'Open full PDF (31 pages)',
    cover: {
      src: '/assets/cases/eduvia/1-cover.jpg',
      alt: 'Eduvia app cover',
      caption: 'Eduvia — A math-learning app that makes grades 1 to 9 feel like play',
    },
    images: [
      {
        src: '/assets/cases/eduvia/1-cover.jpg',
        alt: 'Eduvia app cover',
        caption: 'Cover — Math-learning app for grades 1 to 9, designed by Ayaat',
      },
      {
        src: '/assets/cases/eduvia/22-onboarding.jpg',
        alt: 'Eduvia onboarding and sign-in screens',
        caption: 'Final UI 1 of 7 — Onboarding and sign-in with Edu the owl',
      },
      {
        src: '/assets/cases/eduvia/23-home.jpg',
        alt: 'Eduvia home and discovery screens',
        caption: 'Final UI 2 of 7 — Home, choose your grade, and search',
      },
      {
        src: '/assets/cases/eduvia/24-learn.jpg',
        alt: 'Eduvia learn flow screens',
        caption: 'Final UI 3 of 7 — Learn: grade, term, unit, video, and exercise',
      },
      {
        src: '/assets/cases/eduvia/25-progress.jpg',
        alt: 'Eduvia progress and rewards screens',
        caption: 'Final UI 4 of 7 — Progress, quiz celebration, and achievements',
      },
      {
        src: '/assets/cases/eduvia/26-tutor.jpg',
        alt: 'Eduvia find and book a tutor screens',
        caption: 'Final UI 5 of 7 — Find and book a tutor with profiles and reviews',
      },
      {
        src: '/assets/cases/eduvia/27-schedule.jpg',
        alt: 'Eduvia scheduling and booking confirmation screens',
        caption: 'Final UI 5 of 7 (cont.) — Scheduling, time slots, and confirmation',
      },
      {
        src: '/assets/cases/eduvia/28-parent.jpg',
        alt: 'Eduvia parent dashboard, reports and learning updates',
        caption: 'Final UI 6 of 7 — Parent dashboard, weekly reports, and updates',
      },
      {
        src: '/assets/cases/eduvia/29-profile.jpg',
        alt: 'Eduvia profile, notifications and help screens',
        caption: 'Final UI 7 of 7 — Profile, settings, notifications, and help',
      },
      {
        src: '/assets/cases/eduvia/8-sitemap.jpg',
        alt: 'Eduvia sitemap with 8 sections and 31 screens',
        caption: 'Information architecture — Sitemap: 8 sections, 31 screens',
      },
      {
        src: '/assets/cases/eduvia/9-journeys.jpg',
        alt: 'Eduvia three core user journeys',
        caption: 'User flows — Learn a lesson, book a tutor, and parent check-in',
      },
      {
        src: '/assets/cases/eduvia/14-wireframes.jpg',
        alt: 'Eduvia low-fidelity wireframes for five key screens',
        caption: 'Low-fidelity wireframes — Home, Lesson details, Exercise, Tutor profile, Parent progress',
      },
      {
        src: '/assets/cases/eduvia/18-colortype.jpg',
        alt: 'Eduvia color palette and typography system',
        caption: 'Visual direction — Eduvia color palette and Baloo 2 / Plus Jakarta Sans typography',
      },
      {
        src: '/assets/cases/eduvia/20-components.jpg',
        alt: 'Eduvia design system components',
        caption: 'Design system — Buttons, inputs, chips, progress states, and bottom navigation',
      },
      {
        src: '/assets/cases/eduvia/21-icons.jpg',
        alt: 'Eduvia 36 rounded line icons set',
        caption: 'Iconography — 36 rounded line icons (512×512) in Eduvia Blue #3D5AFE',
      },
      {
        src: '/assets/cases/eduvia/30-outcome.jpg',
        alt: 'Eduvia case study outcome and next steps',
        caption: 'Outcome — 31 screens, one design system, and next steps',
      },
    ],
  },
  {
    id: 'mandely-toys',
    index: '02',
    title: 'Mandely Toys',
    subtitle: 'E-commerce website',
    kind: 'group',
    groupNote:
      'Team training project completed in one week during Digital Egypt Youth (4 members). Research was conducted internally with the team.',
    summary:
      'Mandely Toys is an e-commerce website that sells skill-building toys for ages 8 to 22. Shoppers can browse by age, by the skill they want to develop, or by who a toy is suited for.',
    uxHighlights: [
      'Research & analysis: SWOT analysis, competitive audit, journey map and team surveys',
      'Full UX deliverables: sitemap, user flow, wireframes and interactive prototype',
      'Browsing structured around age and skill development to help parents decide quickly',
    ],
    meta: [
      {
        label: 'Type',
        value: 'Team training project, Digital Egypt Youth (4 members, 1 week)',
      },
      {
        label: 'My role',
        value: 'Full UX design, and UI design for selected screens',
      },
      {
        label: 'Scope',
        value: 'Landing page and supporting sections',
      },
    ],
    details: [
      {
        label: 'The problem',
        text: 'Children spend a lot of time on screens and passive digital content. The project asked how an online store can offer a better alternative, with products that build skills and keep kids engaged away from screens.',
        phase: 'ux',
      },
      {
        label: 'Research and analysis',
        text: 'SWOT analysis, competitive audit, journey map, and team surveys.',
        phase: 'ux',
      },
      {
        label: 'UX deliverables',
        text: 'Sitemap, user flow, wireframes, and interactive prototype.',
        phase: 'ux',
      },
      {
        label: 'The challenge',
        text: 'Connecting a real concern, excessive screen time, to an e-commerce experience. We built the product range and browsing around skill development and age, so parents can find a suitable toy quickly.',
        phase: 'ux',
      },
      {
        label: 'UI work',
        text: 'I designed selected screens for the landing page and its sections, applying the brand style and components.',
        phase: 'ui',
      },
      {
        label: 'Limitations and next steps',
        text: 'This was a one-week training project, and research was done internally with the team. The next step is to test the prototype with real parents and children.',
        phase: 'ui',
      },
    ],
    pdfUrl: '/assets/aistudio/Mandely-Toys-Case-Study-Ayaat__2__01c00dcd.pdf',
    pdfLabel: 'Open case study PDF',
    cover: {
      src: '/assets/cases/mandely/shop.jpg',
      alt: 'Mandely Toys shop page mockup',
      caption: 'Mandely Toys — Shop page mockup with age and skill filters',
    },
    images: [
      {
        src: '/assets/cases/mandely/shop.jpg',
        alt: 'Mandely Toys shop page mockup',
        caption: 'Shop page mockup — Filtering educational toys by skill and age',
      },
      {
        src: '/assets/cases/mandely/flow.jpg',
        alt: 'Mandely Toys user flow from landing to order confirmation',
        caption: 'User flow — From opening the website to order confirmation',
      },
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    title: "Bachelor's, Educational Technology",
    detail: 'Faculty of Specific Education, Zagazig University. Graduated 2024.',
    status: '2024',
  },
  {
    title: 'UI/UX Design Track',
    detail: 'Digital Egypt Youth (DEY), Creativa Innovation Hubs.',
    status: 'In progress',
  },
  {
    title: 'Google UX Design Professional Certificate',
    detail: 'Strengthening core UX research, wireframing, and usability foundations.',
    status: 'In progress',
  },
  {
    title: 'Self-paced UI/UX courses',
    detail: 'Online courses, completed. Events attended: UI/UX Breakfast.',
    status: 'Completed',
  },
];

export const CREATIVA_CAPTION =
  'Training at Creativa Innovation Hubs, Digital Egypt Youth';

export const CONTACT_COPY = {
  heading: 'Get in Touch',
  locationLine:
    'Based in Egypt and open to remote work with clients and teams in Egypt and the Gulf region.',
  availabilityLine:
    'Open to full-time roles and freelance projects. Get in touch.',
  emailCta: 'Email me',
};
