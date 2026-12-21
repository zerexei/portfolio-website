import { Link } from "react-router-dom";
import { projects, type Project } from "../../data/projects";
import { Gallery } from "./Gallery";

function ProjectCard({ project }: { project: Project }) {
  const details = project.featuredDetails;
  return (
    <article className="card p-5 md:p-7 space-y-4 min-w-0">
      <h4 className="text-xl font-bold">{project.title}</h4>
      <p className="leading-relaxed">{project.description}</p>
      {project.hackathon && <p className="text-sm">{project.hackathon.join(" · ")}</p>}
      {project.screenshots && <Gallery images={project.screenshots} title={project.title} />}
      {details && (
        <>
          <p className="border-l-2 border-primary pl-4 font-medium">{details.impact}</p>
          <details>
            <summary className="cursor-pointer text-primary font-semibold">Engineering decisions</summary>
            <dl className="space-y-2 mt-4 text-sm leading-relaxed">
              <dt className="font-semibold">Problem</dt>
              <dd>{details.problem} {details.challenges}</dd>
              <dt className="font-semibold">Approach</dt>
              <dd>{details.architecture} {details.solutions}</dd>
            </dl>
          </details>
        </>
      )}
      <p className="text-sm text-neutral-foreground">{project.tech.join(" · ")}</p>
      <div className="flex flex-wrap gap-4 text-sm font-semibold text-primary">
        {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Visit {project.title}</a>}
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">{project.title} on GitHub</a>}
        {project.id === "smicos" && <Link to="/articles/solving-out-of-order-webhooks-smicos">Read the webhook case study</Link>}
        {details && project.id !== "smicos" && <Link to={`/system-design/${project.id}`}>Explore the architecture</Link>}
      </div>
    </article>
  );
}

const groups: Record<Project["group"], string> = {
  professional: "Professional experience",
  showcase: "Product and website showcases",
  independent: "Independent products",
  prototype: "Hackathons and prototypes",
  tools: "Engineering tools and open source",
};

export function PortfolioHub() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Selected projects and experience</h2>
      {Object.entries(groups).map(([group, title]) => {
        const items = projects.filter(project => project.group === group);
        if (!items.length) return null;
        const cards = (
          <div className={`grid gap-4 mt-4 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
            {items.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        );
        if (group === "professional" || group === "showcase") {
          return (
            <section key={title}>
              <h3 className="text-xl font-semibold">{title}</h3>
              {cards}
            </section>
          );
        }
        return (
          <details key={title} className="border-t border-border pt-4">
            <summary className="cursor-pointer text-primary">
              <h3 className="inline font-semibold">{title} ({items.length})</h3>
            </summary>
            {cards}
          </details>
        );
      })}
    </div>
  );
}
