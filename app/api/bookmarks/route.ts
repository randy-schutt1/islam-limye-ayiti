import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/content";

const schema = z.object({ articleId: z.string() });

async function getSupabase() {
  if (!isSupabaseConfigured) return null;
  const { createClient } = await import("@/lib/supabase/server");
  return createClient();
}

export async function POST(req: Request) {
  const { articleId } = schema.parse(await req.json());
  const supabase = await getSupabase();
  if (!supabase) return NextResponse.json({ ok: true, seedMode: true });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauth" }, { status: 401 });

  const { error } = await supabase
    .from("bookmarks")
    .upsert({ user_id: user.id, article_id: articleId });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const { articleId } = schema.parse(await req.json());
  const supabase = await getSupabase();
  if (!supabase) return NextResponse.json({ ok: true, seedMode: true });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauth" }, { status: 401 });

  const { error } = await supabase
    .from("bookmarks")
    .delete()
    .eq("user_id", user.id)
    .eq("article_id", articleId);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
