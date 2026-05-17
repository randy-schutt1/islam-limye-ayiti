# CLAUDE.md — Islam: La Lumière d'Haïti

> **Project spec for Claude Code.** Read this file completely before writing any code. Follow the phases in order. Do not skip the "Decisions already made" section — these are locked.

---

## 0. How to use this document

You are building a production Islamic dawah platform in Haitian Creole. This document is your single source of truth.

**Rules of engagement:**

1. **Do not ask questions that are already answered below.** If a decision is in §2, treat it as locked.
2. **Build in phases (§9).** Do not jump ahead. Finish Phase 1 before touching Phase 2.
3. **At the start of each phase**, output a short plan (5-10 bullets), then begin. At the end of each phase, run the acceptance checklist for that phase and report pass/fail.
4. **Stop and ask** only when a *new* ambiguity appears that this doc doesn't cover, or when an external credential is needed (Supabase URL, etc.).
5. **Never invent content.** All Haitian Creole copy must come from §11 or be flagged `// TODO(copy)` for human review. Do not generate religious content from your own knowledge — use the seed content provided.
   - **Exception (owner override, 2026-05-16):** owner has explicitly approved AI-drafted expansions of the 12 article bodies under a "draft-then-publish" workflow. AI drafts MUST land as `status: "draft"` only; nothing publishes until the owner clicks "Pibliye" in the admin editor. Preserve all existing ayah/hadith citations verbatim; do not invent new ones.
6. **Tone is non-negotiable.** Re-read §1 before writing any user-facing string.

---

## 1. Mission & Tone (read first, every time)

**Audience:** Haitian Creole speakers — Christians, secular people, and those raised around Vodou. Many will be encountering Islam for the first time. Some are afraid of it. Some are curious. Some are already exploring.

**Mission:** Introduce Islam clearly, calmly, and respectfully. Remove fear. Build trust.

**Voice:**
- Warm, intelligent, peaceful, certain.
- Speaks *with* the visitor, never *at* them.
- Never argues, mocks, or condescends — especially about Christianity or Vodou.
- Uses "nou" (we/us) inclusively, not tribally.

**Visual feel:** Apple cleanliness + Stripe spacing + editorial calm. Premium, not flashy.

**Forbidden:**
- Aggressive apologetics ("Christians are wrong about…")
- Political content
- Fear-based imagery (war, weapons, anger)
- Arab-centric defaults (assume Haitian context first)
- Generic mosque-website clichés (crescent-and-star stock art, green gradients, Arabic-only ornaments)
- Vodou mockery — address it gently, factually, with respect for the people, not the practice

**Litmus test for every page:** A first-time Haitian visitor should close the tab thinking: *"These people are calm, sincere, and certain."*

---

## 2. Decisions already made (do not re-ask)

| Area | Decision |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript (strict) |
| Styling | TailwindCSS + shadcn/ui |
| Animation | Framer Motion (subtle only — fades, slight slides, 200-400ms) |
| Icons | Lucide React |
| Backend | Supabase (auth, Postgres, storage, RLS) |
| ORM | Supabase client + generated types (no Prisma) |
| Forms | react-hook-form + zod |
| Deployment | Vercel |
| Package manager | pnpm |
| Node | 20 LTS |
| Fonts | Inter (body) + Plus Jakarta Sans (display) — via `next/font` |
| Primary language | Haitian Creole (`ht`). French (`fr`) and English (`en`) are stubs for Phase 2. |
| Auth methods | Email magic link + Google OAuth. No passwords in Phase 1. |
| Rich text | Tiptap (admin editor) |
| Image hosting | Supabase Storage + `next/image` |
| Analytics | Vercel Analytics + a `page_views` table for internal stats |
| AI provider | None in Phase 1. Phase 2 uses provider-agnostic abstraction in `/lib/ai/providers/`. |

If a tool isn't listed here, default to "the most boring, well-documented option that ships with Next.js or shadcn."

---

## 3. Brand tokens

Put these in `tailwind.config.ts` and `app/globals.css` as CSS variables. Never hardcode hex values in components.

```ts
// tailwind.config.ts theme.extend.colors
colors: {
  // Primary
  royal:   { DEFAULT: '#0B2E8A', 50: '#EEF2FB', 100: '#D6DEF2', 600: '#0B2E8A', 700: '#082369', 900: '#04153F' },
  crimson: { DEFAULT: '#D61F2C', 50: '#FCEBEC', 600: '#D61F2C', 700: '#A3171F' },
  // Neutrals
  cream:   '#F8F4ED',
  sand:    '#EFE7DA',
  ink:     '#1A1A1A',
  muted:   '#5B5B5B',
  // Accents
  gold:    { DEFAULT: '#D4A548', 600: '#B58A33' },
  sage:    { DEFAULT: '#567A5B', 600: '#3F5B43' },
}
```

**Usage rules:**
- `royal` is the primary brand color. Used for CTAs, links, logo.
- `crimson` is reserved for accents and the Haitian-flag motif — *never* full-bleed backgrounds.
- `cream` is the default page background. `sand` is for cards / elevated surfaces.
- `gold` is used sparingly — section dividers, decorative ornaments, learning-path numbers.
- `sage` is used for "success" / "completed lesson" states.

**Spacing scale:** stick to Tailwind defaults. Section vertical padding: `py-20 md:py-28`. Container max-width: `max-w-6xl mx-auto px-6`.

**Radius:** `rounded-2xl` for cards, `rounded-xl` for buttons, `rounded-full` for pills.

**Shadow:** custom `shadow-soft: 0 4px 24px -8px rgba(11, 46, 138, 0.08)`. No drop shadows beyond this.

---

## 4. File structure (build exactly this)

```
/
├── app/
│   ├── (marketing)/
│   │   ├── page.tsx                    # Homepage
│   │   ├── kisa-izlam-ye/page.tsx      # About Islam
│   │   ├── chemen/                     # Learning paths
│   │   │   ├── page.tsx                # Path index
│   │   │   └── [slug]/page.tsx         # Single path
│   │   ├── atik/                       # Articles
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── kesyon/page.tsx             # FAQ
│   │   ├── poze-kesyon/page.tsx        # Ask a question
│   │   ├── kontak/page.tsx
│   │   └── layout.tsx                  # Public layout (nav + footer)
│   ├── (app)/
│   │   ├── tablo/page.tsx              # User dashboard
│   │   ├── pwogre/page.tsx             # Progress tracker
│   │   ├── makedlivre/page.tsx         # Bookmarks
│   │   └── layout.tsx
│   ├── (admin)/
│   │   ├── admin/page.tsx              # Admin dashboard
│   │   ├── admin/atik/...              # Article CRUD
│   │   ├── admin/kesyon/...            # Question moderation
│   │   ├── admin/chemen/...            # Learning path builder
│   │   └── layout.tsx                  # Admin layout + auth gate
│   ├── auth/
│   │   ├── callback/route.ts           # OAuth callback
│   │   └── signin/page.tsx
│   ├── api/                            # Route handlers only when necessary
│   ├── layout.tsx                      # Root layout
│   ├── globals.css
│   ├── sitemap.ts
│   ├── robots.ts
│   └── opengraph-image.tsx
├── components/
│   ├── ui/                             # shadcn primitives (button, card, etc.)
│   ├── marketing/                      # Hero, CategoryGrid, FeatureCard, etc.
│   ├── article/                        # TOC, ReadingProgress, AyahCard, etc.
│   ├── admin/                          # AdminNav, EditorToolbar, etc.
│   └── shared/                         # Logo, LangSwitcher, ThemeProvider
├── features/                           # Vertical slices
│   ├── articles/
│   ├── learning-paths/
│   ├── questions/
│   └── bookmarks/
├── lib/
│   ├── supabase/
│   │   ├── client.ts                   # Browser client
│   │   ├── server.ts                   # Server client (RSC + route handlers)
│   │   ├── middleware.ts               # Auth refresh
│   │   └── types.ts                    # Generated DB types
│   ├── ai/
│   │   └── providers/                  # Phase 2 — leave as empty dir w/ README
│   ├── utils.ts
│   ├── seo.ts
│   └── constants.ts
├── hooks/
├── types/
├── content/
│   └── seed/                           # Markdown seed content (§11)
├── supabase/
│   ├── migrations/
│   └── seed.sql
├── middleware.ts
├── .env.example
├── README.md
├── package.json
└── tsconfig.json
```

**Component conventions:**
- One component per file, default export.
- Server Component by default. Add `'use client'` only when you need state, effects, or browser APIs.
- Prop types defined inline above the component, never imported from a `types.ts` in the same folder.
- File names: `kebab-case.tsx`. Component names: `PascalCase`.

---

## 5. Database schema (Supabase)

Generate as `supabase/migrations/0001_init.sql`. Use UUIDs everywhere. RLS on every table.

```sql
-- 1. Profiles (extends auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  preferred_lang text default 'ht' check (preferred_lang in ('ht','fr','en')),
  role text default 'user' check (role in ('user','admin')),
  created_at timestamptz default now()
);

-- 2. Categories
create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_ht text not null,
  title_fr text,
  title_en text,
  description_ht text,
  icon text,           -- lucide icon name
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 3. Articles
create table articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category_id uuid references categories(id),
  title_ht text not null,
  title_fr text,
  title_en text,
  excerpt_ht text,
  body_ht text not null,        -- markdown
  body_fr text,
  body_en text,
  cover_image_url text,
  reading_time_min int,
  status text default 'draft' check (status in ('draft','published','archived')),
  published_at timestamptz,
  author_id uuid references profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4. Learning paths
create table learning_paths (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_ht text not null,
  description_ht text,
  audience text,            -- 'beginner' | 'christian' | 'revert' | etc.
  cover_image_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 5. Lessons (path -> article join, ordered)
create table lessons (
  id uuid primary key default gen_random_uuid(),
  path_id uuid references learning_paths(id) on delete cascade,
  article_id uuid references articles(id),
  sort_order int not null,
  unique (path_id, sort_order)
);

-- 6. Progress
create table progress (
  user_id uuid references profiles(id) on delete cascade,
  article_id uuid references articles(id) on delete cascade,
  completed_at timestamptz default now(),
  primary key (user_id, article_id)
);

-- 7. Bookmarks
create table bookmarks (
  user_id uuid references profiles(id) on delete cascade,
  article_id uuid references articles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, article_id)
);

-- 8. Questions (anonymous submissions)
create table questions (
  id uuid primary key default gen_random_uuid(),
  body text not null,
  category_id uuid references categories(id),
  reply_email text,                   -- optional, encrypted at rest if possible
  status text default 'pending' check (status in ('pending','answered','rejected')),
  admin_answer text,
  answered_at timestamptz,
  created_at timestamptz default now()
);

-- 9. FAQ
create table faq_items (
  id uuid primary key default gen_random_uuid(),
  question_ht text not null,
  answer_ht text not null,
  category_id uuid references categories(id),
  sort_order int default 0,
  is_featured boolean default false
);

-- 10. Page views (lightweight analytics)
create table page_views (
  id bigserial primary key,
  path text not null,
  referrer text,
  user_agent text,
  created_at timestamptz default now()
);
```

**RLS policies** (write these in migration `0002_rls.sql`):

| Table | Anon read | Auth read | Auth write | Admin write |
|---|---|---|---|---|
| `articles` (status=published) | ✅ | ✅ | ❌ | ✅ |
| `categories` | ✅ | ✅ | ❌ | ✅ |
| `learning_paths`, `lessons` | ✅ | ✅ | ❌ | ✅ |
| `faq_items` | ✅ | ✅ | ❌ | ✅ |
| `progress`, `bookmarks` | ❌ | own rows only | own rows only | ✅ |
| `questions` | ❌ | own (by session) | insert only | ✅ |
| `profiles` | ❌ | own row | own row | ✅ |
| `page_views` | ❌ | ❌ | insert only | ✅ |

Admin check: `(select role from profiles where id = auth.uid()) = 'admin'`.

---

## 6. Pages — detailed specs

### 6.1 Homepage (`app/(marketing)/page.tsx`)

Sections, in order:

1. **Hero (split layout)**
   - Left (60%): H1 `Byenvini sou chemen verite ak limyè.` + sub `Yon espas kalm pou aprann sou Izlam, an kreyòl, san presyon.` + two CTAs.
   - Right (40%): cinematic image — Haitian coastline at golden hour, soft overlay. Use `next/image` with `priority`. Aspect ratio 4:5 on desktop, full-width on mobile (hero stacks vertically below `md`).
   - CTAs: primary `Kisa Izlam ye?` → `/kisa-izlam-ye`. Secondary `Gade kijan sa fonksyone` → smooth-scroll to "How it works" section.
   - Background: `bg-cream`. No gradient.

2. **Trust strip** — three short signals in a row (icon + 2-word label). E.g. `Pawòl klè`, `Repons onèt`, `San jijman`. No logos.

3. **Category grid** (12 cards — list in §11.2)
   - 3 cols desktop, 2 cols tablet, 1 col mobile.
   - Each card: number badge (gold, top-left), thumbnail (16:10), title, 1-line description, `Li plis →`.
   - Hover: lift + shadow-soft.
   - Card click → article or category page.

4. **Featured learning path** — single large promo card. "Chemen pou kòmanse" with progress bar (0% for logged-out, real % for logged-in).

5. **Question prompt** — full-width band, `bg-sand`. "Ou gen yon kesyon? Poze l anonim." → `/poze-kesyon`.

6. **Latest articles** — 3 cards horizontal.

7. **Footer** (see §6.8).

### 6.2 Article page (`app/(marketing)/atik/[slug]/page.tsx`)

Server Component. Fetches by slug, returns 404 if not published.

Layout (desktop, 3 columns inside `max-w-6xl`):
- Left rail (`hidden lg:block`, sticky): TOC built from H2/H3 in body.
- Center (max-width `prose` ~680px): breadcrumb → title → meta row (reading time, date, category) → cover image → body → "Sous & verse" (citations block) → bookmark button → share buttons → related articles.
- Right rail: empty on most pages; reserved for future "Ask about this article".

Top: thin `ReadingProgress` bar fixed to viewport top.

Body styling: use Tailwind `@tailwindcss/typography` plugin. Customize prose colors to brand. Quranic ayah and hadith get a special `<AyahCard>` component — `bg-sand`, gold left-border, calligraphic feel without using actual Arabic-only fonts.

Admin can embed callouts via custom markdown: `:::callout{type=info}` and `:::ayah{ref="2:255"}`.

### 6.3 Learning path (`app/(marketing)/chemen/[slug]/page.tsx`)

- Hero: path title, audience badge, estimated time, "Kòmanse" CTA (or "Kontinye" if user has progress).
- Lesson list: ordered cards with checkmarks for completed ones (sage green).
- Progress bar at top of lesson list.
- After last lesson: "Pwochèn etap" recommendation.

### 6.4 FAQ (`app/(marketing)/kesyon/page.tsx`)

- Category filter chips (top).
- Accordion list (shadcn `Accordion`).
- Each item: question → expand → answer (markdown rendered) → "Te itil?" feedback (optional, Phase 2).

### 6.5 Ask a question (`app/(marketing)/poze-kesyon/page.tsx`)

Form fields:
- Textarea (required, min 10 chars, max 2000)
- Category select (optional)
- Email (optional, with copy: `Si ou vle yon repons prive`)
- Submit button.

After submit: success state with calm message. Never echo the email back in the URL or response body.

Validation: zod schema. CSRF: rely on Supabase RLS (insert-only policy on `questions`).

### 6.6 Auth (`app/auth/signin/page.tsx`)

Two buttons: Google, Email. Email opens a small form for magic link. After link sent: "Tcheke imèl ou."

### 6.7 Dashboard (`app/(app)/tablo/page.tsx`)

For logged-in users only. Middleware redirects unauthenticated users to `/auth/signin`.

Sections:
- "Kontinye aprann" — last in-progress article.
- "Pwogre w" — progress across learning paths.
- "Atik ou makedlivre" — bookmarks list.

### 6.8 Footer (every public page)

3 columns + bottom row:
- Col 1: brand logo + tagline.
- Col 2: navigation (Kisa Izlam ye, Chemen, Atik, Kesyon).
- Col 3: secondary (Kontak, Poze kesyon, Konsènan).
- Bottom row: `© 2026 Islam — La Lumière d'Haïti` + language switcher (stub) + small Haitian-flag color accent (thin 3px line, blue/red).

### 6.9 Admin (`app/(admin)/admin/...`)

Auth-gated by middleware checking `profiles.role = 'admin'`.

- **Dashboard**: counts (articles published, questions pending, total users) + last 7 days page views chart.
- **Articles**: list table → editor (Tiptap, with markdown export). Draft/publish toggle. Cover image upload to Supabase Storage.
- **Questions**: queue of pending → answer textarea → publish answer (or reject). If user provided email, "Send reply" button calls a Supabase Edge Function (stub in Phase 1, log to console).
- **Learning paths**: drag-to-reorder lessons (use `@dnd-kit/core`).
- **Categories**: simple CRUD.

Admin styling: same brand, but denser. Use `Table`, `Card`, `Dialog` from shadcn. No marketing flourishes.

---

## 7. Components to build (shadcn + custom)

**Install via shadcn CLI:** `button`, `card`, `input`, `textarea`, `select`, `accordion`, `dialog`, `dropdown-menu`, `avatar`, `badge`, `progress`, `tabs`, `table`, `toast`, `sheet`, `separator`, `skeleton`.

**Custom components (build these explicitly):**

| Component | Purpose | Notes |
|---|---|---|
| `<Logo />` | Brand mark | SVG, inline. Open book + minaret silhouette, royal+gold. Provide light + dark variants. |
| `<Hero />` | Homepage hero | Split layout, respects mobile stacking. |
| `<CategoryCard />` | Homepage grid | Numbered badge, hover lift. |
| `<ArticleCard />` | Article previews | Used in lists. |
| `<ReadingProgress />` | Top scroll bar | Use Framer Motion `useScroll`. |
| `<TableOfContents />` | Sticky TOC | Auto-builds from H2/H3. IntersectionObserver for active state. |
| `<AyahCard />` | Quran citation | `bg-sand`, gold border-left, ref + translation. |
| `<HadithCard />` | Hadith citation | Same pattern, slightly different ornament. |
| `<Callout />` | Inline note | Variants: info, note, gentle (for sensitive topics). |
| `<ProgressBar />` | Learning path % | Animated fill on mount. |
| `<LangSwitcher />` | HT/FR/EN | Phase 1: HT only active, others disabled with tooltip. |
| `<BookmarkButton />` | Toggle bookmark | Optimistic update, falls back gracefully when logged out (prompts sign-in). |
| `<QuestionForm />` | Ask-a-question | react-hook-form + zod. |
| `<AdminEditor />` | Tiptap wrapper | Configured for markdown export, with custom blocks. |

---

## 8. SEO, metadata, accessibility, performance

### SEO
- `metadata` export on every page (title, description, openGraph, twitter).
- Dynamic OG images via `app/opengraph-image.tsx` (use brand colors).
- `sitemap.ts` queries Supabase for published articles + paths.
- `robots.ts` allows all in production, disallows all in preview.
- JSON-LD `Article` schema on article pages.
- `hreflang` tags ready for FR/EN (Phase 2) but only `ht` active.

### Accessibility
- All interactive elements keyboard-reachable.
- Focus rings: `focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2`.
- Color contrast: WCAG AA minimum. Run `axe` in dev.
- All images have alt text. Decorative images: `alt=""`.
- Form errors announced via `aria-describedby`.
- Skip-to-content link in root layout.
- `lang="ht"` on `<html>`.

### Performance
- Server Components by default.
- `next/image` everywhere. `priority` only on hero.
- Fonts via `next/font` with `display: 'swap'`.
- No client-side data fetching on public pages — fetch in RSC.
- Article body: parse markdown server-side (use `remark` + `rehype`).
- Lighthouse target: Performance ≥95, Accessibility ≥95, Best Practices ≥95, SEO ≥95.

---

## 9. Build phases

**Each phase ends with a checkpoint. Run the checklist. Report results. Wait for "continue" before next phase if anything fails.**

### Phase 1 — Foundation (do this first, fully)
- [ ] Scaffold Next.js 15 + TS + Tailwind + shadcn.
- [ ] Set up `lib/supabase/{client,server,middleware}.ts`.
- [ ] Add `tailwind.config.ts` with brand tokens from §3.
- [ ] Configure fonts via `next/font`.
- [ ] Build `<Logo />`, root layout, marketing layout, basic nav + footer.
- [ ] Create `.env.example` + README quickstart.

**Checklist:** `pnpm dev` runs. Home page shows brand colors, logo, nav, footer. No console errors. Lighthouse ≥90 on blank home.

### Phase 2 — Database
- [ ] Write `supabase/migrations/0001_init.sql` (§5).
- [ ] Write `supabase/migrations/0002_rls.sql`.
- [ ] Generate types: `supabase gen types typescript --local > lib/supabase/types.ts`.
- [ ] Seed script (`supabase/seed.sql`) with 12 categories, 6 articles, 3 learning paths, 10 FAQ items from §11.

**Checklist:** Migrations run clean. RLS prevents anon from reading drafts. Seed populates correctly.

### Phase 3 — Homepage
- [ ] Build all 7 homepage sections (§6.1).
- [ ] Wire category grid to live Supabase data.
- [ ] Wire latest articles section.
- [ ] Mobile responsive at 320px, 768px, 1024px, 1440px.

**Checklist:** Homepage matches §6.1 exactly. No layout shift. Hero image loads with priority.

### Phase 4 — Articles & Learning Paths
- [ ] Article list + detail pages.
- [ ] TOC + ReadingProgress + AyahCard + Callout.
- [ ] Learning path index + detail.
- [ ] Markdown parsing with custom directives.

**Checklist:** All seed articles render. TOC tracks scroll. Citations look distinct.

### Phase 5 — Auth, Dashboard, Interactions
- [ ] Sign-in page (Google + magic link).
- [ ] Middleware auth refresh.
- [ ] Dashboard, bookmarks, progress tracking.
- [ ] Bookmark toggle with optimistic UI.

**Checklist:** Can sign in, bookmark, see bookmarks persisted across sessions.

### Phase 6 — FAQ, Ask-a-Question, Contact
- [ ] FAQ page with category filter.
- [ ] Question submission form.
- [ ] Contact page (static or simple form).

**Checklist:** Submitting a question creates a row in `questions` with `status=pending`.

### Phase 7 — Admin Panel
- [ ] Admin layout + auth gate.
- [ ] Dashboard with counts.
- [ ] Article CRUD + Tiptap editor.
- [ ] Question moderation queue.
- [ ] Learning path builder (drag to reorder).

**Checklist:** Admin (with `role='admin'`) can create an article, publish it, see it on the public site. Non-admin users get 404 on `/admin`.

### Phase 8 — SEO, A11y, Performance, Deploy
- [ ] All metadata + OG images.
- [ ] Sitemap, robots, JSON-LD.
- [ ] Axe a11y pass.
- [ ] Lighthouse pass (≥95 across the board).
- [ ] README updated with deploy instructions.
- [ ] `.env.example` complete.

**Checklist:** Final Lighthouse report ≥95 on all four scores. Zero axe critical issues. README has step-by-step deploy.

### Phase 9 (not for this build) — AI layer scaffold
- Create `/lib/ai/providers/` directory with a `Provider` interface and a `README.md` describing the planned shape. Do not implement.

---

## 10. Environment variables (`.env.example`)

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# OAuth (Supabase handles Google internally; nothing needed here unless using direct)

# (Phase 2)
# AI_PROVIDER=
# AI_API_KEY=
```

---

## 11. Seed content (use exactly this — do not paraphrase or invent)

### 11.1 Tone reminders for all copy
- Use familiar `ou`, not formal forms.
- Short sentences. Plain words.
- When citing Quran or Hadith, always include the reference (e.g. `Koran 2:255`).
- Never translate Allah as anything other than `Allah`.
- Use `Pwofèt Muhammad ﷺ` on first mention per page, then `Pwofèt la`.

### 11.2 The 12 homepage categories

| # | Slug | Title (HT) | One-line description (HT) |
|---|---|---|---|
| 01 | `kisa-izlam-ye` | Kisa Izlam ye? | Yon entwodiksyon senp ak klè. |
| 02 | `kiyes-allah-ye` | Kiyès Allah ye? | Kreyatè a, sèl Bondye a. |
| 03 | `poukisa-nou-egziste` | Poukisa nou egziste? | Sans lavi a, selon Izlam. |
| 04 | `tawhid` | Ki sa ki Tawhid? | Inite Bondye — kè a nan lafwa a. |
| 05 | `pwofet-muhammad` | Kiyès Pwofèt Muhammad ﷺ ye? | Lavi l, mesaj li, karaktè li. |
| 06 | `koran-an` | Koran an | Liv Bondye voye bay limanite. |
| 07 | `apre-lanmo` | Apre lanmò | Sa Izlam di sou lavi etènèl. |
| 08 | `jezi-nan-izlam` | Jezi nan Izlam | Yon pwofèt nou renmen anpil. |
| 09 | `danje-vodou` | Danje Vodou | Yon konvèsasyon respektye sou laverite. |
| 10 | `ere-sou-izlam` | Erè sou Izlam | Klarifikasyon ak verite. |
| 11 | `hijab` | Hijab nan Izlam | Sa li ye, sa li pa ye. |
| 12 | `dwa-fanm` | Dwa fanm nan Izlam | Diyite, respè, ak lajistis. |

### 11.3 Hero copy
- H1: `Byenvini sou chemen verite ak limyè.`
- Sub: `Yon espas kalm pou aprann sou Izlam, an kreyòl, san presyon.`
- CTA 1: `Kisa Izlam ye?`
- CTA 2: `Gade kijan sa fonksyone`

### 11.4 Trust strip
- `Pawòl klè`
- `Repons onèt`
- `San jijman`

### 11.5 FAQ (seed 10 items)

1. **Q:** Èske Mizilman adore Pwofèt Muhammad ﷺ?
   **A:** Non. Mizilman adore sèlman Allah. Pwofèt Muhammad ﷺ se yon mesaje — yon moun Bondye chwazi pou pote mesaj la. Nou respekte l, men nou pa adore l.

2. **Q:** Èske Izlam kont Jezi?
   **A:** Pa ditou. Mizilman renmen Jezi (Issa ﷺ) anpil. Nou kwè li te yon gwo pwofèt, ne nan yon vyèj (Mari), e li te fè mirak. Diferans la se sou ki sa li ye — Izlam di li se yon pwofèt, pa Bondye.

3. **Q:** Èske fanm oblije mete hijab?
   **A:** Hijab se yon kòmandman nan Izlam pou fanm Mizilman. Men, lafwa kòmanse nan kè a. Pèsonn pa ka fòse yon moun. Anpil fanm chwazi mete l ak fyète kòm yon ekspresyon lafwa yo.

4. **Q:** Èske Vodou ak Izlam menm bagay?
   **A:** Non. Yo trè diferan. Vodou gen plizyè lwa ak espri. Izlam ansenye gen yon sèl Bondye, Allah, ki pa gen patnè. Nou pa jije moun ki pratike Vodou — nou jis envite yo dekouvri yon lòt chemen.

5. **Q:** Èske Mizilman kwè nan Bib la?
   **A:** Mizilman kwè Bondye te voye liv anvan Koran an — Tora a (bay Moyiz), Zabour la (bay David), Enjil la (bay Jezi). Men nou kwè mesaj orijinal yo te chanje ak tan. Koran an se dènye revelasyon an, kenbe nan fòm orijinal li.

6. **Q:** Èske Izlam vyolan?
   **A:** Non. Pawòl "Izlam" vle di "lapè" e "soumisyon ak Bondye". Aksyon kèk moun pa reprezante relijyon an. Koran an di: "Pa gen okenn fòs nan relijyon" (2:256).

7. **Q:** Kijan yon moun vin Mizilman?
   **A:** Yon sèl deklarasyon ki rele Shahada: "Mwen temwaye gen yon sèl Bondye, Allah, e Muhammad ﷺ se mesaje l." Sa a se kòmansman an. Tout rès la se aprantisaj.

8. **Q:** Èske Mizilman gen menm Bondye ak Kretyen ak Jwif?
   **A:** Wi. "Allah" se tradiksyon arab pou "Bondye" — menm pawòl Kretyen Arab itilize lè yo lapriyè. Nou tout adore Bondye Abraram nan.

9. **Q:** Kisa lapriyè a ye nan Izlam?
   **A:** Mizilman fè salat senk fwa pa jou. Se yon kontak dirèk ak Allah, san entèmedyè. Li gen mouvman ak pawòl espesifik, men kè a se sa ki konte plis.

10. **Q:** Èske Izlam aksepte Ayisyen?
    **A:** Wi, san kondisyon. Izlam pa gen nasyon. Pwofèt la ﷺ te di: "Yon Arab pa siperyè a yon non-Arab, sof nan krent Bondye." Tout moun egal devan Allah.

### 11.6 Seed article skeletons

Provide one full article per category for seed. For Phase 1, write *placeholder* bodies with this structure (admin can replace later):

```markdown
# {Title}

> {One-sentence summary in italic}

## Entwodiksyon
{2-3 paragraphs introducing the topic gently}

## {Section 2 heading}
{Content}

:::ayah{ref="2:255"}
{Translation of ayah in Haitian Creole}
:::

## {Section 3 heading}
{Content}

## Konklizyon
{2-3 paragraphs}
```

Flag all article bodies with `// TODO(copy): seed article body — needs review by Haitian Creole Islamic scholar`. **Do not generate religious content yourself.** Use the heading structure only.

### 11.7 Learning paths (3)

1. `chemen-debitan` — "Chemen Debitan" — for beginners (lessons: articles 1-6)
2. `chemen-kretyen` — "Chemen pou Vizitè Kretyen" — for Christian visitors (lessons: 8, 5, 2, 4, 6)
3. `chemen-revè` — "Chemen pou Nouvo Mizilman" — for reverts (lessons: 9 + new articles to be added)

---

## 12. README.md requirements

The final `README.md` must contain:

1. Project name + 1-sentence mission.
2. Tech stack list.
3. **Quickstart** (5 numbered steps from clone to `pnpm dev`).
4. **Supabase setup** (create project → run migrations → seed → set env vars).
5. **Deploy to Vercel** (3 steps).
6. **Adding content** (how to add an article via admin).
7. **Project structure** (copy from §4, abbreviated).
8. **Brand guide** (link to §3 colors + tone reminder).
9. **License** — placeholder, ask user.

---

## 13. What "done" looks like

A reviewer should be able to:

1. Clone the repo, run `pnpm install && pnpm dev`, and see the homepage at `localhost:3000` with seed data showing within 5 minutes (after env vars are set).
2. Sign in with Google.
3. Bookmark an article. Sign out. Sign in again. Bookmark persists.
4. Submit a question anonymously.
5. As admin: log in, create an article, publish it, see it on the public site.
6. Run Lighthouse on `/` and see ≥95 across all four categories.
7. Run `pnpm build` with zero errors and zero warnings.

If all 7 pass, the project is shipped.

---

## 14. Final notes for Claude Code

- **When in doubt about copy, write the English placeholder and tag `// TODO(copy)`.** Never invent Creole.
- **When in doubt about religious content, leave a structural placeholder.** Never generate ayah translations, hadith, or doctrinal claims yourself.
- **Prefer boring over clever.** Server components, plain forms, no exotic libraries.
- **Commit frequently.** One commit per checklist item, conventional commits format.
- **Read this file again before each phase.** Especially §1 (tone) and §2 (locked decisions).

End of spec.
