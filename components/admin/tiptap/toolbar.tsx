"use client";

import type { Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Image as ImageIcon,
  BookOpen,
  ScrollText,
  Lightbulb,
  Undo2,
  Redo2,
} from "lucide-react";
import { useRef } from "react";

type Props = { editor: Editor | null };

const btn =
  "inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-sand hover:text-ink data-[active=true]:bg-royal data-[active=true]:text-white transition-colors";

export function Toolbar({ editor }: Props) {
  const fileRef = useRef<HTMLInputElement | null>(null);

  if (!editor) {
    return <div className="h-12 border-b border-royal/10 bg-sand/40" />;
  }

  function setLink() {
    const previous = editor!.getAttributes("link").href as string | undefined;
    const url = window.prompt("URL", previous ?? "https://");
    if (url === null) return;
    if (url === "") {
      editor!.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor!
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url })
      .run();
  }

  function insertCodeBlock(language: string, body: string) {
    editor!
      .chain()
      .focus()
      .insertContent({
        type: "codeBlock",
        attrs: { language },
        content: body ? [{ type: "text", text: body }] : undefined,
      })
      .run();
  }

  function insertAyah() {
    const ref = window.prompt(
      "Referans (egz: Sourat Al-Baqarah 2:255)",
      "Sourat Al-Baqarah 2:255",
    );
    if (!ref) return;
    const arabic = window.prompt("Tèks arab la (kole tèks arab la)", "") ?? "";
    const translation = window.prompt("Tradiksyon kreyòl la", "") ?? "";
    insertCodeBlock(`ayah ref="${ref}"`, `${arabic}\n${translation}`);
  }

  function insertHadith() {
    const ref = window.prompt("Referans (egz: Bukhari 13)", "Bukhari");
    if (!ref) return;
    const text = window.prompt("Tèks hadith la", "") ?? "";
    insertCodeBlock(`hadith ref="${ref}"`, text);
  }

  function insertCallout() {
    const type =
      window.prompt("Tip (info, note, gentle)", "info") ?? "info";
    const text = window.prompt("Tèks la", "") ?? "";
    insertCodeBlock(`callout type=${type}`, text);
  }

  async function uploadImage(file: File) {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: form,
    });
    if (!res.ok) {
      window.alert("Echèk telechajman");
      return;
    }
    const data = (await res.json()) as { url?: string };
    if (data.url) {
      editor!.chain().focus().setImage({ src: data.url }).run();
    }
  }

  function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) void uploadImage(file);
    e.target.value = "";
  }

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-royal/10 bg-sand/40 px-2 py-1.5">
      <button
        type="button"
        className={btn}
        data-active={editor.isActive("bold")}
        onClick={() => editor.chain().focus().toggleBold().run()}
        aria-label="Bold"
      >
        <Bold className="h-4 w-4" />
      </button>
      <button
        type="button"
        className={btn}
        data-active={editor.isActive("italic")}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        aria-label="Italic"
      >
        <Italic className="h-4 w-4" />
      </button>
      <span className="mx-1 h-5 w-px bg-royal/15" aria-hidden />
      <button
        type="button"
        className={btn}
        data-active={editor.isActive("heading", { level: 2 })}
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
        aria-label="H2"
      >
        <Heading2 className="h-4 w-4" />
      </button>
      <button
        type="button"
        className={btn}
        data-active={editor.isActive("heading", { level: 3 })}
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 3 }).run()
        }
        aria-label="H3"
      >
        <Heading3 className="h-4 w-4" />
      </button>
      <span className="mx-1 h-5 w-px bg-royal/15" aria-hidden />
      <button
        type="button"
        className={btn}
        data-active={editor.isActive("bulletList")}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        aria-label="Bullet list"
      >
        <List className="h-4 w-4" />
      </button>
      <button
        type="button"
        className={btn}
        data-active={editor.isActive("orderedList")}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        aria-label="Ordered list"
      >
        <ListOrdered className="h-4 w-4" />
      </button>
      <button
        type="button"
        className={btn}
        data-active={editor.isActive("blockquote")}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        aria-label="Quote"
      >
        <Quote className="h-4 w-4" />
      </button>
      <button
        type="button"
        className={btn}
        data-active={editor.isActive("link")}
        onClick={setLink}
        aria-label="Link"
      >
        <LinkIcon className="h-4 w-4" />
      </button>
      <span className="mx-1 h-5 w-px bg-royal/15" aria-hidden />
      <button
        type="button"
        className={btn}
        onClick={() => fileRef.current?.click()}
        aria-label="Upload image"
      >
        <ImageIcon className="h-4 w-4" />
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={onPickFile}
      />
      <span className="mx-1 h-5 w-px bg-royal/15" aria-hidden />
      <button
        type="button"
        className={`${btn} w-auto px-2 text-xs gap-1`}
        onClick={insertAyah}
        aria-label="Insert Ayah"
      >
        <BookOpen className="h-3.5 w-3.5" />
        <span>Ayah</span>
      </button>
      <button
        type="button"
        className={`${btn} w-auto px-2 text-xs gap-1`}
        onClick={insertHadith}
        aria-label="Insert Hadith"
      >
        <ScrollText className="h-3.5 w-3.5" />
        <span>Hadith</span>
      </button>
      <button
        type="button"
        className={`${btn} w-auto px-2 text-xs gap-1`}
        onClick={insertCallout}
        aria-label="Insert Callout"
      >
        <Lightbulb className="h-3.5 w-3.5" />
        <span>Callout</span>
      </button>
      <span className="mx-1 h-5 w-px bg-royal/15" aria-hidden />
      <button
        type="button"
        className={btn}
        onClick={() => editor.chain().focus().undo().run()}
        aria-label="Undo"
      >
        <Undo2 className="h-4 w-4" />
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => editor.chain().focus().redo().run()}
        aria-label="Redo"
      >
        <Redo2 className="h-4 w-4" />
      </button>
    </div>
  );
}
