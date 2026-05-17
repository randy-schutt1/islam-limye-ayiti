import { ArticleEditor } from "@/components/admin/article-editor";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Admin · Atik nouvo",
  path: "/admin/atik/new",
});

export default function NewArticlePage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl tracking-tight text-ink">
          Nouvo atik
        </h1>
        <p className="mt-2 text-sm text-muted">
          Ekri an markdown. Itilize direktif <code>:::ayah</code> ak{" "}
          <code>:::callout</code> pou bwat espesyal yo.
        </p>
      </header>
      <ArticleEditor mode="create" />
    </div>
  );
}
