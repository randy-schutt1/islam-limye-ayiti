import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageCircleQuestion } from "lucide-react";

export function QuestionPrompt() {
  return (
    <section aria-labelledby="question-prompt-title" className="bg-sand/70">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="flex items-start gap-5">
          <span
            aria-hidden
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-royal text-white"
          >
            <MessageCircleQuestion className="h-5 w-5" />
          </span>
          <div>
            <h2
              id="question-prompt-title"
              className="font-display text-2xl tracking-tight text-ink md:text-3xl"
            >
              Ou gen yon kesyon? Poze l anonim.
            </h2>
            <p className="mt-2 max-w-xl text-muted">
              Nou pa wè non w, ni adrès email w sof si w vle yon repons prive.
              Pa gen kesyon ki twò senp ni twò difisil.
            </p>
          </div>
        </div>
        <Button asChild size="lg">
          <Link href="/poze-kesyon">Poze yon kesyon</Link>
        </Button>
      </div>
    </section>
  );
}
