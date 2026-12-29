import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import GithubSlugger from "github-slugger";

type MarkdownNode = {
  type: string;
  name?: string;
  data?: Record<string, unknown>;
  attributes?: Record<string, unknown>;
  depth?: number;
  children?: MarkdownNode[];
  value?: string;
  position?: {
    start: { line: number; column: number; offset?: number };
    end: { line: number; column: number; offset?: number };
  };
};

/**
 * Custom remark plugin: turn `:::ayah{ref="2:255"} … :::` and
 * `:::callout{type=info} … :::` directive blocks into semantic HTML the
 * `<ArticleBody>` post-processor swaps for our React components.
 */
function remarkCustomDirectives() {
  return (tree: MarkdownNode) => {
    visit(tree, (node: MarkdownNode) => {
      if (node.type !== "containerDirective" && node.type !== "leafDirective") return;
      const name = node.name as string;
      if (!["ayah", "hadith", "callout"].includes(name)) return;
      const data = node.data || (node.data = {});
      const attrs = node.attributes || {};
      data.hName = "div";
      data.hProperties = {
        "data-directive": name,
        "data-ref": attrs.ref ?? "",
        "data-type": attrs.type ?? "",
      };
    });
  };
}

/**
 * remark-directive also reads inline text such as "(25:70)" or "10:30" as a
 * directive named "70" and drops it. We only use block directives, so turn
 * every inline one back into the text the author wrote.
 */
function remarkKeepInlineColons() {
  return (tree: MarkdownNode, file: { value: unknown }) => {
    const source = String(file.value);
    visit(tree, (node: MarkdownNode) => {
      if (node.type !== "textDirective") return;
      const start = node.position?.start.offset;
      const end = node.position?.end.offset;
      node.type = "text";
      node.value =
        start === undefined || end === undefined
          ? `:${node.name ?? ""}`
          : source.slice(start, end);
      node.children = undefined;
    });
  };
}

export type Heading = { depth: number; text: string; slug: string };

export async function renderMarkdown(md: string): Promise<{
  html: string;
  headings: Heading[];
}> {
  const headings: Heading[] = [];
  const slugger = new GithubSlugger();

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkDirective)
    .use(remarkKeepInlineColons)
    .use(remarkCustomDirectives)
    .use(() => (tree: MarkdownNode) => {
      visit(tree, "heading", (node: MarkdownNode) => {
        const text = (node.children ?? [])
          .filter((c) => c.type === "text" || c.type === "inlineCode")
          .map((c) => c.value ?? "")
          .join("");
        if (node.depth === 2 || node.depth === 3) {
          headings.push({
            depth: node.depth,
            text,
            slug: slugger.slug(text),
          });
        }
      });
    })
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: "wrap" })
    .use(rehypeStringify)
    .process(md);

  return { html: String(file), headings };
}
