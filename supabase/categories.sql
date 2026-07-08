-- Categories table for the Products catalogue
-- Run this once in the Supabase SQL Editor (Dashboard → SQL Editor → New query).
-- Safe to re-run: all statements are idempotent.

create table if not exists categories (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  slug          text not null,
  parent_id     uuid references categories(id) on delete restrict,
  description   text,
  image         text,
  is_active     boolean not null default true,
  display_order int not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- No duplicate names under the same parent (case-insensitive).
-- Top-level categories (parent_id null) are compared against each other via the zero-uuid sentinel.
create unique index if not exists categories_unique_name_per_parent
  on categories (coalesce(parent_id, '00000000-0000-0000-0000-000000000000'::uuid), lower(name));

-- Slugs are globally unique — products reference categories by slug.
create unique index if not exists categories_unique_slug
  on categories (lower(slug));

alter table categories enable row level security;

drop policy if exists "Public can read active categories" on categories;
create policy "Public can read active categories"
  on categories for select
  using (is_active = true);
-- Writes happen through the server-side service-role client, which bypasses RLS
-- (same pattern as the products and services tables).

-- ── Seed: existing categories (slugs must match the values already stored on product rows) ──

insert into categories (name, slug, display_order) values
  ('Plain Glass',        'plain',      0),
  ('Mirror',             'mirror',     10),
  ('Pattern Glass',      'pattern',    20),
  ('Toughened / Safety', 'toughened',  30),
  ('Decorative Glass',   'decorative', 40),
  ('Other Products',     'other',      50)
on conflict do nothing;

insert into categories (name, slug, parent_id, display_order)
select v.name, v.slug, c.id, v.ord
from (values
  ('Clear',              'clear',      'plain',      0),
  ('Tinted',             'tinted',     'plain',      10),
  ('One Way',            'one-way',    'plain',      20),
  ('Normal',             'normal',     'mirror',     0),
  ('Coloured',           'coloured',   'mirror',     10),
  ('Grooved',            'grooved',    'mirror',     20),
  ('Figured / Patterned','figured',    'pattern',    0),
  ('Annealed',           'annealed',   'toughened',  0),
  ('Tempered',           'tempered',   'toughened',  10),
  ('Laminated',          'laminated',  'toughened',  20),
  ('LED Mirror',         'led-mirror', 'decorative', 0),
  ('Bend Glass',         'bend',       'decorative', 10),
  ('Lacquered',          'lacquered',  'decorative', 20),
  ('Glass Blocks',       'blocks',     'other',      0),
  ('Vetropieno Brick',   'vetropieno', 'other',      10),
  ('Glass Murals',       'murals',     'other',      20)
) as v(name, slug, parent, ord)
join categories c on c.slug = v.parent and c.parent_id is null
on conflict do nothing;
