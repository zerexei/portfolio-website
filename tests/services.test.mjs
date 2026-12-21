import test from "node:test";
import assert from "node:assert/strict";
import { SERVICES } from "../src/data/services.ts";
import { estimate, extras } from "../src/utils/estimate.ts";
import { matchServices } from "../src/utils/matchServices.ts";

test("service links remain unique and optional work only applies to compatible scopes", () => {
  assert.equal(new Set(SERVICES.map(s => s.slug)).size, 20);
  const all = extras.map(x => x.name);
  const price = slug => estimate(SERVICES.find(s => s.slug === slug), all).price;
  assert.equal(price("feature-development"), "$2,200");
  assert.equal(price("website-app-care-plan"), "$300/month");
  assert.equal(price("landing-page-build"), "$350");
  assert.equal(price("api-webhook-integration"), "$1,000");
});

test("specific symptoms and short keywords find relevant services", () => {
  for (const [query, expected] of [
    ["Need a client portal with login", "internal-tools-dashboards-automation"],
    ["AI", "ai-search-workflows"],
    ["UI", "frontend-ui-design-system-polish"],
    ["duplicate webhooks", "webhook-form-reliability-fix"],
    ["website is slow", "speed-page-load-fix"],
  ]) assert.equal(matchServices(SERVICES, query)[0]?.slug, expected, query);
  assert.deepEqual(matchServices(SERVICES, "zzzz"), []);
});
