import { ArrowRight } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Section } from "../components/common/Section";
import { ServiceDrawer } from "../components/services/ServiceDrawer";
import { families, SERVICES } from "../data/services";
import { resumeData } from "../data/resume";
import { projectEmail } from "../utils/brief";
import { estimate, serviceDetailsParams } from "../utils/estimate";
import { matchServices } from "../utils/matchServices";
import { useEffect, useRef, useState } from "react";

const filters = [
  ["", "All"],
  ["build", "Development"],
  ["connect", "Integrations"],
  ["fix", "Fixes"],
  ["support", "Support"],
];

const displayOrder = [
  "mvp-build", "feature-development", "internal-tools-dashboards-automation", "business-website", "landing-page-build",
  "api-webhook-integration", "subscription-billing-setup", "data-cleanup-structure-import-export", "tool-platform-migration", "ai-search-workflows",
  "bug-broken-feature-fix", "speed-page-load-fix", "webhook-form-reliability-fix", "frontend-ui-design-system-polish", "software-reliability-audit", "legacy-code-rescue",
  "website-launch-server-setup", "observability-monitoring-setup", "unfinished-project-handover", "website-app-care-plan",
];

export function ServicesPage() {
  const [params, setParams] = useSearchParams();
  const finder = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [appliedQuery, setAppliedQuery] = useState(query);

  useEffect(() => {
    if (query === appliedQuery) return;
    const timer = window.setTimeout(() => setAppliedQuery(query), 300);
    return () => window.clearTimeout(timer);
  }, [query, appliedQuery]);

  function updateQuery(value: string) {
    setQuery(value);
    if (!value.trim()) setAppliedQuery(value);
  }

  const family = filters.find(([key]) => key === params.get("family"))?.[0] ?? "";
  const active = SERVICES.find(s => s.slug === params.get("slug"));
  const matches = matchServices(SERVICES.filter(s => !family || s.family === family), appliedQuery);

  const searching = Boolean(appliedQuery.trim());
  const groups = Object.entries(families).map(([key, info], index) => {
    const items = matches.filter(service => service.family === key);
    if (!searching) {
      items.sort((a, b) => displayOrder.indexOf(a.slug) - displayOrder.indexOf(b.slug));
    }
    return { key, info, items, index };
  }).filter(group => group.items.length > 0);

  if (searching) {
    groups.sort((a, b) => matches.indexOf(a.items[0]) - matches.indexOf(b.items[0]));
  }

  function change(key: string, value?: string) {
    const next = new URLSearchParams(params);
    if (key === "slug") next.delete("extra");
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  return (
    <Section>
      <div className="space-y-6 pt-16">
        <header className="space-y-4 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Software development services</h1>
          <p className="text-base md:text-lg">I build web applications, connect business tools and improve existing software. I can own a project or work alongside your team.</p>
          <p className="text-sm">Starting prices are in USD. I’ll confirm cost and timing after reviewing your requirements.</p>
        </header>
        <div className="space-y-4">
          <label className="block lg:hidden font-semibold">Service category
            <select className="form-select mt-2 w-full" value={family} onChange={e => change("family", e.target.value)}>
              {filters.map(([key, label]) => <option key={key} value={key}>{key ? label : "All services"}</option>)}
            </select>
          </label>
          <div role="group" aria-label="Service category" className="hidden lg:flex flex-wrap gap-2">
            {filters.map(([key, label]) => (
              <button key={key} aria-pressed={family === key} onClick={() => change("family", key)}
                className={`button ${family === key ? "button-primary" : "button-secondary"}`}>{label}</button>
            ))}
          </div>
          <label htmlFor="finder" className="block font-semibold">What would you like to build or improve?</label>
          <input ref={finder} id="finder" type="search" className="form-input w-full text-base" value={query} maxLength={300}
            onChange={e => updateQuery(e.target.value)} placeholder="Try “client portal” or “AI”" />
          {searching && (
            <div className={matches.length ? "flex flex-wrap items-center gap-4" : "space-y-2 py-3"}>
              <p role="status" className={matches.length ? undefined : "font-semibold"}>
                {matches.length
                  ? `${matches.length} matching ${matches.length === 1 ? "service" : "services"}`
                  : "No matching services found"}
              </p>
              {!matches.length && <p className="text-sm text-neutral-foreground">Try a different keyword or clear your filters.</p>}
              <button type="button" className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline"
                onClick={() => {
                  updateQuery("");
                  if (matches.length) change("q");
                  else setParams({}, { replace: true, preventScrollReset: true });
                  finder.current?.focus();
                }}>
                {matches.length ? "Clear search" : <>Clear filters <ArrowRight size={16} aria-hidden /></>}
              </button>
            </div>
          )}
        </div>
        <div className="space-y-12">
          {groups.map(({ key, info, items, index }) => (
            <section key={key} aria-labelledby={key} className="space-y-5 border-t border-border pt-6">
              <header className="space-y-2">
                <div className="flex items-baseline gap-3">
                  {!searching && (
                    <span aria-hidden="true" className="font-mono text-primary">{String(index + 1).padStart(2, "0")}</span>
                  )}
                  <h2 id={key} className="text-xl md:text-2xl font-bold tracking-tight">{info.name}</h2>
                </div>
                <p className="text-neutral-foreground">{info.description}</p>
              </header>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map(service => (
                  <article key={service.slug}
                    className="card group relative gap-3 p-5 transition-colors hover:border-primary hover:bg-primary/5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-primary">
                    <h3 className="text-lg font-semibold">
                      <button type="button" aria-haspopup="dialog" aria-describedby={`${service.slug}-summary ${service.slug}-pricing`}
                        className="flex w-full items-start justify-between gap-3 text-left after:absolute after:inset-0 after:cursor-pointer focus-visible:outline-none"
                        onClick={() => change("slug", service.slug)}>
                        {service.title}
                        <ArrowRight size={18} aria-hidden className="mt-1 shrink-0 text-neutral-foreground transition-colors group-hover:text-primary group-focus-within:text-primary" />
                      </button>
                    </h3>
                    <p id={`${service.slug}-summary`} className="grow text-sm leading-relaxed text-neutral-foreground">{service.problem}</p>
                    <p id={`${service.slug}-pricing`} className="flex flex-wrap items-baseline justify-between gap-2 border-t border-border pt-3 text-sm">
                      <span className="font-semibold">From {estimate(service).price}</span>
                      {!service.monthly && <span className="text-neutral-foreground">{service.turnaround}</span>}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
        <section className="space-y-4 border-t border-border pt-6">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">Have something else in mind?</h2>
            <p className="text-neutral-foreground">If your project doesn’t fit these services, let’s figure out the right scope together.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={projectEmail(undefined, [], query)} className="button button-primary">Send inquiry</a>
            <a className="inline-flex min-h-9 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline"
              href={resumeData.calendly} target="_blank" rel="noopener noreferrer">Schedule a call</a>
          </div>
        </section>
      </div>
      {active && (
        <ServiceDrawer
          service={active}
          selected={params.getAll("extra")}
          onSelectionChange={selected => setParams(serviceDetailsParams(active, selected, params), {
            replace: true,
            preventScrollReset: true,
          })}
          onClose={() => change("slug")}
          query={query}
        />
      )}
    </Section>
  );
}
