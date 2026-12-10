export type InsightTopic =
  | 'Manufacturing & Quality'
  | 'Leadership & Organizations'
  | 'Engineering & Innovation'
  | 'Digital, SEO & Design'
  | 'Personal Reflections';

export interface InsightArticle {
  id: string;
  topic: InsightTopic;
  title: string;
  readTime: string;
  statusLabel: string;
  excerpt: string;
  paragraphs: string[];
  keyTakeaway: string;
}

export const INSIGHT_TOPICS: readonly InsightTopic[] = [
  'Manufacturing & Quality',
  'Leadership & Organizations',
  'Engineering & Innovation',
  'Digital, SEO & Design',
  'Personal Reflections',
] as const;

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'insight-config-data',
    topic: 'Manufacturing & Quality',
    title: 'Why Configuration Data Discipline Matters in Aerospace Component Assembly',
    readTime: '4 min read',
    statusLabel: 'Engineering Note',
    excerpt:
      'In fixed-wing aircraft assembly, accurate configuration databases bridge engineering intent, simulation, and shop-floor production.',
    paragraphs: [
      'Every component on an aircraft carries strict engineering traceability. When configuration data is incomplete or out of sync with managerial guidelines, downstream modeling, technical studies, and production assembly feel the friction immediately.',
      'Maintaining database configuration support is therefore far more than administrative upkeep—it is the backbone that enables engineers and production teams to collaborate with confidence across evolving aircraft configurations.',
      'Combined with ISO 9001:2015 quality principles and Six Sigma thinking, continuous improvements to database modification workflows help organizations adapt smoothly to new requirements and emerging technologies.',
    ],
    keyTakeaway:
      'Reliable configuration data turns complex aerospace engineering requirements into repeatable, confident production execution.',
  },
  {
    id: 'insight-student-teams',
    topic: 'Leadership & Organizations',
    title: 'From Student Research Teams to Aerospace Collaboration',
    readTime: '4 min read',
    statusLabel: 'Leadership Reflection',
    excerpt:
      'What managing Waterbike ITS and Nogogeni Electric Car teams teaches about ownership, sponsorship, and cross-functional teamwork.',
    paragraphs: [
      'Leading university research teams like Waterbike ITS and supporting Nogogeni ITS Electric Car in national and Asian competitions builds real operational maturity early. Tight budgets, competition deadlines, and technical trade-offs force teams to communicate clearly.',
      'Serving concurrently as a laboratory assistant across Heat Exchanger, Mechatronics, and Manufacturing laboratories reinforced another core habit: patience in explaining technical fundamentals and rigor in verifying every measurement.',
      'Those habits carry directly into industry—whether coordinating MEP site activities across busy manufacturing plants or collaborating with international aerospace partners.',
    ],
    keyTakeaway:
      'Hands-on team leadership teaches how clear accountability and mutual respect turn ambitious prototypes into podium results.',
  },
  {
    id: 'insight-six-sigma',
    topic: 'Engineering & Innovation',
    title: 'Turning Everyday Production Friction Into Award-Winning Improvements',
    readTime: '4 min read',
    statusLabel: 'Process Improvement',
    excerpt:
      'How structured root-cause observation and Six Sigma discipline translate daily engineering observations into tangible efficiency gains.',
    paragraphs: [
      'Meaningful process innovation rarely starts with a sudden flash of inspiration; it usually starts by noticing recurring friction that everyone else has learned to work around.',
      'By documenting current workflows honestly, checking assumptions against actual data, and iterating with stakeholders in Production Engineering, even focused database or process refinements can unlock measurable efficiency.',
      'Continuous improvement is a long-term discipline—one that rewards attention to detail, persistence, and collaborative execution.',
    ],
    keyTakeaway:
      'Consistent attention to everyday workflow friction is where impactful engineering efficiency begins.',
  },
  {
    id: 'insight-seo-design',
    topic: 'Digital, SEO & Design',
    title: 'What Mechanical Engineers Can Learn From Web Design, Blogging & SEO',
    readTime: '3 min read',
    statusLabel: 'Digital Craft',
    excerpt:
      'Structuring information clearly for readers and search engines shares surprising common ground with engineering documentation.',
    paragraphs: [
      'Whether designing a graphic layout in CorelDRAW, structuring an HTML page, or optimizing an article for search engines, the core challenge is identical: organize complex information so people find the exact answer they need without friction.',
      'Years of blogging and competing in web design and SEO sharpened my appreciation for clarity, concise hierarchy, and audience empathy—skills that also make technical reports and engineering presentations far more effective.',
    ],
    keyTakeaway:
      'Clear structure and visual hierarchy elevate both digital publishing and engineering communication.',
  },
  {
    id: 'insight-endurance',
    topic: 'Personal Reflections',
    title: 'Endurance, Discipline, and Continuous Learning Outside the Office',
    readTime: '3 min read',
    statusLabel: 'Personal Note',
    excerpt:
      'Lessons from covering 1,160 km in DEFEND ID Virtual Race, jogging, futsal, and pursuing a Cum Laude degree while working full-time.',
    paragraphs: [
      'Balancing full-time production engineering responsibilities at PT Dirgantara Indonesia while completing a Bachelor’s degree in Mechanical Engineering at UNPAS required steady pacing and clear priorities.',
      'Endurance habits—whether logging 1,160 km in the DEFEND ID Virtual Race, staying active on the futsal court, or keeping up with daily reading and blogging—reinforce the same mindset: small, consistent daily efforts compound into extraordinary outcomes over time.',
    ],
    keyTakeaway:
      'Consistency and curiosity turn long-term goals—academic, athletic, or professional—into achievable milestones.',
  },
];
