export type Spec = { label: string; value: string };

// ── Supabase DB row types ─────────────────────────────────────────────────────

export type DbProduct = {
  id: string;
  name: string;
  slug: string;
  category: string;
  category_label: string;
  sub_category: string | null;
  sub_category_label: string | null;
  description: string | null;
  specs: Spec[];
  images: string[];
  image_fit: 'cover' | 'contain';
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type DbService = {
  id: string;
  name: string;
  slug: string;
  category: 'residential' | 'commercial' | 'both';
  description: string | null;
  specs: Spec[];
  images: string[];
  image_fit: 'cover' | 'contain';
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type DbCategory = {
  id: string;
  name: string;
  slug: string;
  parent_id: string | null;
  description: string | null;
  image: string | null;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
};

// Shape consumed by CategoryTabs / SubCategoryChips / ProductForm
// (same as Category in lib/products-data.ts).
export type CategoryTree = {
  id: string;
  label: string;
  isActive: boolean;
  subCategories: { id: string; label: string; isActive: boolean }[];
};

export function buildCategoryTree(rows: DbCategory[]): CategoryTree[] {
  const byOrder = (a: DbCategory, b: DbCategory) =>
    a.display_order - b.display_order || a.name.localeCompare(b.name);

  return rows
    .filter((r) => !r.parent_id)
    .sort(byOrder)
    .map((top) => ({
      id: top.slug,
      label: top.name,
      isActive: top.is_active,
      subCategories: rows
        .filter((r) => r.parent_id === top.id)
        .sort(byOrder)
        .map((s) => ({ id: s.slug, label: s.name, isActive: s.is_active })),
    }));
}

// ── Transform helpers: Supabase → existing component types ───────────────────
// ProductCard uses the Product type from lib/products-data.ts (id, categoryId,
// subCategoryId, name, description, specs, images, imageFit).
// We transform DbProduct to match that shape so existing components stay unchanged.

export type LegacyProduct = {
  id: string;
  categoryId: string;
  subCategoryId: string;
  name: string;
  description: string;
  specs: Spec[];
  images: string[];
  imageFit?: 'cover' | 'contain';
};

export type LegacyService = {
  id: string;
  categoryId: 'residential' | 'commercial' | 'both';
  name: string;
  description: string;
  specs: Spec[];
  images: string[];
  imageFit?: 'cover' | 'contain';
};

export function toLegacyProduct(row: DbProduct): LegacyProduct {
  return {
    id: row.slug,
    categoryId: row.category,
    subCategoryId: row.sub_category ?? '',
    name: row.name,
    description: row.description ?? '',
    specs: row.specs,
    images: row.images,
    imageFit: row.image_fit,
  };
}

export function toLegacyService(row: DbService): LegacyService {
  return {
    id: row.slug,
    categoryId: row.category,
    name: row.name,
    description: row.description ?? '',
    specs: row.specs,
    images: row.images,
    imageFit: row.image_fit,
  };
}
