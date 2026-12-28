export const personalInfo = {
  name: 'Rakesh Kumar',
  role: 'Full-Stack Developer & AI Systems Builder',
  headline: "Hi, I'm Rakesh Kumar — Full-Stack Developer & AI Systems Builder",
  pitch: "I build systems that don't just work — they prove they work. From a production incident engine with 89.5% measured accuracy to real-time collaborative tools, I engineer for correctness, not guesses.",
  shortBio:
    "I graduated with a B.Tech in Computer Science Engineering (Class of 2026) from Parul University in Vadodara, Gujarat. I am currently based in my hometown of Gurugram, Haryana. I specialize in building and shipping production-ready full-stack web applications with React, TypeScript, Node.js, Express, and MongoDB/PostgreSQL.",
  location: 'Gurugram, India',
  email: 'rakeshchauhan6651@gmail.com',
  gmailComposeUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=rakeshchauhan6651@gmail.com',
  github: 'https://github.com/rakeshkumar0804',
  githubUsername: 'rakeshkumar0804',
  linkedin: 'https://www.linkedin.com/in/rakesh-kumar-520754246/',
  leetcode: 'https://leetcode.com/u/Rakesh__Kumar_/',
  resumeUrl: '/Rakesh_Kumar_Resume.pdf',
  availability: 'Open to Software Engineer Roles',
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Parul University, Vadodara',
    period: '2022–2026',
    graduated: 'Graduated 2026',
  },
  internship: {
    role: 'Software Development Intern',
    company: 'Codetech IT Solutions',
    period: 'Jan 2026 – Apr 2026',
    location: 'Remote',
    highlights: [
      'Built a role-aware employee management system that replaced spreadsheet-based tracking and supported employee, manager, and admin workflows.',
      'Secured CRUD REST APIs for employee, department, and role modules with JWT authentication, RBAC middleware, and request validation; used Postman to test operations and validate responses.',
    ],
  },
};

export const skillsData = [
  {
    category: '01_languages.ts',
    label: 'Languages',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C++', 'SQL'],
  },
  {
    category: '02_backend.js',
    label: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets', 'JWT', 'RBAC'],
  },
  {
    category: '03_frontend.tsx',
    label: 'Frontend',
    skills: ['React.js', 'Next.js', 'D3.js', 'Tailwind CSS', 'Three.js', 'WebGL', 'HTML5', 'CSS3'],
  },
  {
    category: '04_databases_orm.sql',
    label: 'Databases & ORM',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'pgvector', 'Prisma', 'SQLAlchemy'],
  },
  {
    category: '05_ai_llm.py',
    label: 'AI / LLM',
    skills: ['Gemini API', 'Vector Embeddings', 'LLM Evaluation'],
  },
  {
    category: '06_systems.wasm',
    label: 'Systems',
    skills: ['Yjs (CRDT)', 'WebAssembly', 'Web Workers', 'Game Simulation', 'Web Audio API'],
  },
  {
    category: '07_tools_testing_deployment.sh',
    label: 'Tools, Testing & Deployment',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Vitest', 'Pytest', 'Supertest', 'Vercel', 'Render'],
  },
];

export const primarySystems = [
  {
    sysId: 'SYS-01',
    id: 'trace',
    title: 'TRACE — Telemetry Root-Cause Autonomous Critique Engine',
    tagline: 'Evidence-Grounded Production Incident Investigation Engine',
    highlights:
      'Achieved 89.5% root-cause accuracy across 19 synthetic incidents with hidden root causes, versus a 73.7% single-prompt LLM baseline, using deterministic scoring and an LLM critique loop.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Gemini API', 'Next.js', 'TypeScript', 'D3.js', 'GSAP', 'Tailwind CSS'],
    githubUrl: 'https://github.com/rakeshkumar0804/trace-rca-engine',
    liveUrl: 'https://trace-rca-engine.vercel.app',
  },
  {
    sysId: 'SYS-02',
    id: 'chronos',
    title: 'CHRONOS — Constraint-Based Timetable Scheduling Engine',
    tagline: 'MRV/LCV Constraint Solver with Live Search Visualization',
    highlights:
      'Found a valid 46-session schedule in 46 search nodes with zero backtracks using MRV/LCV; chronological search hit the 10-million-backtrack limit without finding a solution on the same input.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Gemini API', 'D3.js', 'GSAP', 'Tailwind CSS'],
    githubUrl: 'https://github.com/rakeshkumar0804/chronos',
    liveUrl: 'https://chronos-web-kappa.vercel.app',
  },
  {
    sysId: 'SYS-03',
    id: 'syncpad',
    title: 'SyncPad — Real-Time Collaborative Code Editor',
    tagline: 'CRDT Collaboration with Sandboxed In-Browser Execution',
    highlights:
      'Enabled conflict-free concurrent editing with Yjs CRDT synchronization, live cursor sharing, and collaborator presence; implemented browser-based execution for JavaScript, TypeScript through transpilation, and Python using Web Workers and Pyodide WebAssembly, keeping execution off the main UI thread.',
    stack: ['React', 'TypeScript', 'Yjs (CRDT)', 'Monaco Editor', 'Node.js', 'WebSocket', 'Pyodide (WASM)'],
    githubUrl: 'https://github.com/rakeshkumar0804/SyncPad',
    liveUrl: 'https://sync-pad-client.vercel.app',
  },
  {
    sysId: 'SYS-04',
    id: 'incidenthub-ai',
    title: 'IncidentHub AI',
    tagline: 'Engineering Incident Intelligence & Root-Cause Analysis Platform',
    highlights:
      'Multi-tenant RBAC boundary isolation, real OAuth flows (GitHub, Sentry, Slack, Jira), Redis distributed locking, and live WebSocket triage rooms.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'WebSocket', 'OAuth'],
    githubUrl: 'https://github.com/rakeshkumar0804/incidenthub-ai',
    liveUrl: 'https://incidenthub-ai-web.vercel.app',
  },
  {
    sysId: 'SYS-05',
    id: 'nbs',
    title: 'NBS: Nine Blocks Silent — Browser Tactical FPS',
    tagline: 'Single-Player Tactical FPS Running Entirely in the Browser',
    highlights:
      'Five battlegrounds plus the Green Hollow duel arena, a four-chapter story campaign, endless modes and a 1v1 Duel against an elite AI. Plain JavaScript ES modules with Three.js/WebGL 2 — no framework, no bundler, no build step — backed by 397 passing automated tests.',
    stack: ['JavaScript ES Modules', 'Three.js', 'WebGL 2', 'Web Audio API', 'Node Test Runner', 'GitHub Pages'],
    githubUrl: 'https://github.com/rakeshkumar0804/NBS',
    liveUrl: 'https://rakeshkumar0804.github.io/NBS/',
  },
];

export const secondaryDeployments = [
  {
    id: 'solar-system-explorer',
    title: 'Solar-System-Explorer',
    description: '3D interactive celestial orbital visualizer with real astronomical data and orbital physics.',
    tech: ['React', 'Three.js', 'TypeScript', 'Zustand'],
    githubUrl: 'https://github.com/rakeshkumar0804/Solar-System-Explorer',
    liveUrl: 'https://solar-system-explorer-ten-phi.vercel.app',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    description: 'Real-time collaborative Kanban task board with live WebSocket synchronization and JWT RBAC.',
    tech: ['MERN', 'Socket.io', 'JWT', 'RBAC'],
    githubUrl: 'https://github.com/rakeshkumar0804/taskflow',
    liveUrl: 'https://taskflow-gules-rho.vercel.app',
  },
  {
    id: 'leaveflow-hr',
    title: 'LeaveFlow HR',
    description: 'Enterprise role-based leave management system with approval workflows and audit logs.',
    tech: ['Node.js', 'Express', 'SQLite', 'JWT'],
    githubUrl: 'https://github.com/rakeshkumar0804/leaveflow-hr',
    liveUrl: 'https://leaveflow-hr-ten.vercel.app',
  },
];

export const codingStats = {
  leetcode: {
    solved: '175+',
    profileUrl: 'https://leetcode.com/u/Rakesh__Kumar_/',
    label: 'LeetCode Solved',
  },
  github: {
    contributions: '205+',
    stars: '41',
    streak: '25 Days',
    profileUrl: 'https://github.com/rakeshkumar0804',
  },
};

export const certificationsData = [
  {
    id: 1,
    title: 'SQL (Advanced)',
    issuer: 'HackerRank',
    status: 'Verified',
    link: 'https://www.hackerrank.com/certificates/iframe/EFB3EF1D1DAC',
  },
  {
    id: 2,
    title: 'C++ Programming (CPA)',
    issuer: 'OpenEDG / Cisco Networking Academy',
    status: 'Certified',
    link: 'https://www.credly.com/',
  },
  {
    id: 3,
    title: 'Introduction to Internet of Things (IoT)',
    issuer: 'NPTEL, IIT Kharagpur',
    status: 'Elite Certificate',
    link: 'https://nptel.ac.in/',
  },
  {
    id: 4,
    title: 'AMENTIS Hackathon Participation',
    issuer: 'IEEE GTBIT',
    status: 'Finalist Team',
    link: 'https://github.com/rakeshkumar0804',
  },
  {
    id: 5,
    title: 'CodeKshetra Coding Contest',
    issuer: 'GeeksforGeeks',
    status: 'Participant',
    link: 'https://github.com/rakeshkumar0804',
  },
];
