import { getCategories } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { QuestionForm } from "@/components/forms/question-form";

export const metadata = buildMetadata({
  title: "Poze yon kesyon",
  description:
    "Poze nenpòt kesyon sou Izlam — anonim, san jijman, ak repons onèt.",
  path: "/poze-kesyon",
});

export default async function AskPage() {
  const categories = await getCategories();
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <header className="mb-10 max-w-2xl">
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
          Poze yon kesyon
        </p>
        <h1 className="font-display text-4xl tracking-tight text-ink md:text-5xl">
          Sa w vle konnen?
        </h1>
        <p className="mt-4 text-lg text-muted">
          Pa gen kesyon ki twò senp. Pa gen sa ki twò difisil. Nou pa wè non w
          — sof si w vle ban nou yon imèl pou repons prive.
        </p>
      </header>
      <QuestionForm
        categories={categories.map((c) => ({ slug: c.slug, title: c.title_ht }))}
      />
    </div>
  );
}
