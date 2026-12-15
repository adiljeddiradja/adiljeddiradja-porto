export type Language = 'en' | 'id';

export interface SkillItem {
  name: string;
  short: string;
  subtitle: { en: string; id: string };
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Database' | 'Tools';
  level: number;
  color: string;
  featured?: boolean;
}

export interface ProjectItem {
  id: number;
  title: string;
  subtitle: { en: string; id: string };
  description: { en: string; id: string };
  image: string;
  tech: string[];
  github: string;
  demo?: string;
  category: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  subtitle: { en: string; id: string };
  image: string;
  href?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: { en: string; id: string };
  tech: string[];
}

export const profileData = {
  fullName: 'Adil Jeddi Radja',
  displayWord: 'ADIL',
  footerWord: 'ADIL DEV',
  email: 'adiljeddiradja@gmail.com',
  location: 'Indonesia',
  github: 'https://github.com/adiljeddiradja',
  githubRepos: 'https://github.com/adiljeddiradja?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/adil-jeddi-radja-3a6093298/',
  profileImage: '/images/hero-portrait.jpg',
  verticalAccent: 'SOFTWARE ENGINEER · INDONESIA',
};

export const copy = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      gallery: 'Gallery',
      experience: 'Experience',
      contactMe: 'Contact me',
    },
    hero: {
      leadBold: 'Software developer',
      leadMuted: 'crafting modern web & mobile apps from frontends to APIs,',
      leadEnd: 'clean on display, solid at core.',
    },
    about: {
      headlineStart: 'I am Adil, crafting software that is clean, scalable, & ',
      headlineAccent: 'effortless to use.',
      p1: "I'm a coding enthusiast fluent in classics like C#, JavaScript, and Java. My field of interest is building modern Web Technologies, Mobile Apps, and reliable API Development.",
      p2: 'Whenever possible, I apply my passion for developing end-to-end products with Spring Boot, .NET, Laravel, React.js, Next.js, and React Native — bridging clean interfaces with solid backend architecture.',
      viewProjects: 'View projects',
      contactMe: 'Contact me',
      meta: [
        { label: 'ROLE', value: 'Software / Fullstack Developer' },
        { label: 'LOCATION', value: 'Indonesia' },
        { label: 'STATUS', value: 'Open for projects', active: true },
        { label: 'FOCUS', value: 'Web, Mobile & API Development' },
      ],
    },
    skills: {
      titleStart: 'Skills & ',
      titleAccent: 'Tools',
      subtitle: 'Technologies I leverage every day to build modern web, mobile, and backend solutions from interface to server.',
      featured: 'Core Stack',
      all: 'All (23)',
    },
    projects: {
      titleStart: 'My Latest ',
      titleAccent: 'Projects',
      viewAll: 'View All Projects',
    },
    gallery: {
      titleStart: 'Visual ',
      titleAccent: 'Gallery',
      subtitle: 'Curated project snapshots, application interfaces, and engineering highlights.',
    },
    experience: {
      titleStart: 'Career ',
      titleAccent: 'Journey',
      subtitle: 'Experiences that shaped the way I design, develop, and deliver software.',
    },
    footer: {
      ctaLine1: 'Have a project in mind?',
      ctaLine2: "Let's talk.",
      subtitle: 'Open for new projects, creative collaborations, or simply discussing software engineering.',
      backToTop: 'Back to top',
      menuHeading: 'MENU',
      socialHeading: 'SOCIAL',
      contactHeading: 'CONTACT',
      openStatus: 'Open for projects',
      rights: 'All rights reserved',
      builtWith: 'Built with React & Tailwind CSS',
    },
  },
  id: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      gallery: 'Gallery',
      experience: 'Experience',
      contactMe: 'Hubungi saya',
    },
    hero: {
      leadBold: 'Software developer',
      leadMuted: 'yang membangun aplikasi web & mobile dari tampilan sampai server,',
      leadEnd: 'rapi di depan, kokoh di belakang.',
    },
    about: {
      headlineStart: 'Saya Adil, membangun software yang rapi, skalabel, & ',
      headlineAccent: 'nyaman digunakan.',
      p1: 'Seorang coding enthusiast yang fasih dengan C#, JavaScript, dan Java. Fokus saya adalah membangun Web Technologies, Aplikasi Mobile, serta API Development yang andal.',
      p2: 'Saya senang mengembangkan produk end-to-end menggunakan Spring Boot, .NET, Laravel, React.js, Next.js, dan React Native — menghubungkan antarmuka modern dengan arsitektur backend yang kuat.',
      viewProjects: 'Lihat proyek',
      contactMe: 'Hubungi saya',
      meta: [
        { label: 'ROLE', value: 'Software / Fullstack Developer' },
        { label: 'LOKASI', value: 'Indonesia' },
        { label: 'STATUS', value: 'Terbuka untuk proyek', active: true },
        { label: 'FOKUS', value: 'Web, Mobile & API Development' },
      ],
    },
    skills: {
      titleStart: 'Skills & ',
      titleAccent: 'Tools',
      subtitle: 'Teknologi yang saya gunakan setiap hari untuk membangun solusi web, mobile, dan backend modern dari antarmuka hingga server.',
      featured: 'Utama',
      all: 'Semua (23)',
    },
    projects: {
      titleStart: 'Proyek ',
      titleAccent: 'Terbaru',
      viewAll: 'Lihat Semua Proyek',
    },
    gallery: {
      titleStart: 'Visual ',
      titleAccent: 'Gallery',
      subtitle: 'Kumpulan cuplikan proyek, eksplorasi antarmuka aplikasi, dan sorotan karya.',
    },
    experience: {
      titleStart: 'Career ',
      titleAccent: 'Journey',
      subtitle: 'Perjalanan yang membentuk cara saya merancang, membangun, dan merilis perangkat lunak.',
    },
    footer: {
      ctaLine1: 'Punya ide proyek?',
      ctaLine2: 'Mari berdiskusi.',
      subtitle: 'Terbuka untuk proyek baru, kolaborasi kreatif, atau sekadar berdiskusi seputar software engineering.',
      backToTop: 'Kembali ke atas',
      menuHeading: 'MENU',
      socialHeading: 'SOSIAL',
      contactHeading: 'KONTAK',
      openStatus: 'Terbuka untuk proyek',
      rights: 'Hak cipta dilindungi',
      builtWith: 'Dibangun dengan React & Tailwind CSS',
    },
  },
} as const;

export const skillsData: SkillItem[] = [
  // Featured 8 matching the 4x2 reference grid
  {
    name: 'JavaScript',
    short: 'JS',
    subtitle: { en: 'Core Logic & DOM', id: 'Logika Inti & DOM' },
    category: 'Frontend',
    level: 95,
    color: '#EAB308',
    featured: true,
  },
  {
    name: 'React.js',
    short: 'Re',
    subtitle: { en: 'Component-driven UI', id: 'UI Berbasis Komponen' },
    category: 'Frontend',
    level: 92,
    color: '#06B6D4',
    featured: true,
  },
  {
    name: 'Tailwind CSS',
    short: 'Tw',
    subtitle: { en: 'Rapid Utility Styling', id: 'Utility Styling Cepat' },
    category: 'Frontend',
    level: 90,
    color: '#0EA5E9',
    featured: true,
  },
  {
    name: 'Java',
    short: 'Jv',
    subtitle: { en: 'Enterprise & OOP', id: 'Enterprise & OOP' },
    category: 'Backend',
    level: 90,
    color: '#EA580C',
    featured: true,
  },
  {
    name: 'Spring Boot',
    short: 'SB',
    subtitle: { en: 'Backend & REST APIs', id: 'Backend & REST API' },
    category: 'Backend',
    level: 88,
    color: '#16A34A',
    featured: true,
  },
  {
    name: 'React Native',
    short: 'RN',
    subtitle: { en: 'Cross-platform Mobile', id: 'Mobile Lintas Platform' },
    category: 'Mobile',
    level: 88,
    color: '#2563EB',
    featured: true,
  },
  {
    name: 'Laravel',
    short: 'Lv',
    subtitle: { en: 'PHP Web Framework', id: 'Framework Web PHP' },
    category: 'Backend',
    level: 82,
    color: '#EF4444',
    featured: true,
  },
  {
    name: 'Android',
    short: 'An',
    subtitle: { en: 'Native Mobile Apps', id: 'Aplikasi Mobile Native' },
    category: 'Mobile',
    level: 90,
    color: '#22C55E',
    featured: true,
  },

  // Remaining real skills from codebase (100% preserved)
  {
    name: 'Rust',
    short: 'Rs',
    subtitle: { en: 'Native Systems & UI', id: 'Sistem & UI Native' },
    category: 'Backend',
    level: 84,
    color: '#EA580C',
  },
  {
    name: 'Next.js',
    short: 'Nx',
    subtitle: { en: 'Fullstack React', id: 'Fullstack React' },
    category: 'Frontend',
    level: 85,
    color: '#111827',
  },
  {
    name: 'TypeScript',
    short: 'TS',
    subtitle: { en: 'Typed JavaScript', id: 'JavaScript Bertipe' },
    category: 'Frontend',
    level: 80,
    color: '#3178C6',
  },
  {
    name: 'Kotlin',
    short: 'Kt',
    subtitle: { en: 'Modern Android', id: 'Android Modern' },
    category: 'Mobile',
    level: 85,
    color: '#7F52FF',
  },
  {
    name: 'Node.js',
    short: 'Nd',
    subtitle: { en: 'Server Runtime', id: 'Runtime Server' },
    category: 'Backend',
    level: 85,
    color: '#22C55E',
  },
  {
    name: 'C#',
    short: 'C#',
    subtitle: { en: '.NET Applications', id: 'Aplikasi .NET' },
    category: 'Backend',
    level: 85,
    color: '#7C3AED',
  },
  {
    name: 'PHP',
    short: 'PHP',
    subtitle: { en: 'Server-side Engine', id: 'Mesin Server-side' },
    category: 'Backend',
    level: 78,
    color: '#6366F1',
  },
  {
    name: 'MySQL',
    short: 'SQL',
    subtitle: { en: 'Relational Database', id: 'Basis Data Relasional' },
    category: 'Database',
    level: 88,
    color: '#0284C7',
  },
  {
    name: 'PostgreSQL',
    short: 'PG',
    subtitle: { en: 'Advanced SQL DB', id: 'Database SQL Lanjutan' },
    category: 'Database',
    level: 82,
    color: '#2563EB',
  },
  {
    name: 'Firebase',
    short: 'Fb',
    subtitle: { en: 'Realtime & Auth', id: 'Realtime & Autentikasi' },
    category: 'Database',
    level: 80,
    color: '#F59E0B',
  },
  {
    name: 'Room DB',
    short: 'Rm',
    subtitle: { en: 'Android Local DB', id: 'Database Lokal Android' },
    category: 'Database',
    level: 85,
    color: '#10B981',
  },
  {
    name: 'Postman',
    short: 'Pm',
    subtitle: { en: 'API Testing Suite', id: 'Pengujian API' },
    category: 'Tools',
    level: 92,
    color: '#F97316',
  },
  {
    name: 'Git',
    short: 'Git',
    subtitle: { en: 'Version Control', id: 'Kontrol Versi' },
    category: 'Tools',
    level: 90,
    color: '#EF4444',
  },
  {
    name: 'Retrofit',
    short: 'Rf',
    subtitle: { en: 'HTTP Client Android', id: 'HTTP Client Android' },
    category: 'Tools',
    level: 88,
    color: '#14B8A6',
  },
  {
    name: 'Docker',
    short: 'Dk',
    subtitle: { en: 'Containerization', id: 'Kontainerisasi' },
    category: 'Tools',
    level: 75,
    color: '#0EA5E9',
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: 'Pane — Windows 11 Smart Dock & Widgets',
    subtitle: {
      en: 'Ultra-lightweight native Windows 11 Smart Dock, Dynamic Island & desktop widgets in 100% pure Rust (Direct3D 11 + Direct2D).',
      id: 'Smart Dock, Dynamic Island, & widget desktop native Windows 11 super ringan yang ditulis 100% dalam Rust murni.',
    },
    description: {
      en: 'Zero Electron, zero WebView2. Built with pure Rust, Direct3D 11, Direct2D, and DirectComposition for native 60fps desktop customization.',
      id: 'Tanpa Electron maupun WebView2. Dibangun dengan Rust murni, Direct3D 11, Direct2D, dan DirectComposition untuk performa native.',
    },
    image: '/images/project-pane.jpg',
    tech: ['Rust', 'Direct3D 11', 'Direct2D'],
    github: 'https://github.com/adiljeddiradja/Pane',
    demo: 'https://github.com/adiljeddiradja/Pane/releases/latest',
    category: 'Desktop App',
  },
  {
    id: 2,
    title: 'FlexiBoard — Kanban & Project Workspace',
    subtitle: {
      en: 'Multi-view project management workspace featuring Board, Table, and Calendar views with labels, filters, sheets, and export.',
      id: 'Workspace manajemen proyek multi-tampilan (Board, Table, Calendar) lengkap dengan filter, label, multi-sheet, dan ekspor.',
    },
    description: {
      en: 'Modern collaborative task board with Backlog-to-Review workflows, member & date filtering, custom themes, activity logs, and multi-sheet organization.',
      id: 'Papan tugas kolaboratif modern dengan alur Backlog hingga Review, filter anggota & tanggal, tema kustom, dan log aktivitas.',
    },
    image: '/images/project-flexiboard.png',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/adiljeddiradja',
    demo: 'https://flexiboards.vercel.app/',
    category: 'Web App',
  },
  {
    id: 3,
    title: 'Linkiez — Smart Link & QR Command Center',
    subtitle: {
      en: 'All-in-one URL shortener, 1024px HD QR code generator, real-time click analytics, and customizable multi-profile bio pages.',
      id: 'URL shortener all-in-one, generator QR Code HD 1024px, analitik klik real-time, dan halaman bio multi-profil kustom.',
    },
    description: {
      en: 'Built with Next.js 15 App Router and Supabase Auth/DB to shorten URLs, generate high-resolution QR codes, and monitor live clicks in one workspace.',
      id: 'Dibangun dengan Next.js 15 App Router dan Supabase untuk memendekkan URL, membuat QR Code HD, dan memantau analitik klik.',
    },
    image: '/images/project-linkiez.jpg',
    tech: ['Next.js 15', 'Supabase', 'Tailwind CSS'],
    github: 'https://github.com/adiljeddiradja/Link-tools',
    demo: 'https://linkiez.vercel.app/',
    category: 'Fullstack SaaS',
  },
  {
    id: 4,
    title: 'Ronsox — Waste Bank Mobile App',
    subtitle: {
      en: 'Waste management & recycling mobile platform with pickup scheduling, environmental tracking, and reward points.',
      id: 'Aplikasi mobile bank sampah dengan penjadwalan penjemputan, pelacakan dampak lingkungan, dan poin hadiah.',
    },
    description: {
      en: 'A comprehensive solution for waste management and recycling with reward points system. Users can schedule pickups, track their environmental impact, and earn rewards.',
      id: 'Solusi lengkap pengelolaan sampah dan daur ulang dengan sistem poin hadiah. Pengguna dapat menjadwalkan penjemputan dan melacak dampak lingkungan.',
    },
    image: '/images/project-ronsox.jpg',
    tech: ['React Native', 'Firebase', 'Node.js'],
    github: 'https://github.com/adiljeddiradja/Ronsox-WasteBank-MobileApp',
    category: 'Mobile App',
  },
];

export const galleryData: GalleryItem[] = [
  {
    id: 1,
    title: 'Pane — Native Rust Desktop Dock',
    subtitle: { en: 'Windows 11 Smart Dock & Dynamic Island', id: 'Smart Dock & Dynamic Island Windows 11' },
    image: '/images/project-pane.jpg',
    href: 'https://github.com/adiljeddiradja/Pane',
  },
  {
    id: 2,
    title: 'FlexiBoard Workspace',
    subtitle: { en: 'Kanban Board · Table · Calendar', id: 'Kanban Board · Tabel · Kalender' },
    image: '/images/project-flexiboard.png',
    href: 'https://flexiboards.vercel.app/',
  },
  {
    id: 3,
    title: 'Linkiez Command Center',
    subtitle: { en: 'Shortlinks · HD QR · Live Analytics', id: 'Shortlink · QR HD · Analitik Langsung' },
    image: '/images/project-linkiez.jpg',
    href: 'https://linkiez.vercel.app/',
  },
  {
    id: 4,
    title: 'Ronsox Mobile Experience',
    subtitle: { en: 'React Native · Waste Bank App', id: 'React Native · Aplikasi Bank Sampah' },
    image: '/images/project-ronsox.jpg',
    href: 'https://github.com/adiljeddiradja/Ronsox-WasteBank-MobileApp',
  },
  {
    id: 5,
    title: 'Enigma Shop Commerce',
    subtitle: { en: 'Fullstack E-Commerce · React & Spring', id: 'E-Commerce Fullstack · React & Spring' },
    image: '/images/project-enigma.jpg',
    href: 'https://github.com/adiljeddiradja/Enigma-Shop-React',
  },
];

// TODO: sesuaikan konten pengalaman kerja / perjalanan karier Anda di bawah ini
export const experienceData: ExperienceItem[] = [
  {
    period: '2024 — PRESENT',
    role: 'Software Developer',
    company: 'Fullstack & Mobile Engineering', // TODO: sesuaikan konten (nama perusahaan/freelance)
    description: {
      en: 'Building responsive web applications, cross-platform mobile apps, and scalable backend services — transforming ideas into high-performance, clean-architecture software.',
      id: 'Membangun aplikasi web responsif, aplikasi mobile lintas platform, dan layanan backend skalabel dengan fokus pada clean architecture dan performa tinggi.',
    },
    tech: ['React.js', 'React Native', 'Spring Boot', 'TypeScript'],
  },
  {
    period: '2023 — 2024',
    role: 'Fullstack Developer',
    company: 'Web & API Development', // TODO: sesuaikan konten (nama perusahaan/bootcamp)
    description: {
      en: 'Delivered end-to-end features including e-commerce platforms, restaurant ordering dashboards, RESTful APIs, and relational database schemas with MySQL and PostgreSQL.',
      id: 'Mengembangkan fitur end-to-end meliputi platform e-commerce, dashboard pemesanan makanan, RESTful API, serta desain database MySQL dan PostgreSQL.',
    },
    tech: ['Java', 'Spring Boot', 'Laravel', 'MySQL'],
  },
  {
    period: '2022 — 2023',
    role: 'Mobile & Web Developer',
    company: 'Independent Projects', // TODO: sesuaikan konten (nama instansi/proyek)
    description: {
      en: 'Built native Android and React Native applications alongside modern web interfaces, integrating Firebase, Room DB, and Retrofit for reliable client-server workflows.',
      id: 'Membangun aplikasi Android native dan React Native beserta antarmuka web modern dengan integrasi Firebase, Room DB, dan Retrofit.',
    },
    tech: ['Kotlin', 'Android', 'C#', 'JavaScript'],
  },
];
