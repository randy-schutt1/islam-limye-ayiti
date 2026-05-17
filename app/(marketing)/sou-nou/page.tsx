import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "Sou Nou",
  description: "Sa platfòm sa a ye, e sa li pa ye.",
  path: "/sou-nou",
});

export default function SouNouPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <header className="mb-10">
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-crimson-700">
          Sou Nou
        </p>
        <h1 className="font-display text-4xl tracking-tight text-ink md:text-5xl">
          Pousuiv lapè, pa diskou.
        </h1>
      </header>

      <div className="space-y-6 text-base leading-relaxed text-ink/90">
        <p>
          Islam Limyè Ayiti se yon espas piti, fèt ak swen, pou
          Ayisyen ki vle aprann sou Izlam nan lang yo, ak san presyon. Nou pa
          yon mosk, ni yon enstitisyon — sèl yon pwojè edikatif onèt.
        </p>
        <p>
          Nou ekri ak respè pou tout moun — Kretyen, sekilye, oswa moun ki
          fòme nan Vodou. Nou pa mokè, nou pa diskite. Nou kwè laverite pale
          pou kont li lè li parèt klè.
        </p>
        <p>
          Si w gen kesyon, ou ka poze yo anonim isit la. Si w vle ede, oswa
          si w jwenn yon erè, ekri nou.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/poze-kesyon">Poze yon kesyon</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/kontakte-nou">Kontakte nou</Link>
        </Button>
      </div>
    </div>
  );
}
