-- 0002_rls.sql — Row-level security policies
-- Enable RLS everywhere, then add explicit policies per the spec §5 matrix.

alter table profiles       enable row level security;
alter table categories     enable row level security;
alter table articles       enable row level security;
alter table learning_paths enable row level security;
alter table lessons        enable row level security;
alter table progress       enable row level security;
alter table bookmarks      enable row level security;
alter table questions      enable row level security;
alter table faq_items      enable row level security;
alter table page_views     enable row level security;

-- Helper: is the current user an admin?
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select coalesce(
    (select role = 'admin' from public.profiles where id = auth.uid()),
    false
  );
$$;

-- ── profiles ────────────────────────────────────────────────────────────────
create policy "profiles_select_own"
  on profiles for select using (auth.uid() = id or public.is_admin());

create policy "profiles_update_own"
  on profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "profiles_admin_all"
  on profiles for all using (public.is_admin()) with check (public.is_admin());

-- ── categories ──────────────────────────────────────────────────────────────
create policy "categories_anon_read"
  on categories for select using (true);

create policy "categories_admin_write"
  on categories for all using (public.is_admin()) with check (public.is_admin());

-- ── articles ────────────────────────────────────────────────────────────────
create policy "articles_public_read_published"
  on articles for select using (status = 'published' or public.is_admin());

create policy "articles_admin_write"
  on articles for all using (public.is_admin()) with check (public.is_admin());

-- ── learning_paths / lessons ────────────────────────────────────────────────
create policy "learning_paths_anon_read"
  on learning_paths for select using (true);

create policy "learning_paths_admin_write"
  on learning_paths for all using (public.is_admin()) with check (public.is_admin());

create policy "lessons_anon_read"
  on lessons for select using (true);

create policy "lessons_admin_write"
  on lessons for all using (public.is_admin()) with check (public.is_admin());

-- ── faq_items ───────────────────────────────────────────────────────────────
create policy "faq_anon_read"
  on faq_items for select using (true);

create policy "faq_admin_write"
  on faq_items for all using (public.is_admin()) with check (public.is_admin());

-- ── progress ────────────────────────────────────────────────────────────────
create policy "progress_select_own"
  on progress for select using (auth.uid() = user_id or public.is_admin());

create policy "progress_insert_own"
  on progress for insert with check (auth.uid() = user_id);

create policy "progress_delete_own"
  on progress for delete using (auth.uid() = user_id);

-- ── bookmarks ───────────────────────────────────────────────────────────────
create policy "bookmarks_select_own"
  on bookmarks for select using (auth.uid() = user_id or public.is_admin());

create policy "bookmarks_insert_own"
  on bookmarks for insert with check (auth.uid() = user_id);

create policy "bookmarks_delete_own"
  on bookmarks for delete using (auth.uid() = user_id);

-- ── questions ───────────────────────────────────────────────────────────────
-- Anonymous insert (rate-limited at the edge); admins read & update.
create policy "questions_anon_insert"
  on questions for insert with check (true);

create policy "questions_admin_read"
  on questions for select using (public.is_admin());

create policy "questions_admin_write"
  on questions for update using (public.is_admin()) with check (public.is_admin());

create policy "questions_admin_delete"
  on questions for delete using (public.is_admin());

-- ── page_views ──────────────────────────────────────────────────────────────
create policy "page_views_anon_insert"
  on page_views for insert with check (true);

create policy "page_views_admin_read"
  on page_views for select using (public.is_admin());
