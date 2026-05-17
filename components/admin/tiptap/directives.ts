/**
 * Bridge for custom container directives so the editor's markdown-it parser
 * doesn't corrupt them on round-trip.
 *
 * Storage format (canonical, what the reader pipeline at lib/markdown.ts
 * already understands):
 *   :::ayah{ref="2:255"}
 *   ...body...
 *   :::
 *
 * Editor format (a fenced code block — markdown-it preserves these verbatim):
 *   ```ayah ref="2:255"
 *   ...body...
 *   ```
 *
 * directivesToFences() is called on LOAD before content goes into Tiptap.
 * fencesToDirectives() is called on SAVE after Tiptap emits markdown.
 */

const DIRECTIVE_TYPES = ["ayah", "hadith", "callout"] as const;
type DirectiveType = (typeof DIRECTIVE_TYPES)[number];

const OPEN = new RegExp(
  `^:::(${DIRECTIVE_TYPES.join("|")})(?:\\{([^}]*)\\})?\\s*$`,
);
const CLOSE = /^:::\s*$/;

export function directivesToFences(md: string): string {
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let inside: DirectiveType | null = null;
  for (const line of lines) {
    if (!inside) {
      const m = OPEN.exec(line);
      if (m) {
        inside = m[1] as DirectiveType;
        const attrs = m[2] ?? "";
        out.push(`\`\`\`${inside}${attrs ? ` ${attrs}` : ""}`);
        continue;
      }
      out.push(line);
    } else {
      if (CLOSE.test(line)) {
        out.push("```");
        inside = null;
        continue;
      }
      out.push(line);
    }
  }
  return out.join("\n");
}

const FENCE_OPEN = new RegExp(
  `^\`\`\`(${DIRECTIVE_TYPES.join("|")})(?:\\s+(.+))?\\s*$`,
);
const FENCE_CLOSE = /^```\s*$/;

export function fencesToDirectives(md: string): string {
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let insideType: DirectiveType | null = null;
  for (const line of lines) {
    if (!insideType) {
      const m = FENCE_OPEN.exec(line);
      if (m) {
        insideType = m[1] as DirectiveType;
        const attrs = m[2]?.trim();
        out.push(`:::${insideType}${attrs ? `{${attrs}}` : ""}`);
        continue;
      }
      out.push(line);
    } else {
      if (FENCE_CLOSE.test(line)) {
        out.push(":::");
        insideType = null;
        continue;
      }
      out.push(line);
    }
  }
  return out.join("\n");
}
