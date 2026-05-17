import { buildMetadata } from "@/lib/seo";
import { isSupabaseConfigured } from "@/lib/content";
import { QuestionModerator } from "@/components/admin/question-moderator";

export const metadata = buildMetadata({
  title: "Admin · Kesyon",
  path: "/admin/kesyon",
});

type AdminQuestion = {
  id: string;
  body: string;
  reply_email: string | null;
  status: "pending" | "answered" | "rejected";
  created_at: string;
  admin_answer: string | null;
};

async function loadQuestions(): Promise<AdminQuestion[]> {
  if (!isSupabaseConfigured) return [];
  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data } = await supabase
      .from("questions")
      .select("id, body, reply_email, status, created_at, admin_answer")
      .order("created_at", { ascending: false });
    return (data ?? []) as AdminQuestion[];
  } catch {
    return [];
  }
}

export default async function AdminQuestionsPage() {
  const questions = await loadQuestions();
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl tracking-tight text-ink">Kesyon</h1>
        <p className="mt-2 text-sm text-muted">
          {isSupabaseConfigured
            ? "File kesyon piblik yo, ki ap tann repons."
            : "Mòd seed — soumisyon yo ekri nan log sèvè a sèlman."}
        </p>
      </header>

      {questions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-royal/15 bg-white/70 p-10 text-center text-sm text-muted">
          Pa gen kesyon ankò.
        </div>
      ) : (
        <QuestionModerator initial={questions} />
      )}
    </div>
  );
}
