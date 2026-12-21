import React from "react";
import { Section } from "../components/common/Section";
import { articles } from "@/content";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import routes from "@/routes";

export const Articles: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const topics = [...new Set(articles.map(article => article.category))].sort();
  const category = params.get("category") ?? "";
  const selected = topics.includes(category) ? category : "";
  const visible = selected ? articles.filter(article => article.category === selected) : articles;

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

        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="article-topic" className="font-semibold">Topic</label>
          <select id="article-topic" className="form-select w-full sm:w-auto" value={selected}
            onChange={event => setParams(event.target.value ? { category: event.target.value } : {}, { replace: true })}>
            <option value="">All topics</option>
            {topics.map(topic => <option key={topic}>{topic}</option>)}
          </select>
          <span role="status" className="text-sm">{visible.length} {visible.length === 1 ? "article" : "articles"}</span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {visible.map((article) => (
            <Link
              key={article.id}
              to={routes.articleDetail.getPath(article.slug)}
              className="card group flex flex-col md:flex-row md:items-center justify-between w-full p-5 md:p-6 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-200 text-left"
            >
              <div className="space-y-3 flex-1 text-left">
                <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-foreground">
                  <span className="font-semibold text-primary">{article.category}</span>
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
