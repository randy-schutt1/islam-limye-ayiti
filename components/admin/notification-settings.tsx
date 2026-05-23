"use client";

import { useState } from "react";
import { Trash2, Plus, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Settings = {
  to: string[];
  cc: string[];
  bcc: string[];
  reply_to?: string;
  updated_at?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NotificationSettingsForm({ initial }: { initial: Settings }) {
  const [to, setTo] = useState<string[]>(initial.to.length ? initial.to : [""]);
  const [cc, setCc] = useState<string[]>(initial.cc);
  const [bcc, setBcc] = useState<string[]>(initial.bcc);
  const [replyTo, setReplyTo] = useState<string>(initial.reply_to ?? "");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [savedAt, setSavedAt] = useState<string | undefined>(initial.updated_at);

  const fieldsValid = () => {
    const cleanedTo = to.map((s) => s.trim()).filter(Boolean);
    if (cleanedTo.length === 0) return "Ou bezwen omwen yon adrès 'To'.";
    const allEmails = [...cleanedTo, ...cc, ...bcc].filter(Boolean);
    for (const e of allEmails) {
      if (!EMAIL_RE.test(e)) return `"${e}" pa yon imèl valid.`;
    }
    if (replyTo && !EMAIL_RE.test(replyTo)) return "Reply-to a pa valid.";
    return null;
  };

  async function save() {
    const err = fieldsValid();
    if (err) {
      setStatus("error");
      setErrorMsg(err);
      return;
    }
    setStatus("saving");
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/notifications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: to.map((s) => s.trim()).filter(Boolean),
          cc: cc.map((s) => s.trim()).filter(Boolean),
          bcc: bcc.map((s) => s.trim()).filter(Boolean),
          reply_to: replyTo.trim() || "",
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "save_failed");
      }
      const saved = (await res.json()) as Settings;
      setStatus("saved");
      setSavedAt(saved.updated_at);
      setTimeout(() => setStatus("idle"), 2500);
    } catch (e) {
      setStatus("error");
      setErrorMsg(e instanceof Error ? e.message : "Erè");
    }
  }

  return (
    <div className="space-y-8">
      <EmailList
        label="To"
        helper="Pi piti yon adrès. Tout ka wè lis tout lòt yo nan resepyan an."
        values={to}
        onChange={setTo}
        minOne
      />
      <EmailList
        label="CC"
        helper="Resepyan an ka wè lis CC a."
        values={cc}
        onChange={setCc}
      />
      <EmailList
        label="BCC"
        helper="Kache. Lòt resepyan yo pa konnen yo te resevwa-l."
        values={bcc}
        onChange={setBcc}
      />

      <div>
        <label className="block text-sm font-medium text-ink">Reply-to (opsyonèl)</label>
        <p className="mt-1 text-xs text-muted">
          Lè ou klike "Reply" nan imèl la, sa ki adrès ki ranpli a. Si w kite-l vid,
          li pral reply nan adrès imèl moun ki te poze kesyon an (si yo bay youn).
        </p>
        <Input
          type="email"
          value={replyTo}
          onChange={(e) => setReplyTo(e.target.value)}
          placeholder="ex: schuttr88@gmail.com"
          className="mt-2 max-w-md"
        />
      </div>

      <div className="flex items-center gap-4">
        <Button onClick={save} disabled={status === "saving"}>
          <Mail className="mr-2 h-4 w-4" />
          {status === "saving" ? "Ap anrejistre…" : "Anrejistre"}
        </Button>
        {status === "saved" && (
          <span className="text-sm text-emerald-700">
            Anrejistre ✓ {savedAt ? `(${new Date(savedAt).toLocaleString()})` : ""}
          </span>
        )}
        {status === "error" && (
          <span className="text-sm text-red-700">{errorMsg}</span>
        )}
      </div>
    </div>
  );
}

function EmailList({
  label,
  helper,
  values,
  onChange,
  minOne,
}: {
  label: string;
  helper?: string;
  values: string[];
  onChange: (v: string[]) => void;
  minOne?: boolean;
}) {
  const list = values.length === 0 ? [""] : values;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <label className="text-sm font-medium text-ink">{label}</label>
        <button
          type="button"
          onClick={() => onChange([...list, ""])}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-royal hover:bg-royal/5"
        >
          <Plus className="h-3 w-3" /> Ajoute
        </button>
      </div>
      {helper && <p className="mb-2 text-xs text-muted">{helper}</p>}
      <div className="space-y-2">
        {list.map((v, i) => (
          <div key={i} className="flex items-center gap-2">
            <Input
              type="email"
              value={v}
              onChange={(e) => {
                const next = [...list];
                next[i] = e.target.value;
                onChange(next);
              }}
              placeholder="moun@egzanp.com"
              className="max-w-md"
            />
            <button
              type="button"
              aria-label="Retire"
              onClick={() => {
                const next = list.filter((_, idx) => idx !== i);
                if (minOne && next.length === 0) {
                  onChange([""]);
                } else {
                  onChange(next);
                }
              }}
              className="rounded-lg p-2 text-muted transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
