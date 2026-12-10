export interface RoleStage {
  title: string;
  period: string;
}

export interface ExperienceMilestone {
  id: string;
  order: string;
  period: string;
  organization: string;
  subOrganization?: string;
  role: string;
  roleStages?: RoleStage[];
  sector: string;
  reportingTo?: string;
  summary: string;
  focusAreas: string[];
  siteProjects?: string[];
}

export interface EducationEntry {
  id: string;
  level: 'Higher Education' | 'School';
  institution: string;
  period: string;
  degree: string;
  detail?: string;
}

export interface VolunteerEntry {
  id: string;
  program: string;
  period: string;
  role: string;
  description?: string;
}

export interface OrganizationGroup {
  id: string;
  groupTitle: string;
  items: {
    period: string;
    organization: string;
    role: string;
  }[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  year?: string;
}

export interface AwardGroup {
  id: string;
  institution: string;
  items: string[];
}

export const EXPERIENCE_MILESTONES: ExperienceMilestone[] = [
  {
    id: 'exp-mahkamah-agung',
    order: '01',
    period: 'June 2025 – Present',
    organization: 'Mahkamah Agung of the Republic of Indonesia',
    subOrganization: 'Pengadilan Tinggi Agama Kepulauan Bangka Belitung',
    role: 'Civil Servant (PNS) – Facilities and Infrastructure Technician',
    roleStages: [
      {
        title: 'Civil Servant (PNS) – Facilities and Infrastructure Technician',
        period: 'June 2026 – Present',
      },
      {
        title: 'Civil Servant Candidate (CPNS)',
        period: 'June 2025 – June 2026',
      },
    ],
    sector: 'Judiciary & Public Service Infrastructure',
    summary:
      'Serving at Pengadilan Tinggi Agama Kepulauan Bangka Belitung under the Supreme Court of the Republic of Indonesia (Mahkamah Agung RI), bringing industrial engineering rigor, ISO standards, and continuous improvement into technical facilities and public infrastructure support.',
    focusAreas: [
      'Technical facilities and infrastructure engineering support for appellate court operations.',
      'Applying preventive engineering discipline, safety awareness, and structured documentation to public facilities.',
      'Supporting reliable operational readiness and continuous improvement across institutional infrastructure.',
    ],
  },
  {
    id: 'exp-ptdi',
    order: '02',
    period: 'October 2018 – 2025',
    organization: 'PT Dirgantara Indonesia (Indonesian Aerospace / IAe)',
    role: 'Production Engineering – Manufacturing Engineer, Component Assembly, Fixed-Wing Division',
    sector: 'Aerospace Manufacturing',
    reportingTo: 'Component Assembly Manufacturing Engineering Manager',
    summary:
      "PT Dirgantara Indonesia is Indonesia's leading aerospace company, specializing in the development and manufacturing of aircraft for civil aviation, military operations, and specialized missions.",
    focusAreas: [
      'Manage and maintain configuration data in accordance with established procedures and managerial guidelines to support analytical activities, technical studies, and modeling and simulation requirements.',
      'Provide database configuration support to meet production requirements.',
      'Maintain and improve database modification capabilities to accommodate evolving requirements, new configurations, and emerging technological developments.',
    ],
  },
  {
    id: 'exp-sua',
    order: '03',
    period: 'October 2017 – October 2018',
    organization: 'PT Sarana Utama Adimandiri (SUA)',
    role: 'Mechanical and Electrical (M/E) Engineer',
    sector: 'Construction & Industrial Engineering Services',
    reportingTo: 'Engineering Manager',
    summary:
      'PT Sarana Utama Adimandiri is a company specializing in construction and engineering services across major industrial manufacturing facilities.',
    focusAreas: [
      'Prepare engineering documents and technical documentation.',
      'Develop project plans, engineering designs, and cost estimates.',
      'Coordinate with the Operations Department on project-related Mechanical, Electrical, and Plumbing (MEP) activities.',
      'Organize, maintain, and archive project data and technical documentation.',
      'Prepare quotations and tender proposals.',
    ],
    siteProjects: [
      'Site Engineer – PT Supernova Flexible Packaging, MM2100 Industrial Estate, Cibitung (Recognized for Best OHS and 5R Program)',
      'Site Engineer – PT Bridgestone Tire Indonesia, Karawang Plant',
      'Site Engineer – PT Denso Indonesia, Sunter Factory',
      'Site Engineer – PT Toyota Motor Manufacturing Indonesia, Sunter Plant',
    ],
  },
  {
    id: 'exp-ptdi-intern',
    order: '04',
    period: 'June 2016 – August 2016',
    organization: 'PT Dirgantara Indonesia (Indonesian Aerospace / IAe)',
    role: 'Engineering Internship — Special and Strategic Product Development Division',
    sector: 'Aerospace Internship',
    summary:
      'Completed industrial engineering internship in the Special and Strategic Product Development Division, gaining hands-on exposure to aerospace product development workflows.',
    focusAreas: [
      'Supported engineering observation and technical learning in Special and Strategic Product Development Division.',
      'Applied industrial mechanical engineering fundamentals to aerospace product structures and workflows.',
    ],
  },
];

export const EDUCATION_HISTORY: EducationEntry[] = [
  {
    id: 'edu-unpas',
    level: 'Higher Education',
    institution: 'Pasundan University (UNPAS), Bandung',
    period: '2019 – 2021',
    degree: "Bachelor's Degree in Mechanical Engineering",
    detail: 'Specialization: Production and Manufacturing · GPA: 3.59 / 4.00 (Cum Laude)',
  },
  {
    id: 'edu-its',
    level: 'Higher Education',
    institution: 'Sepuluh Nopember Institute of Technology (ITS), Surabaya',
    period: '2014 – 2017',
    degree: 'Associate Degree in Industrial Mechanical Engineering',
    detail: 'Specialization: Energy Conversion',
  },
  {
    id: 'edu-sman11',
    level: 'School',
    institution: 'SMAN 11 Surabaya',
    period: '2011 – 2014',
    degree: 'Senior High School',
  },
  {
    id: 'edu-smpn25',
    level: 'School',
    institution: 'SMPN 25 Surabaya',
    period: '2008 – 2011',
    degree: 'Junior High School',
  },
  {
    id: 'edu-sdn',
    level: 'School',
    institution: 'SDN Manukan Kulon V, Surabaya',
    period: '2002 – 2008',
    degree: 'Elementary School',
  },
];

export const VOLUNTEER_EXPERIENCE: VolunteerEntry[] = [
  {
    id: 'vol-bumn',
    program: 'Relawan Bakti BUMN – Batch IV, Sukabumi',
    period: 'August 2023',
    role: 'Volunteer',
    description:
      'Participated in a corporate social responsibility initiative organized by state-owned enterprises to contribute to community development.',
  },
  {
    id: 'vol-ki',
    program: 'Kelas Inspirasi',
    period: 'February 2020',
    role: 'Volunteer Educator',
  },
  {
    id: 'vol-puskip',
    program: 'Pusat Kajian Islam dan Peradaban (PUSKIP), Surabaya',
    period: 'May 2017 – June 2017',
    role: 'Surveyor',
  },
  {
    id: 'vol-ilits',
    program: 'Program ILITS (Ini Lho ITS) 2014',
    period: 'July 2014',
    role: 'Regional Coordinator – Surabaya',
    description:
      'Responsible for coordinating program activities and outreach, particularly at SMAN 11 Surabaya.',
  },
];

export const ORGANIZATION_GROUPS: OrganizationGroup[] = [
  {
    id: 'org-alumni',
    groupTitle: 'Alumni Associations',
    items: [
      {
        period: '2019 – Present',
        organization: 'Ikatan Alumni ITS – West Java Regional Chapter',
        role: 'Active Alumni Member',
      },
      {
        period: '2017 – 2018',
        organization: 'Ikatan Alumni ITS – Greater Jakarta Regional Chapter',
        role: 'Active Alumni Member',
      },
    ],
  },
  {
    id: 'org-its',
    groupTitle: 'Sepuluh Nopember Institute of Technology (ITS), Surabaya',
    items: [
      {
        period: '2017',
        organization: 'Waterbike ITS Research Team',
        role: 'General Manager',
      },
      {
        period: '2015 – 2017',
        organization: 'Nogogeni ITS Electric Car Team',
        role: 'Sponsorship and Media',
      },
      {
        period: '2015 – 2017',
        organization: 'Student Leadership and Management Training (LKMM) ITS',
        role: 'Student Association Coordinator',
      },
      {
        period: '2017',
        organization: 'Heat Exchanger Laboratory, Mechanical Engineering Department, FTI-ITS',
        role: 'Laboratory Assistant',
      },
      {
        period: '2016 – 2017',
        organization: 'Mechatronics Laboratory, Mechanical Engineering Department, FTI-ITS',
        role: 'Laboratory Assistant',
      },
      {
        period: '2016',
        organization: 'Manufacturing Laboratory, Mechanical Engineering Department, FTI-ITS',
        role: 'Laboratory Assistant',
      },
      {
        period: '2015 – 2016',
        organization: 'Mechanical Engineering Student Association, FTI-ITS',
        role: 'Research and Technology Staff',
      },
      {
        period: '2015 – 2016',
        organization: 'FTI-ITS Student Press Organization',
        role: 'Steering Committee Chairman, Advanced Journalism Training VIII',
      },
      {
        period: '2014',
        organization: 'ITS Robotics Team (KRSBI Humanoid)',
        role: 'Team Member',
      },
    ],
  },
  {
    id: 'org-schools',
    groupTitle: 'SMAN 11 & SMPN 25 Surabaya',
    items: [
      {
        period: '2012 – 2013',
        organization: 'IT Lovers Community, SMAN 11 Surabaya',
        role: 'Member',
      },
      {
        period: '2011 – 2012',
        organization: 'Islamic Spirituality Organization (SKI), SMAN 11 Surabaya',
        role: 'Member',
      },
      {
        period: '2011 – 2012',
        organization: 'Computer Design Team, SMAN 11 Surabaya',
        role: 'Member',
      },
      {
        period: '2009 – 2010',
        organization: 'Student Council (OSIS), SMPN 25 Surabaya',
        role: 'National Defense Affairs Division',
      },
      {
        period: '2008 – 2009',
        organization: 'SMPN 25 Surabaya Futsal Team',
        role: 'Player',
      },
    ],
  },
];

export const CERTIFICATIONS_LIST: CertificationEntry[] = [
  {
    id: 'cert-ss-yellow',
    title: 'Six Sigma Yellow Belt Certification',
    issuer: 'Prodemy Academy',
    year: '2024',
  },
  {
    id: 'cert-ss-white',
    title: 'Six Sigma White Belt Certification',
    issuer: 'Aveta Business Institute',
    year: '2022',
  },
  {
    id: 'cert-iso-45001',
    title: 'ISO 45001:2018 – Occupational Health and Safety Management Systems',
    issuer: 'Robere & Associates Indonesia',
  },
  {
    id: 'cert-iso-9001',
    title: 'ISO 9001:2015 – Quality Management Systems',
    issuer: 'Robere & Associates Indonesia',
  },
];

export const AWARD_GROUPS: AwardGroup[] = [
  {
    id: 'awards-ptdi',
    institution: 'PT Dirgantara Indonesia',
    items: [
      'First Place – Improvement Initiatives Competition, Directorate of Production (2024)',
      'First Place – DEFEND ID Virtual Race 2024, Ride Category (Total distance: 1,160 km)',
      'First Place – Innovation Award, Directorate of Production, Efficiency Category (2020)',
      'Team Agreement 3 – Collaboration with Airbus Defence and Space',
      'Second Place – Dahana Virtual Run, Team Category',
      'K-FX/I-FX Aircraft Component Manufacturing – Pylon Assembly Project',
    ],
  },
  {
    id: 'awards-sua',
    institution: 'PT Sarana Utama Adimandiri (SUA)',
    items: [
      'Site Engineer – PT Supernova Flexible Packaging, MM2100 Cibitung (Recognized for implementing the Best OHS and 5R Program)',
      'Site Engineer – PT Bridgestone Tire Indonesia, Karawang Plant',
      'Site Engineer – PT Denso Indonesia, Sunter Factory',
      'Site Engineer – PT Toyota Motor Manufacturing Indonesia, Sunter Plant',
    ],
  },
  {
    id: 'awards-its',
    institution: 'Sepuluh Nopember Institute of Technology (ITS), Surabaya',
    items: [
      'Second Place – Indonesia Energy-Efficient Car Competition (KMHE) 2015 & 2016, Urban Electric Category',
      'Third Place – Shell Eco-Marathon Asia 2017, Urban Electric Category',
      'Third Place – Waterbike Competition 2017, Contest Category',
      'Finalist – LKTI Planopolis ITS (2017)',
      'University Delegate – Student Changemakers Summit, Thailand (2017)',
      'Recipient – Student Creativity Program (PKM), Technology Implementation Category, Kemenristekdikti (2016 & 2017)',
      'Recipient – Academic Achievement Scholarship (PPA), Kemenristekdikti (2015–2017)',
      'Recipient – Gold Scholarship, Yayasan Tunas Unggul Bangsa, ITS Alumni Association (2014)',
    ],
  },
  {
    id: 'awards-school',
    institution: 'School-Era Honours (SMAN 11, SMPN 25 & SDN Manukan Kulon V)',
    items: [
      'First Place – National SEO Competition (2013) & Best Blog Review – RajaWebHost (2013)',
      'Third Place – Surabaya City-Level Web and Blog Design Competition (2014)',
      'Selected Representative – OSN Science & ICT (Surabaya 2013) & Open-Source Digital Magazine Competition (2013)',
      'Semi-Finalist – Hikmah Youth Fest Blog Competition (2013) & Top 10 Short Story Writing Competition (2013)',
      'Best Participant – Junior High School LDKS, Surabaya (2009) & 2nd Place English Speech Competition (2009)',
      'Top Five – East Java Elementary School Science Olympiad (OSN) & Surabaya Exemplary Student Participant',
    ],
  },
];
