import { resumeData } from "../data/resume";
import type { ServiceItem } from "../data/services";
import { estimate } from "./estimate";

export function projectEmail(service?: ServiceItem, selected: string[] = [], query = "") {
  const subject = service ? "Project inquiry — " + service.title : "Project inquiry";
  const lines = ["Hi Angelo,", ""];
  if (service) {
    const { price, chosen } = estimate(service, selected);
    lines.push(service.title, ...chosen.map(x => x.name), "Starting estimate (USD) " + price, "");
  }
  lines.push("Project goal: " + query, "Current website or application: ", "Target timeline: ", "Budget (optional): ");
  return `mailto:${resumeData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
