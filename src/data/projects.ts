export interface Screenshot {
  thumbnail: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  preview?: { image: string; summary: string; stack: string; metric?: string };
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
  {
    id: "smicos",
    screenshots: [{ thumbnail: "/portfolio/previews/smicos-chat.svg", caption: "Chatbot illustration · PurpleBug Inc." }],
    preview: {
      image: "/portfolio/previews/smicos-chat.svg",
      summary: "At PurpleBug, I led development of a shared inbox for 8+ CRM and social platforms. I built the WebSocket messaging layer and handled duplicate and out-of-order webhooks.",
      stack: "Laravel · MySQL · Redis · AWS",
      metric: "Production · 10K+ concurrent connections · 50K+ daily events",
    },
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
    screenshots: [{ thumbnail: "/portfolio/previews/publish-large.webp", caption: "Product homepage" }],
    preview: {
      image: "/portfolio/previews/publish.webp",
      summary: "I built a publishing service for X, LinkedIn and Facebook. Background workers track each network separately so a failed post can retry without resending successful ones.",
      stack: "FastAPI · PostgreSQL · Redis Streams",
    },
    group: "independent",
    title: "AD. Publish",
    subtitle: "Social media publishing",
    description:
      "Create once. Tailor everywhere. Agencies, founders and social media managers can adapt one draft for X, LinkedIn and Facebook.",
    tech: ["Python", "FastAPI", "Redis", "PostgreSQL", "OpenTelemetry", "Grafana", "Traefik", "Docker"],
    github: "https://github.com/adrelle-invent/publish",
    demo: "https://adrelle-publish.web.app",
    featuredDetails: {
      scale: "One draft · Platform-specific posts · Delivery tracking",
      problem:
        "Teams often rewrite the same post for each network, then check each account separately to see what went live.",
      approach:
        "A shared workspace keeps each platform’s version alongside the original draft and tracks delivery separately for each network.",
      impact:
        "Teams can see which posts went live, which are retrying automatically and which need review.",
    },
  },
  {
    id: "ad-sentry",
    preview: {
      image: "/portfolio/previews/sentry.webp",
      summary: "I built a pipeline that ingests service logs and groups recurring errors. The dashboard compares request success rates and latency against 30-day reliability targets.",
      stack: "FastAPI · Redis Streams · PostgreSQL · pgvector",
      metric: "Earlier local load test · 2M events · ~4.8K events/sec end to end",
    },
    group: "independent",
    title: "AD. Sentry",
    subtitle: "Service reliability dashboard",
    description:
      "Engineering teams can see which services risk missing reliability targets, when incidents began and which errors keep recurring.",
    tech: ["FastAPI", "Python", "PostgreSQL", "Redis Streams", "pgvector", "React", "TypeScript", "Docker", "k6"],
    github: "https://github.com/adrelle-invent/sentry",
    demo: "https://adrelle-sentry.web.app",
    screenshots: [
      { thumbnail: "/portfolio/sentry/4. dashboard.png", caption: "Service dashboard" },
      { thumbnail: "/portfolio/sentry/5. log explorer.png", caption: "Log explorer" },
      { thumbnail: "/portfolio/sentry/6. issues.png", caption: "Recurring errors" },
      { thumbnail: "/portfolio/sentry/7. alerts.png", caption: "Alert rules" },
      { thumbnail: "/portfolio/sentry/8. reports.png", caption: "Service reports" },
    ],
    featuredDetails: {
      scale: "2M events · ~4.8K events/sec end to end · Earlier local load test",
      problem: "Error logs alone can’t tell teams how often requests succeed or whether slow responses are affecting users.",
      approach: "The dashboard compares request success rates and response times with 30-day service-level objectives (SLOs). It groups recurring errors separately.",
      impact: "Teams can see how much error budget remains, review incident timelines and investigate errors that keep coming back.",
      benchmarks: [
        { label: "Earlier build", result: "7,843 events/sec peak ingestion · 100% persisted" },
        { label: "Authenticated build", result: "998 events/sec at a 1,000/sec cap · 30,000/30,000 saved" },
        { label: "Crash recovery", result: "5,000/5,000 events recovered" },
      ],
    },
  },
  {
    id: "centro",
    preview: {
      image: "/portfolio/previews/centro.webp",
      summary: "I built an agency workspace that turns won deals into client projects and generates invoices from approved timesheets or milestones.",
      stack: "Laravel · PostgreSQL · Redis · Vue.js",
    },
    group: "showcase",
    title: "AD. Centro",
    demo: "#",
    subtitle: "Business operations workspace",
    description:
      "Agencies can manage leads, track hours against tasks and share deliverables and invoices through a client portal.",
    tech: ["Laravel", "PostgreSQL", "Vue.js", "Redis", "Tailwind CSS"],
    featuredDetails: {
      problem:
        "Agency teams had to copy client details from sales tools into project boards and reconcile time logs with invoices by hand.",
      approach:
        "When a deal closes, Centro creates the client record and project together. Task timers guard against duplicate starts, and role-based permissions limit access to each organization’s projects.",
      impact:
        "Managers can bill from approved hours or milestones. Clients can use a private link to approve work, request changes and download invoices without creating an account.",
    },
    screenshots: [
      { thumbnail: "/portfolio/centro/1. OperationsDashboard.png", caption: "Operations dashboard" },
      { thumbnail: "/portfolio/centro/2. AttendanceWidget.png", caption: "Attendance and shifts" },
      { thumbnail: "/portfolio/centro/3. ClientsAndCrmHub.png", caption: "Client management" },
      { thumbnail: "/portfolio/centro/4. ProjectKanbanBoard.png", caption: "Project board" },
      { thumbnail: "/portfolio/centro/5. InvoiceBuilderModal.png", caption: "Invoice management" },
      { thumbnail: "/portfolio/centro/6. ClientPortalProjectView.png", caption: "Client portal" },
    ],
  },
  {
    id: "ad-stage",
    screenshots: [{ thumbnail: "/portfolio/previews/stage-large.webp", caption: "Product homepage" }],
    preview: {
      image: "/portfolio/previews/stage.webp",
      summary: "I built a private event platform that limits RSVPs to each household’s reserved seats. Staff can scan QR passes for guests arriving separately or use an offline roster.",
      stack: "Laravel · Inertia.js · Vue.js · TypeScript",
    },
    group: "independent",
    title: "AD. Stage",
    subtitle: "Event management and invitations",
    description:
      "Event coordinators can publish invitations, collect household RSVPs, arrange seating and check guests in with QR passes.",
    tech: ["Laravel", "Inertia.js", "Vue.js", "TypeScript"],
    github: "https://github.com/adrelle-invent/stage",
    demo: "https://adrelle-stage-app.web.app/",
    featuredDetails: {
      problem: "A household may confirm only some of its reserved seats and arrive in separate groups.",
      approach: "Each household gets a private invitation link. Guests confirm who will attend, and planners assign confirmed guests to tables.",
      impact: "Staff can check in individual guests as they arrive and use an offline roster if the venue loses connectivity.",
    },
  },
  {
    id: "ad-sentinel",
    group: "prototype",
    title: "AD. Sentinel",
    subtitle: "AI-assisted decision support",
    description:
      "This flood response prototype helps emergency teams identify communities at risk and coordinate warnings, crews and equipment.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "Snowflake Cortex", "Celery", "Redis", "WebSockets", "MapLibre GL"],
    github: "https://github.com/adrelle-invent/sentinel",
    demo: "https://adrelle-sentinel.web.app",
    screenshots: [
      { thumbnail: "/portfolio/sentinel/1. app.png", caption: "Operations console" },
      { thumbnail: "/portfolio/sentinel/2. problem - solution.png", caption: "Risk indicators" },
      { thumbnail: "/portfolio/sentinel/3. flood incident walkthrough.png", caption: "Flood response walkthrough" },
      { thumbnail: "/portfolio/sentinel/4. architecture.png", caption: "System architecture" },
      { thumbnail: "/portfolio/sentinel/5. agent skills specifications.png", caption: "AI agent skills" },
    ],
    hackathon: [
      "Snowflake CoCo CLI Hackathon 2026",
      "Gen AI Academy APAC Edition",
    ],
    featuredDetails: {
      scale: "6-stage decision pipeline · AI orchestration · Tiered approvals",
      problem:
        "Responders need to combine weather reports, river readings and local population data before deciding where to act.",
      approach:
        "The system maps affected areas and uses AI to draft recommendations based on sensor readings and official response procedures.",
      impact:
        "Warnings go out automatically. Commanders review and approve resource deployments, and the audit timeline records each decision.",
    },
  },
  {
    id: "resilient-http-client",
    group: "tools",
    title: "Resilient HTTP Client",
    description:
      "An asynchronous Python HTTP client with retries, circuit breakers, fallbacks and a Redis-backed failure store.",
    tech: ["Python", "FastAPI", "AsyncIO", "Redis", "HTTPX"],
    github: "https://github.com/adrelle-invent/relay",
  },
  {
    id: "kape-calle",
    group: "showcase",
    title: "Kape Calle",
    description:
      "A responsive coffee shop storefront with product options, branch details and an ordering interface.",
    tech: ["React.js", "Tailwind CSS", "TypeScript", "Responsive UI"],
    screenshots: [
      { thumbnail: "/portfolio/kape-calle/2. hero.png", caption: "Homepage" },
      { thumbnail: "/portfolio/kape-calle/4.1. product-service catalog.png", caption: "Product catalog" },
      { thumbnail: "/portfolio/kape-calle/6. lead capture - direct order form.png", caption: "Order form" },
      { thumbnail: "/portfolio/kape-calle/7. location.png", caption: "Branch locations" },
    ],
  },
  {
    id: "observability",
    group: "tools",
    title: "Observability Stack",
    description:
      "A monitoring stack that connects logs, traces and metrics to investigate slow requests and rising error rates.",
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
