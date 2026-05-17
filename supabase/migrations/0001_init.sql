-- 0001_init.sql — Islam · La Lumière d'Ayiti
-- All tables use UUID PKs. RLS is enabled in 0002_rls.sql.

create extension if not exists "pgcrypto";

-- 1. Profiles (extends auth.users)
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  preferred_lang text default 'ht' check (preferred_lang in ('ht','fr','en')),
  role text default 'user' check (role in ('user','admin')),
  created_at timestamptz default now()
);

-- Auto-create a profile row when a new auth.users row is inserted.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Categories
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_ht text not null,
  title_fr text,
  title_en text,
  description_ht text,
  icon text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 3. Articles
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category_id uuid references categories(id) on delete set null,
  title_ht text not null,
  title_fr text,
  title_en text,
  excerpt_ht text,
  body_ht text not null,
  body_fr text,
  body_en text,
  cover_image_url text,
  reading_time_min int,
  status text default 'draft' check (status in ('draft','published','archived')),
  published_at timestamptz,
  author_id uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists articles_status_idx on articles (status, published_at desc);
create index if not exists articles_category_idx on articles (category_id);

-- 4. Learning paths
create table if not exists learning_paths (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_ht text not null,
  description_ht text,
  audience text,
  cover_image_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 5. Lessons (ordered path -> article)
create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  path_id uuid references learning_paths(id) on delete cascade,
  article_id uuid references articles(id) on delete cascade,
  sort_order int not null,
  unique (path_id, sort_order)
);
create index if not exists lessons_path_idx on lessons (path_id, sort_order);

-- 6. Progress
create table if not exists progress (
  user_id uuid references profiles(id) on delete cascade,
  article_id uuid references articles(id) on delete cascade,
  completed_at timestamptz default now(),
  primary key (user_id, article_id)
);

-- 7. Bookmarks
create table if not exists bookmarks (
  user_id uuid references profiles(id) on delete cascade,
  article_id uuid references articles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, article_id)
);

-- 8. Questions (anonymous submissions)
create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  body text not null,
  category_id uuid references categories(id) on delete set null,
  reply_email text,
  status text default 'pending' check (status in ('pending','answered','rejected')),
  admin_answer text,
  answered_at timestamptz,
  created_at timestamptz default now()
);
create index if not exists questions_status_idx on questions (status, created_at desc);

-- 9. FAQ
create table if not exists faq_items (
  id uuid primary key default gen_random_uuid(),
  question_ht text not null,
  answer_ht text not null,
  category_id uuid references categories(id) on delete set null,
  sort_order int default 0,
  is_featured boolean default false
);

-- 10. Page views (lightweight analytics)
create table if not exists page_views (
  id bigserial primary key,
  path text not null,
  referrer text,
  user_agent text,
  created_at timestamptz default now()
);
create index if not exists page_views_path_idx on page_views (path, created_at desc);

-- updated_at trigger for articles
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists articles_set_updated_at on articles;
create trigger articles_set_updated_at
  before update on articles
  for each row execute function public.set_updated_at();
