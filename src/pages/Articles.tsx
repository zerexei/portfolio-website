import React from "react";
import { Section } from "../components/common/Section";
import { TopicBadges } from "../components/common/TopicBadges";
import { articles, topics } from "@/content";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import routes from "@/routes";

const filters = [
  { label: "All", value: "", count: articles.length },
  ...topics.map(topic => ({
    label: topic,
    value: topic,
    count: articles.filter(article => article.category === topic).length,
  })).filter(filter => filter.count > 0),
];

const previousCategories = new Map([
  ["Backend Engineering", "Backend"],
  ["Frontend Engineering", "Frontend"],
  ["Career & Leadership", "Career"],
  ["DevOps & Cloud", "DevOps"],
]);

export const Articles: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "";
  const value = previousCategories.get(category) ?? category;
  const selected = filters.some(filter => filter.value === value) ? value : "";
  const visible = selected ? articles.filter(article => article.category === selected) : articles;

  function selectCategory(nextCategory: string) {
    const next = new URLSearchParams(params);
    if (nextCategory) next.set("category", nextCategory);
    else next.delete("category");
    setParams(next, { replace: true });
  }

  return (
    <Section>
      <div className="space-y-6 pt-20">
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Articles
          </h1>
          <p className="text-[var(--neutral-foreground)] text-lg">
            Practical notes on building SaaS products, integrating APIs, improving performance and operating production software.
          </p>
        </div>

        <label className="block lg:hidden font-semibold">Article category
          <select className="form-select mt-2 w-full" value={selected} onChange={e => selectCategory(e.target.value)}>
            {filters.map(({ label, value, count }) => (
              <option key={value} value={value}>{label} ({count})</option>
            ))}
          </select>
        </label>
        <div className="hidden lg:block">
          <div role="group" aria-label="Article category" className="segmented-switcher">
            {filters.map(({ label, value, count }) => (
              <button key={value} aria-pressed={selected === value} onClick={() => selectCategory(value)}
                className={`segmented-tab min-h-9 text-sm ${selected === value ? "active" : ""}`}>
                {label} <span className="ml-1 font-mono text-xs text-primary">{count}</span>
              </button>
            ))}
          </div>
        </div>
        <span role="status" className="sr-only">{visible.length} {visible.length === 1 ? "article" : "articles"}</span>
        <div className="grid grid-cols-1 gap-4">
          {visible.map((article) => (
            <Link
              key={article.id}
              to={routes.articleDetail.getPath(article.slug)}
              className="card group flex flex-col md:flex-row md:items-center justify-between w-full p-5 md:p-6 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-200 text-left"
            >
              <div className="space-y-3 flex-1 text-left">
                <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-foreground">
                  <TopicBadges category={article.category} topic={article.topic} />
                  <time dateTime={article.date}>{article.date}</time>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {article.readTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold group-hover:text-primary transition-colors">
                  {article.title}
                </h2>
                <p className="text-[var(--neutral-foreground)] leading-relaxed max-w-2xl text-sm">
                  {article.description}
                </p>
              </div>

              <div className="hidden md:block md:pl-8 shrink-0">
                <div className="icon-box group-hover:bg-[var(--primary-tint)] group-hover:text-primary group-hover:border-[var(--primary-border)] transition-all">
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
};
