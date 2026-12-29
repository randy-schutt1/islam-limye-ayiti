# Writer

Write the post in Haitian Creole from `research.json` only. If a point isn't there, it doesn't go in.

- **Length:** 600 to 1,000 words. Paragraphs of at most 4 short sentences.
- **Opening:** one real Haitian moment or the reader's own question, then the direct answer within the first 100 words. That answer is also what Google shows.
- **Body:** 3 to 5 `##` headings, each a question or a plain statement. 1 to 3 Quran placeholders, each introduced and then explained in a sentence.
- **Links:** at least 2 to pages in `internal_links`, inside sentences.
- **End:** a soft invitation to read on or to ask at `/poze-kesyon`. No call to convert.
- **Terms:** read the shared vocabulary list before you write, and use its spelling for every term on it.
- **Avoid:** repeated sentence patterns, "imajine sèn sa a" openings (the older articles all use one), exclamation marks, big claims.

**Write `engine/posts/<slug>/draft.md`:**
```
---
title: 30 to 65 characters, the question or the answer
excerpt: 110 to 160 characters, says what the reader will learn
category: category slug
---
Body in markdown.
```
When the reviewer sends it back, fix exactly what was asked.
