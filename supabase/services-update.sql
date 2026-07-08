-- ─────────────────────────────────────────────────────────────────────────────
-- Replace the services catalogue with the new taxonomy.
--   category = 'commercial'  → Commercial
--   category = 'residential' → Residential
--   category = 'both'        → Residential and commercial
--
-- Run this in the Supabase SQL editor (or `psql`). It is wrapped in a transaction
-- and is safe to re-run: it clears all existing services, then upserts by slug.
-- Descriptions/specs are starter drafts — refine anytime at /admin/services.
-- Images reuse existing files in /public/services; swap them in the admin panel.
-- ─────────────────────────────────────────────────────────────────────────────

BEGIN;

-- Clean slate (matches "Replace all").
DELETE FROM services;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) VALUES

-- ── Commercial ──────────────────────────────────────────────────────────────
('Glass Door', 'glass-door', 'commercial',
 'Toughened glass doors for shops, offices, and showrooms — floor-spring or patch-fitting systems with premium handles and locks.',
 '[{"label":"Glass","value":"Toughened 10–12 mm"},{"label":"Fitting","value":"Floor spring / patch"},{"label":"Hardware","value":"SS / designer handles"},{"label":"Application","value":"Shops, offices, showrooms"}]'::jsonb,
 '{"/services/designer-door-glass.webp"}', 'cover', 10, true),

('Elevation Glass', 'elevation-glass', 'commercial',
 'Building elevation and facade glazing that gives commercial exteriors a sleek, modern finish with reflective or tinted glass.',
 '[{"label":"Glass","value":"Reflective / tinted"},{"label":"System","value":"Structural / semi-unitised"},{"label":"Finish","value":"High reflectivity"},{"label":"Application","value":"Facades, elevations"}]'::jsonb,
 '{"/services/showroom-facade.webp","/services/structural-glass1.webp"}', 'cover', 20, true),

('Glass Cabin', 'glass-cabin', 'commercial',
 'Frameless and slim-frame glass cabins for offices — private cabins and meeting rooms in clear, frosted, or tinted glass.',
 '[{"label":"Frame","value":"Frameless / slim-frame"},{"label":"Glass","value":"Clear / frosted / tinted"},{"label":"Acoustic","value":"Optional glazing"},{"label":"Application","value":"Office cabins, meeting rooms"}]'::jsonb,
 '{"/services/office-partition1.webp","/services/office-partition2.webp"}', 'cover', 30, true),

('Automatic Glass Door', 'automatic-glass-door', 'commercial',
 'Sensor-activated automatic sliding glass doors for retail and commercial entrances, with toughened safety glass and reliable motors.',
 '[{"label":"Activation","value":"Motion / presence sensor"},{"label":"Glass","value":"Toughened safety"},{"label":"Frame","value":"Aluminium / SS"},{"label":"Application","value":"Retail, offices, hospitals"}]'::jsonb,
 '{"/services/sensor-door1.webp"}', 'cover', 40, true),

('Spider Fitting Glass', 'spider-fitting-glass', 'commercial',
 'Spider-fitting glass facades and canopies for a bold frameless look, using bolted point-fixings on toughened glass.',
 '[{"label":"Fitting","value":"2-arm / 4-arm spider"},{"label":"Glass","value":"Toughened / laminated"},{"label":"Thickness","value":"10 mm – 19 mm"},{"label":"Application","value":"Lobbies, showrooms"}]'::jsonb,
 '{"/services/spider-fitting1.webp","/services/spider-fitting2.webp"}', 'cover', 50, true),

('Railings', 'railings', 'commercial',
 'Glass railings for commercial staircases, balconies, and mezzanines — toughened panels with stainless steel or clamp fixings.',
 '[{"label":"Glass","value":"Toughened / laminated"},{"label":"Fixing","value":"SS / clamp / channel"},{"label":"Height","value":"Code-compliant"},{"label":"Application","value":"Stairs, balconies, atriums"}]'::jsonb,
 '{"/services/balcony-glassrailing1.webp","/services/staircase-glass1.webp"}', 'cover', 60, true),

-- ── Residential ─────────────────────────────────────────────────────────────
('Staircase Glass Railings', 'staircase-glass-railings', 'residential',
 'Elegant glass railings for home staircases — full-height toughened panels with polished edges and slim fittings.',
 '[{"label":"Glass","value":"Toughened 10–12 mm"},{"label":"Edge","value":"Polished"},{"label":"Fixing","value":"Standoff / channel"},{"label":"Application","value":"Home staircases"}]'::jsonb,
 '{"/services/staircase-glass1.webp","/services/staircase-glass2.webp"}', 'cover', 70, true),

('Balcony Glass Railings', 'balcony-glass-railings', 'residential',
 'Frameless and channel-fixed balcony glass railings that keep views open while adding a clean, modern safety barrier.',
 '[{"label":"System","value":"Frameless / channel"},{"label":"Thickness","value":"12 mm – 19 mm"},{"label":"Finish","value":"Full transparency"},{"label":"Application","value":"Balconies, decks"}]'::jsonb,
 '{"/services/balcony-glassrailing1.webp","/services/balcony-glassrailing2.webp"}', 'cover', 80, true),

('Shower Partition', 'shower-partition', 'residential',
 'Fixed and hinged glass shower partitions in toughened glass — a simple, durable way to separate wet and dry areas.',
 '[{"label":"Glass","value":"Toughened 8–10 mm"},{"label":"Type","value":"Fixed / hinged"},{"label":"Hardware","value":"SS / brass"},{"label":"Application","value":"Bathrooms"}]'::jsonb,
 '{"/services/shower-enclosure1.webp","/services/shower-enclosure2.webp"}', 'cover', 90, true),

('Mirrors Installation', 'mirrors-installation', 'residential',
 'Supply and professional installation of wall, bathroom, and dressing mirrors with safety backing and precise fixing.',
 '[{"label":"Types","value":"Wall / bathroom / dressing"},{"label":"Edges","value":"Bevelled / polished"},{"label":"Backing","value":"Safety film"},{"label":"Application","value":"Homes"}]'::jsonb,
 '{"/services/wall-mirror1.webp","/services/bathroom-mirror.webp"}', 'cover', 100, true),

('Push Pull Shower', 'push-pull-shower', 'residential',
 'Push-pull hinged shower doors for compact bathrooms — space-saving glass doors that open both ways.',
 '[{"label":"Door","value":"Push-pull hinge"},{"label":"Glass","value":"Toughened 8–10 mm"},{"label":"Hardware","value":"SS pivots"},{"label":"Application","value":"Compact bathrooms"}]'::jsonb,
 '{"/services/shower-enclosures.webp","/services/shower-enclosure1.webp"}', 'cover', 110, true),

('Sliding Shower', 'sliding-shower', 'residential',
 'Sliding glass shower enclosures with smooth roller systems — ideal where swing space is limited.',
 '[{"label":"Door","value":"Sliding roller"},{"label":"Glass","value":"Toughened 8–10 mm"},{"label":"Track","value":"Aluminium / SS"},{"label":"Application","value":"Bathrooms"}]'::jsonb,
 '{"/services/shower-enclosure2.webp","/services/shower-enclosures.webp"}', 'cover', 120, true),

('Aluminum Shower', 'aluminum-shower', 'residential',
 'Aluminium-framed shower enclosures — sturdy, budget-friendly, and available in multiple finishes.',
 '[{"label":"Frame","value":"Aluminium"},{"label":"Glass","value":"Toughened / frosted"},{"label":"Finish","value":"Multiple colours"},{"label":"Application","value":"Bathrooms"}]'::jsonb,
 '{"/services/shower-enclosure1.webp"}', 'cover', 130, true),

('Aristo Glass', 'aristo-glass', 'residential',
 'Aristo-style lacquered glass shutters for wardrobes and kitchens — glossy, easy-clean coloured glass panels.',
 '[{"label":"Type","value":"Lacquered shutter glass"},{"label":"Finish","value":"High-gloss"},{"label":"Colours","value":"Custom RAL shades"},{"label":"Application","value":"Wardrobes, kitchens"}]'::jsonb,
 '{"/services/lacquered1.webp","/services/lacquered2.webp"}', 'cover', 140, true),

('Pergola', 'pergola', 'residential',
 'Toughened laminated glass pergola and canopy systems for terraces and sit-outs — weatherproof cover with an open feel.',
 '[{"label":"Glass","value":"Laminated 11.5–17.5 mm"},{"label":"Structure","value":"MS / aluminium"},{"label":"Weather","value":"Water-tight"},{"label":"Application","value":"Terraces, sit-outs"}]'::jsonb,
 '{"/services/perogala1.webp","/services/perogala2.webp"}', 'cover', 150, true),

-- ── Residential and commercial ──────────────────────────────────────────────
('Glass Railings', 'glass-railings', 'both',
 'Versatile glass railing systems for homes and commercial spaces — toughened panels with frameless or clamped fixings.',
 '[{"label":"Glass","value":"Toughened / laminated"},{"label":"Fixing","value":"Frameless / clamp / channel"},{"label":"Height","value":"Code-compliant"},{"label":"Application","value":"Stairs, balconies"}]'::jsonb,
 '{"/services/balcony-glassrailing1.webp","/services/staircase-glass1.webp"}', 'cover', 160, true),

('Glass Blocks Installation', 'glass-blocks-installation', 'both',
 'Decorative glass block walls and partitions that bring in diffused light while keeping privacy — for homes and offices alike.',
 '[{"label":"Block Size","value":"190×190 / 240×240 mm"},{"label":"Light","value":"High diffusion"},{"label":"Pattern","value":"Custom"},{"label":"Application","value":"Walls, partitions"}]'::jsonb,
 '{"/services/glass-block1.webp","/services/glass-block2.webp","/services/glass-blocks.webp"}', 'cover', 170, true),

('Aluminum Glass Partitions', 'aluminum-glass-partitions', 'both',
 'Aluminium-framed glass partitions for offices and homes — quick to install, with clear, frosted, or tinted infill glass.',
 '[{"label":"Frame","value":"Aluminium"},{"label":"Glass","value":"Clear / frosted / tinted"},{"label":"Config","value":"Fixed / sliding"},{"label":"Application","value":"Offices, homes"}]'::jsonb,
 '{"/services/glass-partition.webp","/services/office-partition1.webp"}', 'cover', 180, true),

('Sliding Glass', 'sliding-glass', 'both',
 'Sliding glass doors and partitions with smooth track systems — a flexible way to open up or divide any space.',
 '[{"label":"System","value":"Sliding track"},{"label":"Glass","value":"Toughened"},{"label":"Frame","value":"Aluminium / frameless"},{"label":"Application","value":"Homes, offices"}]'::jsonb,
 '{"/services/glass-partition.webp","/services/toughened-glass.webp"}', 'cover', 190, true)

ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description,
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit,
  display_order = EXCLUDED.display_order, is_published = EXCLUDED.is_published;

COMMIT;
