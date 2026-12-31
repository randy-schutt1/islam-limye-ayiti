import { cn } from "@/lib/utils";

export function AyahCard({
  reference,
  children,
  variant = "ayah",
  className,
}: {
  reference?: string;
  children: React.ReactNode;
  variant?: "ayah" | "hadith";
  className?: string;
}) {
  const label = variant === "hadith" ? "Hadith" : "Kor'an";
  return (
    <figure
      className={cn(
        "not-prose my-8 overflow-hidden rounded-lg bg-[linear-gradient(110deg,#f7f1da,#fffdf7)] px-6 py-6 shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)] ring-1 ring-gold/20",
        className,
      )}
    >
      <blockquote
        dir="auto"
        className="ayah-quote text-center font-display text-lg font-extrabold leading-relaxed text-royal-900 md:text-xl"
      >
        {children}
      </blockquote>
      {reference && (
        <figcaption className="mt-3 flex justify-center gap-2 text-xs font-extrabold uppercase tracking-wider text-royal-900/70">
          {label} · {reference}
        </figcaption>
      )}
    </figure>
  );
}
