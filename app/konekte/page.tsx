"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function KonekteForm() {
  const router = useRouter();
  const params = useSearchParams();
  const fromPath = params.get("from") ?? "/admin";

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ user, pass }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        setError(data.error ?? "Pa ka konekte");
        setBusy(false);
        return;
      }
      router.push(fromPath);
      router.refresh();
    } catch {
      setError("Pwoblèm rezo");
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-cream flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-royal/10 bg-white/90 p-8 shadow-sm">
        <h1 className="font-display text-2xl tracking-tight text-ink">
          Konekte
        </h1>
        <p className="mt-2 text-sm text-muted">
          Aksè administratè sèlman.
        </p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="user" className="block text-xs font-medium text-muted mb-1">
              Idantifyan
            </label>
            <input
              id="user"
              name="user"
              type="text"
              autoComplete="username"
              required
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full rounded-lg border border-royal/15 bg-white px-3 py-2 text-sm text-ink focus:border-royal/40 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="pass" className="block text-xs font-medium text-muted mb-1">
              Modpas
            </label>
            <input
              id="pass"
              name="pass"
              type="password"
              autoComplete="current-password"
              required
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full rounded-lg border border-royal/15 bg-white px-3 py-2 text-sm text-ink focus:border-royal/40 focus:outline-none"
            />
          </div>
          {error && (
            <p className="text-xs text-crimson">{error}</p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-lg bg-royal px-4 py-2 text-sm font-medium text-white hover:bg-royal/90 disabled:opacity-60"
          >
            {busy ? "..." : "Konekte"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default function KonektePage() {
  return (
    <Suspense>
      <KonekteForm />
    </Suspense>
  );
}
