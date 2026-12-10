export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export interface LanguageProficiency {
  language: string;
  level: string;
}

export const LANGUAGE_PROFICIENCIES: LanguageProficiency[] = [
  { language: 'Indonesian', level: 'Native' },
  { language: 'English', level: 'Professional Working Proficiency' },
  { language: 'German', level: 'Basic Knowledge (Passive Proficiency)' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'engineering-improvement',
    index: '01',
    title: 'Engineering & CAD Systems',
    summary:
      'Aerospace manufacturing engineering, configuration data management, MEP planning, and mechanical design documentation.',
    capabilities: ['CATIA V5', 'AutoCAD', 'SAP'],
  },
  {
    id: 'quality-process',
    index: '02',
    title: 'Process Improvement & Quality',
    summary:
      'Applying structured improvement methodologies and internationally recognized quality and safety management frameworks.',
    capabilities: [
      'Six Sigma (Yellow & White Belt)',
      'ISO 9001:2015 Quality Management',
      'ISO 45001:2018 OHS Management & 5R',
    ],
  },
  {
    id: 'web-digital',
    index: '03',
    title: 'Web Development & SEO',
    summary:
      'Front-end web engineering paired with award-winning Search Engine Optimization and digital publishing.',
    capabilities: [
      'HTML and JavaScript',
      'Search Engine Optimization (SEO)',
      'Technical & Content Architecture',
    ],
  },
  {
    id: 'graphic-design-content',
    index: '04',
    title: 'Graphic Design & Office Suite',
    summary:
      'Producing clear engineering documentation, executive presentations, cost estimates, and visual design assets.',
    capabilities: [
      'CorelDRAW & Adobe Photoshop',
      'Microsoft Word & PowerPoint',
      'Microsoft Excel',
    ],
  },
  {
    id: 'leadership-management',
    index: '05',
    title: 'Leadership & Collaboration',
    summary:
      'Coordinating multidisciplinary engineering and research teams from university competitions to aerospace manufacturing.',
    capabilities: [
      'Leadership and Management',
      'Teamwork and Collaboration',
      'Communication Skills',
    ],
  },
  {
    id: 'analytical-mindset',
    index: '06',
    title: 'Analytical Mindset & Execution',
    summary:
      'Detail-oriented diagnostic thinking grounded in discipline, professionalism, and continuous improvement.',
    capabilities: [
      'Analytical and Critical Thinking',
      'Problem-Solving & Attention to Detail',
      'Discipline, Professionalism & Continuous Improvement',
    ],
  },
];
