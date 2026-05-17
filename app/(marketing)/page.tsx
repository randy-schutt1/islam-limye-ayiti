import { Hero } from "@/components/marketing/hero";
import { CategoryGrid } from "@/components/marketing/category-grid";
import { AyahBand } from "@/components/marketing/ayah-band";
import { LatestArticles } from "@/components/marketing/latest-articles";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  description:
    "Yon espas kalm pou aprann sou Izlam, an kreyòl ayisyen. Pawòl klè, repons onèt, san jijman.",
  path: "/",
});

export default async function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <AyahBand />
      <LatestArticles />
    </>
  );
}
