import type { ContentTopics } from "../../content";

export function TopicBadges({ category, topic }: ContentTopics) {
  return (
    <div className="flex flex-wrap gap-2">
      <span className="badge text-xs normal-case tracking-normal">{category}</span>
      {topic && <span className="badge text-xs normal-case tracking-normal">{topic}</span>}
    </div>
  );
}
