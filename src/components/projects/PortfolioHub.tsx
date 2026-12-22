import { useState } from "react";
import { ChevronDown, ExternalLink, FileText, Github, Globe, Network } from "lucide-react";
import { systemDesigns } from "@/content";
import routes from "@/routes";
import { Link } from "react-router-dom";
import { projects, type Project } from "../../data/projects";
import { Gallery } from "./Gallery";

const isAdditionalProject = (project: Project) => project.group === "showcase" || project.group === "tools";
const visibleProjects = projects.filter(project => !isAdditionalProject(project));
const more = projects.filter(isAdditionalProject);

const actionClass = "inline-flex min-h-9 md:min-h-6 items-center gap-1.5 cursor-pointer text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline";

function ProjectRow({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `project-details-${project.id}`;
  const architecture = systemDesigns.find(design => design.slug === project.id);
  const details = project.featuredDetails;
  const hasDetails = Boolean(details || project.screenshots?.length);
  const professional = project.group === "professional";
  return (
    <article className="grid gap-3 md:grid-cols-[13rem_1fr] py-6">
      <div className="space-y-1">
        <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
        {project.subtitle && <p className="text-sm text-neutral-foreground">{project.subtitle}</p>}
      </div>
      <div className="min-w-0 space-y-3">
        <p className="leading-relaxed">{project.description}</p>
        {details?.scale && <p className="text-sm text-neutral-foreground">{details.scale}</p>}
        <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label={project.title}>
          {hasDetails && (
            <button type="button" className={actionClass} aria-expanded={expanded} aria-controls={detailsId}
              onClick={() => setExpanded(open => !open)}>
              <ChevronDown size={16} className={expanded ? "rotate-180" : ""} aria-hidden />
              Details
            </button>
          )}
          {project.website && (
            <a className={actionClass} href={project.website} target="_blank" rel="noopener noreferrer">
              <Globe size={16} aria-hidden /> Website
            </a>
          )}
          {project.demo && (
            <a className={actionClass} href={project.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} aria-hidden /> Live demo
            </a>
          )}
          {architecture && (
            <Link className={actionClass} to={routes.systemDesignDetail.getPath(architecture.slug)}>
              <Network size={16} aria-hidden /> Architecture
            </Link>
          )}
          {project.caseStudySlug && (
            <Link className={actionClass} to={routes.articleDetail.getPath(project.caseStudySlug)}>
              <FileText size={16} aria-hidden /> Case study
            </Link>
          )}
          {project.github && (
            <a className={actionClass} href={project.github} target="_blank" rel="noopener noreferrer">
              <Github size={16} aria-hidden /> GitHub
            </a>
          )}
        </div>
        {hasDetails && (
          <div id={detailsId} hidden={!expanded}>
            {project.hackathon && <p className="mt-3 text-sm">{project.hackathon.join(" · ")}</p>}
            {expanded && project.screenshots && <Gallery images={project.screenshots} title={project.title} />}
            {details && (
              <dl className="space-y-2 mt-4 text-sm leading-relaxed">
                <dt className="font-semibold">Problem</dt>
                <dd>{details.problem}</dd>
                <dt className="font-semibold">Approach</dt>
                <dd>{details.approach}</dd>
                <dt className="font-semibold">{professional ? "Production results" : "What the demo shows"}</dt>
                <dd>{details.impact}</dd>
                {details.benchmarks && (
                  <>
                    <dt className="font-semibold">Local test results</dt>
                    <dd>
                      <ul>
                        {details.benchmarks.map(({ label, result }) => (
                          <li key={label}><span className="font-medium">{label}</span> · {result}</li>
                        ))}
                      </ul>
                    </dd>
                  </>
                )}
              </dl>
            )}
            <p className="text-sm mt-3 text-neutral-foreground">{project.tech.join(" · ")}</p>
          </div>
        )}
      </div>
    </article>
  );
}

export function PortfolioHub() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">My work</h2>
      <div className="border-y border-border divide-y divide-border">
        {visibleProjects.map(project => <ProjectRow key={project.id} project={project} />)}
      </div>
      <details className="group">
        <summary className="flex w-fit min-h-9 items-center gap-1.5 cursor-pointer list-none rounded-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
          <ChevronDown size={16} className="shrink-0 group-open:rotate-180" aria-hidden />
          More projects and open source ({more.length})
        </summary>
        <div className="divide-y divide-border">
          {more.map(project => <ProjectRow key={project.id} project={project} />)}
        </div>
      </details>
    </div>
  );
}
