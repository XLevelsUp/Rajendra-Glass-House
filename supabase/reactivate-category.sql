-- Run this in Supabase Dashboard → SQL Editor → New query.

-- STEP 1 (optional check first): confirm how many are currently inactive.
select
  c.id,
  c.name,
  c.slug,
  c.is_active,
  p.name as parent_name,
  p.slug as parent_slug
from categories c
left join categories p on p.id = c.parent_id
where c.is_active = false
order by p.display_order nulls first, c.display_order;

-- STEP 2: Reactivate ALL categories and subcategories.
update categories
set is_active = true, updated_at = now()
where is_active = false;

-- STEP 3: Verify — should return 0 rows (nothing left inactive).
select id, name, slug, is_active from categories where is_active = false;
