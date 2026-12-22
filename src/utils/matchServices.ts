import type { ServiceItem } from "../data/services";

const synonyms: Record<string, string> = {
  faster: "slow", speed: "slow", stripe: "billing", payments: "billing",
  webhooks: "webhook", websites: "website", login: "portal", portals: "portal",
  ux: "ui", layouts: "ui", dashboards: "dashboard", automation: "automate",
  apps: "application", app: "application", integrations: "integration",
};

const ignored = new Set(["the", "and", "for", "need", "with", "from", "your", "want", "have", "can", "you", "not", "our", "this"]);

function tokenize(text: string) {
  return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

function matchesWord(words: string[], term: string) {
  const normalized = synonyms[term] ?? term;
  return words.some(word => word.startsWith(term) || (synonyms[word] ?? word) === normalized);
}

export function matchServices(services: ServiceItem[], query: string) {
  if (!query.trim()) return services;
  const tokens = tokenize(query);
  // Keep the last word while typing, including prefixes like "for" in "form".
  const words = new Set(tokens.filter((word, index) =>
    index === tokens.length - 1 || (!ignored.has(word) && word.length >= 2)
  ));
  const scored = services.map(service => {
    const title = tokenize(service.title);
    const body = tokenize(service.problem + " " + service.scope.join(" "));
    let score = 0;
    for (const word of words) {
      if (matchesWord(title, word)) score += 3;
      else if (word.length >= 3 && !ignored.has(word) && matchesWord(body, word)) score += 2;
    }
    return { service, score };
  }).sort((a, b) => b.score - a.score);
  const minimum = Math.max(1, (scored[0]?.score ?? 0) / 2);
  return scored.filter(item => item.score >= minimum).map(item => item.service);
}
