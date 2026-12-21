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
}

export function ServiceDrawer({ service, onClose, query, selected }: Props) {
  const { price, chosen } = estimate(service, selected);
  return (
    <Dialog title={service.title} drawer onDismiss={onClose}>
      <button className="button button-secondary" onClick={onClose}>Close details</button>
      <h2 className="text-2xl font-bold">{service.title}</h2>
      <p>{service.problem}</p>
      <p className="font-semibold text-primary">From {price} USD{!service.monthly && ` · ${service.turnaround}`}</p>
      <h3 className="font-semibold">What’s included</h3>
      <p>{service.scope}</p>
      {chosen.length > 0 && (
        <div>
          <h3 className="font-semibold">Selected additions</h3>
          <ul className="mt-2 space-y-2">
            {chosen.map(extra => <li key={extra.name}>{extra.name} (+${extra.price})</li>)}
          </ul>
        </div>
      )}
      <h3 className="font-semibold">Requirements and limits</h3>
      <p>{service.requirements}</p>
      <p>We’ll confirm scope, acceptance criteria, timing and fees before work begins. Hosting and third-party charges are separate.</p>
      {service.example && <Link to={service.example} className="block text-primary underline">Read a related engineering example</Link>}
      <div className="flex flex-wrap gap-3">
        <a className="button button-primary" href={projectEmail(service, selected, query)}>Email about this service</a>
        <a className="button button-secondary" href={resumeData.calendly} target="_blank" rel="noopener noreferrer">Schedule a call</a>
      </div>
    </Dialog>
  );
}
