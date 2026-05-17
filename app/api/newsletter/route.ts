import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/content";

const schema = z.object({
  email: z.string().email().max(320),
  name: z.string().max(120).optional().or(z.literal("")),
});

export async function POST(req: Request) {
  let parsed;
  try {
    parsed = schema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  if (!isSupabaseConfigured) {
    console.info("[newsletter] received (seed-mode)", {
      email: parsed.email,
      name: parsed.name || null,
    });
    return NextResponse.json({ ok: true, seedMode: true });
  }

  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();

    const { error } = await supabase.from("newsletter_signups").upsert(
      {
        email: parsed.email,
        name: parsed.name || null,
      },
      { onConflict: "email" },
    );

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[newsletter] insert failed", err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
