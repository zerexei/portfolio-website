export interface Screenshot {
  thumbnail: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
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
    architecture: string;
    challenges: string;
    solutions: string;
    impact: string;
  };
}

export const projects: Project[] = [
  // ─── Featured System Case Studies ───
  {
    id: "smicos",
    group: "professional",
    title: "Smicos",
    description:
      "I led the development of a multi-tenant customer engagement platform that connects 8+ CRM and social platforms in one real-time workspace.",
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
      problem:
        "Support teams needed to manage conversations and tickets across several channels without switching tools.",
      architecture:
        "Unified event gateway built with Laravel and Redis queues, using WebSockets for real-time bi-directional agent-to-customer communication.",
      challenges:
        "Repeated events and simultaneous booking requests could create conflicting updates.",
      solutions:
        "I used queued processing, organization-specific locks and database transactions to coordinate updates.",
      impact:
        "Supported 10K+ concurrent WebSocket connections, successfully processed 50K+ daily events, and reduced database query latency by ~40% through indexing optimization.",
    },
    website: "https://smicos.com",
    caseStudySlug: "solving-out-of-order-webhooks-smicos",
  },
  {
    id: "ad-publish",
    group: "independent",
    title: "AD. Publish",
    description:
      "I built a background job engine that saves progress so publishing tasks can resume after a worker crashes or an API hits its rate limit.",
    tech: ["Python", "FastAPI", "Redis", "PostgreSQL", "OpenTelemetry", "Grafana", "Traefik", "Docker"],
    github: "https://github.com/adrelle-invent/publish",
    demo: "https://adrelle-invent.github.io/publish",
    featuredDetails: {
      problem:
        "Worker crashes, queue redelivery, and downstream 429s cause silent data loss and duplicate posts in distributed publishing pipelines.",
      architecture:
        "FastAPI gateway → Redis Streams consumer groups → stateless workers with lease locks, SET NX idempotency, and PostgreSQL step checkpoints. Failed jobs route to isolated DLQs.",
      challenges:
        "Five failure modes each needing its own fix: SIGKILL mid-job, redelivery duplication, 429 cascades, partial pipeline crashes, and poison message blocks.",
      solutions:
        "Lease + XAUTOCLAIM recovery. Redis SET NX idempotency (24h TTL). PostgreSQL step checkpoints on retry. DLQ isolation with replay. Jittered backoff (1s → 125s) via ZSET.",
      impact:
        "The failure simulator demonstrates retries, recovery from interrupted work and isolation of failed jobs.",
    },
  },
  {
    id: "ad-sentry",
    group: "independent",
    title: "AD. Sentry",
    description:
      "I built a monitoring platform that groups recurring errors into incidents and generates reports without interrupting log collection.",
    tech: ["React.js", "Python", "FastAPI", "PostgreSQL", "Redis", "ReportLab", "Traefik", "Docker"],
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
      problem:
        "Logs scattered across services, threat severity is guesswork, and SLA reports are built manually after incidents instead of continuously.",
      architecture:
        "Decoupled ingestion gateway (FastAPI + Redis + PostgreSQL) feeds an out-of-band Audit Engine that scores threats and compiles PDF SLA reports via ReportLab.",
      challenges:
        "Group repeated log entries and generate reports without delaying incoming requests.",
      solutions:
        "Redis token-bucket backpressure. MD5 normalization deduplicates logs into issues. Calibrated risk formula (Impact × Likelihood + Log(Freq)) scores 0–10. PDFs compiled off-path.",
      impact:
        "The dashboard groups incidents by severity and generates PDF reports for review.",
    },
  },
  {
    id: "ad-sentinel",
    group: "prototype",
    title: "AD. Sentinel",
    description:
      "I prototyped an AI assistant that combines flood risk data with operating procedures and routes draft warnings to a human reviewer.",
    tech: ["Python", "FastAPI", "React.js", "Snowflake", "Celery", "Redis", "WebSockets"],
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
      problem:
        "Disaster commanders manually collate weather, sensor, and shelter data from separate systems before issuing warnings — delays that cost lives.",
      architecture:
        "Snowflake CoCo CLI agent with six skills (flood risk, population impact, alert generation, dispatch). FastAPI + Cortex LLM grounded by RAG over official SOPs. Celery + Redis + WebSockets.",
      challenges:
        "Grounding AI directives in real SOPs from scattered telemetry, enforcing hard alert thresholds, with mandatory human approval before any broadcast.",
      solutions:
        "The prototype retrieves relevant procedures, queues notification attempts and includes an operator approval step.",
      impact:
        "The walkthrough demonstrates a risk assessment, human review and an audit trail for a proposed warning.",
    },
  },

  // ─── Other Shipped Products & Repos ───
  {
    id: "centro",
    group: "showcase",
    title: "Centro Workspace",
    description:
      "A shared workspace for attendance, project tracking, billing and client access.",
    tech: ["Laravel", "PostgreSQL", "Vue.js", "Redis", "Stripe API", "Tailwind CSS"],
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
