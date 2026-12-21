import { Link } from "react-router-dom";
import { ArrowRight, Cpu } from "lucide-react";
import { TopicBadges } from "../components/common/TopicBadges";
import { Section } from "../components/common/Section";
import { systemDesigns } from "@/content";
import routes from "@/routes";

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
        <div className="grid gap-4">
          {systemDesigns.map(design => (
            <Link key={design.slug} to={routes.systemDesignDetail.getPath(design.slug)}
              className="card group flex flex-col md:flex-row md:items-center justify-between w-full p-5 md:p-6 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-200 text-left">
              <div className="flex-1 space-y-3">
                <TopicBadges category={design.category} topic={design.topic} />
                <h2 className="text-xl font-bold group-hover:text-primary">{design.title}</h2>
                <p className="text-sm text-neutral-foreground leading-relaxed max-w-2xl">{design.description}</p>
              </div>
              <div className="hidden md:block md:pl-8 shrink-0">
                <div className="icon-box group-hover:bg-primary-tint group-hover:text-primary transition-colors">
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
