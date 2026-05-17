"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, name }),
    });

    if (!res.ok) {
      setStatus("error");
      return;
    }

    setEmail("");
    setName("");
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="rounded-lg border border-sage/30 bg-sage/10 p-5">
        <CheckCircle2 className="h-7 w-7 text-sage-600" aria-hidden />
        <h3 className="mt-3 font-display text-xl font-extrabold text-royal-900">
          Ou sou lis la.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/75">
          N ap voye nouvèl, evènman, ak resous itil lè yo pare.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="newsletter-name" className="sr-only">
            Non
          </label>
          <Input
            id="newsletter-name"
            name="name"
            autoComplete="name"
            placeholder="Non w (opsyonèl)"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="newsletter-email" className="sr-only">
            Imèl
          </label>
          <Input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ou@egzanp.com"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs leading-relaxed text-muted">
          Nou itilize imèl ou sèlman pou nouvèl ak resous Islam Limyè Ayiti.
        </p>
        <Button type="submit" disabled={status === "loading"}>
          <Mail className="h-4 w-4" aria-hidden />
          {status === "loading" ? "Ap enskri..." : "Enskri"}
        </Button>
      </div>
      {status === "error" && (
        <p className="text-sm font-semibold text-crimson-700">
          Nou pa t ka enskri imèl la kounye a. Eseye ankò pita.
        </p>
      )}
    </form>
  );
}
