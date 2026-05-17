import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/content";

const schema = z.object({ articleId: z.string() });

export async function POST(req: Request) {
  const { articleId } = schema.parse(await req.json());
  if (!isSupabaseConfigured) return NextResponse.json({ ok: true, seedMode: true });

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauth" }, { status: 401 });

  const { error } = await supabase
    .from("progress")
    .upsert({ user_id: user.id, article_id: articleId });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
