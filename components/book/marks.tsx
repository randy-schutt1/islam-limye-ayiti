"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Check } from "lucide-react";

// Finished chapters and ticked tasks stay on the reader's own device.
const EVENT = "book-marks";
const EMPTY = "[]";
const keyFor = (book: string) => `liv:${book}`;

function read(book: string) {
  try {
    return localStorage.getItem(keyFor(book)) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function setMark(book: string, id: string, on: boolean) {
  const marks = new Set(parse(read(book)));
  if (on) marks.add(id);
  else marks.delete(id);
  try {
    localStorage.setItem(keyFor(book), JSON.stringify([...marks]));
  } catch {
    // Storage is blocked: the tick lasts until the page is closed.
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function useMark(book: string, id: string) {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(book),
    () => EMPTY,
  );
  return parse(raw).includes(id);
}

export function DoneTick({ book, id }: { book: string; id: string }) {
  if (!useMark(book, id)) return null;
  return (
    <span className="shrink-0 text-sage">
      <Check className="h-5 w-5" aria-hidden />
      <span className="sr-only">Fini</span>
    </span>
  );
}

export function ChapterDone({ book, id }: { book: string; id: string }) {
  const done = useMark(book, id);
  return (
    <label className="mt-10 flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-lg border border-royal/15 bg-white px-5 py-3 font-semibold text-royal-900">
      <input
        type="checkbox"
        className="h-6 w-6 accent-royal"
        checked={done}
        onChange={(e) => setMark(book, id, e.target.checked)}
      />
      Mwen fini chapit sa a
    </label>
  );
}

/** The chapter's text, with its task list kept ticked between visits. */
export function ChapterBody({ book, html }: { book: string; html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const marks = parse(read(book));
    for (const box of root.querySelectorAll<HTMLInputElement>("input[id]")) {
      box.checked = marks.includes(box.id);
    }
    const onChange = (e: Event) => {
      const box = e.target as HTMLInputElement;
      if (box.id) setMark(book, box.id, box.checked);
    };
    root.addEventListener("change", onChange);
    return () => root.removeEventListener("change", onChange);
  }, [book, html]);

  return (
    <div
      ref={ref}
      className="book-body"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
