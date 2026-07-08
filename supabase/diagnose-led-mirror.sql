-- Read-only diagnostic. Run in Supabase Dashboard → SQL Editor → New query.
-- Paste the full result back so the actual cause can be identified.

select
  c.id,
  c.name,
  c.slug,
  c.is_active,
  c.parent_id,
  p.name  as parent_name,
  p.slug  as parent_slug,
  p.is_active as parent_is_active
from categories c
left join categories p on p.id = c.parent_id
where c.slug ilike '%led%mirror%' or c.name ilike '%led%mirror%'
order by c.created_at;
