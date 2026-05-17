import { CategoryGrid } from "@/components/marketing/category-grid";
import { FeaturedPath } from "@/components/marketing/featured-path";
import { LatestArticles } from "@/components/marketing/latest-articles";
import { buildMetadata } from "@/lib/seo";
import { getCurrentUserId } from "@/lib/auth";

export const metadata = buildMetadata({
  title: "Aprann",
  description:
    "Tout sijè yo, chemen aprantisaj, ak dènye atik nou yo — yon sèl plas pou kòmanse.",
  path: "/aprann",
});

export default async function AprannPage() {
  const userId = await getCurrentUserId();
  return (
    <>
      <section className="border-b border-royal/10 bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-crimson-700">
            Aprann
          </p>
          <h1 className="font-display text-4xl tracking-tight text-ink md:text-5xl">
            Yon sèl plas pou kòmanse aprann.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Sijè yo, chemen yo, ak atik yo — chwazi sa ki touche w. Pa gen
            lòd. Pa gen presyon.
          </p>
        </div>
      </section>
      <CategoryGrid />
      <FeaturedPath userId={userId} />
      <LatestArticles />
    </>
  );
}
