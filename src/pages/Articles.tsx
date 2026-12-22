import React from "react";
import { Section } from "../components/common/Section";
import { ContentCard } from "../components/common/ContentCard";
import { articles, topics } from "@/content";
import { useSearchParams } from "react-router-dom";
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
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            Articles
          </h1>
          <p className="text-lg text-neutral-foreground">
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
        <div role="group" aria-label="Article category" className="hidden lg:flex flex-wrap gap-2">
          {filters.map(({ label, value, count }) => (
            <button key={value} aria-pressed={selected === value} onClick={() => selectCategory(value)}
              className={`button ${selected === value ? "button-primary" : "button-secondary"}`}>
              {label} <span className="tabular-nums">({count})</span>
            </button>
          ))}
        </div>
        <span role="status" className="sr-only">{visible.length} {visible.length === 1 ? "article" : "articles"}</span>
        <div className="grid grid-cols-1 gap-4">
          {visible.map((article) => (
            <ContentCard key={article.slug} info={article} to={routes.articleDetail.getPath(article.slug)} />
          ))}
        </div>
      </div>
    </Section>
  );
};
