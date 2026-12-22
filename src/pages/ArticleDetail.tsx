import { useParams } from "react-router-dom";
import { Clock } from "lucide-react";
import routes from "@/routes";
import { getArticleBySlug } from "@/content";
import { ContentPage } from "@/components/common/ContentPage";
import { NotFound } from "@/components/common/NotFound";
import { mdxComponents } from "@/components/mdx/MdxComponents";

export function ArticleDetail() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  if (!article) return <NotFound title="Article not found" parent={routes.articles} />;

  const { frontmatter, default: ArticleContent } = article;
  return (
    <ContentPage parent={routes.articles} info={frontmatter} metadata={
      <div className="flex items-center gap-3 text-xs text-neutral-foreground">
        <time dateTime={frontmatter.date}>{frontmatter.date}</time>
        <span className="flex items-center gap-1"><Clock size={12} aria-hidden /> {frontmatter.readTime}</span>
      </div>
    }>
      <ArticleContent components={mdxComponents} />
    </ContentPage>
  );
}
