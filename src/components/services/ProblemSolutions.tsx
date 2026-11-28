import React, { useState } from "react";
import { resumeData } from "../../data/resume";
import { SERVICES, ServiceItem } from "../../data/services";
import {
  Clock,
  RefreshCw,
  Zap,
  ShieldAlert,
  Key,
  Lock,
  DollarSign,
  Layers,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  GitBranch,
  Gauge,
  Flame,
  Activity,
  Sliders,
  LucideIcon,
} from "lucide-react";

interface ProblemDefinition {
  id: string;
  label: string;
  icon: LucideIcon;
  problemTitle: string;
  serviceSlug: string;
  painPoint: string;
  solutionHighlight: string;
  proofCase: string;
}

export const ProblemSolutions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const calendlyUrl = resumeData.calendly || "https://calendly.com/angeloarcillas64";

  const rawTabs: ProblemDefinition[] = [
    {
      id: "double-charges",
      label: "Double Charges & Lost Leads",
      icon: RefreshCw,
      problemTitle: "Stop Lost Sales & Duplicate Customer Charges",
      serviceSlug: "api-webhook-integration",
      painPoint:
        "When customers submit checkout forms twice, networks drop packets, or webhook notifications retry in the background, systems can double-charge credit cards or silently drop leads. This triggers angry chargebacks, refund disputes, and lost buyers.",
      solutionHighlight:
        "I build dynamic idempotency locks and request deduplication that verify repeat checkouts in milliseconds. Customers are guaranteed to be billed only once, and zero sales leads ever slip through the cracks.",
      proofCase:
        "Smicos System: Handled 50K+ daily sales events with zero duplicate charges and zero lost leads across unstable mobile networks.",
    },
    {
      id: "traffic-surges",
      label: "System Freezes & Outages",
      icon: Zap,
      problemTitle: "Keep Your App Online During High-Traffic Surges",
      serviceSlug: "feature-development",
      painPoint:
        "A sudden launch spike, newsletter blast, or brief third-party API blip can flood your servers. Unbounded queues hide the slowdown until servers run out of memory, freezing user dashboards and causing churn.",
      solutionHighlight:
        "I engineer fail-safe queue monitors, backpressure, and load shedding. During spikes, non-critical background work buffers safely while core user-facing requests stay snappy and responsive.",
      proofCase:
        "AD. Publish: Guaranteed 100% web responsiveness and sub-second page delivery through heavy traffic spikes and supplier outages.",
    },
    {
      id: "booking-collisions",
      label: "Coupon & Booking Leaks",
      icon: Lock,
      problemTitle: "Block Duplicate Coupon Claims & Booking Collisions",
      serviceSlug: "feature-development",
      painPoint:
        "When multiple users try to claim a limited coupon, appointment slot, or event ticket at the exact same millisecond, concurrent database queries overwrite each other, double-booking inventory and leaking margin.",
      solutionHighlight:
        "I build atomic database locks and transactional verification checks. Concurrent checkouts claiming the same seat or promo code are safely serialized, guaranteeing zero over-allocation.",
      proofCase:
        "Smicos System: Protected critical promo catalogs and ticket stock with 0 duplicate checkouts or resource collisions under heavy launch traffic.",
    },
    {
      id: "vendor-outages",
      label: "Third-Party API Downtime",
      icon: Flame,
      problemTitle: "Prevent External API Outages From Bringing Down Your Site",
      serviceSlug: "api-webhook-integration",
      painPoint:
        "When external services (like OpenAI, CRMs, or messaging APIs) slow down or crash, blind retry loops create a 'retry storm' that exhausts your server connections and drags your entire website down with it.",
      solutionHighlight:
        "I implement smart circuit breakers with exponential backoff and jitter. If an external vendor fails, your app fails fast gracefully, preserves server health, and recovers automatically when the vendor returns.",
      proofCase:
        "AD. Sentinel: Shielded core user workflows against third-party API outages with 90% error reduction and zero cascading downtime.",
    },
    {
      id: "dual-write-sync",
      label: "Stripe & Database Out-of-Sync",
      icon: DollarSign,
      problemTitle: "Keep Billing, Subscriptions & Databases in Perfect Sync",
      serviceSlug: "subscription-billing-setup",
      painPoint:
        "Writing to a local database and notifying Stripe, search indices, or email services without coordination causes state drift when crashes happen mid-step. Paying customers get locked out or canceled accounts keep free access.",
      solutionHighlight:
        "I architect transactional outbox patterns and resilient webhook listeners. Database commits and downstream events are unified atomically, so your billing status and customer access always match.",
      proofCase:
        "Billing Sync Engine: Secured subscription upgrades and cancellations for 10K+ users with 0 access delays or billing sync errors.",
    },
    {
      id: "stale-reads",
      label: "Stale Records & Replica Lag",
      icon: GitBranch,
      problemTitle: "Guarantee That Saved Changes Are Visible Immediately",
      serviceSlug: "software-reliability-audit",
      painPoint:
        "In modern multi-server or replicated setups, users update their profile or place an order, only to refresh and see old data because read replicas are still catching up. This confuses users and floods customer support.",
      solutionHighlight:
        "I implement session consistency ('read-your-own-writes') and storage fencing. Users always immediately see the changes they just saved, while write-fencing tokens prevent background workers from saving stale state.",
      proofCase:
        "Real-Time Chat & State Engine: Enforced strict single-writer ownership and instant read-after-write consistency across thousands of active user sessions.",
    },
    {
      id: "slow-spikes",
      label: "Random 5-Second Freezes",
      icon: Gauge,
      problemTitle: "Eliminate Hidden Tail Latency & Gray Failures",
      serviceSlug: "speed-page-load-fix",
      painPoint:
        "Average page loads might look acceptable, but 5–10% of users get hit by random 4–8 second freezes because an internal query is waiting on a slow dependency. Standard /health checks pass, masking real customer friction.",
      solutionHighlight:
        "I establish tiered graceful degradation, request deadlines, and deep telemetry. Non-essential widgets yield immediately if slow, ensuring paying users never wait on secondary services.",
      proofCase:
        "AD. Publish Optimization: Compressed 99th-percentile tail latency from 4.2s to 280ms, delivering instant responses for every user.",
    },
    {
      id: "zombie-work",
      label: "Wasted Server Resources",
      icon: Sliders,
      problemTitle: "Stop Servers From Processing Abandoned User Requests",
      serviceSlug: "bug-broken-feature-fix",
      painPoint:
        "When a user gets impatient and navigates away or refreshes the page, servers often continue doing heavy database and CPU processing for a caller who has already left, wasting server budget and slowing down active users.",
      solutionHighlight:
        "I configure end-to-end deadline propagation and cancellation context. When a client disconnects, downstream queries abort immediately, freeing up server capacity for active customers.",
      proofCase:
        "AD. Sentry: Reduced server CPU load by 35% and cut unnecessary database query volume by propagating request cancellations.",
    },
    {
      id: "database-bloat",
      label: "Slow Queries & High Bills",
      icon: ShieldAlert,
      problemTitle: "Speed Up App Loading Times & Cut Hosting Bills",
      serviceSlug: "software-reliability-audit",
      painPoint:
        "Unindexed tables, N+1 query loops, and unoptimized search queries bloat database CPU, slowing down every page in your app and driving monthly cloud hosting bills through the roof.",
      solutionHighlight:
        "I audit query execution plans, design composite database indices, and offload heavy aggregation to background workers. This slashes server bills and makes dashboards load in milliseconds.",
      proofCase:
        "AD. Sentry: Accelerated report compilation times, reduced server CPU load, and eliminated query timeout warnings.",
    },
    {
      id: "clock-drift",
      label: "Out-of-Order History & Logs",
      icon: Clock,
      problemTitle: "Fix Mixed-Up Timestamps & Overwritten Updates",
      serviceSlug: "feature-development",
      painPoint:
        "Relying on server wall-clocks across distributed servers causes clock drift. Later updates can appear earlier than older ones, causing Last-Write-Wins logic to overwrite newer customer edits with older ones.",
      solutionHighlight:
        "I implement causal ordering with monotonic sequence versioning. Every record update respects true causal order, preventing newer customer edits from ever being silently erased.",
      proofCase:
        "Smicos Distributed Logs: Guaranteed accurate audit trails and conflict-free version histories across multi-region server clusters.",
    },
    {
      id: "rate-limits",
      label: "AI & Vendor Rate Limits",
      icon: Key,
      problemTitle: "Prevent API Limits From Throttling Your Paying Users",
      serviceSlug: "api-webhook-integration",
      painPoint:
        "Sudden surges in usage can hit external API rate limits (OpenAI, Stripe, Twilio), instantly failing requests and showing users spinning loaders or broken error screens.",
      solutionHighlight:
        "I implement intelligent token-bucket rate limiters and outbound priority queues. Sudden spikes are buffered and dispatched smoothly within vendor limits without dropping user requests.",
      proofCase:
        "AD. Sentinel: Provided uninterrupted AI workflows and data sync pipelines under heavy usage spikes and strict vendor quotas.",
    },
    {
      id: "failover-storms",
      label: "Post-Outage Reconnect Floods",
      icon: Activity,
      problemTitle: "Ensure Smooth Recovery After Server or Database Failovers",
      serviceSlug: "website-app-care-plan",
      painPoint:
        "When a primary server crashes and fails over to a replica, hundreds of client apps and worker threads all reconnect at the exact same second with cold caches, triggering an immediate second crash.",
      solutionHighlight:
        "I engineer warm cache pre-seeding and staggered reconnection backoffs. Post-failover traffic ramps up progressively, keeping your infrastructure stable and avoiding recurring outages.",
      proofCase:
        "High-Availability Cluster: Maintained zero-downtime failovers with warm standby caches and gradual connection handshakes.",
    },
  ];

  // Dynamically resolve service title and starting price from authoritative SERVICES
  const tabs = rawTabs.map((tab) => {
    const matchedService: ServiceItem | undefined = SERVICES.find(
      (s) => s.slug === tab.serviceSlug
    );
    const serviceTitle = matchedService ? matchedService.title : "Custom Engineering";
    const servicePrice = matchedService
      ? `From $${matchedService.startingPrice.toLocaleString()}${matchedService.isRecurring ? "/mo" : ""}`
      : "From $500";

    return {
      ...tab,
      solvedByService: serviceTitle,
      servicePrice,
    };
  });

  const current = tabs[activeTab];
  const CurrentIcon = current.icon;

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Section Header */}
      <div className="space-y-3 max-w-2xl">
        <div className="text-primary font-mono text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
          <Layers size={14} /> Problem → Solution Architecture
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Real SaaS Problems Solved By Service
        </h2>
        <p className="text-neutral-foreground text-sm md:text-base leading-relaxed">
          Select an operational pain point below to see how targeted backend engineering resolves it.
        </p>
      </div>

      {/* Symmetrical Grid Tab Navigation (12 rich samples in a responsive grid) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 p-1.5 bg-card-nested border border-border rounded-xl">
        {tabs.map((tab, idx) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === idx;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-[11px] font-semibold transition-all duration-200 border text-left justify-start cursor-pointer ${
                isActive
                  ? "bg-card border-border text-foreground shadow-xs"
                  : "bg-transparent border-transparent text-neutral-foreground hover:text-foreground hover:bg-neutral"
              }`}
            >
              <TabIcon
                size={14}
                className={isActive ? "text-primary shrink-0" : "text-neutral-foreground shrink-0"}
              />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Card display */}
      <div className="card p-6 md:p-8 relative overflow-hidden min-h-90 flex flex-col justify-between">
        <div
          className="space-y-6 relative z-10 animate-fade-in flex-1 flex flex-col justify-between"
          key={activeTab}
        >
          <div className="space-y-6">
            {/* Header Row: Problem Title + Solved By Service (from services.ts) + Dynamic Starting Price */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="icon-box text-primary shrink-0">
                  <CurrentIcon size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground tracking-tight leading-snug">
                    {current.problemTitle}
                  </h3>
                  <span className="text-[11px] text-neutral-foreground font-mono">
                    Solves: <strong className="text-foreground font-semibold">{current.solvedByService}</strong>
                  </span>
                </div>
              </div>

              <span className="badge badge-mono self-start sm:self-auto">
                {current.servicePrice}
              </span>
            </div>

            {/* Grid Layout: Pain vs Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left: Operational Business Pain */}
              <div className="space-y-2 p-5 bg-rose-500/5 border border-rose-500/20 rounded-xl">
                <div className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-semibold flex items-center gap-1.5 leading-none">
                  <AlertTriangle size={12} /> Operational Pain
                </div>
                <p className="text-foreground/90 text-xs md:text-sm leading-relaxed">
                  {current.painPoint}
                </p>
              </div>

              {/* Right: How It's Solved */}
              <div className="space-y-2 p-5 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1.5 leading-none">
                  <CheckCircle2 size={12} /> Solution Strategy
                </div>
                <p className="text-foreground/90 text-xs md:text-sm leading-relaxed">
                  {current.solutionHighlight}
                </p>
              </div>
            </div>
          </div>

          {/* Footer: Proven Case Proof & Booking CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-card-nested border-t border-border rounded-b-2xl -mx-6 -mb-6 mt-6">
            <div className="space-y-1 flex-1">
              <span className="text-[9px] font-mono text-neutral-foreground uppercase tracking-widest block leading-none">
                Validated Case Proof
              </span>
              <p className="text-foreground/90 text-xs font-medium max-w-xl leading-normal">
                {current.proofCase}
              </p>
            </div>

            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary button-sm shrink-0 gap-1.5 cursor-pointer"
            >
              Book Solution <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
