"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Save, Send } from "lucide-react";
import { TiptapEditor } from "./tiptap/editor";
import "./tiptap/editor.css";

type Props = {
  initial?: {
    slug: string;
    title_ht: string;
    excerpt_ht: string;
    body_ht: string;
    status: "draft" | "published" | "archived";
  };
  mode: "create" | "edit";
};

export function ArticleEditor({ initial, mode }: Props) {
  const [title, setTitle] = useState(initial?.title_ht ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt_ht ?? "");
  const [body, setBody] = useState(initial?.body_ht ?? "");
  const [status, setStatus] = useState<"draft" | "published">(
    initial?.status === "published" ? "published" : "draft",
  );
  const [saving, setSaving] = useState(false);
  const [autoSavedAt, setAutoSavedAt] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const wordCount = useMemo(
    () => body.trim().split(/\s+/).filter(Boolean).length,
    [body],
  );
  const readingTime = Math.max(1, Math.round(wordCount / 200));

  const save = useCallback(
    async (
      opts: { nextStatus?: "draft" | "published"; auto?: boolean } = {},
    ): Promise<boolean> => {
      const nextStatus = opts.nextStatus ?? (opts.auto ? "draft" : status);
      if (!title.trim() || !slug.trim() || !body.trim()) {
        if (!opts.auto) setMessage("Tit, slug, ak kontni obligatwa");
        return false;
      }
      setSaving(true);
      if (!opts.auto) setMessage(null);
      try {
        const res = await fetch("/api/admin/articles", {
          method: mode === "create" ? "POST" : "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            slug,
            title_ht: title,
            excerpt_ht: excerpt,
            body_ht: body,
            status: nextStatus,
            reading_time_min: readingTime,
          }),
        });
        const data = (await res.json()) as {
          error?: string;
          fileMode?: boolean;
        };
        if (!res.ok) throw new Error(data.error || "save-failed");
        if (!opts.auto) {
          setStatus(nextStatus);
          setMessage(
            nextStatus === "published"
              ? "Pibliye"
              : data.fileMode
                ? "Anrejistre kòm bouyon"
                : "Anrejistre",
          );
        } else {
          setAutoSavedAt(
            new Date().toLocaleTimeString("ht-HT", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
          );
        }
        return true;
      } catch (err) {
        if (!opts.auto)
          setMessage(err instanceof Error ? err.message : "erè");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [body, excerpt, mode, readingTime, slug, status, title],
  );

  // Autosave debounced 5s, ALWAYS as draft. Never flips published → draft;
  // status is in deps + we hold a fresh ref so an in-flight timer set before
  // the user clicks Pibliye cannot re-save as draft after.
  const firstRender = useRef(true);
  const statusRef = useRef(status);
  useEffect(() => {
    statusRef.current = status;
  }, [status]);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (status === "published") return;
    if (!body.trim() || !title.trim() || !slug.trim()) return;
    const t = window.setTimeout(() => {
      if (statusRef.current === "published") return;
      void save({ auto: true, nextStatus: "draft" });
    }, 5000);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [body, title, excerpt, slug, status]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-5">
        {status === "draft" && (
          <div className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-xs text-ink">
            <strong className="font-semibold">Bouyon</strong> — atik la pa
            piblike. Klike &quot;Pibliye&quot; anba a lè li pare.
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-ink">Tit</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tit atik la"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-ink">Slug</label>
          <Input
            value={slug}
            onChange={(e) =>
              setSlug(e.target.value.replace(/\s+/g, "-").toLowerCase())
            }
            placeholder="ex: kisa-izlam-ye"
            disabled={mode === "edit"}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-ink">Rezime</label>
          <Textarea
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Yon fraz ki rezime atik la"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-ink">Kontni</label>
          <TiptapEditor initialMarkdown={body} onChange={setBody} />
        </div>
      </div>

      <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
        <div className="rounded-2xl border border-royal/10 bg-white/70 p-5 text-sm">
          <p className="font-display text-base text-ink">Estatistik</p>
          <ul className="mt-3 space-y-1.5 text-muted">
            <li>{wordCount} mo</li>
            <li>~{readingTime} min lekti</li>
            <li>
              Estati:{" "}
              <span className={status === "published" ? "text-sage-600" : ""}>
                {status}
              </span>
            </li>
            {autoSavedAt && (
              <li className="text-[11px] text-muted/80">
                Otosave: {autoSavedAt}
              </li>
            )}
          </ul>
        </div>

        <div className="space-y-2.5">
          <Button
            type="button"
            variant="secondary"
            className="w-full"
            onClick={() => save({ nextStatus: "draft" })}
            disabled={saving}
          >
            <Save className="h-4 w-4" /> Anrejistre kòm bouyon
          </Button>
          <Button
            type="button"
            className="w-full"
            onClick={() => save({ nextStatus: "published" })}
            disabled={saving}
          >
            <Send className="h-4 w-4" /> Pibliye
          </Button>
        </div>

        {message && (
          <p className="rounded-xl bg-royal-50 px-3 py-2 text-xs text-royal">
            {message}
          </p>
        )}

        <div className="rounded-2xl border border-royal/10 bg-sand/50 p-4 text-xs text-muted">
          <p className="font-medium text-ink">Sa toolbar la fè</p>
          <ul className="mt-2 space-y-1">
            <li>Klike Ayah / Hadith / Callout pou ajoute kat espesyal.</li>
            <li>Ajoute imaj ak bouton imaj la (max 8MB).</li>
            <li>Otosave fèt chak 5 segond — pa pibliye, jis sove.</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
