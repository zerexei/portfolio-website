import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { actionLink } from "@/components/common/linkStyles";
import { projects } from "@/data/projects";
import { Gallery } from "./Gallery";
import { ProjectActions } from "./ProjectActions";
import routes from "@/routes";

export function PortfolioHub() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-3xl font-bold">Featured Work</h2>
        <Link className={actionLink} to={routes.projects.path}>
          All projects <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
      <div className="divide-y divide-border border-y border-border">
        {projects.map(project => project.preview && (
          <article key={project.id} id={project.id}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 py-5 sm:gap-x-6 sm:gap-y-1 sm:py-6">
            <Gallery title={project.title} preview={project.preview.image}
              images={project.screenshots?.length ? project.screenshots : [{ thumbnail: project.preview.image, caption: project.title }]} />
            <h3 className="font-semibold text-lg">{project.title}</h3>
            <div className="col-span-full min-w-0 space-y-2 sm:col-start-2">
              <p className="max-w-prose text-sm leading-relaxed sm:text-base">{project.preview.summary}</p>
              {project.preview.metric && <p className="text-sm font-semibold">{project.preview.metric}</p>}
              <p className="text-sm text-neutral-foreground">{project.preview.stack}</p>
              <ProjectActions project={project} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
