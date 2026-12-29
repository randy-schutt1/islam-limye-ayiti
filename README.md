# Islam — La Lumière d'Ayiti

Yon espas kalm pou aprann sou Izlam, an kreyòl, san presyon. A calm, premium
dawah platform in Haitian Creole.

## Tech stack

- **Next.js 16** (App Router, Turbopack) + TypeScript (strict)
- **Tailwind v4** + custom shadcn primitives + Framer Motion
- **Supabase** — auth, Postgres, storage, RLS
- **Vercel** — hosting + analytics
- pnpm · Node 20+

## Quickstart

```bash
pnpm install
cp .env.example .env.local      # fill in Supabase keys (optional in seed mode)
pnpm dev
```

Open <http://localhost:3000>. The site renders out of the bundled seed content
when Supabase env vars are missing, so you can preview every page before
wiring the database.

## Supabase setup

1. Create a Supabase project at <https://supabase.com>.
2. Apply the migrations:

   ```bash
   # using the Supabase CLI
   supabase link --project-ref <ref>
   supabase db push       # runs supabase/migrations/0001_init.sql + 0002_rls.sql
   psql "$SUPABASE_DB_URL" -f supabase/seed.sql
   ```
3. Generate fresh DB types:

   ```bash
   supabase gen types typescript --project-id <ref> > lib/supabase/types.ts
   ```
4. Fill `.env.local`:

   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...        # only used by Edge Functions later
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
5. Promote a user to admin once they have signed in:

   ```sql
   update profiles set role='admin' where id='<auth-user-id>';
   ```

## Deploy to Vercel

1. Push to GitHub, import the repo at <https://vercel.com/new>.
2. Add all `.env.local` keys under Project → Settings → Environment Variables
   (set `NEXT_PUBLIC_SITE_URL` to the production URL).
3. Deploy. Set Supabase Auth → URL Configuration redirect to
   `https://<your-domain>/auth/callback`.

## Adding content

1. Sign in with Google or magic link.
2. Promote your profile to `role='admin'` in Supabase.
3. Visit `/admin/atik/new`. Write in markdown. Use directive blocks:

   ```markdown
   :::ayah{ref="2:255"}
   Tradiksyon kreyòl la …
   :::

   :::callout{type=gentle}
   Yon nòt avèk swen pou sijè sansib.
   :::
   ```
4. Save as draft, then Publish.

## Adding a pamphlet

```bash
pip install pymupdf pillow
python3 scripts/add-pamphlet.py ki-moun-ki-allah final.pdf --cover cover.png \
  --title "Ki moun ki Allah?" --description "..." --order 1 --draft
```

From the two-sided folded sheet and the original cover image it makes a phone
PDF (the cover, then one panel per page), a smaller print PDF, the cover picture
and the entry that puts it at the top of `/resous`. Cover images are used whole
and never changed.

- `--draft`: saved in `drafts/bwochi/` with a stamp on every text panel. Shown in
  previews and `pnpm dev`, never on the live site. This repo is public, so
  pushed drafts can still be read on GitHub.
- `--approved-on YYYY-MM-DD`: use once the sheikh has signed it off. It goes
  live on the next production deploy, and its draft is removed.

## Adding a book

Books live at `/liv/<slug>`, with a card on `/resous`. The importer reads the
book's own web version (`index.html` and `img/`):

```bash
pip install beautifulsoup4
python3 scripts/import-book.py byenveni-nan-islam path/to/web --draft --only p1c05
```

- `--draft`: saved in `drafts/liv/`. Shown in previews and `pnpm dev` with a
  notice, never on the live site. This repo is public, so use `--only` to keep
  the other chapters' text out of it.
- `--approved-on YYYY-MM-DD`: after the sheikh signs the book off. The live site
  shows it on the next deploy, and the draft is removed.

## Project structure (abbreviated)

```
app/
  (marketing)/      # Homepage, articles, paths, FAQ, ask, contact, about
  (app)/            # Logged-in dashboard, progress, bookmarks
  (admin)/admin/    # Admin panel — articles, questions, paths, categories
  auth/             # Sign-in + OAuth callback
  api/              # Route handlers (questions, bookmarks, progress, admin)
components/
  ui/               # Local shadcn primitives (button, card, accordion, …)
  marketing/        # Hero, CategoryGrid, FAQ list, site nav
  article/          # Reading-progress, TOC, AyahCard, Callout, ArticleBody
  admin/            # ArticleEditor, QuestionModerator
  shared/           # Logo, LangSwitcher, SignInPanel
lib/
  content/          # Seed data + read API (Supabase-or-seed fallback)
  supabase/         # client / server / middleware helpers + DB types
  markdown.ts       # Remark/rehype pipeline with custom directives
  seo.ts            # buildMetadata() helper
supabase/
  migrations/       # 0001_init.sql, 0002_rls.sql
  seed.sql          # 12 categories, 12 article skeletons, 3 paths, 10 FAQ
proxy.ts            # Auth refresh + protected-route gate (Next 16 proxy)
```

## Build phases

| # | Phase | Status |
|---|---|---|
| 1 | Foundation (scaffold, brand, layout) | ✅ |
| 2 | Database (migrations + RLS + seed) | ✅ |
| 3 | Homepage (7 sections) | ✅ |
| 4 | Articles & learning paths | ✅ |
| 5 | Auth, dashboard, bookmarks | ✅ |
| 6 | FAQ, ask-a-question, contact | ✅ |
| 7 | Admin panel | ✅ |
| 8 | SEO, a11y, performance | ✅ |
| 9 | AI provider scaffold | ✅ (empty interface only) |

## Brand

- **Royal** `#0B2E8A` — primary
- **Crimson** `#D61F2C` — accent (Haitian flag motif only, never full-bleed)
- **Cream** `#F8F4ED` — page background
- **Sand** `#EFE7DA` — cards / elevated surfaces
- **Gold** `#D4A548` — section ornaments, learning-path numbers
- **Sage** `#567A5B` — completion / success

Tone: warm, intelligent, peaceful, certain. Never argues. Never mocks.
Re-read `../Islamik Dawah Website/Islamik dawah website.md` §1 before adding
any user-facing string.

## Content policy

Article bodies bundled in `lib/content/seed-articles.ts` and `supabase/seed.sql`
are **structural placeholders**. Real Haitian Creole religious content must be
written or reviewed by a qualified scholar before publication. No ayah
translation, hadith, or doctrinal claim should be generated by an AI source
without human review.

## License

TBD.
