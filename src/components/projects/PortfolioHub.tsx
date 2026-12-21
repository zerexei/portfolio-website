import { Link } from "react-router-dom";
import { projects, type Project } from "../../data/projects";
import { Gallery } from "./Gallery";

const featured = projects.filter(p => p.group === "independent" || p.group === "prototype");
const showcases = projects.filter(p => p.group === "showcase");
const professionalProjects = projects.filter(p => p.group === "professional");
const more = projects.filter(p => p.group === "tools");

function ProjectRow({ project }: { project: Project }) {
  const details = project.featuredDetails;
  const professional = project.group === "professional";
  return (
    <article className="grid gap-3 md:grid-cols-[13rem_1fr] py-6">
      <div className="space-y-1">
        <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
        {details && (
          <p className="text-sm text-neutral-foreground">
            {professional ? "PurpleBug Inc. · 2022–2025" : project.hackathon ? "Hackathon prototype" : "Independent project"}
          </p>
        )}
      </div>
      <div className="min-w-0 space-y-3">
        <p className="leading-relaxed">{project.description}</p>
        {details && (
          <details>
            <summary className="cursor-pointer text-sm font-semibold text-primary">
              Engineering decisions{project.screenshots && " and screenshots"}
            </summary>
            {project.hackathon && <p className="mt-3 text-sm">{project.hackathon.join(" · ")}</p>}
            {project.screenshots && <Gallery images={project.screenshots} title={project.title} />}
            <dl className="space-y-2 mt-4 text-sm leading-relaxed">
              <dt className="font-semibold">Problem</dt>
              <dd>{details.problem} {details.challenges}</dd>
              <dt className="font-semibold">Approach</dt>
              <dd>{details.architecture} {details.solutions}</dd>
              <dt className="font-semibold">{professional ? "Production results" : "What the demo shows"}</dt>
              <dd>{details.impact}</dd>
            </dl>
            <p className="text-sm mt-3 text-neutral-foreground">{project.tech.join(" · ")}</p>
          </details>
        )}
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary">
          {details && !professional && <Link to={`/system-design/${project.id}`}>Explore the architecture</Link>}
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Visit {project.title}</a>}
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">View {project.title} on GitHub</a>}
          {project.id === "smicos" && <Link to="/articles/solving-out-of-order-webhooks-smicos">Read the webhook case study</Link>}
        </div>
      </div>
    </article>
  );
}

export function PortfolioHub() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Selected projects</h2>
      <div className="border-y border-border divide-y divide-border">
        {featured.map(project => <ProjectRow key={project.id} project={project} />)}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {showcases.map(project => (
          <article key={project.id} className="card min-w-0 p-5 space-y-3">
            <h3 className="text-lg font-bold">{project.title}</h3>
            <p className="text-sm leading-relaxed">{project.description}</p>
            {project.screenshots && <Gallery images={project.screenshots} title={project.title} />}
          </article>
        ))}
      </div>
      <div className="border-t border-border divide-y divide-border">
        {professionalProjects.map(project => <ProjectRow key={project.id} project={project} />)}
      </div>
      <details className="border-t border-border pt-4">
        <summary className="cursor-pointer font-semibold text-primary">More projects and open source ({more.length})</summary>
        <div className="divide-y divide-border">
          {more.map(project => <ProjectRow key={project.id} project={project} />)}
        </div>
      </details>
    </div>
  );
}
