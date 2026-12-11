export interface HeroSlide {
  id: string;
  indexLabel: string;
  kicker: string;
  headline: string;
  subheadline: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface ContactChannel {
  id: 'email' | 'linkedin' | 'instagram';
  label: string;
  value: string;
  href: string;
  isPlaceholder: boolean;
  helperNote: string;
}

export const PROFILE_DATA = {
  fullName: 'Ramadhana Kurnia Putra Wijayanto',
  shortName: 'Ramadhana Kurnia',
  nickname: 'Rama/Dhana',
  roleHeadline:
    'Civil Servant (PNS) – Facilities and Infrastructure Technician · Pengadilan Tinggi Agama Kepulauan Bangka Belitung',
  organization:
    'Mahkamah Agung of the Republic of Indonesia — Pengadilan Tinggi Agama Kepulauan Bangka Belitung',
  location: 'Indonesia',
  originBirth: 'Surabaya, XX February 199X',
  email: 'ramadhana.its@gmail.com',
  hobbies: ['Reading News', 'Futsal', 'Jogging', 'Blogging', 'Listening to Music'],
  coreConcept: 'Engineering Mindset. Leadership Experience. Public Service.',
  aboutTitle: 'A Little About Me',
  aboutPortrait: '/assets/aistudio/Picture12222_6b6651fb.png',
  aboutPortraitAlt:
    'Studio portrait of Ramadhana Kurnia Putra Wijayanto (Dhana) wearing a crisp white button-up shirt',
  aboutParagraphs: [
    'A detail-oriented and dedicated professional with a strong commitment to excellence, continuous learning, and personal development. Possesses strong analytical skills, attention to detail, and the ability to work collaboratively while consistently striving to achieve professional and organizational goals.',
    'Currently serving at Mahkamah Agung of the Republic of Indonesia — Pengadilan Tinggi Agama Kepulauan Bangka Belitung as a Civil Servant (PNS) – Facilities and Infrastructure Technician (since June 2026, following his Civil Servant Candidate / CPNS appointment from June 2025 – June 2026).',
    'Prior to public service, he built a strong engineering foundation in aerospace manufacturing at PT Dirgantara Indonesia (Indonesian Aerospace / IAe, 2018–2025) as a Production Engineering – Manufacturing Engineer in Component Assembly, Fixed-Wing Division, and in industrial MEP engineering at PT Sarana Utama Adimandiri.',
    'Holds a Bachelor’s Degree in Mechanical Engineering (Production & Manufacturing, GPA 3.59 / 4.00 Cum Laude) from Pasundan University and an Associate Degree in Industrial Mechanical Engineering (Energy Conversion) from Sepuluh Nopember Institute of Technology (ITS), Surabaya.',
  ],
  personalStatement: 'Think Critically. Work Creatively. Lead Responsibly.',
  professionalReference: {
    name: 'Wiwin Indiarto',
    title: 'Manager – PT Dirgantara Indonesia',
  },
  contactTitle: "Let's Connect and Create Something Meaningful.",
  contactSubtitle:
    'Open to thoughtful conversations on public infrastructure engineering, manufacturing process improvement, quality management, and digital initiatives.',
  copyrightText: '© 2026 Ramadhana Kurnia Putra Wijayanto. All Rights Reserved.',
};

export const HERO_PILLARS = [
  {
    index: '01',
    title: 'Public Service Infrastructure',
    detail: 'PNS Facilities & Infrastructure Technician · Mahkamah Agung RI (PTA Babel)',
  },
  {
    index: '02',
    title: 'Aerospace Manufacturing',
    detail: 'Former Manufacturing Engineer · Fixed-Wing Component Assembly at PT DI',
  },
  {
    index: '03',
    title: 'Quality & Recognition',
    detail: 'Six Sigma Yellow Belt · ISO 9001 & 45001 · Production Innovation Winner',
  },
] as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-engineering',
    indexLabel: '01 / 04',
    kicker: 'Engineering & Public Service',
    headline: 'Engineering Mindset, Beyond Boundaries.',
    subheadline:
      'Bringing aerospace manufacturing discipline, configuration precision, and continuous improvement into public service infrastructure.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_15.43.46_a43c72d3.jpeg',
    imageAlt:
      'Ramadhana Kurnia presenting the Knowledge Sharing Program Improvement Series in a conference room',
    primaryCtaLabel: 'Explore My Journey',
    primaryCtaHref: '#experience',
    secondaryCtaLabel: 'View My Portfolio',
    secondaryCtaHref: '#portfolio',
  },
  {
    id: 'slide-leadership',
    indexLabel: '02 / 04',
    kicker: 'Organizational & Team Leadership',
    headline: 'Leadership Is About Creating Impact.',
    subheadline:
      'From General Manager of Waterbike ITS and LKMM Coordinator to cross-functional collaboration with Airbus Defence and Space.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_15.41.35_286fe19d.jpeg',
    imageAlt:
      'Ramadhana Kurnia with engineering and DEFEND ID leadership colleagues in an executive briefing room',
    primaryCtaLabel: 'Explore Leadership Roles',
    primaryCtaHref: '#experience',
    secondaryCtaLabel: 'View My Portfolio',
    secondaryCtaHref: '#portfolio',
  },
  {
    id: 'slide-public-service',
    indexLabel: '03 / 04',
    kicker: 'Mahkamah Agung RI · PTA Kepulauan Bangka Belitung',
    headline: 'From Industry to Public Service.',
    subheadline:
      'Serving as Civil Servant (PNS) – Facilities and Infrastructure Technician, uniting Six Sigma & ISO standards with civic dedication.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_15.45.44_01057a6f.jpeg',
    imageAlt:
      'Ramadhana Kurnia receiving a Mahkamah Agung Republik Indonesia certificate during a public service ceremony',
    imagePosition: 'object-[center_20%]',
    primaryCtaLabel: 'Public Service Role',
    primaryCtaHref: '#experience',
    secondaryCtaLabel: 'Explore My Journey',
    secondaryCtaHref: '#about',
  },
  {
    id: 'slide-learning',
    indexLabel: '04 / 04',
    kicker: 'State Asset Management, Inventory & Financial Reporting',
    headline: 'Always Learning. Always Evolving.',
    subheadline:
      'Ensuring accurate state asset records, transparent inventory management, and reliable financial reporting through structured public administration.',
    image: '/assets/aistudio/Bright_Conference_Room_Presentation_c39219b9.png',
    imageAlt:
      'Ramadhana Kurnia presenting a digital workflow diagram in batik during a conference room briefing',
    primaryCtaLabel: 'View My Portfolio',
    primaryCtaHref: '#portfolio',
    secondaryCtaLabel: 'Contact Me',
    secondaryCtaHref: 'https://wa.me/6281320137262',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'ramadhana.its@gmail.com',
    href: 'mailto:ramadhana.its@gmail.com',
    isPlaceholder: false,
    helperNote: 'Direct personal & professional email',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/ramadhanakurnia',
    href: 'https://www.linkedin.com/in/ramadhanakurnia/',
    isPlaceholder: false,
    helperNote: 'Professional profile & career network',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@ramadhanakurnia',
    href: 'https://www.instagram.com/ramadhanakurnia',
    isPlaceholder: false,
    helperNote: 'instagram.com/ramadhanakurnia',
  },
];
