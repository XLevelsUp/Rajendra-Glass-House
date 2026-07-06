-- Seed data for Rajendra Glass House

-- ── PRODUCTS ─────────────────────────────────────────────────────────
INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Clear Float Glass', 'clear-float-glass', 'plain', 'Plain Glass', 'clear', 'Clear', 'Optically flat, high-clarity float glass for windows, doors, and general architectural use. Distortion-free surface with excellent light transmission.', '[{"label":"Thickness","value":"2 mm – 12 mm"},{"label":"Light Transmission","value":"Up to 90%"},{"label":"Finish","value":"Smooth, polished"},{"label":"Use Case","value":"Windows, doors, shelves"}]'::jsonb, '{"/products/float-glass1.webp","/products/floatglass2.webp","/products/float-glass3.webp","/products/float-glass4.webp"}', 'cover', 0, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Glass Sheets', 'clear-glass-sheets', 'plain', 'Plain Glass', 'clear', 'Clear', 'Standard clear glass sheets available in custom cut-to-size dimensions. Ideal for furniture, display cases, and framing.', '[{"label":"Thickness","value":"3 mm – 10 mm"},{"label":"Cut","value":"Custom to size"},{"label":"Surface","value":"Smooth edges"},{"label":"Use Case","value":"Furniture, displays, frames"}]'::jsonb, '{"/products/glass-sheets1.webp","/products/glass-sheets2.webp"}', 'cover', 10, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Tinted Glass', 'tinted-glass', 'plain', 'Plain Glass', 'tinted', 'Tinted', 'Body-tinted glass in bronze, grey, blue and green shades. Reduces solar heat gain while adding aesthetic character to facades.', '[{"label":"Shades","value":"Bronze, Grey, Blue, Green"},{"label":"Thickness","value":"4 mm – 12 mm"},{"label":"Solar Control","value":"Reduces heat gain"},{"label":"Use Case","value":"Windows, facades, partitions"}]'::jsonb, '{"/products/tinted-glass1.webp","/products/tinted-glass2.webp","/products/tinted-glass3.webp"}', 'cover', 20, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('One-Way Reflective Glass', 'one-way-glass', 'plain', 'Plain Glass', 'one-way', 'One Way', 'Mirror-like exterior with clear visibility from inside. Perfect for privacy, office facades, and security applications.', '[{"label":"Visibility","value":"One-way (inside view)"},{"label":"Reflectivity","value":"High exterior mirror"},{"label":"UV Protection","value":"Yes"},{"label":"Use Case","value":"Office facades, security"}]'::jsonb, '{"/products/oneway-glass1.webp","/products/oneway-glass2.webp","/products/oneway-glass3.webp"}', 'contain', 30, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Designer Mirror', 'designer-mirror', 'mirror', 'Mirror', 'normal', 'Normal', 'Bespoke wall mirrors with copper-free backing for lasting clarity. Custom geometric cuts to elevate any interior space.', '[{"label":"Backing","value":"Copper-free, rust-proof"},{"label":"Thickness","value":"4 mm – 6 mm"},{"label":"Finish","value":"Silver / Antique"},{"label":"Use Case","value":"Living rooms, hotels, gyms"}]'::jsonb, '{"/products/designer-mirror1.webp","/products/designer-mirror2.webp","/products/designer-mirror3.webp"}', 'contain', 40, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Bathroom Mirror', 'bathroom-mirror', 'mirror', 'Mirror', 'normal', 'Normal', 'Moisture-resistant bathroom mirrors with corrosion-proof edges and optional LED backlighting.', '[{"label":"Resistance","value":"Moisture & humidity"},{"label":"Options","value":"Plain / LED / Anti-fog"},{"label":"Edge","value":"Polished / bevelled"},{"label":"Use Case","value":"Bathrooms, vanities"}]'::jsonb, '{"/products/bathroom-mirror1.webp","/products/bathroom-mirror2.webp"}', 'contain', 50, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Coloured / Tinted Mirror', 'coloured-mirror', 'mirror', 'Mirror', 'coloured', 'Coloured', 'Mirrors with tinted backing in bronze, grey, rose gold and more — a distinctive statement for any interior.', '[{"label":"Colours","value":"Bronze, Grey, Rose Gold"},{"label":"Thickness","value":"4 mm – 6 mm"},{"label":"Finish","value":"Tinted reflective"},{"label":"Use Case","value":"Accent walls, salons, retail"}]'::jsonb, '{"/products/color-mirror1.webp","/products/color-mirror2.webp"}', 'cover', 60, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Grooved / Etched Mirror', 'grooved-mirror', 'mirror', 'Mirror', 'grooved', 'Grooved', 'Decorative mirrors with precision-cut grooves or sandblasted etched patterns. Custom designs available.', '[{"label":"Pattern","value":"Custom groove / etched"},{"label":"Finish","value":"Frosted / clear combo"},{"label":"Custom Design","value":"Yes"},{"label":"Use Case","value":"Feature walls, lobbies"}]'::jsonb, '{"/products/groove1.webp","/products/groove2.webp"}', 'cover', 70, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Figured / Patterned Glass', 'figured-glass', 'pattern', 'Pattern Glass', 'figured', 'Figured / Patterned', 'Textured glass that diffuses light beautifully while maintaining privacy. Available in multiple patterns.', '[{"label":"Patterns","value":"Flora, Delta, Wired, Reeded"},{"label":"Thickness","value":"4 mm – 6 mm"},{"label":"Privacy","value":"Semi-opaque"},{"label":"Use Case","value":"Bathrooms, doors, partitions"}]'::jsonb, '{"/products/pattern1.webp","/products/pattern2.webp","/products/pattern3.webp","/products/pattern4.webp"}', 'cover', 80, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Annealed Glass', 'annealed-glass', 'toughened', 'Toughened / Safety', 'annealed', 'Annealed', 'Standard annealed float glass — the base for further processing such as toughening or laminating.', '[{"label":"Thickness","value":"3 mm – 19 mm"},{"label":"Processing","value":"Base for toughening"},{"label":"Strength","value":"Standard"},{"label":"Use Case","value":"Interior, low-risk glazing"}]'::jsonb, '{"/products/annealed1.webp","/products/annealed2.webp"}', 'cover', 90, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Toughened / Tempered Glass', 'tempered-glass', 'toughened', 'Toughened / Safety', 'tempered', 'Tempered', 'Up to 5× stronger than standard glass. Shatters into blunt granules — the safety standard for doors and railings.', '[{"label":"Strength","value":"5× standard glass"},{"label":"Thickness","value":"4 mm – 19 mm"},{"label":"Break Pattern","value":"Blunt granules (safe)"},{"label":"Use Case","value":"Doors, facades, railings"}]'::jsonb, '{"/products/tough1.webp","/products/tough2.webp","/products/tough3.webp","/products/tough4.webp","/products/tough5.webp","/products/tough6.webp","/products/tough7.webp"}', 'cover', 100, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Laminated Safety Glass', 'laminated-glass', 'toughened', 'Toughened / Safety', 'laminated', 'Laminated', 'Two panes bonded with a PVB interlayer — stays intact when broken. Preferred for skylights and structural glazing.', '[{"label":"Interlayer","value":"PVB / SGP"},{"label":"Thickness","value":"6.4 mm – 25 mm"},{"label":"Break Pattern","value":"Holds together"},{"label":"Use Case","value":"Skylights, canopies, floors"}]'::jsonb, '{"/products/laminated1.webp","/products/laminated2.webp","/products/laminated3.webp"}', 'cover', 110, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('LED Sensor Mirror', 'led-sensor-mirror', 'decorative', 'Decorative Glass', 'led-mirror', 'LED Mirror', 'Premium smart mirrors with integrated LED lighting, touch and motion sensor controls, and anti-fog technology for luxury spaces.', '[{"label":"Lighting","value":"Integrated LED strip"},{"label":"Control","value":"Touch / motion sensor"},{"label":"Anti-fog","value":"Yes"},{"label":"Use Case","value":"Luxury bathrooms, hotels"}]'::jsonb, '{"/products/led-miror1.webp","/products/led-mirror2.webp"}', 'cover', 120, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Bend Glass', 'bend-glass', 'decorative', 'Decorative Glass', 'bend', 'Bend Glass', 'Precision-curved glass for architectural features, curved partitions, display cases, and bespoke furniture applications.', '[{"label":"Radius","value":"Custom curve"},{"label":"Thickness","value":"4 mm – 12 mm"},{"label":"Processing","value":"Heat-bent / cold-bent"},{"label":"Use Case","value":"Facades, display, furniture"}]'::jsonb, '{"/products/bend-glass1.webp"}', 'cover', 130, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Lacquered Glass', 'lacquered-glass', 'decorative', 'Decorative Glass', 'lacquered', 'Lacquered', 'Back-painted glass with a high-gloss lacquered finish in any RAL or custom colour. Opaque, vibrant, and easy to clean.', '[{"label":"Colours","value":"Any RAL / custom"},{"label":"Finish","value":"High-gloss lacquer"},{"label":"Thickness","value":"4 mm – 10 mm"},{"label":"Use Case","value":"Kitchen splashbacks, feature walls"}]'::jsonb, '{"/products/lacquered1.webp","/products/lacquered2.webp"}', 'cover', 140, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Glass Blocks', 'glass-blocks', 'other', 'Other Products', 'blocks', 'Glass Blocks', 'Solid glass blocks for decorative walls, partitions, and light-diffusing architectural features. Thermal and acoustic insulation included.', '[{"label":"Sizes","value":"190×190 / 240×240 mm"},{"label":"Light Transmission","value":"High"},{"label":"Insulation","value":"Thermal & acoustic"},{"label":"Use Case","value":"Feature walls, bathrooms"}]'::jsonb, '{"/products/glassblock1.webp","/products/glassblock2.webp"}', 'cover', 150, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Vetropieno Glass Brick', 'vetropieno-glass-brick', 'other', 'Other Products', 'vetropieno', 'Vetropieno Brick', 'Full solid glass bricks — heavy-duty transparent architectural elements with exceptional light diffusion for luxury applications.', '[{"label":"Type","value":"Full solid glass"},{"label":"Light","value":"Maximum diffusion"},{"label":"Finish","value":"Polished edges"},{"label":"Use Case","value":"Luxury walls, facades, floors"}]'::jsonb, '{"/products/vetropieno1.webp","/products/vetropieno2.webp"}', 'cover', 160, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO products (name, slug, category, category_label, sub_category, sub_category_label, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Decorative & Mural Glass', 'decorative-mural-glass', 'other', 'Other Products', 'murals', 'Glass Murals', 'Frosted, etched, or digitally printed glass for artistic and branding applications. Custom graphics printed directly on glass.', '[{"label":"Techniques","value":"Digital print / sandblast"},{"label":"Custom Design","value":"Yes"},{"label":"Substrate","value":"Clear or frosted base"},{"label":"Use Case","value":"Feature walls, branding, art"}]'::jsonb, '{"/services/decorative-glass.webp"}', 'cover', 170, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, category_label = EXCLUDED.category_label, 
  sub_category = EXCLUDED.sub_category, sub_category_label = EXCLUDED.sub_category_label, 
  description = EXCLUDED.description, specs = EXCLUDED.specs, images = EXCLUDED.images, 
  image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

-- ── SERVICES ─────────────────────────────────────────────────────────
INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Frameless Balcony Railing', 'frameless-balcony-railing', 'residential', 'Ultra-minimal frameless balcony glass with standoff or channel-fixed systems. The cleanest modern look for premium residential projects.', '[{"label":"System","value":"Standoff / channel fixed"},{"label":"Thickness","value":"15 mm – 19 mm"},{"label":"Finish","value":"Full transparency"},{"label":"Application","value":"Premium villas, penthouses"}]'::jsonb, '{"/services/balcony-glassrailing1.webp","/services/balcony-glassrailing2.webp"}', 'cover', 0, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Villa Staircase Glass', 'villa-staircase-glass', 'residential', 'Full-height glass staircase panels for luxury villas. Custom-cut toughened glass with polished or bevelled edges and designer fittings.', '[{"label":"Glass Type","value":"Toughened / Laminated"},{"label":"Edge Finish","value":"Polished / bevelled"},{"label":"Custom Cut","value":"Yes"},{"label":"Application","value":"Luxury villas"}]'::jsonb, '{"/services/staircase-glass1.webp","/services/staircase-glass2.webp"}', 'cover', 10, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Luxury Shower Enclosure', 'luxury-shower-enclosure', 'residential', 'Bespoke frameless shower enclosures with ultra-clear low-iron glass and concealed fittings. The pinnacle of bathroom luxury.', '[{"label":"Glass","value":"Low-iron ultra-clear"},{"label":"Thickness","value":"10 mm – 12 mm"},{"label":"Door","value":"Frameless pivot / inline"},{"label":"Application","value":"Luxury bathrooms, hotels"}]'::jsonb, '{"/services/shower-enclosure1.webp","/services/shower-enclosure2.webp"}', 'cover', 20, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Smart LED Mirror Installation', 'smart-led-mirror', 'residential', 'Professional supply and installation of LED smart mirrors with touch controls, anti-fog heating, and ambient lighting.', '[{"label":"Lighting","value":"Warm / cool / daylight"},{"label":"Features","value":"Touch sensor, anti-fog"},{"label":"Custom Size","value":"Yes"},{"label":"Application","value":"Bathrooms, dressing rooms"}]'::jsonb, '{"/services/led-mirror1.webp","/services/led-mirror2.webp"}', 'cover', 30, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Gym Mirror Walls', 'gym-mirror-walls', 'residential', 'Full-wall gym mirrors with safety backing and shatterproof lamination. Floor-to-ceiling installation with minimal fixings.', '[{"label":"Backing","value":"Safety film (shatterproof)"},{"label":"Thickness","value":"4 mm – 6 mm"},{"label":"Fixings","value":"Minimal / frameless"},{"label":"Application","value":"Home gyms, fitness studios"}]'::jsonb, '{"/services/gym-mirror1.webp","/services/gym-mirror2.webp"}', 'cover', 40, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Glass Block Feature Wall', 'glass-block-feature-wall', 'residential', 'Decorative glass block walls for interior spaces — diffuse natural light while maintaining privacy and visual interest.', '[{"label":"Block Size","value":"190×190 / 240×240 mm"},{"label":"Light","value":"High diffusion"},{"label":"Custom Pattern","value":"Yes"},{"label":"Application","value":"Feature walls, partitions"}]'::jsonb, '{"/services/glass-block1.webp","/services/glass-block2.webp","/services/glass-blocks.webp"}', 'cover', 50, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Lacquered Glass Installation', 'lacquered-glass-res', 'residential', 'Modern back-painted kitchen splashbacks, wardrobe glass doors, and writing boards using premium opaque coloured glass.', '[{"label":"Colours","value":"RAL palette / custom shades"},{"label":"Finish","value":"High-gloss opaque"},{"label":"Applications","value":"Kitchen, wardrobe, wall panels"},{"label":"Safety","value":"Optional safety backing"}]'::jsonb, '{"/services/lacquered1.webp","/services/lacquered2.webp"}', 'cover', 60, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Custom Wall Mirrors', 'wall-mirror-res', 'residential', 'Tailor-made silver, bronze, and antique mirrors designed and installed to expand visual depth and brighten home spaces.', '[{"label":"Types","value":"Silver, Bronze, Grey, Antique"},{"label":"Edges","value":"Bevelled, flat-polished"},{"label":"Lamination","value":"Safety film backing included"},{"label":"Application","value":"Dining, living rooms, foyers"}]'::jsonb, '{"/services/wall-mirror1.webp","/services/wall-mirror2.webp","/services/designer-wall-mirror.webp"}', 'contain', 70, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Decorative Glass Pillars', 'glass-pillars-res', 'residential', 'Aesthetic structural & semi-structural glass pillars, textured bubbles, and crystal-finish columns for partition accent lines.', '[{"label":"Style","value":"Bubble column / solid crystal"},{"label":"Diameter","value":"50 mm – 150 mm custom"},{"label":"Lighting","value":"Integrated LED compatible"},{"label":"Application","value":"Pooja rooms, foyer dividers"}]'::jsonb, '{"/services/pillar1.webp","/services/pillar2.webp"}', 'contain', 80, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Glass Pergola Installation', 'glass-pergola-installation', 'both', 'Toughened laminated glass canopy systems for outdoor decks, open sit-outs, and balconies. Superior safety under high structural loads.', '[{"label":"Glass Type","value":"Clear / Tinted Laminated"},{"label":"Thickness","value":"11.5 mm – 17.5 mm SGP"},{"label":"Structure","value":"Mild steel / aluminum alloy"},{"label":"Application","value":"Terraces, porticos, sit-outs"}]'::jsonb, '{"/services/perogala1.webp","/services/perogala2.webp"}', 'cover', 90, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Structural Glazing', 'structural-glazing', 'commercial', 'High-performance structural glazing systems for commercial facades, curtain walls, and feature elevations. Full supply and installation.', '[{"label":"System","value":"SSG / DGU curtain wall"},{"label":"Glass Type","value":"Low-E / reflective"},{"label":"Thermal","value":"High insulation"},{"label":"Application","value":"Office towers, facades"}]'::jsonb, '{"/services/structural-glass1.webp","/services/structural-glass2.webp"}', 'contain', 100, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Spider Fitting Glazing', 'spider-fitting', 'commercial', 'Cantilevered spider fitting glass systems for dramatic frameless facades. Maximum transparency with structural integrity.', '[{"label":"Fitting Type","value":"4-arm / 2-arm spider"},{"label":"Glass","value":"Toughened / laminated"},{"label":"Thickness","value":"10 mm – 19 mm"},{"label":"Application","value":"Showrooms, lobbies"}]'::jsonb, '{"/services/spider-fitting1.webp","/services/spider-fitting2.webp"}', 'cover', 110, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Automatic Sensor Doors', 'automatic-sensor-glass', 'commercial', 'Automatic sliding glass door systems with sensor activation. Toughened safety glass with aluminium or stainless steel frames.', '[{"label":"Activation","value":"Motion / presence sensor"},{"label":"Glass","value":"Toughened safety"},{"label":"Frame","value":"Aluminium / SS"},{"label":"Application","value":"Retail, offices, hospitals"}]'::jsonb, '{"/services/sensor-door1.webp"}', 'cover', 120, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Executive Office Partitions', 'executive-office-partitions', 'commercial', 'Floor-to-ceiling frameless glass office partitions with acoustic glazing options. Single and double-glazed configurations.', '[{"label":"Frame","value":"Frameless / slim-frame"},{"label":"Acoustic","value":"Up to 42 dB"},{"label":"Glass Options","value":"Clear / frosted / tinted"},{"label":"Application","value":"Offices, boardrooms"}]'::jsonb, '{"/services/office-partition1.webp","/services/office-partition2.webp"}', 'cover', 130, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Showroom Facade', 'showroom-facade', 'commercial', 'Large-span structural glass facades for retail and commercial showrooms. Floor-to-ceiling vision glass panels with minimal framing for maximum display impact.', '[{"label":"Glass Size","value":"Custom large-format"},{"label":"System","value":"Structural / spider"},{"label":"UV Control","value":"Solar control coating"},{"label":"Application","value":"Showrooms, commercial fronts"}]'::jsonb, '{"/services/showroom-facade.webp"}', 'cover', 140, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Hotel Lobby Skylight', 'hotel-lobby-skylight', 'commercial', 'Bespoke glass skylight systems for hotel lobbies and atriums. Laminated safety glass with thermal control coatings and aluminium framework.', '[{"label":"Glass Type","value":"Laminated / DGU"},{"label":"Thermal","value":"Solar control coating"},{"label":"Frame","value":"Aluminium / steel"},{"label":"Application","value":"Hotels, atriums, malls"}]'::jsonb, '{"/services/lobby-skylight1.webp","/services/lobby-skylight2.webp"}', 'cover', 150, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

INSERT INTO services (name, slug, category, description, specs, images, image_fit, display_order, is_published) 
VALUES ('Restaurant Glass Partition', 'restaurant-glass-partition', 'commercial', 'Elegant glass partitions for restaurant space dividers, bar fronts, and wine display walls. Frosted or clear options with decorative film.', '[{"label":"Style","value":"Frameless / framed"},{"label":"Glass","value":"Clear / frosted / patterned"},{"label":"Decorative Film","value":"Optional"},{"label":"Application","value":"Restaurants, bars, cafes"}]'::jsonb, '{"/services/glass-partition.webp"}', 'cover', 160, true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name, category = EXCLUDED.category, description = EXCLUDED.description, 
  specs = EXCLUDED.specs, images = EXCLUDED.images, image_fit = EXCLUDED.image_fit, display_order = EXCLUDED.display_order;

