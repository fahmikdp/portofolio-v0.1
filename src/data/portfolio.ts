export type ProjectCategory = 'all' | 'backend' | 'fullstack-ui';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  context: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  problem: string;
  implementation: string;
  uiNotes: string;
  stack: string[];
  links?: {
    repo?: string;
    figma?: string;
    live?: string;
  };
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  subRoles?: {
    title: string;
    period: string;
    detail: string;
  }[];
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: 'Fahmi Kurnia Dwiputra',
  shortName: 'Fahmi K.',
  role: 'Web Programmer & Backend Developer',
  subRole: 'PHP / Laravel / SQL — with Frontend & UI/UX Craft',
  location: 'Bekasi, West Java, Indonesia',
  email: 'fahmikurnia04@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fahmi-kurnia-859b361bb',
  github: 'https://github.com/fahmikdp',
  portfolioRepo: 'https://github.com/fahmikdp/portofolio-v0.1',
  summary:
    'Web Programmer with 3+ years of professional experience building and maintaining business-oriented web applications at PT. Sinergi Cakra Sinatria since June 2023. Focused on PHP, Laravel, relational SQL databases, and reliable business logic—paired with a strong interest in clean frontend engineering and purposeful UI/UX design.',
  craftStatement:
    'Good internal software should feel as clear and predictable on the interface as it is consistent in the database. I work across both layers: structuring normalized queries and validation rules on the backend, and shaping readable, low-friction layouts on the frontend.',
};

export const projects: ProjectItem[] = [
  {
    id: 'contractor-gym-systems',
    index: '01',
    title: 'Contractor Project & Gym Management Systems',
    context: 'PT. Sinergi Cakra Sinatria',
    category: 'backend',
    categoryLabel: 'Backend & Systems',
    summary:
      'Production web applications supporting contractor project tracking, operational workflows, and gym membership administration.',
    problem:
      'Business operations require strict data consistency across interrelated modules—preventing invalid state transitions, mismatched records, and slow manual workflows.',
    implementation:
      'Implemented PHP/Laravel backend modules, multi-table SQL relationships, request validation, and business rule enforcement. Investigated and resolved edge-case bugs by tracing application logic down to database queries.',
    uiNotes:
      'Structured operational views and forms using Tailwind CSS and jQuery so non-technical staff can complete data entry and verification with minimal friction.',
    stack: ['PHP', 'Laravel', 'MySQL', 'SQL', 'Tailwind CSS', 'jQuery'],
  },
  {
    id: 'erp-hr-warehouse',
    index: '02',
    title: 'ERP, HR, Recruitment & Warehouse Modules',
    context: 'PT. Sinergi Cakra Sinatria',
    category: 'backend',
    categoryLabel: 'Backend & Legacy',
    summary:
      'Ongoing feature development, cross-layer debugging, and legacy codebase maintenance across core company operations.',
    problem:
      'Existing enterprise modules accumulate implicit dependencies over time, making careless edits risky for day-to-day HR, recruitment, and warehouse teams.',
    implementation:
      'Clarified operational requirements directly with internal users, extended existing PHP/Laravel codebases without breaking backward compatibility, and audited SQL queries for data integrity.',
    uiNotes:
      'Preserved familiar workflow patterns while refining table readability, form validation feedback, and status clarity across modules.',
    stack: ['PHP', 'Laravel', 'MySQL', 'PhpMyAdmin', 'Legacy Maintenance', 'Requirement Analysis'],
  },
  {
    id: 'laravel-svelte-monorepo',
    index: '03',
    title: 'Collaborative Full-Stack Monorepo Web Project',
    context: 'Collaborative Engineering Project',
    category: 'fullstack-ui',
    categoryLabel: 'Full-Stack & UI/UX',
    summary:
      'Decoupled monorepo web application pairing a structured Laravel REST API with a responsive Svelte frontend.',
    problem:
      'Keeping API contracts, validation rules, and frontend state synchronized in a team setting without duplicating business logic.',
    implementation:
      'Organized frontend and backend packages in a single monorepo workflow, building clean JSON REST endpoints in Laravel and reactive state-driven views in Svelte.',
    uiNotes:
      'Designed component-level UI states (loading, validation errors, empty views) cleanly in Svelte to mirror backend validation responses.',
    stack: ['Laravel API', 'REST API', 'Svelte', 'Monorepo', 'JavaScript'],
  },
  {
    id: 'blud-mart-pos',
    index: '04',
    title: 'BLUD Mart Cashier App (POS)',
    context: 'SMK Negeri 1 Kota Bekasi',
    category: 'fullstack-ui',
    categoryLabel: 'Full-Stack & UI/UX',
    summary:
      'Point of Sales (POS) web application built for real cashier transaction workflows and inventory tracking.',
    problem:
      'Cashier interfaces fail when checkout takes too many clicks or when stock counts drift from recorded transactions.',
    implementation:
      'Built transactional backend logic and relational MySQL schema for products, cart items, and checkout records using Laravel.',
    uiNotes:
      'Focused on cashier ergonomics: clear typography hierarchy, scannable item rows, and fast keyboard/click checkout flow.',
    stack: ['Laravel', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'brilyan-ui-mern',
    index: '05',
    title: 'Web UI/UX Layouts & MERN Feature Modules',
    context: 'PT. Brilyan Trimatra Utama (Internship)',
    category: 'fullstack-ui',
    categoryLabel: 'Frontend & UI/UX',
    summary:
      'Dual-track internship delivering web application features on the MERN stack alongside dedicated UI/UX layout design.',
    problem:
      'Translating early product ideas into consistent visual layouts while building functional frontend and API components.',
    implementation:
      'Developed interactive web features using React.js, Express.js, and MongoDB during the programming phase, then transitioned into dedicated UI/UX layout creation.',
    uiNotes:
      'Established spacing rhythm, visual hierarchy, and reusable layout patterns for web interfaces prior to engineering handoff.',
    stack: ['UI/UX Design', 'React.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: 'PT. Sinergi Cakra Sinatria',
    role: 'Web Programmer (Full-Stack / Backend-focused)',
    period: 'Jun 2023 – Present',
    location: 'East Jakarta, Indonesia',
    type: 'On-site · Full-time',
    highlights: [
      'Develop and maintain PHP/Laravel web applications supporting contractor project management, gym management, ERP, HR, recruitment, and warehouse operations.',
      'Implement business logic, validation rules, data processing, and relational database structures derived from operational requirements.',
      'Work extensively with SQL for application data management and consistency investigation across tables.',
      'Trace unexpected behavior across application code, backend logic, and database queries to isolate root causes.',
      'Maintain and extend existing and legacy modules while preserving compatibility with active production workflows.',
    ],
  },
  {
    company: 'PT. Brilyan Trimatra Utama',
    role: 'Web Programmer & User Interface Designer',
    period: 'Jan 2022 – Jun 2022',
    location: 'Bekasi Selatan, Indonesia',
    type: 'On-site · Internship',
    highlights: [
      'Built web application features using React.js, Express.js, and MongoDB during the Web Programmer phase.',
      'Designed user interface layouts and user experience flows for web projects during the UI Designer phase.',
    ],
    subRoles: [
      {
        title: 'User Interface Designer Intern',
        period: 'Mar 2022 – Jun 2022',
        detail: 'Created UI designs and UX layouts for web projects.',
      },
      {
        title: 'Web Programmer Intern',
        period: 'Jan 2022 – Apr 2022',
        detail: 'Built application features using React.js, Express.js, and MongoDB.',
      },
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: 'Universitas Terbuka',
    program: 'Bachelor of Technology (BTech) in Information Systems',
    period: 'Jul 2023 – Jun 2027',
    details: 'Undergraduate (In Progress)',
  },
  {
    institution: 'SMK Negeri 1 Kota Bekasi',
    program: 'Computer Software Engineering',
    period: 'Aug 2020 – May 2023',
    details: 'Grade: 9 · Relevant skills: MySQL, Laravel',
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Data Classification and Summarization Using IBM Granite',
    issuer: 'IBM',
    date: 'Jul 2025',
  },
  {
    title: 'Belajar Membuat Front-End Web untuk Pemula & Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    date: '2024',
  },
  {
    title: 'Belajar Dasar Pemrograman JavaScript & Dasar SQL',
    issuer: 'Dicoding Indonesia',
    date: '2023',
  },
  {
    title: 'Junior Web Developer (Vocational School Graduate Academy)',
    issuer: 'Digital Talent Scholarship',
    date: 'Jul 2023',
  },
  {
    title: 'Certificate of Competence',
    issuer: 'BNSP',
    date: 'May 2023',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: 'Backend & API',
    items: [
      'PHP',
      'Laravel',
      'REST API Development',
      'Object-Oriented Programming',
      'Business Logic',
      'Debugging & Troubleshooting',
    ],
  },
  {
    label: 'Database & Data',
    items: [
      'SQL',
      'MySQL',
      'PhpMyAdmin',
      'Data Relationships',
      'Data Validation',
      'Query & Consistency Investigation',
    ],
  },
  {
    label: 'Frontend & UI/UX',
    items: [
      'HTML5 & CSS3',
      'Tailwind CSS',
      'JavaScript (ES6+)',
      'Svelte',
      'React.js',
      'jQuery',
      'Express.js',
      'UI/UX Layout Design',
    ],
  },
  {
    label: 'Engineering Practices',
    items: [
      'Legacy Codebase Maintenance',
      'Bug Investigation',
      'Monorepo Workflow',
      'Requirement Analysis',
      'Software Documentation',
      'Unit Testing',
    ],
  },
];
