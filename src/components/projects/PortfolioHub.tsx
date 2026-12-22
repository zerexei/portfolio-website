import { useState } from "react";
import { ChevronDown, ExternalLink, FileText, Github, Globe, Network } from "lucide-react";
import { systemDesigns } from "@/content";
import routes from "@/routes";
import { Link } from "react-router-dom";
import { projects, type Project } from "../../data/projects";
import { Gallery } from "./Gallery";

const featured = projects.filter(p => p.group === "professional" || p.group === "independent" || p.group === "prototype");
const showcases = projects.filter(p => p.group === "showcase");
const more = projects.filter(p => p.group === "tools");

const actionClass = "inline-flex items-center gap-1.5 cursor-pointer text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline";

function ProjectRow({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `project-details-${project.id}`;
  const architecture = systemDesigns.find(design => design.slug === project.id);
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
        <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label={project.title}>
          {details && (
            <button type="button" className={actionClass} aria-expanded={expanded} aria-controls={detailsId}
              onClick={() => setExpanded(open => !open)}>
              <ChevronDown size={16} className={expanded ? "rotate-180" : ""} aria-hidden /> Details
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
        {details && (
          <div id={detailsId} hidden={!expanded}>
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
          </div>
        )}
      </div>
    </article>
  );
}

export function PortfolioHub() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Projects</h2>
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
      <details className="border-t border-border pt-4">
        <summary className="cursor-pointer font-semibold text-primary">More projects and open source ({more.length})</summary>
        <div className="divide-y divide-border">
          {more.map(project => <ProjectRow key={project.id} project={project} />)}
        </div>
      </details>
    </div>
  );
}
