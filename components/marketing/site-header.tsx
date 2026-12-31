import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { NAV_PUBLIC } from "@/lib/constants";
import { MobileNav } from "@/components/marketing/mobile-nav";
import { LangDropdown } from "@/components/shared/lang-dropdown";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-royal/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[86px] max-w-[1240px] items-center justify-between gap-3 px-5 sm:gap-6 sm:px-6 lg:px-9">
        <Link
          href="/"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
        >
          <Logo variant="onLight" size="sm" className="sm:hidden" />
          <Logo variant="onLight" size="md" className="hidden sm:inline-flex" />
        </Link>
        <nav aria-label="Navigasyon prensipal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-extrabold text-royal-900">
            {NAV_PUBLIC.map((item) => (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  className="block py-8 transition-colors hover:text-crimson"
                >
                  {item.label}
                </Link>
                {item.href === "/" && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-crimson" />
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LangDropdown />
          <Link
            href="/poze-kesyon"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-md bg-crimson text-sm font-extrabold text-white shadow-[0_10px_22px_-12px_rgba(214,31,44,0.7)] transition hover:bg-crimson-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-auto sm:px-4 sm:py-3"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            <span className="sr-only sm:not-sr-only">Poze Kesyon</span>
          </Link>
          <MobileNav className="lg:hidden" />
        </div>
      </div>
    </header>
  );
}
