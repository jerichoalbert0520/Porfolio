/**
 * ============================================================================
 * STUDENT PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit this single file to personalize the entire website AND the built-in
 * printable 1-page Resume/CV automatically.
 *
 * No build step required — save this file and refresh index.html.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Jericho Albert Legaspino",
    initials: "JAL",
    role: "Computer Science Student · Full-Stack & Systems",
    headlinePrefix: "Building ",
    headlineAccent: "thoughtful software",
    headlineSuffix: " & learning in public.",
    availability: "Open to Summer 2027 SWE Internships",
    bio: "I'm a junior Computer Science student at Pacific Tech University focused on distributed systems, full-stack web engineering, and applied machine learning. I enjoy turning messy campus and developer workflows into fast, dependable tools.",
    university: "Pacific Tech University",
    degree: "B.S. in Computer Science",
    minor: "Minor in Human-Computer Interaction",
    graduation: "Class of 2027",
    graduationFull: "Expected May 2027",
    gpa: "3.92 / 4.00",
    honorsShort: "Dean's List · 5 Semesters",
    location: "Seattle, WA",
    currentFocus: "Distributed Systems, TypeScript & Applied ML",
    email: "elena.rivera@example.edu",
    website: "elenarivera.dev",
    stats: [
      { value: "3.92", label: "Cumulative GPA" },
      { value: "4+", label: "Shipped Projects" },
      { value: "2×", label: "Hackathon Winner" }
    ],
    socials: [
      {
        label: "GitHub",
        handle: "github.com/elenarivera",
        url: "https://github.com",
        icon: "github"
      },
      {
        label: "LinkedIn",
        handle: "linkedin.com/in/elenarivera",
        url: "https://linkedin.com",
        icon: "linkedin"
      },
      {
        label: "Email",
        handle: "elena.rivera@example.edu",
        url: "mailto:elena.rivera@example.edu",
        icon: "mail"
      }
    ]
  },

  projects: [
    {
      id: "campuspulse",
      title: "CampusPulse",
      subtitle: "Real-Time Study Room Finder & Course Planner",
      year: "2026",
      category: "Full-Stack",
      badge: "420+ Active Students",
      image: "assets/project-campuspulse.jpg",
      imageAlt: "Minimalist architectural UI illustration for CampusPulse study room finder",
      summary:
        "A real-time campus workspace availability map and conflict-free schedule builder adopted by students across three university libraries during finals week.",
      problem:
        "Finding quiet study rooms with whiteboards or outlets during midterms meant walking across four campus buildings only to discover every room was occupied.",
      solution:
        "Built a live occupancy dashboard combining university booking feeds with lightweight anonymous student check-ins, paired with a constraint-based semester schedule generator.",
      highlights: [
        "Engineered WebSocket room-status broadcasts with optimistic UI updates, keeping availability latency under 120ms across concurrent sessions.",
        "Implemented a backtracking course-conflict solver in TypeScript that ranks 50+ schedule permutations by walking time and preferred start hours.",
        "Designed an accessible, mobile-first interface scoring 99 on Lighthouse Performance and 100 on Accessibility."
      ],
      outcomes: [
        { metric: "420+", label: "Finals-Week Users" },
        { metric: "<120ms", label: "Live Update Latency" },
        { metric: "99/100", label: "Lighthouse Score" }
      ],
      tech: ["TypeScript", "React", "Node.js", "PostgreSQL", "WebSockets"],
      links: {
        demo: "https://example.com/campuspulse",
        github: "https://github.com"
      }
    },
    {
      id: "noteweaver",
      title: "NoteWeaver",
      subtitle: "Semantic Lecture Note Search & Study Graph",
      year: "2026",
      category: "AI / ML",
      badge: "1st Place · HackPacific",
      image: "assets/project-noteweaver.jpg",
      imageAlt: "Minimalist knowledge graph illustration for NoteWeaver lecture assistant",
      summary:
        "An AI-assisted study workspace that links Markdown lecture notes, PDF slides, and problem sets into a searchable concept graph with spaced-repetition flashcards.",
      problem:
        "Keyword search fails when studying across semesters—searching 'deadlock' misses notes that only discuss 'circular wait' or 'mutex ordering'.",
      solution:
        "Created an ingestion pipeline that chunks slides and Markdown notes, generates vector embeddings in pgvector, and surfaces cross-course concept connections alongside source citations.",
      highlights: [
        "Built a hybrid BM25 + cosine-similarity retrieval pipeline in Python and FastAPI, improving top-3 concept recall by 34% over keyword search alone.",
        "Added citation-anchored flashcard generation so every generated study prompt links back to the exact slide page and lecture date.",
        "Shipped a 36-hour hackathon prototype that won 1st Place Overall out of 68 university teams."
      ],
      outcomes: [
        { metric: "1st / 68", label: "HackPacific Teams" },
        { metric: "+34%", label: "Top-3 Recall Gain" },
        { metric: "1,200+", label: "Indexed Note Pages" }
      ],
      tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "React"],
      links: {
        demo: "https://example.com/noteweaver",
        github: "https://github.com"
      }
    },
    {
      id: "minikv",
      title: "MiniKV",
      subtitle: "Raft-Inspired Distributed Key-Value Store",
      year: "2025",
      category: "Systems",
      badge: "CS 410 Capstone",
      image: "assets/project-minikv.jpg",
      imageAlt: "Minimalist distributed server cluster illustration for MiniKV",
      summary:
        "A fault-tolerant replicated key-value store written in Go featuring leader election, log compaction, and an interactive network-partition visualizer.",
      problem:
        "Understanding consensus edge cases—split votes, stale leaders, and asymmetric network partitions—is notoriously hard from textbook pseudocode alone.",
      solution:
        "Implemented a Raft consensus engine from scratch with deterministic simulation testing and a browser-based cluster inspector where users can drop packets or pause nodes live.",
      highlights: [
        "Implemented leader election, AppendEntries log replication, and snapshot compaction passing 100+ randomized chaos and partition test runs.",
        "Built a deterministic fault-injection harness capable of replaying exact failure seeds for debugging race conditions.",
        "Exposed real-time node state transitions over Server-Sent Events to drive an interactive 5-node topology canvas."
      ],
      outcomes: [
        { metric: "100%", label: "Chaos Tests Passed" },
        { metric: "5 Nodes", label: "Live Fault Sim" },
        { metric: "4.8k", label: "Ops/sec Local Bench" }
      ],
      tech: ["Go", "gRPC", "Raft Consensus", "HTML Canvas", "Docker"],
      links: {
        demo: "https://example.com/minikv",
        github: "https://github.com"
      }
    },
    {
      id: "syllabisync",
      title: "SyllabiSync",
      subtitle: "Automated PDF Syllabus-to-Calendar Parser",
      year: "2025",
      category: "Full-Stack",
      badge: "Open Source · 180★",
      image: "assets/project-syllabisync.jpg",
      imageAlt: "Minimalist paper-to-calendar timeline illustration for SyllabiSync",
      summary:
        "A browser-based utility that extracts exam dates, lab deadlines, and grading weights from university PDF syllabi and exports clean .ics calendar feeds.",
      problem:
        "At the start of every term, students manually transcribe 40–60 deadlines across five different syllabus formats into calendar apps, often missing weighted milestones.",
      solution:
        "Developed a privacy-first client-side PDF parser with structured date heuristics, an inline verification table, and one-click RFC 5545 calendar export.",
      highlights: [
        "Runs PDF text extraction entirely in the browser via PDF.js so student course materials never leave the device.",
        "Normalizes messy academic date formats ('Week 6 Fri', 'Oct 14 @ 11:59p') with interactive confidence badges for quick review.",
        "Added automatic grade-weight breakdown summaries to help students visualize high-impact deadlines across the semester."
      ],
      outcomes: [
        { metric: "180+", label: "GitHub Stars" },
        { metric: "100%", label: "Client-Side Privacy" },
        { metric: "~20s", label: "Avg. Term Setup" }
      ],
      tech: ["JavaScript", "PDF.js", "Next.js", "Tailwind CSS", "iCalendar"],
      links: {
        demo: "https://example.com/syllabisync",
        github: "https://github.com"
      }
    }
  ],

  education: {
    school: "Pacific Tech University",
    location: "Seattle, WA",
    degree: "Bachelor of Science in Computer Science",
    minor: "Minor in Human-Computer Interaction",
    period: "Sep 2023 — May 2027 (Expected)",
    gpa: "3.92 / 4.00",
    honors: [
      "Dean's List (5 consecutive semesters)",
      "Presidential Academic Merit Scholarship",
      "Undergraduate Research Opportunity Grant (2026)"
    ],
    activities: [
      "Technical Director, HackPacific",
      "Peer Mentor, Women in Computing",
      "Member, ACM Systems Special Interest Group"
    ],
    coursework: [
      {
        code: "CS 410",
        title: "Distributed Systems",
        area: "Systems",
        note: "Consensus protocols (Raft), fault tolerance, replication, and linearizable storage engines."
      },
      {
        code: "CS 340",
        title: "Operating Systems",
        area: "Systems",
        note: "Built a preemptive thread scheduler, virtual memory pager, and copy-on-write fork in C."
      },
      {
        code: "CS 360",
        title: "Database Internals",
        area: "Systems",
        note: "Implemented B+ tree indexing, buffer pool management, and query plan cost optimization."
      },
      {
        code: "CS 445",
        title: "Machine Learning",
        area: "AI & Data",
        note: "Supervised learning, neural representations, vector retrieval, and rigorous model evaluation."
      },
      {
        code: "CS 310",
        title: "Design & Analysis of Algorithms",
        area: "Core CS",
        note: "Graph algorithms, dynamic programming, amortized analysis, and NP-completeness proofs."
      },
      {
        code: "CS 201",
        title: "Data Structures",
        area: "Core CS",
        note: "Balanced trees, hash tables, heaps, and memory complexity—now serving as Undergraduate TA."
      },
      {
        code: "CS 320",
        title: "Software Engineering",
        area: "Software",
        note: "API architecture, automated test suites, code review workflows, and agile team delivery."
      },
      {
        code: "HCI 280",
        title: "Interaction Design Studio",
        area: "Software",
        note: "Usability testing, accessible interface systems, prototyping, and visual information hierarchy."
      }
    ]
  },

  experience: [
    {
      role: "Software Engineering Intern",
      organization: "Northstar Cloud Labs",
      location: "Seattle, WA",
      period: "Jun 2026 — Aug 2026",
      type: "work",
      typeLabel: "Internship",
      summary:
        "Worked on the Developer Observability team building high-throughput log exploration interfaces and backend query optimizations.",
      bullets: [
        "Built a keyboard-first structured log filter bar in React and TypeScript used daily by 1,500+ internal and beta engineers.",
        "Introduced composite PostgreSQL indexes and cursor pagination on trace endpoints, cutting p95 query latency by 38%.",
        "Wrote 40+ Playwright integration and unit tests, reducing release regression triage time across two sprint cycles."
      ],
      tags: ["TypeScript", "React", "PostgreSQL", "Playwright"]
    },
    {
      role: "Undergraduate Research Assistant",
      organization: "Human-Centered Systems Lab · Pacific Tech",
      location: "Seattle, WA",
      period: "Jan 2026 — Present",
      type: "work",
      typeLabel: "Research",
      summary:
        "Investigating conflict-free replicated data types (CRDTs) for collaborative classroom coding environments under Prof. M. Takahashi.",
      bullets: [
        "Developed an automated latency-simulation benchmark comparing Yjs and Automerge under packet-loss profiles.",
        "Co-authored an undergraduate poster accepted to the Pacific Northwest Systems Symposium 2026."
      ],
      tags: ["CRDTs", "TypeScript", "Python", "Benchmarking"]
    },
    {
      role: "Undergraduate Teaching Assistant — CS 201",
      organization: "Department of Computer Science · Pacific Tech",
      location: "Seattle, WA",
      period: "Sep 2025 — Present",
      type: "leadership",
      typeLabel: "Teaching",
      summary:
        "Supporting 180+ sophomores in Data Structures & Algorithms through weekly labs, debugging clinics, and assignment tooling.",
      bullets: [
        "Lead two weekly 45-student lab sections covering graph traversal, memory safety, and algorithmic complexity.",
        "Authored reusable automated grading test suites that cut grading turnaround time from 6 days to 48 hours."
      ],
      tags: ["Java", "C++", "Mentorship", "Automated Testing"]
    },
    {
      role: "Technical Director",
      organization: "HackPacific Student Organization",
      location: "Seattle, WA",
      period: "Sep 2025 — Present",
      type: "leadership",
      typeLabel: "Leadership",
      summary:
        "Leading a 6-student engineering team responsible for web infrastructure, registration, and live judging at our annual 36-hour hackathon.",
      bullets: [
        "Architected the applicant portal and QR check-in dashboard serving 350+ student hackers and 40 industry mentors.",
        "Coordinated beginner-friendly Git & Full-Stack workshops attended by 120+ first-time hackathon participants."
      ],
      tags: ["Next.js", "Node.js", "Team Leadership", "Event Tech"]
    }
  ],

  skills: [
    {
      category: "Languages",
      description: "Primary languages used across internships, coursework, and systems builds.",
      items: [
        { name: "TypeScript", core: true },
        { name: "Python", core: true },
        { name: "JavaScript", core: true },
        { name: "Go", core: true },
        { name: "Java", core: false },
        { name: "C / C++", core: false },
        { name: "SQL", core: true }
      ]
    },
    {
      category: "Frontend & UI Craft",
      description: "Accessible, responsive web interfaces with clean typography and performance.",
      items: [
        { name: "React", core: true },
        { name: "Next.js", core: true },
        { name: "HTML5 & CSS3", core: true },
        { name: "Tailwind CSS", core: false },
        { name: "Figma", core: false },
        { name: "Web Accessibility (WCAG)", core: false }
      ]
    },
    {
      category: "Backend & Data",
      description: "APIs, relational databases, realtime transport, and ML retrieval pipelines.",
      items: [
        { name: "Node.js", core: true },
        { name: "FastAPI", core: true },
        { name: "PostgreSQL", core: true },
        { name: "Redis", core: false },
        { name: "WebSockets & SSE", core: false },
        { name: "gRPC & REST", core: false },
        { name: "pgvector", core: false }
      ]
    },
    {
      category: "Systems & Tooling",
      description: "Workflows for shipping, testing, and deploying dependable software.",
      items: [
        { name: "Git & GitHub", core: true },
        { name: "Linux / Shell", core: true },
        { name: "Docker", core: false },
        { name: "GitHub Actions CI", core: false },
        { name: "Playwright & Jest", core: false },
        { name: "Cloudflare & Vercel", core: false }
      ]
    }
  ],

  awards: [
    {
      year: "2026",
      title: "1st Place Overall · HackPacific 2026",
      detail: "Awarded top prize among 68 university teams for NoteWeaver's hybrid semantic note retrieval."
    },
    {
      year: "2026",
      title: "Undergraduate Research Opportunity Grant",
      detail: "Competitive departmental grant supporting collaborative systems latency benchmarking."
    },
    {
      year: "2025",
      title: "Best Developer Tool · Cascadia Student Hack",
      detail: "Recognized for SyllabiSync's client-side PDF parsing accuracy and zero-tracking design."
    }
  ]
};
