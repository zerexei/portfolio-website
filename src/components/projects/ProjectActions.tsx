import { useState } from "react";
import { ChevronDown, ExternalLink, FileText, Github, Globe, Network } from "lucide-react";
import { systemDesigns } from "@/content";
import routes from "@/routes";
import { Link, useLocation } from "react-router-dom";
import type { Project } from "@/data/projects";
import { Gallery } from "@/components/projects/Gallery";

const actionClass = "inline-flex min-h-9 md:min-h-6 items-center gap-1.5 cursor-pointer text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline";

export function ProjectActions({ project }: { project: Project }) {
  const { hash } = useLocation();
  const [expanded, setExpanded] = useState(hash === `#${project.id}`);
  const detailsId = `project-details-${project.id}`;
  const architecture = systemDesigns.find(design => design.slug === project.id);
  const details = project.featuredDetails;
  const hasDetails = Boolean(details || project.screenshots?.length);
  const professional = project.group === "professional";
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label={project.title}>
        {hasDetails && (
          <button type="button" className={actionClass} aria-expanded={expanded} aria-controls={detailsId}
            onClick={() => setExpanded(open => !open)}>
            <ChevronDown size={16} className={expanded ? "rotate-180" : ""} aria-hidden />
            {details ? "Details" : "Screenshots"}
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
          {expanded && project.screenshots && project.screenshots.length > 1 && <Gallery images={project.screenshots} title={project.title} />}
          {details && (
            <dl className="space-y-2 mt-4 text-sm leading-relaxed">
              <dt className="font-semibold">Problem</dt>
              <dd>{details.problem}</dd>
              <dt className="font-semibold">Approach</dt>
              <dd>{details.approach}</dd>
              <dt className="font-semibold">{professional ? "Production results" : "Key capabilities"}</dt>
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
        </div>
      )}
    </div>
  );
}
