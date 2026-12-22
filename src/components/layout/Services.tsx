import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { families } from "../../data/services";

export function Services() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">How I can help</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {Object.entries(families).map(([key, family]) => (
          <Link className="card p-6 space-y-2 hover:border-primary focus-visible:border-primary" key={key} to={`/services?family=${key}`}>
            <h3 className="flex items-center gap-1 text-lg font-semibold text-primary">{family.name} <ArrowRight size={16} aria-hidden /></h3>
            <p className="leading-relaxed">{family.description}</p>
          </Link>
        ))}
      </div>
      <Link className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline" to="/services">View services &amp; pricing <ArrowRight size={16} aria-hidden /></Link>
    </div>
  );
}
