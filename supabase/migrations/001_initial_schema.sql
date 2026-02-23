-- ============================================================
-- ArtBay – Initial Schema (Migration 001)
-- ============================================================

-- Extension: UUID generation
create extension if not exists "uuid-ossp";

-- ── Profiles ──────────────────────────────────────────────────
-- Triggers automatically on auth.users insert (see trigger below)

create type user_role as enum ('guest', 'collector', 'artist', 'admin');

create table profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  role        user_role not null default 'collector',
  name        text not null,
  avatar_url  text,
  bio         text,
  created_at  timestamptz not null default now()
);

-- Trigger: auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', 'New User'));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── Artist Applications ───────────────────────────────────────

create type application_status as enum ('pending', 'approved', 'rejected');
create type art_category as enum (
  'tapestry', 'painting', 'ceramics', 'sculpture',
  'printmaking', 'textile', 'jewelry', 'photography'
);

create table artist_applications (
  id               uuid primary key default uuid_generate_v4(),
  user_id          uuid not null references profiles(id) on delete cascade,
  portfolio_url    text not null,
  category         art_category not null,
  proof_of_work_url text not null,
  status           application_status not null default 'pending',
  admin_note       text,
  created_at       timestamptz not null default now()
);

-- ── Artworks ──────────────────────────────────────────────────

create type artwork_status as enum ('draft', 'published', 'archived');
create type frame_type as enum (
  'bamboo_rod', 'pine_natural', 'pine_walnut_stain', 'oak_natural', 'none'
);

create table artworks (
  id                 uuid primary key default uuid_generate_v4(),
  artist_id          uuid not null references profiles(id) on delete cascade,
  title_pl           text not null,
  title_en           text not null,
  width_cm           numeric(6,1) not null,
  height_cm          numeric(6,1) not null,
  category           art_category not null,
  frame_type         frame_type not null default 'none',
  materials          text[] not null default '{}',
  main_photo_url     text not null,
  photos             jsonb not null default '[]',  -- ArtworkPhoto[]
  price_pln          numeric(10,2),
  external_shop_url  text not null,
  dominant_colors    text[] not null default '{}', -- hex codes
  status             artwork_status not null default 'draft',
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create trigger artworks_updated_at
  before update on artworks
  for each row execute procedure update_updated_at();

-- ── Creator Trail ─────────────────────────────────────────────

create type trail_media_type as enum ('photo', 'video');

create table creator_trail_items (
  id          uuid primary key default uuid_generate_v4(),
  artwork_id  uuid not null references artworks(id) on delete cascade,
  media_url   text not null,
  media_type  trail_media_type not null,
  caption     text,
  "order"     int not null default 0,
  created_at  timestamptz not null default now()
);

-- ── Moodboards ────────────────────────────────────────────────

create table moodboards (
  id            uuid primary key default uuid_generate_v4(),
  collector_id  uuid not null references profiles(id) on delete cascade,
  name          text not null,
  created_at    timestamptz not null default now()
);

create table moodboard_artworks (
  moodboard_id  uuid not null references moodboards(id) on delete cascade,
  artwork_id    uuid not null references artworks(id) on delete cascade,
  added_at      timestamptz not null default now(),
  primary key (moodboard_id, artwork_id)
);

-- ── Likes ─────────────────────────────────────────────────────

create table likes (
  user_id     uuid not null references profiles(id) on delete cascade,
  artwork_id  uuid not null references artworks(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (user_id, artwork_id)
);
