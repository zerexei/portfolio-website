import type { ServiceItem } from "../data/services";

export const extras = [
  { name: "Deployment pipeline setup", price: 300, services: ["feature-development", "internal-tools-dashboards-automation"] },
  { name: "Extended automated regression suite", price: 400, services: ["feature-development", "mvp-build", "internal-tools-dashboards-automation"] },
  { name: "Concurrent request protection for an additional workflow", price: 350, services: ["api-webhook-integration", "subscription-billing-setup"] },
];

export function estimate(service: ServiceItem, selected: string[] = []) {
  const available = service.monthly ? [] : extras.filter(x => x.services.includes(service.slug));
  const chosen = available.filter(x => selected.includes(x.name));
  const total = chosen.reduce((sum, x) => sum + x.price, service.startingPrice);
  const price = "$" + total.toLocaleString("en-US") + (service.monthly ? "/month" : "");
  return { available, price, chosen };
}

export function serviceDetailsParams(service: ServiceItem, selected: string[], current: URLSearchParams) {
  const params = new URLSearchParams(current);
  params.set("slug", service.slug);
  params.delete("extra");
  for (const extra of estimate(service, selected).chosen) params.append("extra", extra.name);
  return params;
}
