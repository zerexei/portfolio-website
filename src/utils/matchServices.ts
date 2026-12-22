import type { ServiceItem } from "../data/services";

const synonyms: Record<string, string> = {
  faster: "slow", speed: "slow", stripe: "billing", payments: "billing",
  webhooks: "webhook", websites: "website", login: "portal", portals: "portal",
  ux: "ui", layouts: "ui", dashboards: "dashboard", automation: "automate",
  apps: "application", app: "application", integrations: "integration",
};

function terms(text: string) {
  return new Set((text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter(word => word.length > 2 || ["ai", "ui", "ux"].includes(word))
    .filter(word => !["the", "and", "for", "need", "with", "from", "your", "want", "have", "can", "you", "not", "our", "this"].includes(word))
    .map(word => synonyms[word] ?? word));
}

export function matchServices(services: ServiceItem[], query: string) {
  if (!query.trim()) return services;
  const words = terms(query);
  const scored = services.map(service => {
    const title = terms(service.title);
    const body = terms(service.problem + " " + service.scope.join(" "));
    let score = 0;
    for (const word of words) score += title.has(word) ? 3 : body.has(word) ? 2 : 0;
    return { service, score };
  }).sort((a, b) => b.score - a.score);
  const minimum = Math.max(1, (scored[0]?.score ?? 0) / 2);
  return scored.filter(item => item.score >= minimum).map(item => item.service);
}
