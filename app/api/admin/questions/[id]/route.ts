import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/content";

const schema = z.object({
  action: z.enum(["answer", "reject"]),
  reply: z.string().optional().default(""),
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });

  if (!isSupabaseConfigured) return NextResponse.json({ ok: true, seedMode: true });

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauth" }, { status: 401 });

  const { data: prof } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (prof?.role !== "admin")
    return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const isAnswer = parsed.data.action === "answer";
  const { error } = await supabase
    .from("questions")
    .update({
      status: isAnswer ? "answered" : "rejected",
      admin_answer: isAnswer ? parsed.data.reply : null,
      answered_at: isAnswer ? new Date().toISOString() : null,
    })
    .eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // TODO(email): if the question has reply_email and the action is "answer",
  // dispatch a Supabase Edge Function to send the reply. Stubbed in Phase 1.
  return NextResponse.json({ ok: true });
}
