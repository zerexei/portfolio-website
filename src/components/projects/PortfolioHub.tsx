import { Link } from "react-router-dom";
import { projects, type Project } from "../../data/projects";
import { Gallery } from "./Gallery";

function ProjectCard({ project }: { project: Project }) {
  const details = project.featuredDetails;
  return (
    <article className="card p-5 md:p-7 space-y-4 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold">{project.title}</h3>
        <span className="text-sm text-primary">{project.context ?? "Engineering project"}</span>
      </div>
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

export function PortfolioHub() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Selected projects and experience</h2>
      {projects.filter(p => p.id === "smicos").map(p => <ProjectCard key={p.id} project={p} />)}
      <div className="grid md:grid-cols-2 gap-5">
        {projects.filter(p => p.context && !p.featuredDetails).map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
      {projects.filter(p => p.featuredDetails && p.id !== "smicos").map(p => <ProjectCard key={p.id} project={p} />)}
      <details>
        <summary className="cursor-pointer font-semibold text-primary">More engineering projects and open source</summary>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          {projects.filter(p => !p.context).map(p => <ProjectCard key={p.id} project={p} />)}
        </div>
      </details>
    </div>
  );
}
