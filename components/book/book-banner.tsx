import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { bookImage, type Book } from "@/lib/content/books-store";

export function BookBanner({ book }: { book: Book }) {
  const count = book.parts.flatMap((p) => p.chapters.filter((c) => c.number)).length;
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-20">
      <div className="grid overflow-hidden rounded-lg border border-royal/10 bg-white shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)] md:grid-cols-[2fr_3fr]">
        <Image
          src={bookImage(book, "cover.jpg")}
          alt=""
          width={901}
          height={722}
          unoptimized
          className="h-52 w-full object-cover md:h-full"
        />
        <div className="p-6 md:p-8">
          {!book.approved_on && (
            <Badge variant="outline" className="mb-3">
              Bouyon: poko apwouve
            </Badge>
          )}
          <h2 className="font-display text-2xl font-extrabold text-royal-900 md:text-3xl">
            {book.title}
          </h2>
          <p className="mt-2 text-muted">
            {book.subtitle}. {count} ti chapit, youn apre lòt.
          </p>
          <Button asChild className="mt-6">
            <Link href={`/liv/${book.slug}`}>
              Louvri liv la
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
