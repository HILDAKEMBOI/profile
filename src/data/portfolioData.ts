export type ProjectCategory = 'All Work' | 'Web Platforms' | 'Design Systems' | 'Developer Tools';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  year: string;
  role: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  stack: string[];
  metrics: { label: string; value: string }[];
  challenge: string;
  architecture: string;
  outcome: string;
  repoUrl: string;
  liveUrl: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
}

export interface SkillDomain {
  id: string;
  index: string;
  title: string;
  description: string;
  items: {
    name: string;
    scope: string;
    detail: string;
  }[];
}

export interface ProfileLink {
  id: string;
  platform: string;
  handle: string;
  description: string;
  url: string;
}

export const PORTFOLIO_OWNER = {
  name: 'Hilda Kemboi',
  role: 'Principal Product Engineer & Systems Designer',
  location: 'Nairobi & Remote (EAT / UTC+3)',
  email: 'hildakemboi58@gmail.com',
  portrait: '/src/assets/images/hero_hilda_portrait_1796056018495.jpg',
  portraitAlt: 'Editorial portrait of Hilda Kemboi standing beside a sunlit studio window',
  headline: 'Engineering resilient web systems with architectural clarity.',
  lead: 'I design and build high-throughput web platforms, accessible component architectures, and developer tooling—bridging systems rigor with calm, tactile interfaces.',
  metrics: [
    { value: '8+', label: 'Years shipping production software' },
    { value: '24', label: 'End-to-end products launched' },
    { value: '14M+', label: 'Monthly active end users served' },
    { value: '99.98%', label: 'Core platform availability SLA' },
  ],
};

export const BIOGRAPHY_CONTENT = {
  paragraphs: [
    'Over the past eight years, I have worked across distributed financial infrastructure, developer platforms, and multi-brand design systems. My focus sits where strict technical reliability meets disciplined visual restraint—ensuring complex workflows feel immediate and intelligible.',
    'Before leading frontend architecture and product engineering initiatives, I started in systems programming and API design. That background shapes how I structure client applications today: predictable state machines, minimal runtime overhead, zero-latency optimistic interactions, and accessible markup by default.',
    'Outside client engagements, I mentor early-career engineers across East Africa on web performance diagnostics, write technical field notes on browser rendering pipelines, and maintain open-source accessibility primitives.'
  ],
  education: [
    {
      period: '2014 – 2018',
      degree: 'B.Sc. Computer Science (First Class Honours)',
      institution: 'University of Nairobi',
      note: 'Thesis on low-bandwidth progressive web synchronization.',
    },
  ],
  experience: [
    {
      period: '2023 – Present',
      role: 'Principal Product Engineer',
      organization: 'Kestrel Ledger Systems',
      location: 'Nairobi · Remote',
      summary:
        'Architected the real-time treasury analytics workstation and unified TypeScript design system powering 18 engineering squads across 4 regional markets.',
    },
    {
      period: '2020 – 2023',
      role: 'Staff Frontend & Design Systems Engineer',
      organization: 'Rift Edge Cloud',
      location: 'London · Remote',
      summary:
        'Led the console re-architecture from legacy templates to a reactive streaming telemetry platform, reducing median time-to-interactive from 3.4s to 0.7s.',
    },
    {
      period: '2018 – 2020',
      role: 'Full-Stack Software Engineer',
      organization: 'Payline Infrastructure',
      location: 'Nairobi',
      summary:
        'Built merchant settlement pipelines, webhook inspection tools, and idempotent payment checkout SDKs processing over 90,000 daily transactions.',
    },
  ] as ExperienceItem[],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kestrel-treasury',
    title: 'Kestrel Treasury Analytics',
    category: 'Web Platforms',
    year: '2026',
    role: 'Lead Architect',
    featured: true,
    image: '/src/assets/images/project_kestrel_analytics_1796056019930.jpg',
    imageAlt: 'Laptop displaying Kestrel financial analytics dashboard on a stone desk',
    summary:
      'Real-time multi-currency liquidity workstation processing sub-second settlement feeds with deterministic tabular precision.',
    stack: ['TypeScript', 'React 19', 'WebSockets', 'ClickHouse', 'Tailwind CSS'],
    metrics: [
      { label: 'Frame Budget', value: '60 fps' },
      { label: 'Query Latency (p95)', value: '42 ms' },
      { label: 'Daily Settlements', value: '$180M+' },
    ],
    challenge:
      'Treasury analysts needed to reconcile live FX positions across 14 corridors without UI stalls during high-volume market opens.',
    architecture:
      'Implemented a Web Worker ring-buffer that aggregates incoming delta frames off the main thread and flushes virtualized ledger rows on animation boundaries.',
    outcome:
      'Cut reconciliation turnaround time by 38% across institutional desks while maintaining WCAG AA legibility across dense financial tables.',
    repoUrl: 'https://github.com/hildakemboi/kestrel-workstation-arch',
    liveUrl: 'https://kestrel-demo.hildakemboi.dev',
  },
  {
    id: 'chroma-design-system',
    title: 'Chroma Token & UI System',
    category: 'Design Systems',
    year: '2025',
    role: 'Systems Author',
    image: '/src/assets/images/project_chroma_tokens_1796056021052.jpg',
    imageAlt: 'Tablet showing modular UI design system beside Swiss typographic specimen cards',
    summary:
      'Multi-platform design token compiler and 48-primitive accessible React component kit built around zero-runtime CSS variables.',
    stack: ['TypeScript', 'Style Dictionary', 'Radix Primitives', 'Playwright', 'CSS Grid'],
    metrics: [
      { label: 'Adoption', value: '18 Teams' },
      { label: 'Bundle Footprint', value: '14.2 kB' },
      { label: 'A11y Audit', value: '100% Pass' },
    ],
    challenge:
      'Product teams were duplicating form validation, keyboard focus traps, and color contrast rules across six separate repositories.',
    architecture:
      'Built an AST-verified token pipeline generating typed CSS custom properties and headless React primitives tested automatically via Playwright visual diffs.',
    outcome:
      'Eliminated 64% of UI regression defects during release cycles and halved new feature assembly time.',
    repoUrl: 'https://github.com/hildakemboi/chroma-primitives',
    liveUrl: 'https://chroma.hildakemboi.dev',
  },
  {
    id: 'rift-edge-console',
    title: 'Rift Edge Telemetry Console',
    category: 'Web Platforms',
    year: '2025',
    role: 'Staff Engineer',
    image: '/src/assets/images/project_rift_cloud_1796056021402.jpg',
    imageAlt: 'Brushed aluminum edge computing hardware modules on light concrete',
    summary:
      'Distributed fleet observability control plane monitoring 4,200+ regional edge nodes with live topology diffing.',
    stack: ['React', 'Go', 'gRPC-Web', 'Canvas 2D', 'PostgreSQL'],
    metrics: [
      { label: 'Active Nodes', value: '4,200+' },
      { label: 'TTI Improvement', value: '-79%' },
      { label: 'Alert Triage', value: '1.8 min' },
    ],
    challenge:
      'Operators struggled to trace cascading packet drops across regional PoPs using paginated log tables.',
    architecture:
      'Designed an interactive hardware-accelerated Canvas topology view paired with keyboard-first log filtering and zero-allocation time-series rendering.',
    outcome:
      'Reduced mean time to isolate regional routing degradation from 14 minutes down to under 2 minutes.',
    repoUrl: 'https://github.com/hildakemboi/rift-telemetry-ui',
    liveUrl: 'https://rift-console.hildakemboi.dev',
  },
  {
    id: 'verve-editorial-commerce',
    title: 'Mono Architectural Storefront',
    category: 'Design Systems',
    year: '2024',
    role: 'Principal Frontend',
    image: '/src/assets/images/project_verve_commerce_1796056022667.jpg',
    imageAlt: 'Minimalist desktop display showing Mono architectural retail storefront',
    summary:
      'Edge-rendered headless commerce architecture for independent architectural object makers with sub-100ms page transitions.',
    stack: ['TypeScript', 'Vite SSR', 'Edge Caching', 'Stripe API', 'Tailwind CSS'],
    metrics: [
      { label: 'LCP Score', value: '0.62 s' },
      { label: 'Checkout Lift', value: '+29%' },
      { label: 'Lighthouse', value: '100 / 100' },
    ],
    challenge:
      'High-resolution editorial product photography frequently degraded mobile load speeds on cellular connections.',
    architecture:
      'Created predictive route prefetching, responsive AVIF image pipelines, and an instant slide-over bag state synchronized via BroadcastChannel.',
    outcome:
      'Delivered a 29% checkout completion increase within the first quarter post-launch across mobile shoppers.',
    repoUrl: 'https://github.com/hildakemboi/mono-storefront',
    liveUrl: 'https://mono.hildakemboi.dev',
  },
  {
    id: 'pulse-dep-analyzer',
    title: 'Pulse Dependency Graph CLI',
    category: 'Developer Tools',
    year: '2024',
    role: 'Creator & Maintainer',
    image: '/src/assets/images/project_pulse_cli_1796056020787.jpg',
    imageAlt: 'Mechanical keyboard and display showing dependency graph visualization',
    summary:
      'Zero-config monorepo bundle and circular-dependency static analyzer written in Rust with interactive terminal and web graph exports.',
    stack: ['Rust', 'WebAssembly', 'TypeScript', 'SVG Graph', 'Node.js'],
    metrics: [
      { label: 'GitHub Stars', value: '3.8k' },
      { label: 'Scan Speed', value: '120k LOC/s' },
      { label: 'Weekly Downloads', value: '19,400' },
    ],
    challenge:
      'Large TypeScript monorepos suffered silent bundle bloat from accidental cross-package barrel imports.',
    architecture:
      'Built an oxc-backed AST walker compiled to both native CLI binary and browser WebAssembly module for instant CI pull-request reports.',
    outcome:
      'Adopted by 40+ open-source and enterprise teams to enforce strict module boundaries in CI pipelines.',
    repoUrl: 'https://github.com/hildakemboi/pulse-graph',
    liveUrl: 'https://pulse.hildakemboi.dev',
  },
  {
    id: 'fieldnotes-spec-engine',
    title: 'Fieldnotes RFC & Architecture Index',
    category: 'Developer Tools',
    year: '2023',
    role: 'Solo Builder',
    summary:
      'Local-first engineering decision record (ADR) and RFC authoring tool with bidirectional Git sync and keyboard-driven citation linking.',
    stack: ['TypeScript', 'IndexedDB', 'CRDTs', 'Markdown AST', 'React'],
    metrics: [
      { label: 'Cold Start', value: '18 ms' },
      { label: 'Offline Sync', value: 'CRDT' },
      { label: 'Keyboard Nav', value: '100%' },
    ],
    challenge:
      'Architecture decision records often rot inside fragmented wikis disconnected from the codebase they govern.',
    architecture:
      'Combined a local IndexedDB CRDT store with deterministic Markdown serialization so specs live natively in repository pull requests.',
    outcome:
      'Used internally across three distributed product organizations to standardize technical design reviews.',
    repoUrl: 'https://github.com/hildakemboi/fieldnotes-adr',
    liveUrl: 'https://fieldnotes.hildakemboi.dev',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend & Interface Craft',
    description:
      'Building high-frame-rate web applications with strict accessibility, deterministic state management, and typographic discipline.',
    items: [
      {
        name: 'TypeScript & React 19',
        scope: '8 yrs · Production Architecture',
        detail: 'Concurrent rendering, custom hooks, strict type-level state machines, and SSR hydration.',
      },
      {
        name: 'Design Systems & WCAG AA',
        scope: '6 yrs · Multi-Brand Kits',
        detail: 'Headless ARIA primitives, keyboard focus management, token compilers, and visual regression testing.',
      },
      {
        name: 'Canvas 2D, SVG & Web Animation',
        scope: '5 yrs · Data Visualization',
        detail: '60fps telemetry graphs, compositor-only micro-interactions, and reduced-motion compliance.',
      },
      {
        name: 'Web Performance & Core Web Vitals',
        scope: '6 yrs · Profiling',
        detail: 'Main-thread profiling, code-splitting, Web Worker offloading, and edge caching strategies.',
      },
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & Distributed Data',
    description:
      'Designing low-latency API boundaries, streaming ingestion pipelines, and fault-tolerant relational schemas.',
    items: [
      {
        name: 'Node.js, Express & Go Services',
        scope: '7 yrs · API Engineering',
        detail: 'Idempotent REST/gRPC endpoints, structured logging, rate limiting, and zero-downtime deploys.',
      },
      {
        name: 'PostgreSQL & ClickHouse',
        scope: '7 yrs · Data Modeling',
        detail: 'Partitioned time-series tables, query plan tuning, transactional migrations, and analytical rollups.',
      },
      {
        name: 'WebSockets & Event Streaming',
        scope: '5 yrs · Real-Time Systems',
        detail: 'Backpressure-aware fanout brokers, delta compression, and resilient client reconnection.',
      },
      {
        name: 'Rust & WebAssembly Tooling',
        scope: '3 yrs · Static Analysis',
        detail: 'AST parsing, CLI utilities, and high-speed browser compute modules via wasm-bindgen.',
      },
    ],
  },
  {
    id: 'infrastructure',
    index: '03',
    title: 'Architecture & Delivery',
    description:
      'Establishing durable engineering workflows, automated quality gates, and calm operational observability.',
    items: [
      {
        name: 'Automated Testing & CI/CD',
        scope: '7 yrs · Quality Gates',
        detail: 'Playwright end-to-end suites, Vitest unit coverage, and automated accessibility assertions.',
      },
      {
        name: 'Docker, Cloud Run & Edge CDN',
        scope: '5 yrs · Cloud Native',
        detail: 'Containerized multi-stage builds, regional routing, and immutable artifact deployments.',
      },
      {
        name: 'Monorepo Tooling & Vite',
        scope: '6 yrs · Developer Experience',
        detail: 'Custom Vite plugins, workspace dependency graphs, and sub-second incremental builds.',
      },
      {
        name: 'Technical RFCs & Mentorship',
        scope: '5 yrs · Leadership',
        detail: 'Cross-functional architecture reviews, design-engineering pairing, and team onboarding.',
      },
    ],
  },
];

export const PROFILE_LINKS: ProfileLink[] = [
  {
    id: 'github',
    platform: 'GitHub',
    handle: '@hildakemboi',
    description: 'Open-source tooling, design system primitives, and architectural experiments.',
    url: 'https://github.com/hildakemboi',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'in/hildakemboi',
    description: 'Career timeline, engineering leadership endorsements, and advisory roles.',
    url: 'https://linkedin.com/in/hildakemboi',
  },
  {
    id: 'twitter',
    platform: 'X (Twitter)',
    handle: '@hildakemboi',
    description: 'Short notes on browser internals, systems design, and interface typography.',
    url: 'https://x.com/hildakemboi',
  },
  {
    id: 'readcv',
    platform: 'Read.cv',
    handle: 'read.cv/hildakemboi',
    description: 'Curated curriculum vitae, speaking engagements, and published essays.',
    url: 'https://read.cv/hildakemboi',
  },
];
