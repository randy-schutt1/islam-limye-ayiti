"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Send, Save, Loader2 } from "lucide-react";

type ArticleRow = {
  id: string;
  slug: string;
  title_ht: string;
  status: "draft" | "published" | "archived";
  published_at: string;
};

export function ArticlesTable({ articles }: { articles: ArticleRow[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<null | "publish" | "draft">(null);
  const [message, setMessage] = useState<string | null>(null);

  const allSlugs = useMemo(() => articles.map((a) => a.slug), [articles]);
  const allChecked = selected.size > 0 && selected.size === allSlugs.length;
  const someChecked = selected.size > 0 && !allChecked;

  function toggle(slug: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(slug);
      else next.delete(slug);
      return next;
    });
  }

  function toggleAll(checked: boolean) {
    setSelected(checked ? new Set(allSlugs) : new Set());
  }

  async function applyBulk(status: "draft" | "published") {
    if (selected.size === 0) return;
    setBusy(status === "published" ? "publish" : "draft");
    setMessage(null);
    try {
      const res = await fetch("/api/admin/articles/bulk", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          slugs: Array.from(selected),
          status,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        updated?: string[];
        missing?: string[];
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setMessage(data.error ?? "Erè pandan operasyon an");
        setBusy(null);
        return;
      }
      const count = data.updated?.length ?? 0;
      setMessage(
        status === "published"
          ? `${count} atik pibliye`
          : `${count} atik mete kòm bouyon`,
      );
      setSelected(new Set());
      router.refresh();
    } catch {
      setMessage("Pwoblèm rezo");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-3">
      {selected.size > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-royal/15 bg-sand/40 px-4 py-3">
          <p className="text-sm font-medium text-ink">
            {selected.size} atik chwazi
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => applyBulk("draft")}
              disabled={busy !== null}
            >
              {busy === "draft" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Mete kòm bouyon
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => applyBulk("published")}
              disabled={busy !== null}
            >
              {busy === "publish" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Pibliye seleksyon yo
            </Button>
            <button
              type="button"
              className="text-xs text-muted hover:text-royal"
              onClick={() => setSelected(new Set())}
            >
              Anile
            </button>
          </div>
        </div>
      )}

      {message && (
        <div className="rounded-xl bg-royal/5 px-4 py-2 text-xs text-royal">
          {message}
        </div>
      )}

      <div className="rounded-2xl border border-royal/10 bg-white/70">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <input
                  type="checkbox"
                  aria-label="Chwazi tout"
                  checked={allChecked}
                  ref={(el) => {
                    if (el) el.indeterminate = someChecked;
                  }}
                  onChange={(e) => toggleAll(e.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded border-royal/30 accent-royal"
                />
              </TableHead>
              <TableHead>Tit</TableHead>
              <TableHead>Estati</TableHead>
              <TableHead>Pibliye</TableHead>
              <TableHead className="text-right">Aksyon</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {articles.map((a) => (
              <TableRow
                key={a.id}
                data-state={selected.has(a.slug) ? "selected" : undefined}
              >
                <TableCell>
                  <input
                    type="checkbox"
                    aria-label={`Chwazi ${a.title_ht}`}
                    checked={selected.has(a.slug)}
                    onChange={(e) => toggle(a.slug, e.target.checked)}
                    className="h-4 w-4 cursor-pointer rounded border-royal/30 accent-royal"
                  />
                </TableCell>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <span>{a.title_ht}</span>
                    {a.status === "draft" && (
                      <Badge variant="muted" className="bg-gold/20 text-ink">
                        Bezwen revize
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={a.status === "published" ? "sage" : "muted"}>
                    {a.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted">
                  {new Date(a.published_at).toLocaleDateString("ht-HT")}
                </TableCell>
                <TableCell className="text-right">
                  <Link
                    href={`/admin/atik/${a.slug}`}
                    className="text-sm text-royal hover:underline"
                  >
                    Modifye
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
