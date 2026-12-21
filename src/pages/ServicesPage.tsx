import { useSearchParams } from "react-router-dom";
import { Section } from "../components/common/Section";
import { ServiceDrawer } from "../components/services/ServiceDrawer";
import { families, SERVICES } from "../data/services";
import { projectEmail } from "../utils/brief";
import { estimate } from "../utils/estimate";
import { matchServices } from "../utils/matchServices";
import { useState } from "react";

export function ServicesPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const family = params.get("family");
  const active = SERVICES.find(s => s.slug === params.get("slug"));
  const matches = matchServices(SERVICES.filter(s => !family || s.family === family), query);

  function change(key: string, value?: string) {
    const next = new URLSearchParams(params);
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
          <label className="block lg:hidden">Service category
            <select className="form-select mt-2 w-full" value={family ?? ""} onChange={e => change("family", e.target.value)}>
              <option value="">All services</option>
              {Object.entries(families).map(([key, f]) => <option key={key} value={key}>{f.name}</option>)}
            </select>
          </label>
          <div role="group" aria-label="Service category" className="hidden lg:flex flex-wrap gap-2">
            {[["", "All services"], ...Object.entries(families).map(([key, f]) => [key, f.name])].map(([key, label]) => (
              <button key={key} aria-pressed={(family ?? "") === key} onClick={() => change("family", key)}
                className={`button ${(family ?? "") === key ? "button-primary" : "button-secondary"}`}>{label}</button>
            ))}
          </div>
          <label htmlFor="finder" className="block font-semibold">What would you like to build or improve?</label>
          <input id="finder" type="search" className="form-input w-full text-base" value={query} maxLength={300}
            onChange={e => setQuery(e.target.value)} placeholder="Try “client portal” or “AI”" />
          <p className="text-sm">Search runs in your browser. You can review the details before sending an email.</p>
          <p role="status">{matches.length} matching {matches.length === 1 ? "service" : "services"}</p>
        </div>
        {!matches.length && <button className="button button-secondary" onClick={() => { setQuery(""); setParams({}); }}>Show all services</button>}
        <div className="grid md:grid-cols-2 gap-5">
          {matches.map(service => (
            <article key={service.slug} className="card flex flex-col gap-4 p-6">
              <p className="text-sm text-primary">{families[service.family].name}</p>
              <h2 className="text-xl font-semibold">{service.title}</h2>
              <p className="grow">{service.problem}</p>
              <p className="font-medium">From {estimate(service).price}{!service.monthly && ` · ${service.turnaround}`}</p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="button button-secondary" onClick={() => change("slug", service.slug)}>View service details</button>
                <a className="text-primary font-semibold" href={projectEmail(service, [], query)}>Email me</a>
              </div>
            </article>
          ))}
        </div>
        <a href={projectEmail(undefined, [], query)} className="button button-primary">Discuss a custom project</a>
      </div>
      {active && <ServiceDrawer service={active} onClose={() => change("slug")} query={query} />}
    </Section>
  );
}
