import { useSearchParams } from "react-router-dom";
import { Section } from "../components/common/Section";
import { ServiceDrawer } from "../components/services/ServiceDrawer";
import { families, SERVICES } from "../data/services";
import { projectEmail } from "../utils/brief";
import { estimate, serviceDetailsParams } from "../utils/estimate";
import { matchServices } from "../utils/matchServices";
import { useState } from "react";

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
  const [query, setQuery] = useState(params.get("q") ?? "");
  const family = filters.find(([key]) => key === params.get("family"))?.[0] ?? "";
  const active = SERVICES.find(s => s.slug === params.get("slug"));
  const matches = matchServices(SERVICES.filter(s => !family || s.family === family), query);

  const searching = Boolean(query.trim());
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
          <div className="hidden lg:block">
            <div role="group" aria-label="Service category" className="segmented-switcher">
              {filters.map(([key, label]) => (
                <button key={key} aria-pressed={family === key} onClick={() => change("family", key)}
                  className={`segmented-tab min-h-9 text-sm ${family === key ? "active" : ""}`}>{label}</button>
              ))}
            </div>
          </div>
          <label htmlFor="finder" className="block font-semibold">What would you like to build or improve?</label>
          <input id="finder" type="search" className="form-input w-full text-base" value={query} maxLength={300}
            onChange={e => setQuery(e.target.value)} placeholder="Try “client portal” or “AI”" />
          <p className="text-sm">Search runs in your browser. You can review the details before sending an email.</p>
          {searching && (
            <div className="flex items-center gap-4">
              <p role="status">{matches.length} matching {matches.length === 1 ? "service" : "services"}</p>
              <button className="text-sm font-semibold text-primary" onClick={() => { setQuery(""); change("q"); }}>
                Clear search
              </button>
            </div>
          )}
        </div>
        {!matches.length && <button className="button button-secondary" onClick={() => { setQuery(""); setParams({}); }}>Show all services</button>}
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
                  <article key={service.slug} className="card flex flex-col gap-3 p-5">
                    <h3 className="text-lg font-semibold">{service.title}</h3>
                    <p className="grow text-sm leading-relaxed">{service.problem}</p>
                    <p className="text-sm font-medium">From {estimate(service).price}{!service.monthly && ` · ${service.turnaround}`}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button className="button button-secondary" aria-label={`View service details for ${service.title}`}
                        onClick={() => change("slug", service.slug)}>View service details</button>
                      <a className="text-primary font-semibold text-sm" aria-label={`Email me about ${service.title}`}
                        href={projectEmail(service, [], query)}>Email me</a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
        <a href={projectEmail(undefined, [], query)} className="button button-primary">Discuss a custom project</a>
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
