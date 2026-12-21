import { useState } from "react";
import { Link } from "react-router-dom";
import { families, SERVICES } from "../../data/services";
import { estimate, serviceDetailsUrl } from "../../utils/estimate";
import { projectEmail } from "../../utils/brief";

export function Services() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">How I can help</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {Object.entries(families).map(([key, family]) => (
          <Link className="card p-6 space-y-2 hover:border-primary" key={key} to={`/services?family=${key}`}>
            <h3 className="text-lg font-semibold text-primary">{family.name} →</h3>
            <p className="leading-relaxed">{family.description}</p>
          </Link>
        ))}
      </div>
      <Link className="button button-secondary" to="/services">All services and starting prices</Link>
    </div>
  );
}

export function Estimator() {
  const [slug, setSlug] = useState("feature-development");
  const [selected, setSelected] = useState<string[]>([]);
  const service = SERVICES.find(s => s.slug === slug) ?? SERVICES[0];
  const { available, price } = estimate(service, selected);
  return (
    <div className="card p-6 md:p-8 space-y-5">
      <h2 className="text-2xl font-bold">Estimate your project budget</h2>
      <label className="block space-y-2">
        <span className="font-medium">Choose a service</span>
        <select className="form-select w-full text-base" value={slug} onChange={event => {
          setSlug(event.target.value);
          setSelected([]);
        }}>
          {SERVICES.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}
        </select>
      </label>
      <p>{service.scope}</p>
      <p className="text-sm">{service.requirements}</p>
      {available.length > 0 && (
        <fieldset className="space-y-3">
          <legend className="font-semibold">Optional additions</legend>
          {available.map(({ name, price }) => (
            <label key={name} className="flex gap-3 items-center">
              <input type="checkbox" className="form-checkbox" checked={selected.includes(name)}
                onChange={event => setSelected(event.target.checked ? [...selected, name] : selected.filter(x => x !== name))} />
              {name} (+${price})
            </label>
          ))}
        </fieldset>
      )}
      <output aria-live="polite" className="block text-xl font-bold text-primary">From {price} USD{!service.monthly && ` · ${service.turnaround}`}</output>
      <p className="text-sm">I’ll confirm pricing and timing after reviewing the scope. Implementation includes checks for the agreed workflow. Hosting and third-party fees are separate.</p>
      <div className="flex flex-wrap gap-3">
        <a className="button button-primary" href={projectEmail(service, selected)}>Email my project brief</a>
        <Link className="button button-secondary" to={serviceDetailsUrl(service, selected)}>View service details</Link>
      </div>
    </div>
  );
}
