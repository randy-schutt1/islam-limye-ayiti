"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

const schema = z.object({
  body: z
    .string()
    .min(10, "Pèmèt nou pi plis kontèks — omwen 10 lèt.")
    .max(2000, "Mesaj la twò long (2000 maks)."),
  category_slug: z.string().optional(),
  reply_email: z
    .string()
    .email("Imèl la pa sanble valab.")
    .optional()
    .or(z.literal("")),
});

type Values = z.infer<typeof schema>;

export function QuestionForm({
  categories,
}: {
  categories: { slug: string; title: string }[];
}) {
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { body: "", category_slug: "", reply_email: "" },
  });

  const onSubmit = async (values: Values) => {
    setSubmitError(null);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setDone(true);
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Yon erè rive — eseye ankò.",
      );
    }
  };

  if (done) {
    return (
      <div className="rounded-3xl border border-sage/30 bg-sage/10 p-10 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-sage-600" />
        <h2 className="mt-4 font-display text-2xl text-ink">
          Mèsi pou kesyon w lan.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Nou resevwa l. Yon moun nan ekip la ap reflechi sou li ak swen. Si w
          te ban nou yon imèl, w&apos;ap tande nou.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label htmlFor="body" className="mb-2 block text-sm font-medium text-ink">
          Kesyon w lan
        </label>
        <Textarea
          id="body"
          rows={6}
          placeholder="Ekri kesyon w isit la…"
          aria-describedby={errors.body ? "body-error" : undefined}
          {...register("body")}
        />
        {errors.body && (
          <p id="body-error" className="mt-1 text-xs text-crimson-700">
            {errors.body.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="category" className="mb-2 block text-sm font-medium text-ink">
          Kategori <span className="text-muted">(opsyonèl)</span>
        </label>
        <select
          id="category"
          {...register("category_slug")}
          className="flex h-11 w-full rounded-xl border border-royal/15 bg-white px-4 py-2 text-sm text-ink"
        >
          <option value="">— Chwazi yon kategori —</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
          Imèl <span className="text-muted">(opsyonèl, si w vle yon repons prive)</span>
        </label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="ou@egzanp.com"
          aria-describedby={errors.reply_email ? "email-error" : undefined}
          {...register("reply_email")}
        />
        {errors.reply_email && (
          <p id="email-error" className="mt-1 text-xs text-crimson-700">
            {errors.reply_email.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">
          Nou pa janm pataje imèl ou.
        </p>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Voye…" : "Voye kesyon an"}
        </Button>
      </div>
      {submitError && (
        <p className="rounded-xl border border-crimson-300/40 bg-crimson-50 px-4 py-3 text-sm text-crimson-700">
          Pwoblèm voye-l: {submitError}
        </p>
      )}
    </form>
  );
}
