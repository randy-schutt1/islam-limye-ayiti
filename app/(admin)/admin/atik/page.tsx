import Link from "next/link";
import { getAllArticles } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ArticlesTable } from "@/components/admin/articles-table";
import { Plus } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Admin · Atik", path: "/admin/atik" });

export default async function AdminArticlesPage() {
  const allArticles = await getAllArticles();
  const articles = allArticles
    .sort((a, b) => {
      if (a.status === b.status) return 0;
      if (a.status === "draft") return -1;
      if (b.status === "draft") return 1;
      return 0;
    })
    .map((a) => ({
      id: a.id,
      slug: a.slug,
      title_ht: a.title_ht,
      status: a.status,
      published_at: a.published_at,
    }));

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl tracking-tight text-ink">Atik</h1>
          <p className="mt-2 text-sm text-muted">
            Kreye, modifye, oswa pibliye atik. Chwazi plizyè atik pou aksyon
            an gwoup.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/atik/new">
            <Plus className="h-4 w-4" />
            Atik nouvo
          </Link>
        </Button>
      </header>

      <ArticlesTable articles={articles} />
    </div>
  );
}
