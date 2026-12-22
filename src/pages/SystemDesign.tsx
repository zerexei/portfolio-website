import { ContentCard } from "../components/common/ContentCard";
import { Section } from "../components/common/Section";
import { systemDesigns } from "@/content";
import routes from "@/routes";

export function SystemDesign() {
  return (
    <Section>
      <div className="space-y-6 pt-20">
        <header className="space-y-4 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            System Design
          </h1>
          <p className="text-lg text-neutral-foreground">Explore the decisions and trade-offs behind my projects and architecture studies.</p>
        </header>
        <div className="grid gap-4">
          {systemDesigns.map(design => (
            <ContentCard key={design.slug} info={design} to={routes.systemDesignDetail.getPath(design.slug)} />
          ))}
        </div>
      </div>
    </Section>
  );
}
