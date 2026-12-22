import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import routes from "@/routes";
import { Section } from "./Section";
import { actionLink } from "./linkStyles";

function MissingRoute() {
  return (
    <svg aria-hidden="true" viewBox="0 0 440 164" className="mx-auto w-full max-w-md text-primary" fill="none">
      <defs>
        <pattern id="route-grid" width="16" height="16" patternUnits="userSpaceOnUse" x="4" y="2">
          <circle cx="8" cy="8" r="1.1" fill="currentColor" opacity=".22" />
        </pattern>
      </defs>
      <rect width="440" height="164" fill="url(#route-grid)" />
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 106h38q10 0 10-10V68q0-10 10-10h39" strokeWidth="2" />
        <circle cx="28" cy="106" r="5" strokeWidth="2" fill="var(--card)" />
        <path d="M332 106h22q10 0 10-10V68q0-10 10-10h28" strokeWidth="2" strokeDasharray="4 6" />
        <path d="M406 52l12 12m0-12-12 12" strokeWidth="3" />
        <g strokeWidth="16">
          <path d="M136 38l-35 64h65m-14-35v59" />
          <rect x="190" y="38" width="60" height="88" rx="30" />
          <path d="M309 38l-35 64h65m-14-35v59" />
        </g>
        <path d="M211 96l18-28" strokeWidth="6" />
      </g>
    </svg>
  );
}

export function NotFound({ title = "Page not found", parent = routes.home }: {
  title?: string;
  parent?: { path: string; title: string };
}) {
  const isHome = parent.path === routes.home.path;

  return (
    <Section>
      <div className="flex min-h-[65svh] flex-col items-center justify-center gap-6 pt-20 pb-8 text-center">
        <MissingRoute />
        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
            <span className="sr-only">404 — </span>{title}
          </h1>
          <p className="text-pretty text-base leading-relaxed text-neutral-foreground md:text-lg">
            The link may be outdated or the address may be incorrect.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <Link to={parent.path} className="button button-primary">
            <ArrowLeft size={16} aria-hidden /> {isHome ? "Back home" : `Back to ${parent.title}`}
          </Link>
          <Link to={isHome ? "/#case-studies" : routes.home.path} className={actionLink}>
            {isHome ? "View my work" : "Go to homepage"} <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </Section>
  );
}
