export interface Screenshot {
  thumbnail: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  group: "professional" | "showcase" | "independent" | "prototype" | "tools";
  description: string;
  tech: string[];
  github?: string;
  website?: string;
  demo?: string;
  caseStudySlug?: string;
  hackathon?: string[];
  screenshots?: Screenshot[];
  featuredDetails?: {
    problem: string;
    approach: string;
    scale?: string;
    impact: string;
    benchmarks?: { label: string; result: string }[];
  };
}

export const projects: Project[] = [
  // ─── Featured System Case Studies ───
  {
    id: "smicos",
    group: "professional",
    title: "Smicos",
    subtitle: "PurpleBug Inc. · 2022–2025",
    description:
      "At PurpleBug, I led the development of an AI-powered chatbot platform that unifies fragmented customer conversations across 8+ CRM and social platforms, helping businesses automate engagement and manage leads.",
    tech: [
      "Laravel",
      "Vue.js",
      "MySQL",
      "Redis",
      "AWS",
      "WebSockets",
      "Docker",
    ],
    featuredDetails: {
      scale: "Omnichannel inbox · Unified lead management · 10K+ concurrent connections · 50K+ daily events",
      problem:
        "With customer conversations scattered across channels, teams struggled to track each lead’s history and see who needed a follow-up.",
      approach:
        "Our team connected the chatbot to a shared inbox so businesses could automate replies across channels and keep each lead’s conversation history in one place.",
      impact:
        "Teams could review a lead’s conversation history and follow up directly from the inbox without checking each platform separately.",
    },
    website: "https://smicos.com",
    caseStudySlug: "solving-out-of-order-webhooks-smicos",
  },
  {
    id: "ad-publish",
    group: "independent",
    title: "AD. Publish",
    subtitle: "Social media publishing",
    description:
      "Create once. Tailor everywhere. I built AD. Publish so agencies, founders and social media managers can draft one post and adapt it for X, LinkedIn and Facebook.",
    tech: ["Python", "FastAPI", "Redis", "PostgreSQL", "OpenTelemetry", "Grafana", "Traefik", "Docker"],
    github: "https://github.com/adrelle-invent/publish",
    demo: "https://adrelle-invent.github.io/publish",
    featuredDetails: {
      scale: "One draft · Tailored posts for each platform · Failed posts flagged for review",
      problem:
        "When a post goes live on one network but fails on another, retrying the whole campaign can create duplicates.",
      approach:
        "I built a multi-tenant platform that saves progress at each step so interrupted posts can resume without repeating completed steps.",
      impact:
        "The demo simulates interruptions and shows which posts retry automatically and which need review.",
    },
  },
  {
    id: "ad-sentry",
    group: "independent",
    title: "AD. Sentry",
    subtitle: "Service reliability dashboard",
    description:
      "Engineering teams can see which services risk missing reliability targets, when incidents began and which errors keep recurring.",
    tech: ["FastAPI", "Python", "PostgreSQL", "Redis Streams", "pgvector", "React", "TypeScript", "Docker", "k6"],
    github: "https://github.com/adrelle-invent/sentry",
    demo: "https://adrelle-invent.github.io/sentry/",
    screenshots: [
      { thumbnail: "/portfolio/sentry/4. dashboard.png", caption: "Threat Severity & Uptime Dashboard" },
      { thumbnail: "/portfolio/sentry/5. log explorer.png", caption: "High-Speed Log Explorer" },
      { thumbnail: "/portfolio/sentry/6. issues.png", caption: "Fingerprinted Incident Clusters" },
      { thumbnail: "/portfolio/sentry/7. alerts.png", caption: "Telemetry Alert Rule Triggers" },
      { thumbnail: "/portfolio/sentry/8. reports.png", caption: "Executive SLA Audit Reports" },
    ],
    featuredDetails: {
      scale: "2M events · ~4.8K events/sec end to end · Earlier local load test",
      problem: "Error logs alone can’t tell teams how often requests succeed or how quickly they finish.",
      approach: "The platform tracks request success rates and response times against 30-day service-level objectives (SLOs).",
      impact: "The console shows which services are using up their error budgets. Services without eligible traffic appear as unknown.",
      benchmarks: [
        { label: "Earlier build", result: "7,843 events/sec peak ingestion · 100% persisted" },
        { label: "Authenticated build", result: "998 events/sec at a 1,000/sec cap · 30,000/30,000 saved" },
        { label: "Crash recovery", result: "5,000/5,000 events recovered" },
      ],
    },
  },
  {
    id: "ad-sentinel",
    group: "prototype",
    title: "AD. Sentinel",
    subtitle: "AI-assisted decision support",
    description:
      "This flood response prototype sends warnings automatically. Deploying rescue boats or opening evacuation centers requires commander approval.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "Snowflake Cortex", "Celery", "Redis", "WebSockets", "MapLibre GL"],
    github: "https://github.com/adrelle-invent/sentinel",
    screenshots: [
      { thumbnail: "/portfolio/sentinel/1. app.png", caption: "Emergency Operations Command Console" },
      { thumbnail: "/portfolio/sentinel/2. problem - solution.png", caption: "Risk Telemetry & Sensor Models" },
      { thumbnail: "/portfolio/sentinel/3. flood incident walkthrough.png", caption: "Tactical Response Wizard" },
      { thumbnail: "/portfolio/sentinel/4. architecture.png", caption: "Audit Pipeline Architecture" },
      { thumbnail: "/portfolio/sentinel/5. agent skills specifications.png", caption: "Agent Function Calling Specs" },
    ],
    hackathon: [
      "Snowflake CoCo CLI Hackathon 2026",
      "Gen AI Academy APAC Edition",
    ],
    featuredDetails: {
      scale: "6-stage decision pipeline · AI orchestration · Tiered approvals",
      problem:
        "Emergency teams need to warn residents quickly while coordinating crews, equipment and shelters.",
      approach:
        "The system uses live sensor readings and standard operating procedures to draft recommendations. It checks for duplicate requests and retries failed deliveries.",
      impact:
        "The prototype maps flood risk and records assessments, approvals and dispatches in an audit timeline.",
    },
  },

  // ─── Other Shipped Products & Repos ───
  {
    id: "centro",
    group: "showcase",
    title: "Centro Workspace",
    description:
      "A shared workspace for attendance, project tracking, billing and client access.",
    tech: ["Laravel", "PostgreSQL", "Vue.js", "Redis", "Tailwind CSS"],
    screenshots: [
      { thumbnail: "/portfolio/centro/1. OperationsDashboard.png", caption: "Executive Operations & Revenue Dashboard" },
      { thumbnail: "/portfolio/centro/2. AttendanceWidget.png", caption: "Biometric Attendance & Shift Tracking" },
      { thumbnail: "/portfolio/centro/3. ClientsAndCrmHub.png", caption: "Multi-Tenant CRM & Account Ledger" },
      { thumbnail: "/portfolio/centro/4. ProjectKanbanBoard.png", caption: "Interactive Sprint Kanban Pipeline" },
      { thumbnail: "/portfolio/centro/5. InvoiceBuilderModal.png", caption: "Automated Invoice & Billing Engine" },
      { thumbnail: "/portfolio/centro/6. ClientPortalProjectView.png", caption: "Client Self-Service Project Portal" },
    ],
  },
  {
    id: "kape-calle",
    group: "showcase",
    title: "Kape Calle",
    description:
      "A responsive coffee shop storefront with product options, branch details and an ordering interface.",
    tech: ["React.js", "Tailwind CSS", "TypeScript", "Responsive UI"],
    screenshots: [
      { thumbnail: "/portfolio/kape-calle/2. hero.png", caption: "Brand Hero & Order Experience" },
      { thumbnail: "/portfolio/kape-calle/4.1. product-service catalog.png", caption: "Artisan Coffee & Pastry Catalog" },
      { thumbnail: "/portfolio/kape-calle/6. lead capture - direct order form.png", caption: "Direct Checkout & Order Ingestion" },
      { thumbnail: "/portfolio/kape-calle/7. location.png", caption: "Store Branch Locator & Transit Info" },
    ],
  },
  {
    id: "resilient-http-client",
    group: "tools",
    title: "Resilient HTTP Client",
    description:
      "An asynchronous Python HTTP client built for resilient service-to-service communication, using Circuit Breakers, Retry Policies, Fallbacks, and a Redis Failure Store.",
    tech: ["Python", "FastAPI", "AsyncIO", "Redis", "HTTPX"],
    github: "https://github.com/adrelle-invent/resilient-http-client",
  },
  {
    id: "ad-routine",
    group: "tools",
    title: "AD. Routine",
    description:
      "A deterministic scheduling engine and routine coordinator with capacity-aware planning, state-machine synchronization, and Redis concurrency locking.",
    tech: ["Laravel", "Vue.js", "Redis", "PostgreSQL", "TypeScript"],
    github: "https://github.com/adrelle-invent/routine",
  },
  {
    id: "observability",
    group: "tools",
    title: "Observability Stack",
    description:
      "Centralized telemetry and observability setup utilizing OpenTelemetry and the LGTP stack (Loki, Grafana, Tempo, Prometheus) to trace latency and monitor error rates in real-time.",
    tech: [
      "FastAPI",
      "OpenTelemetry",
      "Grafana",
      "Prometheus",
      "Loki",
      "Tempo",
    ],
    github: "https://github.com/adrelle-invent/Observability",
  },
  {
    id: "second-brain",
    group: "tools",
    title: "Second Brain",
    description:
      "A backend engineering knowledge base covering distributed system architecture, failure recovery patterns, system design, and technical decision-making.",
    tech: ["System Design", "Architecture", "Engineering Notes", "Documentation"],
    github: "https://github.com/zerexei/software-engineering",
  },
  {
    id: "php-core",
    group: "tools",
    title: "PHP-Core Framework",
    description:
      "A lightweight, zero-dependency PHP 8.2+ MVC framework implementing a service container, request router, PDO query builder, model abstractions, and middleware pipelines.",
    tech: ["PHP", "MVC", "OOP", "System Design"],
    github: "https://github.com/zerexei/php-core",
  },
  {
    id: "botman-drivers",
    group: "tools",
    title: "BotMan Driver Integrations",
    description:
      "Multi-platform messaging drivers extending the BotMan framework to enable integrations with Web, Messenger, Viber, and WhatsApp.",
    tech: ["PHP", "BotMan", "APIs", "Webhooks"],
    github: "https://github.com/zerexei/botman-drivers",
  },
  {
    id: "p2p-transfer",
    group: "tools",
    title: "P2P File Transfer",
    description:
      "A peer-to-peer web tool built with WebRTC and React to enable file transfers between browsers.",
    tech: ["TypeScript", "React.js", "Peer.js", "WebRTC"],
    github: "https://github.com/zerexei/peer-to-peer-file-sharing-app",
  },
];
