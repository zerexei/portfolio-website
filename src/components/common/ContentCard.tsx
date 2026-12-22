import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { ArticleFrontmatter, SystemDesignFrontmatter } from "@/content";
import { ContentMeta } from "./ContentMeta";

interface Props {
  to: string;
  info: ArticleFrontmatter | SystemDesignFrontmatter;
}

export function ContentCard({ to, info }: Props) {
  return (
    <Link to={to} className="card group gap-3 p-5 md:p-6 transition-colors hover:border-primary hover:bg-primary/5 focus-visible:border-primary focus-visible:bg-primary/5">
      <div className="flex items-start justify-between gap-3">
        <ContentMeta info={info} />
        <ArrowRight size={18} aria-hidden className="mt-1 shrink-0 text-neutral-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary" />
      </div>
      <h2 className="text-xl font-bold">{info.title}</h2>
      <p className="max-w-2xl text-sm text-neutral-foreground leading-relaxed">{info.description}</p>
    </Link>
  );
}
