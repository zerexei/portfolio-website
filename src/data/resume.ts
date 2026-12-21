export interface Experience {
  heading: string;
  role?: string;
  company?: string;
  location?: string;
  period: string;
  technologies: string[];
  portfolioHighlight: string;
  achievements: string[];
}

const experience: Experience[] = [
  {
    heading: "PROFESSIONAL EXPERIENCE",
    role: "Mid–Senior Web Developer",
    company: "PurpleBug Inc.",
    location: "Makati City, Philippines - Remote",
    period: "Jun 2022 - Dec 2025",
    technologies: ["PHP", "Laravel", "Vue.js", "MySQL", "WebSockets", "AWS"],
    portfolioHighlight: "Reduced database query latency by approximately 40% through indexing and query optimization.",
    achievements: [
      "Led the design and development of an AI-powered customer engagement SaaS platform, building a real-time messaging system via WebSockets supporting 10K+ concurrent connections, 50K+ daily events, and 8+ CRM and social channel integrations.",
      "Designed a live-agent support routing workflow using asynchronous queues, enabling real-time customer handoffs, seamless agent transfers, and multi-agent collaboration without message loss.",
      "Built appointment scheduling and booking capabilities with transactional locking and concurrency-safe validation, preventing double bookings and ensuring data consistency.",
      "Implemented multi-tenant subscription billing with usage-based and feature-based plan enforcement, self-service plan management, and granular role-based access control (RBAC).",
      "Improved platform reliability through asynchronous processing, automated retries, idempotent webhook handling, and database-level consistency guarantees across unreliable third-party integrations.",
      "Owned production infrastructure and deployment workflows on AWS, automating CI/CD pipelines and supporting high availability and zero-downtime releases.",
      "Collaborated with cross-functional teams to translate business requirements into technical solutions while mentoring junior engineers through architecture discussions, code reviews, and testing practices.",
    ],
  },
  {
    heading: "INDEPENDENT ENGINEERING",
    period: "Jan 2026 - Present",
    technologies: ["Python", "FastAPI", "React.js", "PostgreSQL", "Redis", "Docker"],
    portfolioHighlight: "Built a Python HTTP client with retries and circuit breakers to isolate third-party failures.",
    achievements: [
      "Engineered a fault-tolerant asynchronous job execution engine using the transactional outbox pattern (PostgreSQL + Redis Streams), worker heartbeat leases, dead-letter queue (DLQ) routing, and idempotency keys to ensure durable task delivery and recovery from worker crashes.",
      "Designed a high-throughput log ingestion and telemetry platform, aggregating structured service logs to generate operational insights, calculate SLA metrics, and track error trends.",
      "Prototyping RAG pipelines in Python, implementing chunking strategies, vector embeddings, and hybrid search to improve retrieval relevance and context accuracy.",
    ],
  },
];

export const resumeData = {
  name: "Angelo Dave F. Arcillas",
  title: "Software Engineer | Full-Stack, Backend & Systems",
  summary:
    "Product-minded Software Engineer with 4+ years of experience building and scaling multi-tenant SaaS platforms. Experienced in taking ownership across frontend, backend architecture, database design, cloud infrastructure, and production operations. Strong expertise in real-time and event-driven architectures, resilient APIs, distributed backend workflows, and applied AI features—translating business challenges into innovative, resilient solutions.",
  location: "Zamboanga City, Philippines (Open to Remote / Relocation)",
  email: "angeloarcillas64@gmail.com",
  phone: "+63 936-2547-611",
  github: "https://github.com/zerexei",
  linkedin: "https://linkedin.com/in/angeloarcillas",
  website: "https://angeloarcillas.pages.dev",
  medium: "https://medium.com/@angeloarcillas64",
  upwork:
    "https://www.upwork.com/freelancers/~01ed41bc95427c452a?mp_source=share",
  calendly: "https://calendly.com/angeloarcillas64/discovery-call",
  skills: [
    {
      label: "Languages",
      skills: [
        "PHP (Laravel)",
        "Python (FastAPI)",
        "TypeScript",
        "JavaScript",
        "Vue.js",
        "React.js",
        "Inertia.js",
        "HTML5",
        "CSS3",
      ],
    },
    {
      label: "Databases",
      skills: [
        "PostgreSQL (pgvector)",
        "MySQL",
        "Redis (Streams, Caching, Pub/Sub)",
        "MongoDB",
        "Supabase",
      ],
    },
    {
      label: "Cloud & DevOps",
      skills: [
        "AWS (EC2, RDS, S3, IAM)",
        "Docker",
        "Linux",
        "CI/CD",
        "Shell Scripting",
      ],
    },
    {
      label: "Engineering",
      skills: [
        "System Design",
        "Data Modeling",
        "REST APIs",
        "WebSockets",
        "Async Queues & Workers",
        "Authentication & Authorization",
        "Unit / Integration / E2E Testing",
        "Structured Logging & Tracing (OTel/LGTM)",
        "RAG & Vector Search",
      ],
    },
  ] as const,
  experience,
  education: {
    degree: "Bachelor of Science in Computer Science",
    school: "Western Mindanao State University, Philippines",
  },
};
