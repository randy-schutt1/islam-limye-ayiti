"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { Link } from "@tiptap/extension-link";
import { Image } from "@tiptap/extension-image";
import { Placeholder } from "@tiptap/extension-placeholder";
import { Markdown } from "tiptap-markdown";
import { useEffect } from "react";
import { Toolbar } from "./toolbar";
import { directivesToFences, fencesToDirectives } from "./directives";

type Props = {
  initialMarkdown: string;
  onChange: (markdown: string) => void;
};

type MarkdownStorage = {
  markdown: {
    getMarkdown: () => string;
  };
};

function getMarkdown(storage: unknown): string {
  return (storage as MarkdownStorage).markdown.getMarkdown();
}

export function TiptapEditor({ initialMarkdown, onChange }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        codeBlock: { HTMLAttributes: { class: "ti-codeblock" } },
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: { class: "text-royal underline" },
      }),
      Image.configure({
        HTMLAttributes: {
          class: "rounded-xl border border-royal/10 my-4",
        },
      }),
      Placeholder.configure({
        placeholder: "Kòmanse ekri atik la ici...",
      }),
      Markdown.configure({
        html: false,
        linkify: true,
        breaks: false,
        transformPastedText: true,
      }),
    ],
    content: directivesToFences(initialMarkdown),
    onUpdate: ({ editor }) => {
      const md = getMarkdown(editor.storage);
      onChange(fencesToDirectives(md));
    },
  });

  useEffect(() => {
    if (editor && initialMarkdown !== undefined) {
      const desired = directivesToFences(initialMarkdown);
      const current = getMarkdown(editor.storage);
      if (current !== desired) {
        editor.commands.setContent(desired);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor]);

  return (
    <div className="overflow-hidden rounded-2xl border border-royal/15 bg-white">
      <Toolbar editor={editor} />
      <div className="ti-editor max-h-[70vh] overflow-y-auto px-5 py-5">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
