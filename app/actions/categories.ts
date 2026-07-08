'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

async function findDuplicateName(
  supabase: Awaited<ReturnType<typeof createAdminClient>>,
  name: string,
  parent_id: string | null
) {
  let query = supabase.from('categories').select('id').ilike('name', name);
  query = parent_id ? query.eq('parent_id', parent_id) : query.is('parent_id', null);
  const { data } = await query.limit(1);
  return !!data?.length;
}

// Inline "+ New" from the product form: name only, parent resolved by slug.
export async function quickCreateCategory(name: string, parentSlug: string | null) {
  try {
    const trimmed = name.trim();
    if (!trimmed) return { success: false, error: 'Name is required.' };

    const slug = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (!slug) return { success: false, error: 'Name must contain letters or numbers.' };

    const supabase = await createAdminClient();

    let parent_id: string | null = null;
    if (parentSlug) {
      const { data: parent } = await supabase
        .from('categories')
        .select('id')
        .eq('slug', parentSlug)
        .single();
      if (!parent) return { success: false, error: 'Parent category not found.' };
      parent_id = parent.id;
    }

    if (await findDuplicateName(supabase, trimmed, parent_id)) {
      return {
        success: false,
        error: parent_id
          ? 'A subcategory with this name already exists under this category.'
          : 'A category with this name already exists.',
      };
    }

    const { error } = await supabase
      .from('categories')
      .insert({ name: trimmed, slug, parent_id });
    if (error) {
      if (error.code === '23505') {
        return { success: false, error: 'A category with this name or slug already exists.' };
      }
      return { success: false, error: error.message };
    }

    revalidatePath('/products');
    revalidatePath('/admin/products');
    return { success: true, category: { slug, name: trimmed } };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}

// Soft delete: flips is_active to false instead of removing the row.
// Categories are kept because products reference them by slug (not id) and
// `parent_id` uses `on delete restrict`, so a hard delete would either break
// existing products' category lookups or fail outright if subcategories exist.
// Keyed by slug since that's what CategoryTree (and the rest of the product
// form) already carries as its "id" — see buildCategoryTree in lib/supabase/types.ts.
export async function deactivateCategory(slug: string) {
  try {
    const supabase = await createAdminClient();

    const { data: category, error: fetchError } = await supabase
      .from('categories')
      .select('id, slug')
      .eq('slug', slug)
      .single();
    if (fetchError || !category) {
      return { success: false, error: 'Category not found.' };
    }

    const { data: activeChildren } = await supabase
      .from('categories')
      .select('id')
      .eq('parent_id', category.id)
      .eq('is_active', true)
      .limit(1);
    if (activeChildren?.length) {
      return {
        success: false,
        error: 'Deactivate its subcategories first.',
      };
    }

    const { data: products } = await supabase
      .from('products')
      .select('id')
      .or(`category.eq.${category.slug},sub_category.eq.${category.slug}`)
      .limit(1);
    if (products?.length) {
      return {
        success: false,
        error: 'This category is still used by existing products. Reassign or remove them first.',
      };
    }

    const { error } = await supabase
      .from('categories')
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .eq('id', category.id);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath('/products');
    revalidatePath('/admin/products');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}

// Move a subcategory under a different top-level category. Slug is untouched
// (filtering/URLs depend on it), only parent_id changes. Also migrates any
// products already tagged with the old parent + this subcategory so they
// don't silently fall out of sync with the category tree.
export async function moveCategory(slug: string, newParentSlug: string) {
  try {
    if (!newParentSlug) return { success: false, error: 'Target category is required.' };
    if (slug === newParentSlug) return { success: false, error: 'Cannot move a category under itself.' };

    const supabase = await createAdminClient();

    const { data: cat, error: catErr } = await supabase
      .from('categories')
      .select('id, name, parent_id')
      .eq('slug', slug)
      .single();
    if (catErr || !cat) return { success: false, error: 'Category not found.' };
    if (!cat.parent_id) {
      return { success: false, error: 'Only subcategories can be moved to a different category.' };
    }

    const { data: hasChildren } = await supabase
      .from('categories')
      .select('id')
      .eq('parent_id', cat.id)
      .limit(1);
    if (hasChildren?.length) {
      return { success: false, error: 'This category has its own subcategories and cannot be moved.' };
    }

    const [{ data: oldParent }, { data: newParent }] = await Promise.all([
      supabase.from('categories').select('id, slug').eq('id', cat.parent_id).single(),
      supabase.from('categories').select('id, slug').eq('slug', newParentSlug).single(),
    ]);
    if (!newParent) return { success: false, error: 'Target category not found.' };
    if (newParent.id === cat.parent_id) {
      return { success: false, error: 'Already under this category.' };
    }

    if (await findDuplicateName(supabase, cat.name, newParent.id)) {
      return { success: false, error: 'A subcategory with this name already exists under the target category.' };
    }

    const { error: updateErr } = await supabase
      .from('categories')
      .update({ parent_id: newParent.id, updated_at: new Date().toISOString() })
      .eq('id', cat.id);
    if (updateErr) return { success: false, error: updateErr.message };

    if (oldParent) {
      await supabase
        .from('products')
        .update({ category: newParent.slug })
        .eq('category', oldParent.slug)
        .eq('sub_category', slug);
    }

    revalidatePath('/products');
    revalidatePath('/admin/products');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}

// Reactivate a soft-deleted category.
export async function reactivateCategory(slug: string) {
  try {
    const supabase = await createAdminClient();

    const { error } = await supabase
      .from('categories')
      .update({ is_active: true, updated_at: new Date().toISOString() })
      .eq('slug', slug);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath('/products');
    revalidatePath('/admin/products');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}
