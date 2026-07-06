'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { Spec } from '@/lib/supabase/types';

export type ProductInput = {
  name: string;
  slug: string;
  category: string;
  category_label: string;
  sub_category: string;
  sub_category_label: string;
  description: string;
  specs: Spec[];
  images: string[];
  image_fit: 'cover' | 'contain';
  display_order: number;
  is_published: boolean;
};

export async function createProduct(data: ProductInput) {
  try {
    const supabase = await createAdminClient();
    const { error } = await supabase.from('products').insert(data);
    if (error) return { success: false, error: error.message };
    revalidatePath('/products');
    revalidatePath('/admin/products');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}

export async function updateProduct(id: string, data: ProductInput) {
  try {
    const supabase = await createAdminClient();
    const { error } = await supabase.from('products').update(data).eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/products');
    revalidatePath('/admin/products');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}

export async function deleteProduct(id: string) {
  try {
    const supabase = await createAdminClient();
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/products');
    revalidatePath('/admin/products');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}

export async function toggleProductPublished(id: string, is_published: boolean) {
  try {
    const supabase = await createAdminClient();
    const { error } = await supabase
      .from('products')
      .update({ is_published })
      .eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/products');
    revalidatePath('/admin/products');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}
