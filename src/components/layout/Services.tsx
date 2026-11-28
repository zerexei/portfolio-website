import React, { useState } from "react";
import {
  ArrowRight,
  DollarSign,
  Calculator,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { resumeData } from "../../data/resume";
import { SERVICES, ServiceItem } from "../../data/services";
import { ServiceDrawer } from "../services/ServiceDrawer";
import routes from "../../routes";

export const Services: React.FC = () => {
  const calendlyUrl =
    resumeData.calendly || "https://calendly.com/angeloarcillas64";

  // Filter 6 featured offerings across the 3 tiers
  const featuredServices = SERVICES.filter((s) => s.featuredOnHome);
  const [activeDrawerService, setActiveDrawerService] = useState<ServiceItem | null>(null);

  // Estimator State: Select any service from SERVICES
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string>("feature-development");
  const [addLocks, setAddLocks] = useState<boolean>(false);
  const [addCicd, setAddCicd] = useState<boolean>(false);
  const [addTesting, setAddTesting] = useState<boolean>(false);

  // Find the selected service from authoritative SERVICES
  const currentEstimatorService =
    SERVICES.find((s) => s.slug === selectedServiceSlug) || SERVICES[0];

  const calculateEstimate = () => {
    let total = currentEstimatorService.startingPrice;
    if (addLocks) total += 350;
    if (addCicd) total += 300;
    if (addTesting) total += 400;
    return total;
  };

  return (
    <div className="py-20 space-y-16 animate-slide-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-border">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-primary-tint border border-primary-border text-primary">
            <Layers size={13} /> Engineering Scopes
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Featured Solutions & Scopes
          </h2>
          <p className="text-neutral-foreground text-base leading-relaxed">
            Standardized, milestone-based services designed to eliminate production bottlenecks, stabilize database transactions, and build reliable backend features.
          </p>
        </div>

        <Link
          to={routes.services.path}
          className="button button-outline text-xs gap-1.5 shrink-0 self-start md:self-end"
        >
          View All 20 Scoped Services <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Services Grid (6 Featured Offerings from services.ts) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredServices.map((service) => (
          <div
            key={service.id}
            className="card p-6 flex flex-col justify-between space-y-6 relative group transition-all duration-300 hover:border-primary/40"
          >
            <div className="space-y-4">
              {/* Header: Turnaround & Price */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="badge badge-mono text-[10px] py-0.5 px-2">
                    {service.turnaround}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-primary">
                  From ${service.startingPrice.toLocaleString()}
                  {service.isRecurring ? "/mo" : ""}
                </span>
              </div>

              {/* Title & Ideal For */}
              <div className="space-y-1.5">
                <h3 className="font-bold text-base text-foreground tracking-tight group-hover:text-primary transition-colors leading-snug">
                  {service.title}
                </h3>
                <p className="text-neutral-foreground text-xs leading-relaxed min-h-[34px]">
                  {service.idealFor}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="space-y-2 pt-2 border-t border-border">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-foreground font-semibold block mb-1">
                  Key Deliverables
                </span>
                <ul className="space-y-1.5">
                  {service.deliverables.slice(0, 4).map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-foreground leading-snug">
                      <CheckCircle2 size={13} className="text-primary shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Row: Actions */}
            <div className="pt-4 border-t border-border flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActiveDrawerService(service)}
                className="text-xs font-semibold text-neutral-foreground hover:text-primary flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-primary"
              >
                Inspect Spec <ChevronRight size={13} />
              </button>
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary text-xs py-1.5 px-3 gap-1 shrink-0"
              >
                Book Scope <ArrowRight size={13} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Pricing Estimator (Directly wired to SERVICES data) */}
      <div className="pt-12 space-y-8 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="icon-box text-primary shrink-0">
            <Calculator size={20} />
          </div>
          <div>
            <h3 className="font-bold text-foreground tracking-tight text-lg">
              Project Cost Estimator
            </h3>
            <p className="text-xs text-neutral-foreground">
              Select a core engineering package and optional reliability guardrails to calculate an instant preliminary budget.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            {/* Core Service Package Selector */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-neutral-foreground font-semibold flex items-center justify-between">
                <span>Select Target Service Package</span>
                <span className="text-primary font-mono text-[11px] font-normal">
                  {currentEstimatorService.tierLabel}
                </span>
              </label>

              {/* Dynamic Select Dropdown / Quick Picker */}
              <div className="relative">
                <select
                  value={selectedServiceSlug}
                  onChange={(e) => setSelectedServiceSlug(e.target.value)}
                  className="w-full bg-card border border-border rounded-lg p-3 text-sm font-semibold text-foreground focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer appearance-none"
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title} — From ${s.startingPrice.toLocaleString()}{s.isRecurring ? "/mo" : ""} ({s.turnaround})
                    </option>
                  ))}
                </select>
                <ChevronRight
                  size={16}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rotate-90 text-neutral-foreground pointer-events-none"
                />
              </div>

              {/* Quick shortcut pills for top popular categories */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  { slug: "feature-development", label: "Feature Dev" },
                  { slug: "api-webhook-integration", label: "API & Webhook" },
                  { slug: "software-reliability-audit", label: "Reliability Audit" },
                ].map((s) => {
                  const item = SERVICES.find((svc) => svc.slug === s.slug);
                  const isSelected = selectedServiceSlug === s.slug;
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => setSelectedServiceSlug(s.slug)}
                      className={`px-2.5 py-2 rounded-lg border text-xs font-semibold transition-all duration-200 text-center flex flex-col items-center gap-0.5 cursor-pointer ${
                        isSelected
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-card text-neutral-foreground hover:border-neutral hover:text-foreground"
                      }`}
                    >
                      <span className="truncate w-full">{s.label}</span>
                      <span className="text-[10px] opacity-75 font-mono">
                        ${item?.startingPrice.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guardrails & Add-on Specifications */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-neutral-foreground font-semibold">
                Optional Reliability Guardrails & Add-ons
              </label>
              <div className="space-y-2">
                {[
                  {
                    id: "locks",
                    label: "Idempotency Locks & Repeat Checkout Prevention",
                    desc: "Eliminates duplicate charges, inventory leaks, and webhook race conditions.",
                    price: 350,
                    checked: addLocks,
                    set: setAddLocks,
                  },
                  {
                    id: "cicd",
                    label: "Zero-Downtime Automated CI/CD & Deploy Guardrails",
                    desc: "GitHub Actions matrix testing, environment rollback, and health checks.",
                    price: 300,
                    checked: addCicd,
                    set: setAddCicd,
                  },
                  {
                    id: "testing",
                    label: "Comprehensive Automated Regression & E2E Test Suite",
                    desc: "Vitest/Playwright test suites covering critical checkout & auth flows.",
                    price: 400,
                    checked: addTesting,
                    set: setAddTesting,
                  },
                ].map((item) => (
                  <label
                    key={item.id}
                    className={`flex items-start justify-between gap-4 p-3.5 rounded-lg border text-xs cursor-pointer transition-all duration-200 ${
                      item.checked
                        ? "border-primary/40 bg-primary/5 text-foreground"
                        : "border-border bg-card text-neutral-foreground hover:border-neutral hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={(e) => item.set(e.target.checked)}
                        className="form-checkbox accent-primary h-4 w-4 rounded shrink-0 cursor-pointer mt-0.5"
                      />
                      <div className="space-y-0.5">
                        <span className="font-semibold block text-left text-foreground">
                          {item.label}
                        </span>
                        <span className="text-[11px] text-neutral-foreground block text-left">
                          {item.desc}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-md shrink-0 transition-colors ${
                        item.checked
                          ? "text-primary bg-primary-tint border border-primary-border"
                          : "text-neutral-foreground bg-neutral border border-border"
                      }`}
                    >
                      +${item.price}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Estimate Summary Card */}
          <div className="card p-8 flex flex-col justify-between space-y-6 h-full min-h-[300px]">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-foreground">
                  Estimated Scope Budget
                </span>
                <div className="text-5xl font-black text-foreground flex items-center gap-0.5 tracking-tight font-mono">
                  <DollarSign className="text-primary shrink-0" size={36} />
                  <span>{calculateEstimate().toLocaleString()}</span>
                  {currentEstimatorService.isRecurring && (
                    <span className="text-sm font-normal text-neutral-foreground font-sans">
                      /mo
                    </span>
                  )}
                </div>
              </div>

              {/* Line items breakdown */}
              <div className="p-3.5 bg-card-nested border border-border rounded-lg space-y-2 text-xs">
                <div className="flex items-center justify-between text-neutral-foreground">
                  <span className="truncate max-w-[200px] text-foreground font-medium">
                    {currentEstimatorService.title}
                  </span>
                  <span className="font-mono">
                    ${currentEstimatorService.startingPrice.toLocaleString()}
                  </span>
                </div>
                {addLocks && (
                  <div className="flex items-center justify-between text-neutral-foreground">
                    <span>Idempotency & Race Protection</span>
                    <span className="font-mono">+$350</span>
                  </div>
                )}
                {addCicd && (
                  <div className="flex items-center justify-between text-neutral-foreground">
                    <span>Zero-Downtime CI/CD</span>
                    <span className="font-mono">+$300</span>
                  </div>
                )}
                {addTesting && (
                  <div className="flex items-center justify-between text-neutral-foreground">
                    <span>Automated Test Coverage</span>
                    <span className="font-mono">+$400</span>
                  </div>
                )}
                <div className="pt-2 border-t border-border flex items-center justify-between font-bold text-foreground">
                  <span>Turnaround Guarantee</span>
                  <span className="font-mono text-primary text-[11px]">
                    {currentEstimatorService.turnaround}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-neutral-foreground leading-relaxed">
                Includes architectural review, milestone demo check-ins, full source code delivery, and zero-downtime handover.
              </p>
            </div>

            <div className="space-y-2">
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary w-full text-sm font-bold justify-center gap-1.5"
              >
                Book Call & Confirm Quote <ArrowRight size={14} />
              </a>
              <button
                type="button"
                onClick={() => setActiveDrawerService(currentEstimatorService)}
                className="w-full text-center text-xs font-semibold text-neutral-foreground hover:text-primary transition-colors py-1 cursor-pointer"
              >
                Inspect 5-Step Execution Spec For This Package
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Detail Slide-Over Drawer for 5-Step Execution Spec */}
      <ServiceDrawer
        service={activeDrawerService}
        onClose={() => setActiveDrawerService(null)}
      />
    </div>
  );
};
