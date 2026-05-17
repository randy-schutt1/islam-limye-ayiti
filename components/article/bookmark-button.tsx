"use client";

import { useState, useTransition } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const storageKey = "guest-bookmarks";

function getGuestBookmark(articleId: string, fallback: boolean) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(storageKey);
    const list: string[] = raw ? JSON.parse(raw) : [];
    return list.includes(articleId);
  } catch {
    return fallback;
  }
}

export function BookmarkButton({
  articleId,
  initialBookmarked = false,
  isAuthed,
}: {
  articleId: string;
  initialBookmarked?: boolean;
  isAuthed: boolean;
}) {
  const [bookmarked, setBookmarked] = useState(() =>
    isAuthed ? initialBookmarked : getGuestBookmark(articleId, initialBookmarked),
  );
  const [, startTransition] = useTransition();

  const toggle = () => {
    const next = !bookmarked;
    setBookmarked(next);

    if (!isAuthed) {
      try {
        const raw = localStorage.getItem(storageKey);
        const list: string[] = raw ? JSON.parse(raw) : [];
        const updated = next
          ? Array.from(new Set([...list, articleId]))
          : list.filter((id) => id !== articleId);
        localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return;
    }

    startTransition(async () => {
      try {
        await fetch("/api/bookmarks", {
          method: next ? "POST" : "DELETE",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ articleId }),
        });
      } catch {
        setBookmarked(!next); // revert
      }
    });
  };

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={toggle}
      aria-pressed={bookmarked}
      className={cn(bookmarked && "border-royal bg-royal/5 text-royal")}
    >
      {bookmarked ? (
        <BookmarkCheck className="h-4 w-4" />
      ) : (
        <Bookmark className="h-4 w-4" />
      )}
      {bookmarked ? "Makedlivre" : "Sere"}
    </Button>
  );
}
