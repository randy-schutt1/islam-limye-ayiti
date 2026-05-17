import Link from "next/link";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

const tabs = [
  { href: "/tablo", label: "Tablo" },
  { href: "/pwogre", label: "Pwogre" },
  { href: "/makedlivre", label: "Makedlivre" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="border-b border-royal/10 bg-cream/80">
          <nav
            aria-label="Espas pèsonèl"
            className="mx-auto flex max-w-6xl gap-1 px-6 py-3 text-sm"
          >
            {tabs.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="rounded-full px-4 py-1.5 text-muted transition hover:bg-sand hover:text-ink"
              >
                {t.label}
              </Link>
            ))}
          </nav>
        </div>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
