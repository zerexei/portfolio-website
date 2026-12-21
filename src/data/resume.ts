export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  achievements: string[];
  technologies: string[];
}

export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  website: string;
  medium?: string;
  upwork?: string;
  calendly: string;
  skills: {
    languages: string[];
    databases: string[];
    cloudDevops: string[];
    engineering: string[];
  };
  experience: Experience[];
  education: {
    degree: string;
    school: string;
    location: string;
  };
}

export const resumeData: ResumeData = {
  name: "Angelo Dave F. Arcillas",
  title: "Software Engineer | Full-Stack, Backend & Systems",
  summary:
    "Software engineer with 4+ years of professional and independent experience building SaaS products, web applications and production infrastructure. I specialize in real-time systems, API integrations and database performance.",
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
  skills: {
    languages: [
      "PHP (Laravel)",
      "Python (FastAPI)",
      "JavaScript (ES6+)",
      "TypeScript",
      "Vue.js",
      "React.js",
      "Inertia.js",
      "HTML5",
      "CSS3",
    ],
    databases: [
      "MySQL",
      "PostgreSQL",
      "Redis (Streams, Caching, Pub/Sub)",
      "MongoDB",
      "Supabase",
      "Azure Cosmos DB",
    ],
    cloudDevops: [
      "AWS (EC2, RDS, S3, IAM)",
      "Azure (AKS, Container Apps, Functions)",
      "Docker",
      "Kubernetes",
      "Linux",
      "CI/CD",
    ],
    engineering: [
      "Unit / Integration / E2E Testing",
      "Authentication & Authorization",
      "REST APIs",
      "WebSockets",
      "System Reliability",
      "Structured Logging",
      "Distributed Tracing (OTel/LGTM)",
      "Git Workflows",
      "Code Reviews",
      "Technical Leadership",
    ],
  },
  experience: [
    {
      company: "Independent projects",
      role: "Independent Software Engineer",
      location: "Remote",
      period: "Jan 2026 - Present",
      achievements: [
        "Building a distributed job engine with PostgreSQL and Redis Streams to recover interrupted tasks and handle retries.",
        "Designing a log monitoring platform that groups errors and generates service-level reports.",
        "Prototyping document retrieval in Python using embeddings and hybrid search.",
        "Built a Python HTTP client with retries and circuit breakers to isolate third-party failures.",
      ],
      technologies: [
        "Python",
        "FastAPI",
        "React.js",
        "PostgreSQL",
        "Redis",
        "Docker",
      ],
    },
    {
      company: "PurpleBug Inc.",
      role: "Mid. Sr. Web Developer",
      location: "Makati City, Philippines - Remote",
      period: "Jun 2022 - Dec 2025",
      achievements: [
        "Led development of a multi-tenant AI customer engagement platform integrating 8+ CRM and social platforms.",
        "Built real-time messaging supporting 10K+ concurrent WebSocket connections and 50K+ daily events.",
        "Reduced database query latency by approximately 40% through indexing and query optimization.",
        "Used queued retries and duplicate-event checks to synchronize messages and route conversations to agents.",
        "Addressed overlapping booking requests with transactional locks and concurrency checks.",
        "Implemented usage-based billing and role-based access for subscription customers.",
        "Managed AWS infrastructure and automated production deployments through CI/CD.",
        "Mentored junior engineers through code reviews and coordinated delivery across departments.",
      ],
      technologies: ["PHP", "Laravel", "Vue.js", "MySQL", "WebSockets", "AWS"],
    },
  ],
  education: {
    degree: "Bachelor of Science in Computer Science",
    school: "Western Mindanao State University",
    location: "Philippines",
  },
};
