
export type Todo = { todo: string };
export type Text = string | Todo;
export const todo = (t: string): Todo => ({ todo: t });

export const DRAFT = false;

export const profile = {
  name: 'Juan Pimienta',
  role: 'Data and AI engineer',
  place: '7 years building software · Bogotá, Colombia',
  headline: 'I build data and AI platforms where there was only Excel and scattered files.',
  intro: [
    "Lately: RBC's liquidity model, end to end, as a forward deployed engineer through Sombra. For Bogotá's education agency: one record per student across six programs, AI agents that check scholarship assignments, and the full change history of its public contracts.",
  ] as Text[],
  cv: '/Juan_Pimienta_CV.pdf',
};

export const links = {
  github: 'https://github.com/juancamil-o',
  linkedin: 'https://www.linkedin.com/in/juan-camilo-pimienta-g/',
  email: 'juancamilo110599@gmail.com',
};

export type Company = { name: string; show: boolean; logo?: string; w?: number; h?: number; gray?: boolean };
export const companies: Company[] = [
  { name: 'RBC', show: true, logo: '/logos/rbc.svg', w: 32, h: 42, gray: true },
  { name: 'Sombra', show: true, logo: '/logos/sombra.svg', w: 112, h: 24 },
  { name: 'CSG', show: true, logo: '/logos/csg.svg', w: 81, h: 28 },
  { name: 'Inxeption', show: true, logo: '/logos/inxeption.svg', w: 139, h: 18 },
  { name: 'Agencia Atenea', show: true, logo: '/logos/atenea.png', w: 119, h: 36, gray: true },
  { name: 'NearHands', show: true, logo: '/logos/nearhands.png', w: 119, h: 26 },
  { name: 'Fedesarrollo', show: true, logo: '/logos/fedesarrollo.png', w: 128, h: 24 },
  { name: 'Sketchy', show: true, logo: '/logos/sketchy.svg', w: 99, h: 26 },
];

export type Version = {
  label: string;
  stack: string;
  links?: { label: string; url: string }[];
  private?: boolean;
};

export type Project = {
  id: string;
  title: string;
  summary: string;
  where: string;
  stack: string[];
  code: 'public' | 'private';
  codeUrl?: string;
  caseUrl: string;
  diagram: 'secop' | 'golden' | 'sources' | 'agents' | 'events';
  metrics?: { value: Text; label: string }[];
  stackNote?: Text;
  versions?: Version[];
  next?: string;
  video?: {
    loop: { light: string; dark: string };
    poster: { light: string; dark: string };
    size?: { w: number; h: number };
    demo?: { src: string; poster: string; label: string; data: string };
  };
};

const secopCode = 'https://github.com/juancamil-o/secop-ii-lakehouse';

export const featured: Project = {
  id: 'secop',
  title: "SECOP II: Colombia's public contracts, with every change tracked",
  summary:
    "Colombia publishes its public contracts as open data, but each update overwrites the old values, so the history is lost. I built an open-source lakehouse that keeps every version of every contract and says what changed: extensions, budget additions, suspensions, a new contractor. Agencia Atenea now uses the same idea for its own contracts.",
  where: 'Open data · personal project, then Agencia Atenea',
  stack: ['AWS', 'Spark', 'Delta Lake', 'Dagster', 'OCI'],
  code: 'public',
  codeUrl: secopCode,
  caseUrl: '/work/secop-ii/',
  diagram: 'secop',
  video: {
    loop: { light: '/videos/secop-loop-light.mp4', dark: '/videos/secop-loop-dark.mp4' },
    poster: { light: '/videos/secop-loop-light.jpg', dark: '/videos/secop-loop-dark.jpg' },
    size: { w: 1920, h: 800 },
    demo: { src: '/videos/secop-demo.mp4', poster: '/videos/secop-demo.jpg', label: '2:16, no sound', data: 'real public data' },
  },
  versions: [
    {
      label: 'Open source',
      stack: 'AWS: EventBridge, Step Functions, Lambda, S3, Glue, Athena · dbt on DuckDB and Snowflake · Terraform · Metabase',
      links: [
        { label: 'Code', url: secopCode },
        {
          label: 'Article',
          url: 'https://medium.com/@juancamilo110599/building-a-serverless-data-lakehouse-on-aws-with-open-government-data-3872355883e9',
        },
      ],
    },
    {
      label: 'At Agencia Atenea',
      stack: 'Spark · Delta Lake · Dagster · OCI Data Flow · Power BI',
      private: true,
    },
  ],
  metrics: [
    { value: '56', label: 'data tests on every run, plus 3 unit tests for the history rules' },
    { value: '99.5%', label: 'of the changes the text calls additions really added money' },
    { value: '5', label: 'open datasets joined per contract: the contract, its change requests, modifications, suspensions and process' },
    { value: '132 s', label: 'for one run: 3 days of every dataset plus the full history of 10,709 contracts' },
  ],
};

export const projects: Project[] = [
  {
    id: 'agents',
    title: 'A multi-agent system that checks scholarship assignments',
    summary:
      'Each agent owns one control: one reviews the data other public agencies send back, another reads the selection code rule by rule. Scripts do the counting, the model explains what it found, and a person closes every alert.',
    where: 'Agencia Atenea · pilot',
    stack: ['Claude Code skills and subagents', 'Python', 'pandas'],
    code: 'private',
    caseUrl: '/work/multi-agent-checks/',
    diagram: 'agents',
    video: {
      loop: { light: '/videos/agents-loop-light.mp4', dark: '/videos/agents-loop-dark.mp4' },
      poster: { light: '/videos/agents-loop-light.jpg', dark: '/videos/agents-loop-dark.jpg' },
      demo: { src: '/videos/agents-demo.mp4', poster: '/videos/agents-demo.jpg', label: '2:05, no sound', data: 'made-up data' },
    },
    versions: [
      {
        label: 'At Agencia Atenea',
        stack: 'Claude Code skills and subagents · Python · pandas · YAML',
        private: true,
      },
      {
        label: 'Open demo · made-up data',
        stack: 'Claude Code skills and a subagent · Python · pandas · R · pytest',
        links: [{ label: 'Code', url: 'https://github.com/juancamil-o/agent-checks-demo' }],
      },
    ],
  },
  {
    id: 'investment-sources',
    title: '12 investment data sources behind a liquidity model',
    summary:
      'A Mortgage Investments team ran its liquidity model by hand in Excel. I rebuilt it end to end: Airflow pipelines for its twelve sources, over SFTP, Box and APIs, into S3 and SQL Server, and the model on top, now calculated every day. Building it exposed typing errors that made market value and duration come out wrong.',
    where: 'RBC · via Sombra',
    stack: ['Python', 'Airflow', 'AWS S3', 'SQL Server'],
    code: 'private',
    caseUrl: '/work/investment-sources/',
    diagram: 'sources',
    video: {
      loop: { light: '/videos/liquidity-loop-light.mp4', dark: '/videos/liquidity-loop-dark.mp4' },
      poster: { light: '/videos/liquidity-loop-light.jpg', dark: '/videos/liquidity-loop-dark.jpg' },
      demo: { src: '/videos/liquidity-demo.mp4', poster: '/videos/liquidity-demo.jpg', label: '1:38, no sound', data: 'example names and values' },
    },
  },
  {
    id: 'golden-record',
    title: 'From scattered Excel files to one golden record',
    summary:
      "Agencia Atenea's six scholarship programs kept their records in five master Excel files, across 38 application rounds, and one student can show up in several. I built one trusted record per student from 104,312 beneficiary records, checked with dbt tests, plus an API for the agency's learning platform.",
    where: 'Agencia Atenea · Bogotá',
    stack: ['dbt', 'Oracle ADW', 'Airflow', 'Databricks'],
    code: 'private',
    caseUrl: '/work/golden-record/',
    diagram: 'golden',
    video: {
      loop: { light: '/videos/golden-loop-light.mp4', dark: '/videos/golden-loop-dark.mp4' },
      poster: { light: '/videos/golden-loop-light.jpg', dark: '/videos/golden-loop-dark.jpg' },
      demo: { src: '/videos/golden-demo.mp4', poster: '/videos/golden-demo.jpg', label: '2:07, no sound', data: 'made-up student, real totals' },
    },
  },
];

export type StackItem = { name: string; icon: string | null; badge?: string; used: Text[]; link: string };
export const stack: { group: string; items: StackItem[] }[] = [
  {
    group: 'Languages',
    items: [
      { name: 'Python', icon: 'siPython', used: ['RBC', 'SECOP II', 'Agents'], link: '#secop' },
      { name: 'SQL', icon: null, used: ['Golden record', 'SECOP II', 'CSG'], link: '#golden-record' },
      { name: 'TypeScript', icon: 'siTypescript', used: ['Inxeption'], link: '#other-work' },
      { name: 'JavaScript', icon: 'siJavascript', used: ['Inxeption', 'CSG'], link: '#other-work' },
    ],
  },
  {
    group: 'Data platforms',
    items: [
      { name: 'Databricks', icon: 'siDatabricks', used: ['Golden record API'], link: '#golden-record' },
      { name: 'Snowflake', icon: 'siSnowflake', used: ['SECOP II'], link: '#secop' },
      { name: 'Delta Lake', icon: null, used: ['SECOP II at Atenea'], link: '#secop' },
      { name: 'Oracle ADW', icon: null, badge: 'ADW', used: ['Golden record'], link: '#golden-record' },
    ],
  },
  {
    group: 'Databases',
    items: [
      { name: 'SQL Server', icon: null, badge: 'MS', used: ['RBC'], link: '#investment-sources' },
      { name: 'MySQL', icon: 'siMysql', used: ['Inxeption'], link: '#other-work' },
      { name: 'Oracle Database', icon: null, badge: 'ORA', used: ['CSG'], link: '#experience' },
      { name: 'DuckDB', icon: 'siDuckdb', used: ['SECOP II'], link: '#secop' },
      { name: 'PostgreSQL', icon: 'siPostgresql', used: ['CSG'], link: '#experience' },
      { name: 'DynamoDB', icon: null, badge: 'DDB', used: ['Atenea'], link: '#experience' },
    ],
  },
  {
    group: 'Processing',
    items: [
      { name: 'Apache Spark', icon: 'siApachespark', used: ['SECOP II at Atenea', 'CSG'], link: '#secop' },
      { name: 'dbt', icon: null, used: ['Golden record', 'SECOP II'], link: '#golden-record' },
      { name: 'pandas', icon: 'siPandas', used: ['Agents'], link: '#agents' },
    ],
  },
  {
    group: 'Orchestration and streaming',
    items: [
      { name: 'Apache Airflow', icon: 'siApacheairflow', used: ['RBC', 'Golden record', 'CSG'], link: '#investment-sources' },
      { name: 'Dagster', icon: null, used: ['SECOP II at Atenea'], link: '#secop' },
      { name: 'Apache Kafka', icon: 'siApachekafka', used: ['Inxeption'], link: '#other-work' },
    ],
  },
  {
    group: 'Cloud and infrastructure',
    items: [
      { name: 'AWS', icon: null, used: ['RBC', 'Atenea', 'SECOP II', 'Sketchy'], link: '#secop' },
      { name: 'OCI', icon: null, used: ['SECOP II at Atenea', 'Golden record'], link: '#secop' },
      { name: 'Terraform', icon: 'siTerraform', used: ['SECOP II'], link: '#secop' },
      { name: 'Docker', icon: 'siDocker', used: ['Inxeption'], link: '#other-work' },
      { name: 'Jenkins', icon: 'siJenkins', used: ['Inxeption'], link: '#other-work' },
    ],
  },
  {
    group: 'AI',
    items: [
      { name: 'Claude Code', icon: 'siClaude', used: ['Multi-agent system'], link: '#agents' },
      { name: 'GitHub Copilot', icon: 'siGithubcopilot', used: ['RBC'], link: '#investment-sources' },
    ],
  },
  {
    group: 'Apps and dashboards',
    items: [
      { name: 'React', icon: 'siReact', used: ['Inxeption'], link: '#other-work' },
      { name: 'Node.js', icon: 'siNodedotjs', used: ['Inxeption', 'CSG'], link: '#other-work' },
      { name: 'Metabase', icon: 'siMetabase', used: ['SECOP II'], link: '#secop' },
      { name: 'Power BI', icon: null, used: ['SECOP II at Atenea'], link: '#secop' },
    ],
  },
];

export const learning: { name: string; icon: string | null; note?: string }[] = [
];

export const experience = [
  {
    role: 'Forward Deployed Engineer',
    org: 'RBC, via Sombra',
    dates: 'Mar 2026 – Present',
    note: 'I own a liquidity model end to end, from gathering requirements with the business team to Airflow pipelines for 12 investment data sources, S3, SQL Server and the calculations, now run every day.',
  },
  {
    role: 'Data Engineer',
    org: 'Agencia Atenea',
    dates: 'Mar 2025 – Mar 2026',
    note: "The agency's first lakehouse and golden record, a contracts pipeline that tracks every change, and a multi-agent system for scholarship assignments.",
  },
  {
    role: 'Data Engineer, consulting for Atenea',
    org: 'Fedesarrollo',
    dates: 'Oct 2024 – Feb 2025',
    note: "Assessed Atenea's data and AI readiness. Then joined the agency to build what the assessment called for.",
  },
  {
    role: 'Software Engineer',
    org: 'Inxeption, via NearHands',
    dates: 'Apr 2023 – Sep 2024',
    note: 'Carrier integrations and Kafka event flows for a logistics platform.',
  },
  {
    role: 'Software Engineer',
    org: 'CSG International',
    dates: 'Apr 2022 – Apr 2023',
    note: 'PySpark pipelines, orchestrated with Airflow.',
    older: true,
  },
  {
    role: 'Junior Software Developer',
    org: 'Sketchy',
    dates: 'Jun 2019 – Apr 2022',
    note: 'Serverless pipelines on AWS Step Functions that turned color-coded lesson scripts into Photoshop text layers and HTML, automatically.',
    older: true,
  },
];

export const faq: { q: string; a: Text }[] = [
  {
    q: 'How do you keep bad data out of a dashboard?',
    a: todo(
      'Draft: checks run between layers. A record that fails one is flagged with the reason, and the load reports it instead of passing it on silently. The SECOP II case study shows it step by step.',
    ),
  },
];

export const earlier = [
  {
    title: 'Shipping quotes from several carriers, through Kafka',
    where: 'Inxeption, via NearHands · Software engineer',
    summary:
      'When a marketplace order needed shipping, a carrier service I built put one request per carrier on Kafka, to between 4 and 10 carriers such as XPO, Echo and TForce. Each quote came back on its own as its carrier answered, and a failed call was retried for that carrier only. I also built the carrier API integrations and the React screens that showed carrier availability.',
    stack: ['Node.js', 'Kafka', 'MySQL', 'React', 'AWS'],
  },
];
