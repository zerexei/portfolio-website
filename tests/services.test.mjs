import test from "node:test";
import assert from "node:assert/strict";
import { SERVICES } from "../src/data/services.ts";
import { estimate, extras, serviceDetailsParams } from "../src/utils/estimate.ts";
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

test("service links preserve the estimate and exclude duplicate or incompatible extras", () => {
  const service = SERVICES.find(s => s.slug === "feature-development");
  const current = new URLSearchParams("family=build&extra=obsolete");
  const params = serviceDetailsParams(service, [extras[0].name, extras[0].name, extras[2].name], current);
  assert.equal(params.get("slug"), service.slug);
  assert.equal(params.get("family"), "build");
  const selected = params.getAll("extra");
  assert.deepEqual(selected, [extras[0].name]);
  assert.equal(estimate(service, selected).price, "$1,800");
  assert.deepEqual(serviceDetailsParams(service, [], params).getAll("extra"), []);
});

test("services stay searchable from the first letter through the full title", () => {
  for (const service of SERVICES) {
    for (let length = 1; length <= service.title.length; length++) {
      const prefix = service.title.slice(0, length).toLowerCase();
      assert.ok(matchServices(SERVICES, prefix).includes(service), prefix);
    }
  }
  assert.ok(matchServices(SERVICES, "F").some(s => s.slug === "feature-development"));
  assert.ok(matchServices(SERVICES, "a").some(s => s.slug === "ai-search-workflows"));
  assert.deepEqual(matchServices(SERVICES, "AI").map(s => s.slug), ["ai-search-workflows"]);
  assert.equal(matchServices(SERVICES, "for")[0]?.slug, "webhook-form-reliability-fix");
});
