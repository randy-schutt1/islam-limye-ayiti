"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

type Q = {
  id: string;
  body: string;
  reply_email: string | null;
  status: "pending" | "answered" | "rejected";
  created_at: string;
  admin_answer: string | null;
};

export function QuestionModerator({ initial }: { initial: Q[] }) {
  const [items, setItems] = useState(initial);
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  async function moderate(id: string, action: "answer" | "reject") {
    const reply = drafts[id] ?? "";
    if (action === "answer" && reply.trim().length < 5) return;

    const optimistic = items.map((q) =>
      q.id === id
        ? {
            ...q,
            status: action === "answer" ? "answered" : "rejected",
            admin_answer: action === "answer" ? reply : q.admin_answer,
          }
        : q,
    ) as Q[];
    setItems(optimistic);

    await fetch(`/api/admin/questions/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, reply }),
    });
  }

  return (
    <ul className="space-y-4">
      {items.map((q) => (
        <li
          key={q.id}
          className="rounded-2xl border border-royal/10 bg-white/70 p-5"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <Badge
              variant={
                q.status === "pending"
                  ? "gold"
                  : q.status === "answered"
                  ? "sage"
                  : "muted"
              }
            >
              {q.status}
            </Badge>
            <span className="text-xs text-muted">
              {new Date(q.created_at).toLocaleString("ht-HT")}
              {q.reply_email && (
                <> · <span className="text-royal">{q.reply_email}</span></>
              )}
            </span>
          </div>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink">
            {q.body}
          </p>

          {q.status === "pending" && (
            <div className="mt-4 space-y-3">
              <Textarea
                rows={3}
                placeholder="Repons w lan…"
                value={drafts[q.id] ?? ""}
                onChange={(e) =>
                  setDrafts((d) => ({ ...d, [q.id]: e.target.value }))
                }
              />
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => moderate(q.id, "answer")}>
                  Pibliye repons
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => moderate(q.id, "reject")}
                >
                  Rejte
                </Button>
              </div>
            </div>
          )}

          {q.status === "answered" && q.admin_answer && (
            <div className="mt-4 rounded-xl bg-sage/10 p-4 text-sm text-ink">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-sage-600">
                Repons
              </p>
              {q.admin_answer}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
