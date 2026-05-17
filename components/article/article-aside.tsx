import Link from "next/link";
import Image from "next/image";
import { MessageCircleQuestion, Plus } from "lucide-react";
import type { Article, FaqItem } from "@/lib/content/types";
import { getArticleCardImage } from "@/lib/image-assets";

export function ArticleAside({
  faqs,
  related,
}: {
  faqs: FaqItem[];
  related: Article[];
}) {
  return (
    <aside className="space-y-4 text-sm">
      <section
        aria-labelledby="aside-faq"
        className="rounded-lg border border-royal/10 bg-[#f7f8fb] p-5 shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)]"
      >
        <h2
          id="aside-faq"
          className="mb-3 font-display text-lg font-extrabold text-royal-900"
        >
          Kesyon yo poze souvan
        </h2>
        {faqs.length === 0 ? (
          <p className="text-ink/70">Poko gen kesyon nan kategori sa.</p>
        ) : (
          <ul className="divide-y divide-royal/10">
            {faqs.slice(0, 5).map((f) => (
              <li key={f.id}>
                <Link
                  href="/kesyon"
                  className="flex items-center justify-between gap-3 py-3 font-extrabold text-royal-900 transition hover:text-royal"
                >
                  <span className="line-clamp-1">{f.question_ht}</span>
                  <Plus className="h-4 w-4 shrink-0 text-royal" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {related.length > 0 && (
        <section
          aria-labelledby="aside-related"
          className="rounded-lg border border-royal/10 bg-white p-5 shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)]"
        >
          <h2
            id="aside-related"
            className="mb-4 font-display text-lg font-extrabold text-royal-900"
          >
            Atik ki gen rapò
          </h2>
          <ul className="space-y-3">
            {related.slice(0, 3).map((a) => {
              const image = a.cover_image_url
                ? { src: a.cover_image_url, alt: a.title_ht }
                : getArticleCardImage(a.slug, a.category_slug);

              return (
                <li key={a.id}>
                  <Link
                    href={`/atik/${a.slug}`}
                    className="grid grid-cols-[56px_1fr] items-center gap-3 rounded-md transition-colors hover:text-royal"
                  >
                    <span className="relative block h-11 overflow-hidden rounded bg-sand ring-1 ring-royal/10">
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                    <span className="line-clamp-2 font-extrabold leading-snug text-royal-900 hover:text-royal">
                      {a.title_ht}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="overflow-hidden rounded-lg bg-[linear-gradient(135deg,#0b2e8a,#061a57_55%,#d61f2c)] p-5 text-white shadow-[0_14px_32px_-20px_rgba(11,46,138,0.8)]">
        <h2 className="font-display text-lg font-extrabold">
          Poze yon kesyon
        </h2>
        <p className="mt-1 text-sm font-semibold leading-relaxed text-white/85">
          Nou la pou ede w, jwenn repons ou yo.
        </p>
        <Link
          href="/poze-kesyon"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-crimson px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-crimson-700"
        >
          Kontakte Nou
          <MessageCircleQuestion className="h-4 w-4" aria-hidden />
        </Link>
      </section>
    </aside>
  );
}
