import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { LangSwitcher } from "@/components/shared/lang-switcher";
import { FOOTER_NAV, SITE_TAGLINE } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-royal/10 bg-sand/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div className="space-y-4">
          <Logo variant="onLight" size="md" />
          <p className="max-w-xs text-sm text-muted">{SITE_TAGLINE}</p>
        </div>
        <div className="text-sm">
          <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-wider text-muted">
            Eksplore
          </h3>
          <ul className="space-y-2">
            {FOOTER_NAV.explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-royal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-wider text-muted">
            Konekte
          </h3>
          <ul className="space-y-2">
            {FOOTER_NAV.connect.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-royal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-royal/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-6 py-5 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© 2026 Islam Limyè Ayiti</p>
          <div className="flex items-center gap-6">
            <LangSwitcher />
            <div className="flex items-center gap-2">
              <span aria-hidden className="inline-block h-[3px] w-10 bg-royal" />
              <span aria-hidden className="inline-block h-[3px] w-10 bg-crimson" />
              <span className="ml-2">Pou tout Ayisyen.</span>
              <Link
                href="/konekte"
                aria-label="Konekte"
                title=""
                className="ml-3 text-[10px] text-transparent transition-colors hover:text-royal/70"
              >
                ·
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
