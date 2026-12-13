export type ProjectCategory =
  | 'Engineering Improvement'
  | 'Organizational Leadership'
  | 'Industrial & MEP Engineering'
  | 'Research & Competitions'
  | 'Creative Design & SEO'
  | 'Personal Projects';

export type ProjectCoverVariant =
  | 'aerospace'
  | 'leadership'
  | 'public-service'
  | 'digital'
  | 'creative'
  | 'personal';

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  context: string;
  shortDescription: string;
  fullDescription: string;
  objectives: string[];
  deliverables: string[];
  image?: string;
  imageAlt: string;
  imagePosition?: string;
  imageFit?: 'cover' | 'contain';
  coverVariant: ProjectCoverVariant;
  isTemplatePlaceholder: boolean;
}

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'Engineering Improvement',
  'Organizational Leadership',
  'Industrial & MEP Engineering',
  'Research & Competitions',
  'Creative Design & SEO',
  'Personal Projects',
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-kfx-pylon',
    title: 'K-FX/I-FX Aircraft Component Manufacturing — Pylon Assembly & Configuration Data',
    category: 'Engineering Improvement',
    context: 'PT Dirgantara Indonesia · Fixed-Wing Division',
    shortDescription:
      'Managing production configuration data, database support, and manufacturing engineering requirements for Fixed-Wing Component Assembly.',
    fullDescription:
      'Within the Component Assembly Fixed-Wing Division at PT Dirgantara Indonesia, contributed to the K-FX/I-FX Aircraft Component Manufacturing Pylon Assembly Project and Team Agreement 3 collaboration with Airbus Defence and Space—maintaining configuration data accuracy, database support, and modification capabilities.',
    objectives: [
      'Manage and maintain configuration data per established procedures to support analytical activities, technical studies, and modeling & simulation',
      'Provide reliable database configuration support aligned with production assembly schedules',
      'Enhance database modification capabilities for evolving configurations and emerging requirements',
    ],
    deliverables: [
      'Production Configuration Database Support',
      'K-FX/I-FX Pylon Assembly Engineering Coordination',
      'Airbus Defence & Space Collaboration (Team Agreement 3)',
    ],
    image: '/assets/aistudio/kfx_cef645aa.JPG',
    imageAlt:
      'Ramadhana Kurnia with the Design Center Indonesia (DCI) Program KFX/IFX engineering team',
    imagePosition: 'object-[center_72%]',
    coverVariant: 'aerospace',
    isTemplatePlaceholder: false,
  },
  {
    id: 'proj-improvement-awards',
    title: 'Directorate of Production Improvement & Efficiency Initiatives',
    category: 'Engineering Improvement',
    context: 'PT Dirgantara Indonesia · 2020 & 2024 First Place',
    shortDescription:
      'Award-winning production improvement and efficiency projects recognized with First Place honors in 2020 and 2024.',
    fullDescription:
      'Led and executed continuous improvement initiatives within the Directorate of Production, applying Six Sigma analytical principles and configuration workflow refinements—earning First Place in the 2020 Innovation Award (Efficiency Category) and First Place in the 2024 Improvement Initiatives Competition.',
    objectives: [
      'Identify structural workflow bottlenecks and configuration data friction points in production engineering',
      'Apply Six Sigma Yellow & White Belt structured problem-solving methods',
      'Deliver measurable efficiency improvements recognized at Directorate of Production level',
    ],
    deliverables: [
      '1st Place — Improvement Initiatives Competition (2024)',
      '1st Place — Innovation Award, Efficiency Category (2020)',
      'Standardized Process Improvement Documentation',
    ],
    image: '/assets/aistudio/juara_1inovasi_5ec0bcaa.jfif',
    imageAlt:
      'Ramadhana Kurnia and team receiving 1st Place Innovation Award 2020 Efficiency Category plaque at PT Dirgantara Indonesia',
    coverVariant: 'digital',
    isTemplatePlaceholder: false,
  },
  {
    id: 'proj-sua-mep',
    title: 'Industrial MEP Engineering & Best OHS / 5R Site Implementation',
    category: 'Industrial & MEP Engineering',
    context: 'PT Sarana Utama Adimandiri · 2017 – 2018',
    shortDescription:
      'Site Engineering and MEP coordination across major industrial plants including PT Supernova, Bridgestone, Denso, and Toyota.',
    fullDescription:
      'As Mechanical and Electrical (M/E) Engineer at PT Sarana Utama Adimandiri, developed engineering designs, cost estimates, tender proposals, and coordinated MEP execution across major industrial clients—earning recognition for implementing the Best OHS and 5R Program at PT Supernova Flexible Packaging, MM2100.',
    objectives: [
      'Prepare accurate engineering documentation, MEP designs, cost estimates, and tender proposals',
      'Coordinate seamlessly with Operations across multi-plant industrial construction environments',
      'Enforce workplace safety and 5R industrial housekeeping excellence on site',
    ],
    deliverables: [
      'Best OHS & 5R Program Implementation (PT Supernova)',
      'Site Engineering at Bridgestone, Denso & Toyota Plants',
      'MEP Engineering Documentation & Cost Estimates',
    ],
    image: '/assets/aistudio/Framed_Safety_Award_at_Construction_Site_ef05a3b5.png',
    imageAlt:
      'Piagam Penghargaan Evaluasi K3 & 5R Terbaik PT Sarana Utama Adimandiri for Project Supernova (February 2018)',
    coverVariant: 'public-service',
    isTemplatePlaceholder: false,
  },
  {
    id: 'proj-nogogeni-waterbike',
    title: 'Nogogeni Electric Car & Waterbike ITS Engineering Teams',
    category: 'Research & Competitions',
    context: 'ITS Surabaya · 2015 – 2017',
    shortDescription:
      'General Manager of Waterbike ITS and Sponsorship & Media lead for Nogogeni ITS Electric Car across national and Asian competitions.',
    fullDescription:
      'Combined engineering collaboration with organizational leadership across ITS flagship vehicle research teams—achieving Second Place at KMHE 2015 & 2016, Third Place at Shell Eco-Marathon Asia 2017 (Urban Electric), and Third Place at Waterbike Competition 2017.',
    objectives: [
      'Lead multidisciplinary student engineering operations as Waterbike ITS General Manager',
      'Build external sponsorship partnerships and media presence for Nogogeni ITS Electric Car',
      'Deliver competitive energy-efficient electric vehicle performance in regional & Asian events',
    ],
    deliverables: [
      '3rd Place — Shell Eco-Marathon Asia 2017 (Urban Electric)',
      '2nd Place — KMHE 2015 & 2016 (Urban Electric)',
      '3rd Place — Waterbike Competition 2017',
    ],
    image: '/assets/aistudio/Cakra_Baswara_Evo_Floatbike_3df20621.png',
    imageAlt: 'Cakra Baswara Evo D3 MI ITS waterbike competition craft',
    coverVariant: 'leadership',
    isTemplatePlaceholder: false,
  },
  {
    id: 'proj-web-seo-design',
    title: 'Web Design, National SEO & Visual Publishing Portfolio',
    category: 'Creative Design & SEO',
    context: 'Digital Craft · CorelDRAW, Photoshop & SEO',
    shortDescription:
      'Combining First Place National SEO capability, Surabaya Web & Blog Design honors, and visual communication tools.',
    fullDescription:
      'Long-standing engagement in web publishing, Search Engine Optimization, and graphic design—recognized with First Place in the 2013 National SEO Competition, Best Blog Review (RajaWebHost 2013), and Third Place in the 2014 Surabaya Web and Blog Design Competition.',
    objectives: [
      'Optimize organic search visibility through structured content and technical SEO',
      'Craft clear graphic collateral using CorelDRAW and Adobe Photoshop',
      'Maintain clean web layouts using HTML and JavaScript fundamentals',
    ],
    deliverables: [
      '1st Place — National SEO Competition (2013)',
      '3rd Place — Surabaya Web & Blog Design Competition (2014)',
      'Visual Editorial Layouts & Digital Publications',
    ],
    image: '/assets/aistudio/eptsp_d74d31a9.JPG',
    imageAlt:
      'E-PTSP Pengadilan Tinggi Agama Kepulauan Bangka Belitung integrated virtual service portal web interface',
    imageFit: 'contain',
    coverVariant: 'creative',
    isTemplatePlaceholder: false,
  },
  {
    id: 'proj-personal-monograph',
    title: 'Personal Digital Monograph & Career Showcase',
    category: 'Personal Projects',
    context: 'Bandung, Indonesia · 2026',
    shortDescription:
      'Modern executive portfolio built with React, TypeScript, and modular architecture documenting engineering, awards, and writing.',
    fullDescription:
      'An ongoing personal web engineering project bringing together Ramadhana’s aerospace manufacturing career, certifications, academic credentials, and editorial essays in a fast, accessible, responsive digital monograph.',
    objectives: [
      'Present multidisciplinary engineering, leadership, and creative backgrounds cleanly',
      'Keep profile, timeline, awards, and projects separated in clean TypeScript modules',
      'Deliver responsive performance, accessibility, and structured SEO metadata',
    ],
    deliverables: [
      'Modular React & TypeScript Architecture',
      'Schema.org Person Structured Data',
      'Editorial Design System',
    ],
    image: '/assets/aistudio/link_6dd8e72a.JPG',
    imageAlt:
      'Ramadhana Kurnia LinkedIn Verified Service Provider consulting and business growth banner',
    imageFit: 'contain',
    coverVariant: 'personal',
    isTemplatePlaceholder: false,
  },
];
