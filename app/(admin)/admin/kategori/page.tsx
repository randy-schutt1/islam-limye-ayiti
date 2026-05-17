import { getCategories } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata = buildMetadata({
  title: "Admin · Kategori",
  path: "/admin/kategori",
});

export default async function AdminCategoriesPage() {
  const categories = await getCategories();
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl tracking-tight text-ink">Kategori</h1>
        <p className="mt-2 text-sm text-muted">
          12 kategori prensipal yo. Modifikasyon konplè vini ak Supabase aktif.
        </p>
      </header>

      <div className="rounded-2xl border border-royal/10 bg-white/70">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              <TableHead>Tit</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Deskripsyon</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-display text-xs text-gold-600">
                  {c.number}
                </TableCell>
                <TableCell className="font-medium">{c.title_ht}</TableCell>
                <TableCell className="text-muted">
                  <code className="rounded bg-sand/60 px-1.5 py-0.5 text-xs">
                    {c.slug}
                  </code>
                </TableCell>
                <TableCell className="text-muted">{c.description_ht}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
