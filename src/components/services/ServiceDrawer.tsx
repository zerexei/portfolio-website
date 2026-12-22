import { Link } from "react-router-dom";
import { Dialog } from "../common/Dialog";
import { resumeData } from "../../data/resume";
import { ArrowRight, Check, X } from "lucide-react";
import { families, type ServiceItem } from "../../data/services";
import { projectEmail } from "../../utils/brief";
import { estimate } from "../../utils/estimate";

interface Props {
  service: ServiceItem;
  onClose: () => void;
  query: string;
  selected: string[];
  onSelectionChange: (selected: string[]) => void;
}

export function ServiceDrawer({ service, onClose, query, selected, onSelectionChange }: Props) {
  const { price, available } = estimate(service, selected);
  return (
    <Dialog title={service.title} drawer onDismiss={onClose}>
      <div className="flex shrink-0 items-center justify-between gap-3 px-5 pt-4 md:px-8 md:pt-6">
        <p className="text-sm font-semibold text-primary">{families[service.family].name}</p>
        <button type="button" className="button button-ghost button-icon shrink-0" aria-label="Close details" onClick={onClose}>
          <X size={20} aria-hidden />
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 pt-3 pb-6 md:px-8"
        role="region" aria-label="Service details" tabIndex={0}>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">{service.title}</h2>
          <p className="leading-relaxed text-neutral-foreground">{service.problem}</p>
        </div>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-1">
            <dt className="text-neutral-foreground">Starting price</dt>
            <dd className="font-semibold">{estimate(service).price} USD</dd>
          </div>
          <div className="space-y-1">
            <dt className="text-neutral-foreground">{service.monthly ? "Engagement" : "Turnaround"}</dt>
            <dd className="font-semibold">{service.monthly ? "Monthly retainer" : service.turnaround}</dd>
          </div>
        </dl>

        <section className="space-y-3 border-t border-border pt-5">
          <h3 className="font-semibold">What’s included</h3>
          <ul className="space-y-2 text-sm leading-relaxed">
            {service.scope.map(item => (
              <li key={item} className="flex gap-2">
                <Check size={16} className="mt-1 shrink-0 text-primary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold">Requirements &amp; limits</h3>
          <p className="text-sm leading-relaxed">{service.requirements}</p>
        </section>

        {available.length > 0 && (
          <div className="border-t border-border pt-5">
            <fieldset className="space-y-2">
              <legend className="mb-2 font-semibold">Optional additions</legend>
              {available.map(extra => (
                <label key={extra.name} className="flex min-h-9 cursor-pointer items-center gap-3 text-sm">
                  <input type="checkbox" className="form-checkbox shrink-0"
                    checked={selected.includes(extra.name)}
                    onChange={event => onSelectionChange(event.target.checked
                      ? [...selected, extra.name]
                      : selected.filter(name => name !== extra.name)
                    )}
                  />
                  <span>{extra.name}</span>
                  <span className="ml-auto font-medium tabular-nums">+${extra.price}</span>
                </label>
              ))}
            </fieldset>
          </div>
        )}

        {service.example && (
          <Link to={service.example} className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline">
            View related work <ArrowRight size={16} aria-hidden />
          </Link>
        )}
        <p className="text-sm leading-relaxed text-neutral-foreground">
          We’ll confirm scope, acceptance criteria, timing and fees before work begins. Hosting and third-party charges are separate.
        </p>
      </div>

      <div className="shrink-0 space-y-4 border-t border-border bg-card px-5 py-4 md:px-8">
        {available.length > 0 && (
          <output aria-live="polite" className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-semibold">
            Estimated starting budget <span className="text-base text-primary tabular-nums">{price} USD</span>
          </output>
        )}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a className="button button-primary grow" href={projectEmail(service, selected, query)}>Send inquiry</a>
          <a className="inline-flex min-h-9 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline"
            href={resumeData.calendly} target="_blank" rel="noopener noreferrer">Schedule a call</a>
        </div>
      </div>
    </Dialog>
  );
}
