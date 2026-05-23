import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Logo } from "@/components/shared/logo";
import { LogoutButton } from "@/components/admin/logout-button";
import { ADMIN_COOKIE_NAME, verifySession } from "@/lib/admin-session";

const adminNav = [
  { href: "/admin", label: "Akèy" },
  { href: "/admin/atik", label: "Atik" },
  { href: "/admin/kesyon", label: "Kesyon" },
  { href: "/admin/chemen", label: "Chemen" },
  { href: "/admin/kategori", label: "Kategori" },
  { href: "/admin/notifikasyon", label: "Notifikasyon" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifySession(sessionCookie)) redirect("/konekte?from=/admin");

  return (
    <div className="min-h-screen bg-cream">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-royal/10 bg-white/80 p-6 md:flex">
        <Logo />
        <nav aria-label="Admin" className="mt-10 flex-1 text-sm">
          <ul className="space-y-1">
            {adminNav.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-xl px-3 py-2 text-muted transition hover:bg-sand hover:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex flex-col gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-royal">
            ← Tounen sou sit la
          </Link>
          <LogoutButton />
        </div>
      </aside>
      <main className="md:pl-64">
        <div className="border-b border-royal/10 bg-cream/80 px-6 py-4 md:hidden">
          <Logo />
        </div>
        <div className="p-6 md:p-10">{children}</div>
      </main>
    </div>
  );
}
