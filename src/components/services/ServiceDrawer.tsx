import { Link } from "react-router-dom";
import { Dialog } from "../common/Dialog";
import { resumeData } from "../../data/resume";
import type { ServiceItem } from "../../data/services";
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
      <button className="button button-secondary" onClick={onClose}>Close details</button>
      <h2 className="text-2xl font-bold">{service.title}</h2>
      <p>{service.problem}</p>
      <p className="font-semibold text-primary">From {estimate(service).price} USD{!service.monthly && ` · ${service.turnaround}`}</p>
      <h3 className="font-semibold">What’s included</h3>
      <p>{service.scope}</p>
      <h3 className="font-semibold">Requirements and limits</h3>
      <p>{service.requirements}</p>
      {available.length > 0 && (
        <fieldset className="space-y-3">
          <legend className="font-semibold">Optional additions</legend>
          {available.map(extra => (
            <label key={extra.name} className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="form-checkbox shrink-0"
                checked={selected.includes(extra.name)}
                onChange={event => onSelectionChange(event.target.checked
                  ? [...selected, extra.name]
                  : selected.filter(name => name !== extra.name)
                )}
              />
              <span>{extra.name}</span>
              <span className="ml-auto font-mono text-sm">+${extra.price}</span>
            </label>
          ))}
          <output aria-live="polite" className="flex flex-wrap justify-between gap-2 border-t border-border pt-3 font-semibold">
            Estimated starting budget <span className="text-primary">{price} USD</span>
          </output>
        </fieldset>
      )}
      <p>We’ll confirm scope, acceptance criteria, timing and fees before work begins. Hosting and third-party charges are separate.</p>
      {service.example && <Link to={service.example} className="block text-primary underline">Read a related engineering example</Link>}
      <div className="flex flex-wrap gap-3">
        <a className="button button-primary" href={projectEmail(service, selected, query)}>Email about this service</a>
        <a className="button button-secondary" href={resumeData.calendly} target="_blank" rel="noopener noreferrer">Schedule a call</a>
      </div>
    </Dialog>
  );
}
