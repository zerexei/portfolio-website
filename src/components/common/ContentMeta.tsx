import { Clock } from "lucide-react";
import type { ArticleFrontmatter, SystemDesignFrontmatter } from "@/content";
import { TopicBadges } from "./TopicBadges";

export function ContentMeta({ info }: { info: ArticleFrontmatter | SystemDesignFrontmatter }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-foreground">
      <TopicBadges category={info.category} topic={info.topic} />
      {"date" in info && (
        <div className="flex items-center gap-3">
          <time dateTime={info.date}>{info.date}</time>
          <span className="flex items-center gap-1"><Clock size={12} aria-hidden /> {info.readTime}</span>
        </div>
      )}
    </div>
  );
}
