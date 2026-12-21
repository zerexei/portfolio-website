import { Link } from "react-router-dom";
import { ArrowUpRight, Cpu } from "lucide-react";
import { Section } from "../components/common/Section";
import { systemDesigns } from "@/content";
import routes from "@/routes";

const topics = [
  "SaaS architecture",
  "Real-time systems and integrations",
  "Reliability and performance",
  "Infrastructure and operations",
  "AI and experimental systems",
];
const groups = [...new Set([...topics, ...systemDesigns.map(design => design.category)])].map(topic => ({
  topic,
  id: topic.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  designs: systemDesigns.filter(design => design.category === topic),
})).filter(group => group.designs.length);

export function SystemDesign() {
  return (
    <Section>
      <div className="space-y-8 pt-20">
        <header className="space-y-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight flex items-center gap-3">
            <Cpu className="text-primary" size={32} /> System Design
          </h1>
          <p className="text-lg">Explore the decisions and trade-offs behind my projects and architecture studies.</p>
        </header>
        <nav aria-label="System design topics" className="flex flex-wrap gap-x-5 gap-y-3">
          {groups.map(({ topic, id, designs }) => (
            <Link key={id} to={`#${id}`} className="text-sm text-primary font-semibold hover:underline">
              {topic} ({designs.length})
            </Link>
          ))}
        </nav>
        {groups.map(({ topic, id, designs }) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="text-2xl font-bold tracking-tight mb-4">{topic}</h2>
            <div className="card divide-y divide-border">
              {designs.map(design => (
                <Link key={design.slug} to={routes.systemDesignDetail.getPath(design.slug)}
                  className="group flex items-start gap-3 p-5 hover:bg-primary-tint">
                  <div className="grow space-y-2">
                    <h3 className="font-semibold group-hover:text-primary">{design.title}</h3>
                    <p className="text-sm text-neutral-foreground leading-relaxed">{design.description}</p>
                  </div>
                  <ArrowUpRight size={18} className="shrink-0 text-primary" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
