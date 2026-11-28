export type ServiceTier = 'quick-fix' | 'connected-health' | 'full-build';
export type TemplateType = 'deep' | 'compact';

export interface ProcessStep {
  stepNumber: '01' | '02' | '03' | '04' | '05';
  title:
    | 'Audit & Scope Framing'
    | 'Architecture Blueprint'
    | 'Isolated Dev & Guardrails'
    | 'Testing & Validation'
    | 'Zero-Downtime Handover';
  description: string;
}

export interface WarningSign {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: number;
  title: string;
  tier: ServiceTier;
  tierLabel: string;
  turnaround: string;
  startingPrice: number;
  isRecurring?: boolean;
  featuredOnHome: boolean;
  templateType: TemplateType;
  idealFor: string;
  deliverables: [string, string, string, string];
  warningSigns?: WarningSign[];
  process: [ProcessStep, ProcessStep, ProcessStep, ProcessStep, ProcessStep];
  proofId?: string;
}

export const SERVICE_TIERS: { id: ServiceTier; label: string; subtitle: string }[] = [
  {
    id: 'quick-fix',
    label: 'Quick Fixes & Tune-Ups',
    subtitle: '2-5 Days · Fast, low-friction fixes for immediate headaches and visible wins.',
  },
  {
    id: 'connected-health',
    label: 'Connected Tools, Data & System Health',
    subtitle: '1-2 Weeks · Linking external services, cleaning up records, and hardening day-to-day operations.',
  },
  {
    id: 'full-build',
    label: 'Full Features, Portals & Smart Tools',
    subtitle: '2-4 Weeks · Complete, end-to-end user-facing features and products built from database to screen.',
  },
];

export const SERVICES: ServiceItem[] = [
  // =========================================================================
  // TIER 1: QUICK FIXES & TUNE-UPS (2-5 DAYS)
  // =========================================================================
  {
    id: 'speed-page-load-fix',
    slug: 'speed-page-load-fix',
    number: 1,
    title: 'Speed & Page Load Fix',
    tier: 'quick-fix',
    tierLabel: 'Quick Fixes & Tune-Ups',
    turnaround: '2-5 Days',
    startingPrice: 250,
    featuredOnHome: true,
    templateType: 'compact',
    idealFor: 'Slow pages, laggy forms, or heavy screens that drive users away.',
    deliverables: [
      'Faster page and API response times',
      'Trimmed heavy queries, assets, and page payloads',
      'Lightweight caching where it matters most',
      'Before-and-after speed comparison report',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Capture baseline load timings across target pages/endpoints and lock in the specific bottlenecks to fix.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Pinpoint N+1 queries, missing indexes, uncached reads, and oversized frontend bundles with a targeted fix plan.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Apply query/index optimizations, payload trimming, and safe cache invalidation rules on an isolated branch.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Benchmark response times and payload sizes against baseline while verifying zero broken functionality.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Deploy optimizations cleanly without interrupting live users and hand over a before-and-after speed report.',
      },
    ],
  },
  {
    id: 'webhook-form-reliability-fix',
    slug: 'webhook-form-reliability-fix',
    number: 2,
    title: 'Webhook & Form Reliability Fix',
    tier: 'quick-fix',
    tierLabel: 'Quick Fixes & Tune-Ups',
    turnaround: '2-5 Days',
    startingPrice: 250,
    featuredOnHome: true,
    templateType: 'compact',
    idealFor: 'Duplicate orders, missed form leads, or flaky webhook notifications.',
    deliverables: [
      'Duplicate-submission and retry-deduplication guards',
      'Payload validation and signature verification',
      'Clear error logs and failed-event visibility',
      'End-to-end retry and failure test verification',
    ],
    proofId: 'viber-webhook-dedup',
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Inspect failing webhook/form endpoints, sample payloads, and logs of duplicate or dropped submissions.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Map idempotency keys, signature checks, validation rules, and safe retry/error-logging paths.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Implement deduplication guards, strict payload validation, and structured failure logging safely.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Simulate double clicks, duplicate provider retries, and malformed payloads to confirm single-execution safety.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Roll out the hardened handlers live with monitoring notes so every submission is accounted for.',
      },
    ],
  },
  {
    id: 'website-launch-server-setup',
    slug: 'website-launch-server-setup',
    number: 3,
    title: 'Website Launch & Server Setup',
    tier: 'quick-fix',
    tierLabel: 'Quick Fixes & Tune-Ups',
    turnaround: '2-5 Days',
    startingPrice: 250,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Moving a site or web app onto a live server cleanly without deployment anxiety.',
    deliverables: [
      'Containerized or clean production server setup',
      'HTTPS/SSL configuration and automated backups',
      'Repeatable, low-risk update/deploy workflow',
      'Short plain-English owner and recovery guide',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Confirm hosting provider, domain DNS, environment secrets, and application runtime dependencies.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Design the container/server layout, reverse proxy, SSL termination, backup schedule, and deploy steps.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Provision the server, isolate secrets, configure automated database/file backups, and build the deploy script.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Verify HTTPS routing, test a full deploy cycle, and run a backup restore sanity check before cutover.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Switch live traffic smoothly and deliver a plain-English owner guide for updates and recovery.',
      },
    ],
  },
  {
    id: 'frontend-ui-design-system-polish',
    slug: 'frontend-ui-design-system-polish',
    number: 4,
    title: 'Frontend UI & Design System Polish',
    tier: 'quick-fix',
    tierLabel: 'Quick Fixes & Tune-Ups',
    turnaround: '2-5 Days',
    startingPrice: 300,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Cluttered screens, inconsistent styling, or layouts that break on mobile.',
    deliverables: [
      'Cleaner visual hierarchy, spacing, and mobile responsiveness',
      'Clear loading, empty, and error states across key screens',
      'Reusable UI components and consistent styling tokens',
      'Cross-device visual walkthrough before handoff',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Review target screens across desktop and mobile to catalog layout breaks, inconsistent styles, and missing states.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Define shared spacing, typography, color tokens, and reusable component patterns to unify the interface.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Refactor layouts and build clean loading, empty, and error states without breaking existing bindings.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Check every updated screen across mobile, tablet, and desktop viewports plus interactive edge states.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Merge polished components into production with a quick visual walkthrough and component usage notes.',
      },
    ],
  },
  {
    id: 'bug-broken-feature-fix',
    slug: 'bug-broken-feature-fix',
    number: 5,
    title: 'Bug & Broken Feature Fix',
    tier: 'quick-fix',
    tierLabel: 'Quick Fixes & Tune-Ups',
    turnaround: '2-5 Days',
    startingPrice: 150,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Specific errors, broken buttons, or flows that fail under real user clicks.',
    deliverables: [
      'Root-cause isolation and clean code patch',
      'Protection against adjacent edge cases',
      'Verification across normal and error paths',
      'Plain-English summary of what broke and how it was fixed',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Capture exact reproduction steps, error logs, and expected behavior to bound the fix cleanly.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Reproduce the failure locally and trace the root cause across UI, API, and database state.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Apply a clean patch on an isolated branch and add defensive checks around adjacent edge cases.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Verify the fix across happy paths, invalid inputs, and regression scenarios.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Deploy the patch safely and provide a concise summary of what failed and how it is now guarded.',
      },
    ],
  },
  {
    id: 'landing-page-build',
    slug: 'landing-page-build',
    number: 6,
    title: 'Landing Page Build',
    tier: 'quick-fix',
    tierLabel: 'Quick Fixes & Tune-Ups',
    turnaround: '2-5 Days',
    startingPrice: 350,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Product launches, waitlists, campaigns, or single-offer service pages.',
    deliverables: [
      'Conversion-focused page sections and clear call-to-action flow',
      'Working lead-capture or inquiry form with validation',
      'Fast, mobile-first layout with basic SEO/meta tags',
      'Live deployment and editable content setup',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Align on target audience, core offer, copy/visual assets, and lead-capture destination.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Structure section hierarchy, mobile-first layout, CTA flow, and form submission handling.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Build responsive page sections, validated inquiry/waitlist forms, and anti-spam protections.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Test form delivery, mobile responsiveness, page speed, and meta/social preview tags.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Publish the page live with SSL and hand over clean source code and content-editing instructions.',
      },
    ],
  },
  {
    id: 'unfinished-project-handover',
    slug: 'unfinished-project-handover',
    number: 7,
    title: 'Unfinished Project Handover',
    tier: 'quick-fix',
    tierLabel: 'Quick Fixes & Tune-Ups',
    turnaround: '2-5 Days',
    startingPrice: 400,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Half-built apps, stalled prototypes, or repos left behind by a previous developer.',
    deliverables: [
      'Full inspection of existing codebase, setup, and missing pieces',
      'Fixes for startup, build, or environment blockers',
      'Working core user flow running cleanly',
      'Clear "Current State & Prioritized Next Steps" roadmap',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Inventory repositories, environment configs, incomplete features, and immediate launch blockers.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Map what already works versus broken dependencies and sequence the fastest path to a runnable app.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Fix build/runtime blockers, restore broken configurations, and stabilize the primary user flow.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Verify clean local/staging startup and walk through the core end-to-end flow without crashes.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Deliver a working build alongside a plain-English status report and prioritized roadmap for completion.',
      },
    ],
  },

  // =========================================================================
  // TIER 2: CONNECTED TOOLS, DATA & SYSTEM HEALTH (1-2 WEEKS)
  // =========================================================================
  {
    id: 'api-webhook-integration',
    slug: 'api-webhook-integration',
    number: 8,
    title: 'API & Webhook Integration',
    tier: 'connected-health',
    tierLabel: 'Connected Tools, Data & System Health',
    turnaround: '1-2 Weeks',
    startingPrice: 650,
    featuredOnHome: true,
    templateType: 'deep',
    idealFor: 'Connecting CRMs, messaging platforms, or external services reliably.',
    deliverables: [
      'Clean two-way sync or event-driven integration',
      'Automatic retries, backoff, and rate-limit protection',
      'Clear status logs for sent, received, and failed events',
      'Setup notes and payload reference guide',
    ],
    warningSigns: [
      {
        title: 'Silent Sync Drops',
        description: 'Records fail to reach your CRM or messaging tool whenever a third-party API hiccups or times out.',
      },
      {
        title: 'Duplicate Records on Retry',
        description: 'External webhook retries trigger repeated actions because incoming events are not deduplicated.',
      },
      {
        title: 'Rate-Limit Failures',
        description: 'Bulk updates crash or get blocked by third-party API rate caps during busy periods.',
      },
      {
        title: 'Zero Visibility Into Errors',
        description: 'You only discover an integration broke days later when customers or staff report missing data.',
      },
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Review third-party API docs, auth credentials, payload fields, and expected sync directions.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Design event mapping, idempotency keys, exponential backoff retries, and rate-limit controls.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Build the integration against sandbox endpoints with strict validation and structured event logs.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Test live-like payloads, simulated API timeouts, rate limits, and duplicate webhook replays.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Cut over to production credentials safely and hand over status logs and payload documentation.',
      },
    ],
  },
  {
    id: 'subscription-billing-setup',
    slug: 'subscription-billing-setup',
    number: 9,
    title: 'Subscription & Billing Setup',
    tier: 'connected-health',
    tierLabel: 'Connected Tools, Data & System Health',
    turnaround: '1-2 Weeks',
    startingPrice: 900,
    featuredOnHome: false,
    templateType: 'deep',
    idealFor: 'SaaS apps adding recurring plans, usage tiers/add-ons, or plan-based feature access.',
    deliverables: [
      'Checkout, plan-tier, and billing webhook synchronization',
      'Automatic user access and usage-quota updates',
      'Graceful handling for failed payments, upgrades, and cancellations',
      'Test-mode verification across the full billing lifecycle',
    ],
    warningSigns: [
      {
        title: 'Access Out of Sync With Payment',
        description: 'Users stay locked out after paying—or keep premium features long after a subscription cancels.',
      },
      {
        title: 'Fragile Tier & Add-On Limits',
        description: 'Usage caps and plan upgrades rely on manual checks or break when billing webhooks arrive out of order.',
      },
      {
        title: 'Double-Processed Checkout Events',
        description: 'Provider retries grant duplicate credits or apply plan changes multiple times.',
      },
      {
        title: 'Harsh Failed-Payment Lockouts',
        description: 'A single card renewal hiccup immediately breaks user workflows without grace states or clear prompts.',
      },
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Define subscription tiers, usage limits/add-ons, grace-period rules, and billing provider setup.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Map checkout sessions, subscription lifecycle webhooks, and local plan/quota state transitions.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Implement idempotent webhook handlers, checkout flows, and plan-gated access enforcement.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Run full sandbox lifecycle tests covering new signups, upgrades, add-ons, cancellations, and failed renewals.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Activate live billing safely and deliver a clear operational guide for managing plans and billing logs.',
      },
    ],
  },
  {
    id: 'software-reliability-audit',
    slug: 'software-reliability-audit',
    number: 10,
    title: 'Software Reliability Audit',
    tier: 'connected-health',
    tierLabel: 'Connected Tools, Data & System Health',
    turnaround: '1-2 Weeks',
    startingPrice: 750,
    featuredOnHome: true,
    templateType: 'deep',
    idealFor: 'Teams preparing for growth or worried about silent outages, bottlenecks, or access gaps.',
    deliverables: [
      'Inspection of data flows, queues, database constraints, and dependencies',
      'Review of role/workspace boundaries, rate limits, and secret handling',
      'Risk-ranked failure map (high impact vs. quick wins)',
      'Prioritized action roadmap with live walkthrough',
    ],
    warningSigns: [
      {
        title: 'Duplicate or Lost Background Jobs',
        description: 'Webhooks fire twice, notifications double-send, or queue workers silently stall under load.',
      },
      {
        title: 'Slowdowns Under Concurrent Traffic',
        description: 'Pages, bookings, or exports lag and lock up when multiple users act at the same time.',
      },
      {
        title: 'Data Getting Out of Sync',
        description: 'Records overwrite one another or miss database constraints during simultaneous updates.',
      },
      {
        title: 'Loose Role & Workspace Boundaries',
        description: 'Endpoints lack strict tenant isolation, permission checks, or basic rate-limiting guardrails.',
      },
    ],
    proofId: 'multi-tenant-booking-isolation',
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Gather architecture context, repository/config access, critical user flows, and primary growth risks.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Trace end-to-end data flows, background workers, DB indexes/locks, and role/tenant boundaries.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Reproduce failure modes safely in non-production environments and validate exact remediation patterns.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Score every finding by outage likelihood, data-corruption risk, and implementation effort.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Deliver the written risk map, prioritized fix roadmap, and a live walkthrough with your team.',
      },
    ],
  },
  {
    id: 'data-cleanup-structure-import-export',
    slug: 'data-cleanup-structure-import-export',
    number: 11,
    title: 'Data Cleanup, Structure & Import/Export',
    tier: 'connected-health',
    tierLabel: 'Connected Tools, Data & System Health',
    turnaround: '1-2 Weeks',
    startingPrice: 600,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Messy records, slow lookups, or safely moving spreadsheet/legacy data in or out of an app.',
    deliverables: [
      'Cleaner relational structure, indexes, and data-integrity rules',
      'Faster queries for slow lists and reports',
      'Validated CSV/data importer or exporter with row-level error feedback',
      'Safe, verified data migration with rollback backup',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Inspect existing tables, sample spreadsheets/exports, duplicate patterns, and slow query paths.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Design normalized schema rules, foreign-key/unique constraints, indexes, and row-validation logic.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Build cleanup scripts and validated import/export pipelines with clear row-level error reporting.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Run dry-run migrations on staging data and verify record counts, constraints, and query speedups.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Take a verified backup, run the live migration/import tools, and hand over clean data rules.',
      },
    ],
  },
  {
    id: 'tool-platform-migration',
    slug: 'tool-platform-migration',
    number: 12,
    title: 'Tool & Platform Migration',
    tier: 'connected-health',
    tierLabel: 'Connected Tools, Data & System Health',
    turnaround: '1-2 Weeks',
    startingPrice: 800,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Moving data, forms, or operational workflows from one platform to another without losing records.',
    deliverables: [
      'Complete field and workflow mapping between old and new tools',
      'Dry-run transfer and side-by-side record verification',
      'Low-disruption cutover plan and execution',
      'Post-migration check and wrap-up checklist',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Inventory records, forms, automations, and active dependencies in your current platform.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Map field schemas, status states, and workflow equivalents in the target platform with rollback rules.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Build automated transfer scripts and recreate workflows without disturbing your live legacy tool.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Execute a full dry-run transfer and verify record totals, attachments, and workflow triggers side-by-side.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Perform the scheduled cutover, verify post-switch operations, and deliver a clean wrap-up checklist.',
      },
    ],
  },
  {
    id: 'observability-monitoring-setup',
    slug: 'observability-monitoring-setup',
    number: 13,
    title: 'Observability & Monitoring Setup',
    tier: 'connected-health',
    tierLabel: 'Connected Tools, Data & System Health',
    turnaround: '1-2 Weeks',
    startingPrice: 500,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Teams flying blind when production slows down, throws errors, or drops background jobs.',
    deliverables: [
      'Structured logs, metrics, and health dashboards (LGTM or lightweight stack)',
      'Visibility into slow endpoints, queue backlogs, and error spikes',
      'Actionable alert rules for critical failures',
      'Quick incident-triage runbook for your team',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Identify critical services, background queues, failure blind spots, and preferred alert channels.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Select the right telemetry setup (LGTM stack or lightweight equivalent) and define key health metrics.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Instrument structured logs, metrics, and dashboards with low overhead and safe retention limits.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Simulate latency spikes and job errors to confirm dashboards update and alerts reach the right channel.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Enable live telemetry without disrupting app traffic and hand over a quick incident-triage runbook.',
      },
    ],
  },
  {
    id: 'website-app-care-plan',
    slug: 'website-app-care-plan',
    number: 14,
    title: 'Website & App Care Plan',
    tier: 'connected-health',
    tierLabel: 'Connected Tools, Data & System Health',
    turnaround: 'Monthly Retainer',
    startingPrice: 300,
    isRecurring: true,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Ongoing technical upkeep, security patches, and small improvements without hiring full-time.',
    deliverables: [
      'Scheduled dependency, framework, and server updates',
      'Regular backup verification, speed checks, and log reviews',
      'Monthly bank of hours for bug fixes and minor enhancements',
      'Concise monthly health report and next-month priorities',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Establish baseline health across dependencies, backups, error logs, and monthly improvement goals.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Set a recurring maintenance cadence, safe staging-first update policy, and clear SLA response rules.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Apply package updates, patches, and small feature requests in isolated branches before production.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Verify core user flows, backup integrity, and error logs after every scheduled maintenance window.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Roll updates out seamlessly and deliver a monthly health summary with next-cycle recommendations.',
      },
    ],
  },

  // =========================================================================
  // TIER 3: FULL FEATURES, PORTALS & SMART TOOLS (2-4 WEEKS)
  // =========================================================================
  {
    id: 'feature-development',
    slug: 'feature-development',
    number: 15,
    title: 'Feature Development',
    tier: 'full-build',
    tierLabel: 'Full Features, Portals & Smart Tools',
    turnaround: '2-4 Weeks',
    startingPrice: 1500,
    featuredOnHome: true,
    templateType: 'deep',
    idealFor: 'Shipping a complete product feature or building reliable API backends for web and mobile apps.',
    deliverables: [
      'End-to-end feature build across database, backend logic, APIs, and UI',
      'Role/workspace permissions and busy-click/race-condition safety',
      'Background job processing for heavy or async actions',
      'Working staging demo and clean production merge',
    ],
    warningSigns: [
      {
        title: 'Frontend/Backend Handoff Bottlenecks',
        description: 'Features stall for weeks because database, API, and UI work are split across disconnected contributors.',
      },
      {
        title: 'Double-Click & Race Condition Bugs',
        description: 'Bookings, approvals, or balance updates break when two users submit at the exact same moment.',
      },
      {
        title: 'Slow Requests Blocking Users',
        description: 'Heavy exports, notifications, or third-party calls run inside the page request and time out.',
      },
      {
        title: 'Leaky Permissions Across Roles',
        description: 'New endpoints lack consistent workspace isolation or role checks across web and mobile clients.',
      },
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Lock down user stories, role permissions, API/mobile contracts, edge cases, and acceptance criteria.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Design relational schema changes, atomic state transitions, async worker queues, and UI flows.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Build backend APIs, concurrency guards, and frontend screens in clean, reviewable milestones.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Test concurrent clicks, role boundaries, API error states, and end-to-end flows on staging.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Run safe migrations, merge cleanly to production, and deliver a working demo and API/feature notes.',
      },
    ],
  },
  {
    id: 'mvp-build',
    slug: 'mvp-build',
    number: 16,
    title: 'MVP Build',
    tier: 'full-build',
    tierLabel: 'Full Features, Portals & Smart Tools',
    turnaround: '2-4 Weeks',
    startingPrice: 2500,
    featuredOnHome: true,
    templateType: 'deep',
    idealFor: 'Turning a focused business idea into a working v1 ready for real users.',
    deliverables: [
      'User authentication, roles, and core product workflows',
      'Clean, responsive web interface built on maintainable code',
      'Production deployment with SSL and automated backups',
      'Full repository ownership and handoff documentation',
    ],
    warningSigns: [
      {
        title: 'Bloated Scopes That Never Launch',
        description: 'Months pass building nice-to-have settings while the single core workflow still is not live.',
      },
      {
        title: 'Fragile No-Code Prototypes Hitting Walls',
        description: 'Early duct-taped tools cannot handle custom permissions, complex workflows, or real customer growth.',
      },
      {
        title: 'Throwaway Codebases',
        description: 'Rushed prototypes built without clean structure have to be rewritten from scratch right after launch.',
      },
      {
        title: 'No Production Hosting or Backups',
        description: 'The app works on a laptop but lacks SSL, automated backups, or a safe way to ship updates.',
      },
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Distill your idea into a tight, shippable v1 scope focused on the primary user journey.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Map auth/roles, core data models, screen flows, and production hosting architecture.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Develop core workflows, responsive UI, and clean modular backend services with weekly demos.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Validate full user onboarding, role permissions, edge cases, and mobile responsiveness on staging.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Launch live with SSL and automated backups, transferring full repo ownership and owner docs.',
      },
    ],
  },
  {
    id: 'internal-tools-dashboards-automation',
    slug: 'internal-tools-dashboards-automation',
    number: 17,
    title: 'Internal Tools, Dashboards & Workflow Automation',
    tier: 'full-build',
    tierLabel: 'Full Features, Portals & Smart Tools',
    turnaround: '2-4 Weeks',
    startingPrice: 1800,
    featuredOnHome: false,
    templateType: 'deep',
    idealFor: 'Replacing manual spreadsheets and repetitive handoffs with custom team or client portals.',
    deliverables: [
      'Role-based admin, staff, or client portal with search, filters, and status views',
      'Automated multi-step approval or operational workflows',
      'Clear failure handling and audit trail for key actions',
      'Team walkthrough and practical usage guide',
    ],
    warningSigns: [
      {
        title: 'Operations Stuck in Spreadsheets',
        description: 'Staff copy-paste rows between sheets and chat threads, causing missed requests and version confusion.',
      },
      {
        title: 'Endless Client Status Emails',
        description: 'Customers constantly message your team for updates because they have no self-service portal.',
      },
      {
        title: 'No Accountability Trail',
        description: 'Nobody can tell who approved, edited, or stalled an operational step when something goes wrong.',
      },
      {
        title: 'Repetitive Manual Handoffs',
        description: 'Routine approvals, notifications, and status updates eat hours of staff time every week.',
      },
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Map staff/client roles, manual spreadsheet steps, approval rules, and key reporting views.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Design role permissions, workflow state machines, audit logs, and searchable dashboard views.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Build the portal UI, automated workflow triggers, and retry/error guards in iterative milestones.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Run real team scenarios across admin, staff, and client roles to verify approvals and edge cases.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Launch the portal smoothly, lead a live team walkthrough, and deliver a practical usage guide.',
      },
    ],
  },
  {
    id: 'legacy-code-rescue',
    slug: 'legacy-code-rescue',
    number: 18,
    title: 'Legacy Code Rescue',
    tier: 'full-build',
    tierLabel: 'Full Features, Portals & Smart Tools',
    turnaround: '2-4 Weeks',
    startingPrice: 1800,
    featuredOnHome: false,
    templateType: 'deep',
    idealFor: 'Older production apps weighed down by fragile patches and risky deployments.',
    deliverables: [
      'Isolation and cleanup of high-risk, tangled code paths',
      'Guardrails around critical workflows to prevent regressions',
      'Safer, cleaner structure so future updates ship faster',
      'Before-and-after stability notes and maintenance guidelines',
    ],
    warningSigns: [
      {
        title: 'Every Small Change Breaks Something Else',
        description: 'Tangled files and hidden side effects turn routine feature edits into production fires.',
      },
      {
        title: 'Fear of Deploying on Fridays',
        description: 'Releases require manual prayer because critical workflows lack guardrails or automated checks.',
      },
      {
        title: 'Undocumented Business Rules',
        description: 'Core pricing, booking, or permission logic is buried inside giant functions nobody wants to touch.',
      },
      {
        title: 'Slow Developer Onboarding',
        description: 'New engineers spend weeks deciphering brittle workarounds before shipping a single safe fix.',
      },
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Identify the highest-risk modules, recent incident hotspots, and critical revenue/user workflows.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Map seams to decouple fragile logic incrementally without forcing a risky full rewrite.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Refactor tangled modules behind clear boundaries and add safety checks around critical paths.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Verify existing behavior remains intact while confirming cleaned modules handle edge cases safely.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Roll out changes incrementally to production and hand over clear maintenance guidelines.',
      },
    ],
  },
  {
    id: 'business-website',
    slug: 'business-website',
    number: 19,
    title: 'Business Website',
    tier: 'full-build',
    tierLabel: 'Full Features, Portals & Smart Tools',
    turnaround: '2-4 Weeks',
    startingPrice: 900,
    featuredOnHome: false,
    templateType: 'compact',
    idealFor: 'Service brands, local businesses, or shops needing a fast, credible web presence.',
    deliverables: [
      'Core pages (Home, Services/Catalog, About, Contact/Inquiry)',
      'Mobile-ready layout and clear customer inquiry or booking flow',
      'Basic on-page SEO, speed optimization, and analytics setup',
      'Live launch and simple owner handoff guide',
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Clarify brand positioning, page structure, service/catalog items, and customer inquiry goals.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Plan clean navigation, mobile-first page layouts, inquiry/booking flows, and SEO structure.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Build fast, responsive pages with validated inquiry forms and clean asset optimization.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Test forms, mobile layouts, page speed, and search metadata across major browsers and devices.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Connect domain and SSL, launch live, and hand over a simple guide for updating content.',
      },
    ],
  },
  {
    id: 'ai-search-workflows',
    slug: 'ai-search-workflows',
    number: 20,
    title: 'AI & Search Workflows',
    tier: 'full-build',
    tierLabel: 'Full Features, Portals & Smart Tools',
    turnaround: '2-4 Weeks',
    startingPrice: 1200,
    featuredOnHome: false,
    templateType: 'deep',
    idealFor: 'Letting users search internal docs/knowledge bases or automating routine text triage.',
    deliverables: [
      'Document/content ingestion and semantic or hybrid search setup',
      'Practical assistant, Q&A, or automated triage workflow',
      'Clean UI integration with sensible fallback handling',
      'Testing across real queries and edge cases',
    ],
    warningSigns: [
      {
        title: 'Keyword Search Misses Real Answers',
        description: 'Users cannot find policies, docs, or records unless they type the exact phrasing stored in your database.',
      },
      {
        title: 'Manual Ticket & Inquiry Triage',
        description: 'Staff spend hours reading, categorizing, and routing incoming messages that could be triaged automatically.',
      },
      {
        title: 'Unreliable AI Hallucinations',
        description: 'Basic prompt wrappers invent answers instead of grounding responses in your actual documents.',
      },
      {
        title: 'No Fallback When Confidence Is Low',
        description: 'Users hit dead ends or bad outputs when a query falls outside your indexed knowledge base.',
      },
    ],
    process: [
      {
        stepNumber: '01',
        title: 'Audit & Scope Framing',
        description: 'Define knowledge sources, target search or triage tasks, accuracy expectations, and fallback rules.',
      },
      {
        stepNumber: '02',
        title: 'Architecture Blueprint',
        description: 'Design document chunking, vector/hybrid indexing, grounded retrieval prompts, and UI integration.',
      },
      {
        stepNumber: '03',
        title: 'Isolated Dev & Guardrails',
        description: 'Build the ingestion pipeline, grounded search/triage endpoint, and safe low-confidence fallbacks.',
      },
      {
        stepNumber: '04',
        title: 'Testing & Validation',
        description: 'Evaluate real user queries, out-of-scope questions, and latency across staging data.',
      },
      {
        stepNumber: '05',
        title: 'Zero-Downtime Handover',
        description: 'Deploy the workflow cleanly into your app with tuning notes and source-refresh instructions.',
      },
    ],
  },
];