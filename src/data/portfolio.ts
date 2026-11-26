export interface ProjectLiveLink {
  label: string;
  url: string;
  type?: 'playstore' | 'appstore' | 'web' | 'demo' | 'contact' | string;
}

export interface Project {
  title: string;
  shortTitle: string;
  market: string;
  platform: string;
  category: 'mobile' | 'web' | 'desktop';
  frameType: 'phone' | 'browser' | 'landscape';
  role: string;
  desc: string;
  primaryImg: string;
  gallery: string[];
  tech: string[];
  liveLinks: ProjectLiveLink[];
  challenges: string;
  results: string;
  highlightMetric: string;
  timeline: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  skills: string[];
  hasAward?: boolean;
  awardTitle?: string;
  awardIssuer?: string;
  awardDate?: string;
  awardRecipient?: string;
  awardCitation?: string;
  awardSigner?: string;
  awardImage?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'smartphone' | 'layers' | 'globe' | 'cpu';
  desc: string;
  skills: string[];
}

export const FOCUS_SPECIALTIES = [
  'Cross-Platform Flutter & Android',
  'Enterprise Next.js & NestJS',
  'Mission-Critical Desktop Systems',
  'Low-Latency WebRTC & IoT BLE',
  'Clean Architecture & Scale',
];

export const HERO_METRICS = [
  { value: '8+', label: 'Years Engineering Leadership' },
  { value: '1M+', label: 'Global Active Users Served' },
  { value: '15+', label: 'Production Apps Shipped' },
  { value: '4.8★', label: 'Average Store Rating' },
];

export const GLOBAL_MARKETS = [
  'Saudi Arabia',
  'Malaysia',
  'United Kingdom',
  'Australia',
  'United States',
  'Pakistan',
];

export const PROJECTS: Project[] = [
  {
    title: 'Al-Etihad Cooperative Insurance',
    shortTitle: 'Al-Etihad Insurance',
    market: 'Saudi Arabia',
    platform: 'iOS & Android',
    category: 'mobile',
    frameType: 'phone',
    role: 'Lead Mobile Architect / Mobile Team Lead',
    desc: 'Flagship insurance application handling high transaction volumes, multi-step motor claim workflows, policyholder issuance, and digital vehicle insurance cards for the Saudi market.',
    primaryImg:
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2014.10.04.webp',
    gallery: [
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2014.10.04.webp',
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2014.12.11.webp',
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2014.10.45.webp',
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2014.11.59.webp',
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2014.48.23.webp',
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2014.48.38.webp',
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2018.08.27.webp',
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2018.08.40.webp',
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-11%20at%2011.32.01.webp',
      '/projects-images/aletihad%20img/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-06-04%20at%2014.09.53.webp',
    ],
    tech: ['Flutter', 'Dart', 'GetX', 'MVC Architecture', 'Biometric Auth', 'RESTful APIs', 'AES Encryption'],
    liveLinks: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=sa.aletihad.mob', type: 'playstore' },
      { label: 'App Store (iOS)', url: 'https://apps.apple.com/sa/app/al-etihad/id6475296817', type: 'appstore' },
    ],
    challenges:
      'Architecting a compliant, bilingual (Arabic RTL / English LTR) insurance onboarding and claims processing engine aligned with Saudi Central Bank (SAMA) data protection standards.',
    results:
      'Cut claims submission turnaround time down to under 15 minutes, reduced customer service inquiry tickets by 40%, and safely scaled daily transaction volume.',
    highlightMetric: '40% fewer support tickets',
    timeline: 'Ongoing (dZONE Solutions)',
  },
  {
    title: "MyKakak's Cleaning Ecosystem",
    shortTitle: "MyKakak's App",
    market: 'Malaysia',
    platform: 'iOS & Android',
    category: 'mobile',
    frameType: 'phone',
    role: 'Lead Mobile Architect',
    desc: 'Comprehensive on-demand residential and commercial cleaning platform offering real-time cleaner booking, dispatch routing, geofence verification, and automated invoicing.',
    primaryImg: '/projects-images/mykakaks/one.webp',
    gallery: [
      '/projects-images/mykakaks/one.webp',
      '/projects-images/mykakaks/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-09-13%20at%2015.35.40.webp',
      '/projects-images/mykakaks/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-09-13%20at%2015.35.06.webp',
      '/projects-images/mykakaks/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-09-13%20at%2015.35.53.webp',
      '/projects-images/mykakaks/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-09-13%20at%2015.40.01.webp',
      '/projects-images/mykakaks/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20Max%20-%202026-09-13%20at%2015.33.28.webp',
      '/projects-images/mykakaks/Screenshot_1786002909.webp',
      '/projects-images/mykakaks/Screenshot_1786003200.webp',
      '/projects-images/mykakaks/Screenshot_1786003225.webp',
    ],
    tech: ['Flutter', 'Dart', 'Riverpod', 'Clean Architecture', 'Firebase', 'Google Maps API', 'OTP Auth'],
    liveLinks: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.mykakaks.customer', type: 'playstore' },
      { label: 'App Store (iOS)', url: 'https://apps.apple.com/my/app/mykakaks-home-office-cleaning/id6791525864', type: 'appstore' },
    ],
    challenges:
      'Decoupling core business logic using Riverpod and Clean Architecture to ensure frictionless state synchronization between customer bookings and dispatch tracking.',
    results:
      'Increased active service booking retention by 50%, attained a 4.7★ average store rating, and achieved sub-second local order status syncing.',
    highlightMetric: '+50% booking retention',
    timeline: 'Lead Architect (dZONE Solutions)',
  },
  {
    title: 'URM - Ummah Relief Mission',
    shortTitle: 'URM Charity Cloud',
    market: 'United Kingdom',
    platform: 'Full-Stack Web & Cloud',
    category: 'web',
    frameType: 'browser',
    role: 'Full-Stack Lead Developer',
    desc: 'Enterprise international charity donation ecosystem with automated UK HMRC Gift Aid declarations, multi-currency payment checkouts, campaign tracking, and donor audit portals.',
    primaryImg: '/projects-images/urm%20img/Screenshot%202026-04-24%20at%205.02.57%E2%80%AFPM.webp',
    gallery: [
      '/projects-images/urm%20img/Screenshot%202026-04-24%20at%205.02.57%E2%80%AFPM.webp',
      '/projects-images/urm%20img/Screenshot%202026-06-04%20at%205.58.52%E2%80%AFPM.webp',
      '/projects-images/urm%20img/Screenshot%202026-06-04%20at%206.02.40%E2%80%AFPM.webp',
      '/projects-images/urm%20img/Screenshot%202026-06-04%20at%206.03.47%E2%80%AFPM.webp',
      '/projects-images/urm%20img/Screenshot%202026-06-04%20at%206.06.39%E2%80%AFPM.webp',
    ],
    tech: ['Next.js', 'Nest.js', 'Supabase', 'PostgreSQL', 'Stripe', 'PayPal', 'Cloudflare', 'HMRC API'],
    liveLinks: [{ label: 'Visit urmcharity.org.uk', url: 'https://www.urmcharity.org.uk/', type: 'web' }],
    challenges:
      'Engineering high-concurrency donation handshakes resilient to traffic spikes during live appeals, while automating strict HMRC Gift Aid tax compliance audits.',
    results:
      'Successfully and securely processed £2.5 Million+ in relief funding with 100% tax claim compliance and zero transaction dropout rates.',
    highlightMetric: '£2.5M+ processed securely',
    timeline: 'Full-Stack Tech Lead',
  },
  {
    title: 'Mobeen Telehealth Platform',
    shortTitle: 'Mobeen Telehealth',
    market: 'Global / MENA',
    platform: 'iOS & Android',
    category: 'mobile',
    frameType: 'phone',
    role: 'Lead Mobile Architect',
    desc: 'Engineered a complex consultation and communication app featuring sub-second latency real-time WebRTC video calling, instant chat, and custom deep-linking schemes—purpose-built for stutterers to book doctor appointments and conduct live therapy video sessions.',
    primaryImg:
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2020.46.55.webp',
    gallery: [
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2020.46.55.webp',
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2020.45.47.webp',
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2020.46.58.webp',
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2020.47.05.webp',
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2020.47.27.webp',
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2020.48.00.webp',
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2021.51.52.webp',
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2021.54.56.webp',
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2022.10.39.webp',
      '/projects-images/mobeen/Simulator%20Screenshot%20-%20iPhone%2016%20Pro%20Max%20-%202025-07-01%20at%2022.10.57.webp',
    ],
    tech: ['Flutter', 'Dart', 'WebRTC Video/Audio', 'Instant Chat', 'GetX', 'Doctor Calendaring', 'FCM Push', 'Deep Linking'],
    liveLinks: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.rahmah.mobeen', type: 'playstore' },
      { label: 'App Store (iOS)', url: 'https://apps.apple.com/sa/app/%D9%85%D8%A8%D9%8A%D9%86-mobeen/id6747980621', type: 'appstore' },
    ],
    challenges:
      'Engineering sub-second latency real-time WebRTC peer-to-peer video & audio connections optimized for speech therapy and stuttering consultation sessions, alongside instant messaging and automated doctor appointment booking.',
    results:
      'Delivered high-reliability video consultation sessions, reduced appointment scheduling friction, and maintained a 4.8★ rating on Google Play and Apple App Store.',
    highlightMetric: '4.8★ store rating · WebRTC',
    timeline: 'dZONE Solutions',
  },
  {
    title: 'Iqra School Management System (SMS)',
    shortTitle: 'Iqra Desktop SMS',
    market: 'Global Institutions',
    platform: 'Windows & macOS Desktop',
    category: 'desktop',
    frameType: 'browser',
    role: 'Lead Flutter Desktop Developer',
    desc: 'High-performance Flutter Desktop School Management System featuring cryptographic MAC-address-locked licensing, subscription expiration enforcement, fee billing, and administrative reports.',
    primaryImg: '/projects-images/sms%20img/Screenshot%202026-06-03%20at%204.14.54%E2%80%AFPM.webp',
    gallery: [
      '/projects-images/sms%20img/Screenshot%202026-06-03%20at%204.14.54%E2%80%AFPM.webp',
      '/projects-images/sms%20img/Screenshot%202026-06-03%20at%204.14.19%E2%80%AFPM.webp',
      '/projects-images/sms%20img/Screenshot%202026-06-03%20at%204.15.59%E2%80%AFPM.webp',
      '/projects-images/sms%20img/Screenshot%202026-06-03%20at%204.16.35%E2%80%AFPM.webp',
      '/projects-images/sms%20img/Screenshot%202026-06-03%20at%204.17.24%E2%80%AFPM.webp',
    ],
    tech: ['Flutter Desktop', 'Dart', 'PostgreSQL', 'Hardware MAC Licensing', 'Offline-First Sync', 'SaaS'],
    liveLinks: [{ label: 'Request SMS Demo', url: '#contact', type: 'demo' }],
    challenges:
      'Designing a tamper-resistant offline licensing engine bound to hardware MAC addresses while ensuring seamless cloud sync for multi-campus grade and billing audits.',
    results:
      'Deployed across 15+ school campuses, managing 12,000+ active student records with zero data corruption and automated financial reporting.',
    highlightMetric: '12,000+ student records',
    timeline: 'Lead Desktop Architect',
  },
  {
    title: 'Ghani Groups Corporate Ecosystem',
    shortTitle: 'Ghani Groups',
    market: 'Enterprise Portal',
    platform: 'Corporate Web Architecture',
    category: 'web',
    frameType: 'browser',
    role: 'Lead Full-Stack Developer',
    desc: 'Flagship multi-domain web ecosystem powering Ghani Groups digital presence, corporate communications, and unified brand infrastructure.',
    primaryImg: '/projects-images/ghani-group/Screenshot%202026-09-13%20at%205.23.29%E2%80%AFPM.webp',
    gallery: [
      '/projects-images/ghani-group/Screenshot%202026-09-13%20at%205.23.29%E2%80%AFPM.webp',
      '/projects-images/ghani-group/Screenshot%202026-09-13%20at%205.23.48%E2%80%AFPM.webp',
      '/projects-images/ghani-group/Screenshot%202026-09-13%20at%205.24.04%E2%80%AFPM.webp',
      '/projects-images/ghani-group/Screenshot%202026-09-13%20at%205.24.16%E2%80%AFPM.webp',
      '/projects-images/ghani-group/Screenshot%202026-09-13%20at%205.24.39%E2%80%AFPM.webp',
    ],
    tech: ['Next.js', 'React', 'Nest.js', 'Node.js', 'PostgreSQL', 'Cloudflare DNS'],
    liveLinks: [{ label: 'Visit Ghani Groups', url: 'https://ghanigroups.vercel.app/', type: 'web' }],
    challenges:
      'Building a high-performance, SEO-optimized multi-domain brand platform with fast Server-Side Rendering (SSR) and seamless responsive layouts.',
    results:
      'Launched a state-of-the-art digital flagship unifying multiple group subsidiaries under one coherent corporate design system.',
    highlightMetric: 'Multi-domain SSR flagship',
    timeline: 'Full-Stack Tech Lead',
  },
  {
    title: 'Ghani Store E-Commerce',
    shortTitle: 'Ghani Store',
    market: 'Retail E-Commerce',
    platform: 'E-Commerce Web Platform',
    category: 'web',
    frameType: 'browser',
    role: 'Lead Full-Stack Developer',
    desc: 'Dedicated e-commerce platform for Ghani Groups retail division, featuring online product cataloging, secure checkout workflows, and inventory tracking.',
    primaryImg: '/projects-images/ghani-store/Screenshot%202026-09-13%20at%205.26.57%E2%80%AFPM.webp',
    gallery: ['/projects-images/ghani-store/Screenshot%202026-09-13%20at%205.26.57%E2%80%AFPM.webp'],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'E-Commerce Cart', 'Payment Gateways'],
    liveLinks: [{ label: 'Visit Ghani Store', url: 'https://ghanigroups.vercel.app/sites/store', type: 'web' }],
    challenges:
      'Implementing rapid client-side search filtering, cart state persistence, and responsive mobile-first checkout flows.',
    results: 'Streamlined online retail ordering and enabled instant SKU product browsing across devices.',
    highlightMetric: 'Instant SKU filtering',
    timeline: 'Full-Stack Tech Lead',
  },
  {
    title: 'GS Fitness Club Platform',
    shortTitle: 'GS Fitness Club',
    market: 'Fitness & Wellness',
    platform: 'Membership & Booking Portal',
    category: 'web',
    frameType: 'browser',
    role: 'Lead Full-Stack Developer',
    desc: 'Comprehensive health and fitness platform for GS Fitness Club, facilitating member onboarding, subscription management, trainer schedules, and class reservations.',
    primaryImg: '/projects-images/ghani-fitness/Screenshot%202026-09-13%20at%205.27.37%E2%80%AFPM.webp',
    gallery: [
      '/projects-images/ghani-fitness/Screenshot%202026-09-13%20at%205.27.37%E2%80%AFPM.webp',
      '/projects-images/ghani-fitness/Screenshot%202026-09-13%20at%205.27.52%E2%80%AFPM.webp',
      '/projects-images/ghani-fitness/Screenshot%202026-09-13%20at%205.28.01%E2%80%AFPM.webp',
      '/projects-images/ghani-fitness/Screenshot%202026-09-13%20at%205.28.09%E2%80%AFPM.webp',
      '/projects-images/ghani-fitness/Screenshot%202026-09-13%20at%205.28.22%E2%80%AFPM.webp',
    ],
    tech: ['Next.js', 'React', 'Nest.js', 'Node.js', 'PostgreSQL', 'Membership Automation'],
    liveLinks: [{ label: 'Visit Ghani Fitness', url: 'https://ghanigroups.vercel.app/sites/fitness', type: 'web' }],
    challenges:
      'Designing dynamic fitness plan comparison matrices, member session booking slots, and automated recurring billing hooks.',
    results: 'Automated new member sign-ups and digitized class scheduling for club members.',
    highlightMetric: 'Automated member billing',
    timeline: 'Full-Stack Tech Lead',
  },
  {
    title: 'WorkinAus Recruitment Marketplace',
    shortTitle: 'WorkinAus',
    market: 'Australia',
    platform: 'Mobile & Web Ecosystem',
    category: 'mobile',
    frameType: 'browser',
    role: 'Software Engineer (9T5 PTY LTD)',
    desc: "Australia's premier recruitment marketplace connecting international skilled jobseekers with verified Australian employers, sponsors, and visa qualification matching.",
    primaryImg: '/projects-images/workinaus/Screenshot%202026-09-13%20at%205.34.48%E2%80%AFPM.webp',
    gallery: [
      '/projects-images/workinaus/Screenshot%202026-09-13%20at%205.34.48%E2%80%AFPM.webp',
      '/projects-images/workinaus/Screenshot%202026-09-13%20at%205.34.55%E2%80%AFPM.webp',
      '/projects-images/workinaus/Screenshot%202026-09-13%20at%205.35.00%E2%80%AFPM.webp',
      '/projects-images/workinaus/Screenshot%202026-09-13%20at%205.35.05%E2%80%AFPM.webp',
      '/projects-images/workinaus/Screenshot%202026-09-13%20at%205.35.11%E2%80%AFPM.webp',
      '/projects-images/workinaus/Screenshot%202026-09-13%20at%205.35.16%E2%80%AFPM.webp',
    ],
    tech: ['React.js', 'Flutter', 'Node.js', 'Clean Architecture', 'App Store Connect', 'Google Play'],
    liveLinks: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=workInAUS.sociabletech.com.au', type: 'playstore' },
      { label: 'App Store (iOS)', url: 'https://apps.apple.com/us/app/workinaus/id1605930673', type: 'appstore' },
    ],
    challenges:
      'Architecting high-speed search and filtering indexes that instantaneously match candidate visa credentials with employer sponsorship criteria.',
    results:
      'Facilitated 100,000+ monthly candidate applications and established CI/CD automated deployment pipelines for Android and iOS builds.',
    highlightMetric: '100k+ monthly applications',
    timeline: '9T5 PTY LTD',
  },
  {
    title: 'Moultrie Feeders (IoT Ecosystem)',
    shortTitle: 'Moultrie IoT',
    market: 'United States',
    platform: 'Mobile IoT BLE Sync',
    category: 'mobile',
    frameType: 'landscape',
    role: 'Sr. Flutter Developer (Cybersoft NA)',
    desc: 'Industrial-grade wildlife scouting and smart feeder IoT mobile platform communicating directly with field hardware via low-level Bluetooth Low Energy (BLE) byte protocols.',
    primaryImg: '/project_moultrie.webp',
    gallery: ['/project_moultrie.webp'],
    tech: ['Flutter', 'Dart', 'Bluetooth Low Energy (BLE)', 'Byte Encoding/Decoding', 'AWS IoT', 'Cloud Firestore'],
    liveLinks: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.moutriemobile.android.tyche&hl=en', type: 'playstore' },
      { label: 'App Store (iOS)', url: 'https://apps.apple.com/us/app/moultrie/id1099295160', type: 'appstore' },
    ],
    challenges:
      'Engineering custom byte serialization and deserialization routines over erratic Bluetooth connections to reliably flash firmware and configure timer schedules in remote field locations.',
    results:
      'Connected over 50,000+ active field devices across North America with a 35% reduction in device command latency.',
    highlightMetric: '50,000+ field IoT devices',
    timeline: 'Cybersoft North America Inc',
  },
  {
    title: 'BilliPay Financial Application',
    shortTitle: 'BilliPay Fintech',
    market: 'Australia',
    platform: 'Mobile Fintech',
    category: 'mobile',
    frameType: 'landscape',
    role: 'Software Engineer (9T5 PTY LTD)',
    desc: 'Modern payments and financial utility application facilitating scheduled bill payments, installment tracking, and bank-grade encrypted transactions for Australian users.',
    primaryImg: '/project2.webp',
    gallery: ['/project2.webp'],
    tech: ['Flutter', 'Dart', 'AES Data Encryption', 'Payment Gateways', 'RESTful APIs'],
    liveLinks: [
      { label: 'Inquire via LinkedIn', url: 'https://www.linkedin.com/in/ikram-ullah-7b582a1a9/', type: 'contact' },
    ],
    challenges:
      'Integrating stringent client-side AES cryptographic routines and building resilient offline transaction caching during poor network connectivity.',
    results:
      'Delivered a secure, PCI-DSS compliant financial mobile product through successful cross-continental remote engineering collaboration.',
    highlightMetric: 'Bank-grade AES security',
    timeline: '9T5 PTY LTD',
  },
];

export const EXPERIENCE_HISTORY: ExperienceItem[] = [
  {
    company: 'dZONE Solutions',
    role: 'Lead Application Developer / Mobile Team Lead',
    period: '10/2023 – Present',
    location: 'Lahore, Pakistan',
    description:
      'Leading mobile engineering teams, establishing rigorous system architecture blueprints, driving automated CI/CD pipelines, and steering flagship client deliveries across the Saudi, Malaysian, and MENA markets.',
    achievements: [
      'Direct and mentor a dedicated team of mobile developers, establishing strict code review standards and agile sprint roadmaps.',
      'Architected Al-Etihad Cooperative Insurance (Saudi Market) flagship app using GetX and MVC architecture for high-volume transactions.',
      'Engineered Mobeen platform: consultation & telehealth app featuring sub-second latency real-time WebRTC video calling, doctor appointment booking, and instant chat for stutterers.',
      "Architected MyKakak's on-demand cleaning ecosystem (Malaysian Market) utilizing Riverpod and Clean Architecture.",
    ],
    hasAward: true,
    awardTitle: 'Certificate of Achievement — Best Achievement 2025',
    awardIssuer: 'dZONE Solutions',
    awardDate: '23 July, 2025',
    awardRecipient: 'Mr. Ch. Ikram Ullah',
    awardCitation:
      'For his dedicated work and outstanding contribution in achieving Best Achievement 2025',
    awardSigner: 'Zeeshan Sharif (Director)',
    awardImage: '/certificate-dzone-2025.webp',
    skills: ['Flutter', 'Team Leadership', 'Riverpod', 'GetX', 'Clean Architecture', 'WebRTC', 'System Design'],
  },
  {
    company: 'Cybersoft North America Inc',
    role: 'Sr. Flutter Developer',
    period: '02/2023 – 10/2023',
    location: 'Lahore, Pakistan',
    description: 'Engineered specialized IoT smart hunting and scouting mobile platforms for a major US client.',
    achievements: [
      'Developed and deployed the Moultrie Feeders application for high-profile US wildlife management clients.',
      'Implemented low-level custom byte encoding and decoding routines over Bluetooth Low Energy (BLE) protocols for hardware telemetry.',
      'Integrated AWS IoT and Cloud Firestore for real-time field camera triggers and status alerts.',
    ],
    skills: ['Flutter', 'BLE Protocols', 'Byte Encoding', 'IoT Hardware Sync', 'AWS IoT', 'Dart'],
  },
  {
    company: '9T5 PTY LTD',
    role: 'Software Engineer',
    period: '07/2021 – 01/2023',
    location: 'Lahore, Pakistan / Remote (Australia)',
    description:
      'Delivered scalable mobile and web products for the Australian market in a distributed international engineering team.',
    achievements: [
      "Core developer for WorkinAus (Australia's flagship recruitment marketplace), driving mobile app architecture and store deployments.",
      'Developed and maintained BilliPay, a modern financial and utility payments application with AES data encryption.',
      'Managed cross-border client delivery and secure remote engineering collaboration.',
    ],
    skills: ['Flutter', 'React.js', 'Node.js', 'Fintech Payments', 'Mobile Architecture', 'Agile'],
  },
  {
    company: 'TV2U Pty Ltd',
    role: 'Flutter & Android Developer',
    period: '05/2019 – 06/2021',
    location: 'Lahore, Pakistan',
    description: 'Modernized legacy mobile applications and engineered high-performance cross-platform software.',
    achievements: [
      'Led the complete migration of legacy mobile applications to Flutter, including London Fly and Fitness Fit.',
      'Developed and optimized the Unanimous Games native Android mobile application.',
    ],
    skills: ['Flutter Migration', 'Native Android', 'Java', 'Kotlin', 'State Management'],
  },
  {
    company: 'HYFA Tech',
    role: 'Android Developer',
    period: '09/2018 – 04/2019',
    location: 'Lahore, Pakistan',
    description: 'Specialized in Native Android architecture with MVVM pattern.',
    achievements: [
      'Engineered the Carre Project and a feature-rich Movie Discovery App solving complex structural data challenges.',
      'Mastered Clean MVVM architecture and Android SDK performance profiling.',
    ],
    skills: ['Native Android', 'MVVM', 'Java', 'Android SDK', 'RESTful APIs'],
  },
  {
    company: 'OneByte',
    role: 'Android Developer Intern',
    period: '08/2015 – 01/2016',
    location: 'Lahore, Pakistan',
    description: 'Gained hands-on professional foundation in Java-based Android development and UI workflows.',
    achievements: ['Developed custom UI components and mastered Android SDK lifecycle management.'],
    skills: ['Java', 'Android SDK', 'UI Implementation', 'Git'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: '01',
    title: 'Mobile & Native Engineering',
    iconName: 'smartphone',
    desc: 'High-performance native and cross-platform architectures with smooth 60/120fps animations and resilient offline state.',
    skills: [
      'Flutter (Mobile, Desktop, Web)',
      'Dart',
      'Native Android',
      'Java',
      'Kotlin',
      'App Store Connect',
      'Google Play Console',
      'Crashlytics',
    ],
  },
  {
    id: '02',
    title: 'State & Architecture Patterns',
    iconName: 'layers',
    desc: 'Enterprise design blueprints tailored for modularity, clean testing, maintainability, and feature isolation.',
    skills: [
      'Clean Architecture',
      'Feature-First Design',
      'Riverpod',
      'BLoC',
      'GetX',
      'Provider',
      'MVVM / MVC',
      'Repository Pattern',
      'SOLID Principles',
    ],
  },
  {
    id: '03',
    title: 'Full-Stack Web & Cloud',
    iconName: 'globe',
    desc: 'Modern reactive web platforms, payment gate integrations, and real-time backend microservices.',
    skills: [
      'Next.js (App Router)',
      'Nest.js',
      'React.js',
      'Node.js',
      'TypeScript',
      'JavaScript',
      'Supabase',
      'PostgreSQL',
      'Firebase / Firestore',
      'Stripe & PayPal API',
      'HMRC Gift Aid',
    ],
  },
  {
    id: '04',
    title: 'Hardware, Real-Time & DevOps',
    iconName: 'cpu',
    desc: 'Low-level byte protocols, sub-second peer-to-peer media streaming, and automated continuous delivery.',
    skills: [
      'Bluetooth Low Energy (BLE)',
      'Byte Encoding/Decoding',
      'WebRTC Video/Audio',
      'WebSocket',
      'FCM Push Notifications',
      'CI/CD (GitHub Actions, Codemagic)',
      'Cloudflare DNS',
      'AES Encryption',
    ],
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    num: '01',
    title: 'Clean Architecture',
    desc: 'Domain-driven, decoupled layers allowing independent UI and data evolutions.',
  },
  {
    num: '02',
    title: 'Reactive State Flow',
    desc: 'Predictable, testable state transitions using Riverpod, BLoC, and GetX.',
  },
  {
    num: '03',
    title: 'Automated CI/CD',
    desc: 'Zero-touch builds, signing, and store deployments via GitHub Actions & Codemagic.',
  },
  {
    num: '04',
    title: 'Hardware & Media Telemetry',
    desc: 'Low-level BLE byte decoding, sub-second WebRTC media, and AES encryption.',
  },
];
