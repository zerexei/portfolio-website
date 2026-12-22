import { useParams } from "react-router-dom";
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
    <ContentPage parent={routes.articles} info={frontmatter}>
      <ArticleContent components={mdxComponents} />
    </ContentPage>
  );
}
