import { useParams } from "react-router-dom";
import routes from "@/routes";
import { getSystemDesignBySlug } from "@/content";
import { ContentPage } from "@/components/common/ContentPage";
import { NotFound } from "@/components/common/NotFound";
import { mdxComponents } from "@/components/mdx/MdxComponents";

export function SystemDesignDetail() {
  const { slug } = useParams();
  const design = getSystemDesignBySlug(slug);
  if (!design) return <NotFound title="System design not found" parent={routes.systemDesign} />;

  const { frontmatter, default: DesignContent } = design;
  return (
    <ContentPage parent={routes.systemDesign} info={frontmatter}>
      <DesignContent components={mdxComponents} />
      {frontmatter.tradeoffs?.length > 0 && (
        <div className="space-y-6 pt-8 border-t border-border">
          <h2 className="text-xl font-bold tracking-tight">Architectural decisions &amp; trade-offs</h2>
          <ul className="space-y-4">
            {frontmatter.tradeoffs.map((item: string, i: number) => {
              const parts = item.split(':** ');
              return (
                <li key={i} className="text-sm leading-relaxed text-[var(--neutral-foreground)] flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <div>
                    {parts.length > 1 ? (
                      <>
                        <strong className="text-foreground">
                          {parts[0].replace(/^\*\*/, "")}
                        </strong>: {parts[1]}
                      </>
                    ) : (
                      item
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </ContentPage>
  );
}
