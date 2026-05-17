import { notFound } from "next/navigation";
import { ArticleEditor } from "@/components/admin/article-editor";
import { getArticleBySlugAnyStatus } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Admin · Modifye atik",
});

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlugAnyStatus(slug);
  if (!article) notFound();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl tracking-tight text-ink">
          Modifye atik
        </h1>
        <p className="mt-2 text-sm text-muted">{article.title_ht}</p>
      </header>
      <ArticleEditor
        mode="edit"
        initial={{
          slug: article.slug,
          title_ht: article.title_ht,
          excerpt_ht: article.excerpt_ht,
          body_ht: article.body_ht,
          status: article.status,
        }}
      />
    </div>
  );
}
