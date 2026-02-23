-- ============================================================
-- ArtBay – Row Level Security Policies (Migration 002)
-- ============================================================

-- ── Enable RLS on all tables ─────────────────────────────────
alter table profiles enable row level security;
alter table artist_applications enable row level security;
alter table artworks enable row level security;
alter table creator_trail_items enable row level security;
alter table moodboards enable row level security;
alter table moodboard_artworks enable row level security;
alter table likes enable row level security;

-- ── Helper: get current user role ────────────────────────────
create or replace function get_my_role()
returns user_role language sql security definer stable as $$
  select role from profiles where id = auth.uid()
$$;

-- ── Profiles ─────────────────────────────────────────────────
-- Anyone can read public profiles
create policy "profiles_read_public" on profiles
  for select using (true);

-- Only own profile can be updated
create policy "profiles_update_own" on profiles
  for update using (auth.uid() = id);

-- Admins can update roles
create policy "profiles_admin_all" on profiles
  for all using (get_my_role() = 'admin');

-- ── Artist Applications ───────────────────────────────────────
-- Artists can create/read their own applications
create policy "applications_own_crud" on artist_applications
  for all using (auth.uid() = user_id);

-- Admins see all applications
create policy "applications_admin_read" on artist_applications
  for all using (get_my_role() = 'admin');

-- ── Artworks ─────────────────────────────────────────────────
-- Published artworks are public (even guests can read)
create policy "artworks_read_published" on artworks
  for select using (status = 'published');

-- Artists can manage their own artworks
create policy "artworks_artist_own" on artworks
  for all using (
    auth.uid() = artist_id
    and get_my_role() in ('artist', 'admin')
  );

-- Admins can manage all
create policy "artworks_admin_all" on artworks
  for all using (get_my_role() = 'admin');

-- ── Creator Trail ─────────────────────────────────────────────
-- Only authenticated collectors+ can see trail items
create policy "trail_collectors_read" on creator_trail_items
  for select using (
    auth.uid() is not null
    and get_my_role() in ('collector', 'artist', 'admin')
  );

-- Artists can manage their own artwork's trail
create policy "trail_artist_own" on creator_trail_items
  for all using (
    exists (
      select 1 from artworks a
      where a.id = artwork_id and a.artist_id = auth.uid()
    )
  );

-- ── Moodboards ────────────────────────────────────────────────
create policy "moodboards_own_crud" on moodboards
  for all using (auth.uid() = collector_id);

create policy "moodboard_artworks_own_crud" on moodboard_artworks
  for all using (
    exists (
      select 1 from moodboards m
      where m.id = moodboard_id and m.collector_id = auth.uid()
    )
  );

-- ── Likes ─────────────────────────────────────────────────────
-- Only logged-in users can like
create policy "likes_own_crud" on likes
  for all using (auth.uid() = user_id);

-- Count of likes is public
create policy "likes_read_all" on likes
  for select using (true);
