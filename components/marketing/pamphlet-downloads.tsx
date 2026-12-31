import Image from "next/image";
import { Printer, Smartphone } from "lucide-react";
import type { Pamphlet } from "@/lib/content/pamphlets-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function formatSize(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function PamphletDownloads({ pamphlets }: { pamphlets: Pamphlet[] }) {
  return (
    <section
      id="bwochi"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-16 md:pt-20"
    >
      <h2 className="font-display text-2xl tracking-tight text-ink md:text-3xl">
        Telechaje pou pataje
      </h2>
      <p className="mt-3 max-w-2xl text-muted">
        Telechaje yon bwochi yon sèl fwa, epi li l oswa pataje l san koneksyon
        entènèt.
      </p>
      <ul className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {pamphlets.map((p) => {
          const base = `${p.approved_on ? "/bwochi" : "/bwochi-bouyon"}/${p.slug}`;
          return (
            <li
              key={p.slug}
              className="flex gap-4 rounded-lg border border-royal/10 bg-white p-4 shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)] sm:gap-5 sm:p-5"
            >
              <Image
                src={`${base}.webp`}
                alt=""
                width={p.cover.width}
                height={p.cover.height}
                // Already small. The image optimizer would keep serving an old
                // cover after the file is replaced.
                unoptimized
                className="h-auto w-20 shrink-0 self-start rounded-md sm:w-28"
              />
              <div className="flex min-w-0 flex-1 flex-col">
                {!p.approved_on && (
                  <Badge variant="outline" className="mb-2 self-start">
                    Bouyon: poko apwouve
                  </Badge>
                )}
                <h3 className="font-display text-xl font-extrabold text-royal-900">
                  {p.title_ht}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {p.description_ht}
                </p>
                <div className="mt-auto flex flex-col gap-2 pt-4">
                  <Button asChild className="justify-start px-3 sm:px-4">
                    <a
                      href={`${base}-telefon.pdf`}
                      download
                      aria-label={`${p.title_ht} Pou telefòn, PDF, ${formatSize(p.phone_bytes)}`}
                    >
                      <Smartphone className="h-4 w-4 shrink-0" aria-hidden />
                      Pou telefòn
                      <span className="ml-auto text-xs opacity-80">
                        {formatSize(p.phone_bytes)}
                      </span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="secondary"
                    className="justify-start px-3 sm:px-4"
                  >
                    <a
                      href={`${base}-enprime.pdf`}
                      download
                      aria-label={`${p.title_ht} Pou enprime, PDF, ${formatSize(p.print_bytes)}`}
                    >
                      <Printer className="h-4 w-4 shrink-0" aria-hidden />
                      Pou enprime
                      <span className="ml-auto text-xs opacity-80">
                        {formatSize(p.print_bytes)}
                      </span>
                    </a>
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
