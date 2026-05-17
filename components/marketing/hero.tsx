import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { heroImage } from "@/lib/image-assets";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-royal/10 bg-white">
      <div className="absolute inset-0 -z-10 hidden md:block">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="(min-width: 768px) 100vw, 0px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,#ffffff_27%,rgba(255,255,255,0.93)_40%,rgba(255,255,255,0.42)_58%,rgba(255,255,255,0.03)_82%)]" />
      </div>
      <div className="absolute inset-y-0 left-0 -z-10 w-[34%] bg-[radial-gradient(circle_at_0%_45%,rgba(214,31,44,0.08),transparent_42%)]" />

      <div className="mx-auto flex min-h-[352px] max-w-[1240px] flex-col justify-center px-6 py-12 md:min-h-[352px] lg:px-9">
        <h1 className="max-w-full font-display text-[2.7rem] font-extrabold leading-[1.06] tracking-normal text-royal-900 sm:max-w-[560px] sm:text-5xl md:text-[4rem]">
          Byenveni sou chemen{" "}
          <span className="text-crimson">verite ak limyè.</span>
        </h1>

        <p className="mt-6 max-w-[520px] text-lg font-semibold leading-8 text-royal-900 md:text-xl">
          Izlam se mesaj Bondye a pou tout limanite. Dekouvri verite yo klèman,
          ak kè ouvè.
        </p>

        <div className="mt-7 flex flex-wrap gap-5">
          <Link
            href="/atik/kisa-izlam-ye"
            className="inline-flex items-center gap-3 rounded-md bg-royal px-6 py-3.5 text-base font-extrabold text-white shadow-[0_14px_28px_-16px_rgba(11,46,138,0.85)] transition hover:bg-royal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
          >
            Kisa Izlam ye?
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="#kategori-grid"
            className="inline-flex items-center gap-3 rounded-md border-2 border-royal/45 bg-white px-6 py-3.5 text-base font-extrabold text-royal shadow-sm transition hover:border-royal hover:bg-royal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
          >
            <Play className="h-4 w-4 fill-current" />
            Gade kijan sit la fonksyone
          </Link>
        </div>
      </div>
    </section>
  );
}
