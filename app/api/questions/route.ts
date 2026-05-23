import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/content";
import { sendQuestionNotification } from "@/lib/content/notifications";

const schema = z.object({
  body: z.string().min(10).max(2000),
  category_slug: z.string().optional().or(z.literal("")),
  reply_email: z.string().email().optional().or(z.literal("")),
});

export async function POST(req: Request) {
  console.info("[question] POST received", {
    resend_configured: Boolean(process.env.RESEND_API_KEY),
  });
  let parsed;
  try {
    parsed = schema.parse(await req.json());
  } catch (err) {
    console.warn("[question] invalid payload", err);
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Await the notification so the serverless function stays alive long enough
  // for Resend's HTTP call to complete. Fire-and-forget was getting killed when
  // the response returned. Wrapped in try/catch so a Resend hiccup never breaks
  // the form-submit UX.
  try {
    const notifyResult = await sendQuestionNotification({
      body: parsed.body,
      category_slug: parsed.category_slug || null,
      reply_email: parsed.reply_email || null,
    });
    console.info("[question] notify result", notifyResult);
  } catch (err) {
    console.error("[question] notify failed", err);
  }

  if (!isSupabaseConfigured) {
    // Seed-only mode: log to server console; UI shows success either way.
    console.info("[question] received (seed-mode)", {
      preview: parsed.body.slice(0, 80),
    });
    return NextResponse.json({ ok: true, seedMode: true });
  }

  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();

    let category_id: string | null = null;
    if (parsed.category_slug) {
      const { data: cat } = await supabase
        .from("categories")
        .select("id")
        .eq("slug", parsed.category_slug)
        .single();
      category_id = cat?.id ?? null;
    }

    const { error } = await supabase.from("questions").insert({
      body: parsed.body,
      category_id,
      reply_email: parsed.reply_email || null,
    });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[question] insert failed", err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
