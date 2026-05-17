import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  checkCredentials,
  signSession,
} from "@/lib/admin-session";

export async function POST(request: Request) {
  let user = "";
  let pass = "";
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const body = (await request.json().catch(() => ({}))) as {
      user?: string;
      pass?: string;
    };
    user = body.user ?? "";
    pass = body.pass ?? "";
  } else {
    const form = await request.formData();
    user = String(form.get("user") ?? "");
    pass = String(form.get("pass") ?? "");
  }

  if (!checkCredentials(user, pass)) {
    return NextResponse.json(
      { ok: false, error: "Idantifyan envalid" },
      { status: 401 },
    );
  }

  try {
    const session = signSession(user);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE_NAME, session.value, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: session.maxAge,
    });
    return response;
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Pa ka kreye sesyon",
      },
      { status: 500 },
    );
  }
}
