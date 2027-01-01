import { Section } from "@/components/common/Section";
import { Gallery } from "@/components/projects/Gallery";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { projects } from "@/data/projects";

const products = projects.filter(project => project.group !== "tools");
const tools = projects.filter(project => project.group === "tools");

export function Projects() {
  return (
    <Section>
      <div className="space-y-12 pt-20">
        <header className="space-y-4 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Projects</h1>
          <p className="text-lg text-neutral-foreground">
            Explore the software I’ve built, from real-time messaging platforms to tools for monitoring services and handling API failures.
          </p>
        </header>
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">Featured products</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {products.map(project => (
              <article key={project.id} id={project.id}
                className="card min-w-0 md:last:odd:col-span-2 md:last:odd:flex-row md:last:odd:items-center md:last:odd:[&>button]:w-1/2">
                {project.screenshots?.length && (
                  <Gallery cover images={project.screenshots} title={project.title} />
                )}
                <div className="flex min-w-0 flex-1 flex-col gap-4 p-5 md:p-6">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
                    {project.subtitle && <p className="text-sm text-neutral-foreground">{project.subtitle}</p>}
                  </div>
                  <p className="leading-relaxed">{project.description}</p>
                  {project.featuredDetails?.scale && (
                    <p className="text-sm font-medium">{project.featuredDetails.scale}</p>
                  )}
                  <p className="mt-auto text-sm text-neutral-foreground">{project.tech.join(" · ")}</p>
                  <ProjectActions project={project} />
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">Engineering &amp; Open Source</h2>
          <div className="divide-y divide-border border-y border-border">
            {tools.map(project => (
              <article key={project.id} id={project.id} className="grid gap-3 py-5 md:grid-cols-[1fr_auto] md:gap-8">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="max-w-prose leading-relaxed">{project.description}</p>
                  <p className="text-sm text-neutral-foreground">{project.tech.join(" · ")}</p>
                </div>
                <ProjectActions project={project} />
              </article>
            ))}
          </div>
        </section>
      </div>
    </Section>
  );
}
