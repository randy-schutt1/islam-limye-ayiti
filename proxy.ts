import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { ADMIN_COOKIE_NAME, verifySession } from "@/lib/admin-session";

const SUPABASE_PROTECTED_PREFIXES = ["/tablo", "/pwogre", "/makedlivre"];
const ADMIN_PREFIX = "/admin";

const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Admin always uses the file-mode cookie session in this build (no Supabase).
  if (path.startsWith(ADMIN_PREFIX)) {
    const cookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!verifySession(cookie)) {
      const url = request.nextUrl.clone();
      url.pathname = "/konekte";
      url.searchParams.set("from", path);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (!isSupabaseConfigured) {
    const isProtected = SUPABASE_PROTECTED_PREFIXES.some((p) =>
      path.startsWith(p),
    );
    if (isProtected) {
      const url = request.nextUrl.clone();
      url.pathname = "/auth/signin";
      url.searchParams.set("from", path);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|opengraph-image|robots.txt|sitemap.xml|api|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
