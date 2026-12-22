import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import routes from "@/routes";
import type { ContentTopics } from "@/content";
import { Section } from "./Section";
import { TopicBadges } from "./TopicBadges";
import { actionLink } from "./linkStyles";

interface ContentPageProps {
  parent: { path: string; title: string };
  info: ContentTopics & { title: string; description: string };
  metadata?: ReactNode;
  children: ReactNode;
}

export function ContentPage({ parent, info, metadata, children }: ContentPageProps) {
  return (
    <Section>
      <div className="mx-auto max-w-3xl space-y-8 pt-20">
        <Link to={parent.path} className={actionLink}>
          <ArrowLeft size={16} aria-hidden /> Back to {parent.title}
        </Link>
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <TopicBadges category={info.category} topic={info.topic} />
            {metadata}
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">{info.title}</h1>
          <p className="text-lg text-neutral-foreground leading-relaxed">{info.description}</p>
        </header>
        <article className="space-y-6 border-t border-border pt-8">{children}</article>
        <div className="space-y-2 border-t border-border pt-6">
          <p>Working on a similar problem?</p>
          <Link to={routes.services.path} className={actionLink}>
            Explore my services <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </Section>
  );
}
