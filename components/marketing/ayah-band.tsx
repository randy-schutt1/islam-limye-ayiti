import Image from "next/image";
import Link from "next/link";
import { BookOpen, Heart, Globe, MessageCircle } from "lucide-react";
import { scriptureBandImage } from "@/lib/image-assets";

const tiles = [
  { href: "/aprann", icon: BookOpen, label: "Aprantisaj klè ak senp" },
  { href: "/sou-nou", icon: Heart, label: "Yon mesaj de lapè" },
  { href: "/atik/kisa-izlam-ye", icon: Globe, label: "Pou tout moun" },
  { href: "/kontakte-nou", icon: MessageCircle, label: "Kreyòl Ayisyen" },
];

export function AyahBand() {
  return (
    <section aria-label="Vèsè ki gide nou" className="bg-white px-2 pb-3">
      <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-b-lg bg-[linear-gradient(105deg,#0042a5_0%,#071d68_48%,#d7001f_100%)] px-6 py-4 text-white shadow-[0_16px_36px_-28px_rgba(4,21,63,0.8)] md:grid-cols-[1.25fr_1fr] md:items-center lg:px-10">
        <div className="flex items-center gap-6">
          <span
            className="relative hidden h-20 w-32 shrink-0 overflow-hidden rounded-md md:block"
            aria-hidden
          >
            <Image
              src={scriptureBandImage.src}
              alt={scriptureBandImage.alt}
              fill
              sizes="128px"
              className="object-cover object-left"
            />
          </span>
          <div>
            <p className="font-display text-2xl font-extrabold leading-snug text-white md:text-[1.65rem]">
              “Anverite, relijyon ki akseptab bò kote Allah se Islam (soumisyon nèt a Allah).”
            </p>
            <p className="mt-1 text-sm font-extrabold text-white/85">
              (Kor&apos;an 3:19)
            </p>
          </div>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-2 border-white/20 md:mt-0 md:grid-cols-4 md:border-l md:pl-8">
          {tiles.map(({ href, icon: Icon, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex h-full flex-col items-center justify-center gap-2 rounded-md p-2 text-center text-sm font-extrabold leading-tight text-white/95 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
