// Single source of truth for all portfolio content.
// Edit any text, links, projects, skills, or contact configuration here.

export const portfolioData = {
  meta: {
    initials: 'VR',
    fullName: 'Vishnuputhran R',
    handle: 'vishnuputhran',
    location: 'Chennai, India',
    availability: 'Open to Backend & FinTech Internships',
    currentlyLearning: ['Functional Programming', 'Distributed Systems', 'DSA'],
    resumeUrl: '/resume.pdf',
  },

  hero: {
    greeting: 'SYSTEM.INIT // BACKEND_PROFILE',
    name: 'Vishnuputhran R',
    roles: [
      'Backend Engineer',
      'Payments & Fraud Prevention',
      'Java Developer',
      'Security Enthusiast',
    ],
    tagline: 'Engineering resilient payment rails, authentication systems, and fraud-detection pipelines.',
    intro:
      'Third-year Computer Science Engineering student focused on fault-tolerant backend architectures, transactional integrity, and anomaly detection in Java and Node.js.',
    ctas: {
      primary: { label: 'View Projects', href: '#projects' },
      secondary: { label: 'Download Resume', href: '/resume.pdf' },
      tertiary: { label: 'Contact Me', href: '#contact' },
    },
  },

  socials: [
    {
      name: 'GitHub',
      href: 'https://github.com/Vishnuputhran01',
      handle: 'github.com/Vishnuputhran01',
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/vishnuputhran-r',
      handle: 'linkedin.com/in/vishnuputhran-r',
    },
    {
      name: 'Email',
      href: 'mailto:vishnuputhranr7@gmail.com',
      handle: 'vishnuputhranr7@gmail.com',
    },
  ],

  about: {
    badge: '01 // PROFILE',
    heading: 'Security-first backend engineering.',
    paragraphs: [
      'I am a third-year B.E. Computer Science & Engineering student at Sathyabama Institute of Science and Technology, Chennai (expected Jul 2028) with a CGPA of 7.99/10.',
      'I build secure, reliable backend systems for payments and fraud-prevention use cases in Java and Node.js — prioritizing atomic persistence, strict authentication boundaries, and complete audit trails.',
      'Outside coursework, I am self-studying functional programming (immutability, pure functions, declarative composition) and distributed systems. I work autonomously and adapt quickly to new stacks.',
    ],
    stats: [
      { value: 3, suffix: '', label: 'Core Backend Systems' },
      { value: 40, suffix: '+', label: 'Hackathon Teams Beaten' },
      { value: 2, suffix: '', label: 'OTP MFA Channels' },
      { value: 7.99, decimals: 2, suffix: '/10', label: 'Current CGPA' },
    ],
    terminalCommands: [
      {
        cmd: 'whoami',
        output: [
          'vishnuputhran-r :: B.E. CSE (3rd Year)',
          'institution    :: Sathyabama Institute of Science and Technology, Chennai',
          'focus          :: Backend Systems, Payments, Fraud Prevention',
        ],
      },
      {
        cmd: 'cat skills.txt',
        output: [
          '[CORE]     Java (OOP, Collections, JDBC, Multithreading), Node.js, Express.js',
          '[DATA]     MySQL, MongoDB, Query Optimization, Audit Logging',
          '[SECURITY] JWT, OTP/MFA (Twilio), bcrypt, Rate Limiting, Anomaly Rules',
        ],
      },
      {
        cmd: 'cat learning.log',
        output: [
          '-> Functional Programming (immutability, pure functions, composition)',
          '-> Distributed Systems (consensus, idempotency, fault tolerance)',
          '-> Data Structures & Algorithms (concurrency & graph patterns)',
        ],
      },
    ],
  },

  skills: {
    badge: '02 // CAPABILITIES',
    heading: 'Technical stack & security primitives.',
    subtitle:
      'Focused on transactional consistency, concurrency control, and defensive API design.',
    categories: [
      {
        id: 'languages',
        title: 'Languages',
        icon: 'Code2',
        accent: 'from-cyan-400 to-sky-500',
        items: [
          { name: 'Java', detail: 'Core Java, OOP, Collections, Exception Handling' },
          { name: 'JavaScript', detail: 'ES6+, Async/Await, Event Loop' },
        ],
      },
      {
        id: 'backend',
        title: 'Backend & APIs',
        icon: 'Server',
        accent: 'from-sky-400 to-indigo-500',
        items: [
          { name: 'Node.js & Express.js', detail: 'Middleware pipelines, RESTful services' },
          { name: 'REST APIs', detail: 'Stateless contracts, validation, status semantics' },
          { name: 'JDBC', detail: 'Prepared statements, transaction management' },
          { name: 'Multithreading & Concurrency', detail: 'Worker pools, synchronized queues' },
        ],
      },
      {
        id: 'databases',
        title: 'Databases',
        icon: 'Database',
        accent: 'from-indigo-400 to-violet-500',
        items: [
          { name: 'MySQL', detail: 'Relational schemas, ACID transactions' },
          { name: 'MongoDB', detail: 'Document modeling, token/session stores' },
          { name: 'Query Optimization', detail: 'Indexing strategies & execution tuning' },
          { name: 'Audit Logging', detail: 'Immutable activity & state-transition ledgers' },
        ],
      },
      {
        id: 'security',
        title: 'Security & Fraud',
        icon: 'ShieldCheck',
        accent: 'from-cyan-400 to-violet-500',
        items: [
          { name: 'JWT', detail: 'Access/refresh rotation & revocation' },
          { name: 'OTP / MFA', detail: 'Multi-channel verification flows' },
          { name: 'bcrypt', detail: 'Salted adaptive password hashing' },
          { name: 'Rate Limiting', detail: 'Brute-force & abuse throttling' },
          { name: 'Fraud & Anomaly Detection', detail: 'Rule-based transaction flagging' },
        ],
      },
      {
        id: 'tools',
        title: 'Tools',
        icon: 'Wrench',
        accent: 'from-teal-400 to-cyan-500',
        items: [
          { name: 'Git', detail: 'Branch workflows & release hygiene' },
          { name: 'IntelliJ IDEA', detail: 'Java debugging & profiling' },
          { name: 'VS Code', detail: 'Node.js & full-stack tooling' },
          { name: 'MySQL Workbench', detail: 'Schema modeling & query inspection' },
        ],
      },
      {
        id: 'learning',
        title: 'Currently Learning',
        icon: 'Cpu',
        accent: 'from-violet-400 to-fuchsia-500',
        items: [
          { name: 'Functional Programming', detail: 'Immutability, pure functions, declarative composition' },
          { name: 'Distributed Systems', detail: 'Idempotency, replication & consistency' },
          { name: 'DSA', detail: 'Algorithmic efficiency & problem solving' },
        ],
      },
    ],
  },

  projects: {
    badge: '03 // FEATURED_SYSTEMS',
    heading: 'Engineered for integrity and scale.',
    subtitle:
      'Production-minded backend systems built around authentication hardening, financial auditability, and concurrent scheduling.',
    items: [
      {
        id: 'cipherstack',
        title: 'CipherStack',
        date: 'Mar 2025',
        category: 'Authentication & Session Security',
        summary:
          'Hardened authentication platform featuring dual-channel MFA, token rotation, abuse throttling, and live session governance.',
        tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Twilio API', 'bcrypt'],
        highlights: [
          'Issued short-lived JWT access tokens paired with rotating refresh tokens and explicit server-side token invalidation.',
          'Implemented Email + WhatsApp OTP multi-factor authentication via the Twilio API.',
          'Secured credential storage with salted bcrypt hashing and protected endpoints using configurable rate limiting.',
          'Built an admin dashboard to monitor active sessions, revoke compromised tokens, and audit authentication events.',
        ],
        architecture:
          'Stateless access verification backed by a stateful refresh-token registry in MongoDB, enabling immediate session revocation without sacrificing API throughput.',
        securityControls: ['JWT Rotation', 'Email + WhatsApp OTP', 'Rate Limiting', 'bcrypt Hashing', 'Session Audit Trail'],
        githubUrl: 'https://github.com/Vishnuputhran01/CipherStack',
        demoUrl: '#projects',
      },
      {
        id: 'securebank',
        title: 'SecureBank',
        date: 'Apr 2026',
        category: 'Digital Banking & Fraud Detection',
        summary:
          'Transactional Java banking engine with persisted ledger operations, role-based access control, and real-time fraud rule evaluation.',
        tech: ['Java', 'JDBC', 'MySQL', 'RBAC', 'Fraud Rules'],
        highlights: [
          'Engineered core banking workflows — account creation, deposits, withdrawals, and fund transfers — persisted in MySQL via JDBC.',
          'Enforced strict auditability so every balance mutation writes an immutable transaction record.',
          'Designed a rule-based fraud detection layer that flags suspicious or anomalous transfer patterns for review.',
          'Implemented role-based access control separating Admin oversight capabilities from Customer operations.',
        ],
        architecture:
          'Layered Java service architecture using JDBC transactions to guarantee atomic debit/credit updates paired with synchronous rule-engine checks prior to commit.',
        securityControls: ['ACID Transactions', 'Rule-Based Fraud Alerts', 'Role-Based Access', 'Immutable Audit Ledger'],
        githubUrl: 'https://github.com/Vishnuputhran01/SecureBank',
        demoUrl: '#projects',
      },
      {
        id: 'taskflow',
        title: 'TaskFlow',
        date: 'Jul 2026',
        category: 'Concurrent Workflow & Job Scheduler',
        summary:
          'Multithreaded Java workflow engine with priority scheduling, synchronized worker execution, and full MySQL state auditing.',
        tech: ['Java', 'Multithreading', 'Priority Queue', 'MySQL', 'JDBC'],
        highlights: [
          'Implemented a custom thread-safe priority queue dispatching jobs to synchronized worker threads.',
          'Tracked full lifecycle state transitions across 4 distinct states: queued, running, completed, and failed.',
          'Persisted every execution milestone in a MySQL audit log for traceability and failure diagnosis.',
          'Generated admin summary reports aggregating throughput, failure counts, and queue latency.',
        ],
        architecture:
          'Producer-consumer concurrency model using synchronized locks and priority ordering, backed by persistent MySQL state checkpoints to prevent silent job drops.',
        securityControls: ['Synchronized Workers', '4-State Lifecycle Audit', 'Failure Isolation', 'Admin Reporting'],
        githubUrl: 'https://github.com/Vishnuputhran01/TaskFlow',
        demoUrl: '#projects',
      },
    ],
  },

  achievements: {
    badge: '04 // RECOGNITION',
    heading: 'Achievements & certifications.',
    items: [
      {
        id: 'simats-hackathon',
        title: '2nd Prize — SIMATS Engineering Hackathon',
        issuer: 'SIMATS Engineering',
        metric: 'Top 2 / 40+ Teams',
        type: 'Hackathon Award',
        description:
          'Placed 2nd among 40+ competing engineering teams by architecting and demoing a resilient, security-conscious working prototype under strict time constraints.',
      },
      {
        id: 'nptel-java',
        title: 'NPTEL (IIT) Java Certification — Elite + Silver',
        issuer: 'NPTEL / IIT',
        metric: 'Elite + Silver Badge',
        type: 'Certification',
        description:
          'Awarded the Elite + Silver badge in Programming in Java by IIT through NPTEL, validating strong mastery of OOP, collections, exception handling, and multithreading.',
      },
    ],
  },

  education: {
    badge: '05 // EDUCATION',
    heading: 'Academic timeline.',
    items: [
      {
        period: '2024 — Jul 2028 (Expected)',
        title: 'B.E. in Computer Science & Engineering',
        institution: 'Sathyabama Institute of Science and Technology, Chennai',
        highlight: 'CGPA: 7.99 / 10 (3rd Year)',
        details: [
          'Focusing on backend engineering, database systems, operating systems, and network security.',
          'Complementing coursework with independent study in functional programming and distributed systems.',
        ],
      },
      {
        period: '2025 — Present',
        title: 'Independent Backend & Security Systems Track',
        institution: 'Self-Directed Engineering & Hackathons',
        highlight: 'CipherStack • SecureBank • TaskFlow',
        details: [
          'Built end-to-end authentication, digital banking fraud-alert, and concurrent task-scheduling engines.',
          'Earned 2nd Prize at SIMATS Engineering Hackathon (40+ teams) and NPTEL IIT Java Elite + Silver.',
        ],
      },
    ],
  },

  contact: {
    badge: '06 // CONNECT',
    heading: "Let's build reliable systems.",
    subtitle:
      'Targeting backend, payments, and fraud-prevention internships or entry-level engineering roles. Reach out directly or send a message below.',
    email: 'vishnuputhranr7@gmail.com',
    // Optional: set your Formspree endpoint (e.g. 'https://formspree.io/f/your_id')
    // or EmailJS IDs below. If left blank, the form validates and opens a pre-filled mailto fallback cleanly.
    formspreeEndpoint: '',
    emailjs: {
      serviceId: '',
      templateId: '',
      publicKey: '',
    },
  },
};
