"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function SignInPanel() {
  const [email, setEmail] = useState("");
  const [phase, setPhase] = useState<"idle" | "loading" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  const isSupabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  async function signInWithGoogle() {
    if (!isSupabaseConfigured) {
      setError(
        "Supabase poko konfigire. Mete kle yo nan .env.local pou aktive koneksyon.",
      );
      return;
    }
    setPhase("loading");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setError(error.message);
      setPhase("error");
    }
  }

  async function signInWithEmail(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      setError("Supabase poko konfigire.");
      return;
    }
    setPhase("loading");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setError(error.message);
      setPhase("error");
    } else {
      setPhase("sent");
    }
  }

  if (phase === "sent") {
    return (
      <div className="mt-6 rounded-2xl border border-sage/30 bg-sage/10 p-5">
        <p className="font-display text-base text-ink">Tcheke imèl ou.</p>
        <p className="mt-1 text-sm text-muted">
          Nou voye yon lyen nan {email}. Klike sou li pou konekte.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-5">
      <Button
        type="button"
        variant="secondary"
        className="w-full"
        onClick={signInWithGoogle}
        disabled={phase === "loading"}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.11A6.6 6.6 0 0 1 5.49 12c0-.74.13-1.46.35-2.11V7.05H2.18A11 11 0 0 0 1 12c0 1.77.42 3.45 1.18 4.95l3.66-2.84Z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.07.56 4.21 1.65l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z"
          />
        </svg>
        Kontinye ak Google
      </Button>

      <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-muted">
        <span className="h-px flex-1 bg-royal/10" />
        oswa
        <span className="h-px flex-1 bg-royal/10" />
      </div>

      <form onSubmit={signInWithEmail} className="space-y-3">
        <label htmlFor="signin-email" className="text-sm font-medium text-ink">
          Imèl
        </label>
        <Input
          id="signin-email"
          type="email"
          autoComplete="email"
          required
          placeholder="ou@egzanp.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" className="w-full" disabled={phase === "loading"}>
          <Mail className="h-4 w-4" />
          Voye yon lyen majik
        </Button>
      </form>

      {error && (
        <p className="rounded-xl bg-crimson-50 px-3 py-2 text-xs text-crimson-700">
          {error}
        </p>
      )}
    </div>
  );
}
