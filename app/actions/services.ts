'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { Spec } from '@/lib/supabase/types';

export type ServiceInput = {
  name: string;
  slug: string;
  category: 'residential' | 'commercial' | 'both';
  description: string;
  specs: Spec[];
  images: string[];
  image_fit: 'cover' | 'contain';
  display_order: number;
  is_published: boolean;
};

export async function createService(data: ServiceInput) {
  try {
    const supabase = await createAdminClient();
    const { error } = await supabase.from('services').insert(data);
    if (error) return { success: false, error: error.message };
    revalidatePath('/services');
    revalidatePath('/admin/services');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}

export async function updateService(id: string, data: ServiceInput) {
  try {
    const supabase = await createAdminClient();
    const { error } = await supabase.from('services').update(data).eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/services');
    revalidatePath('/admin/services');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}

export async function deleteService(id: string) {
  try {
    const supabase = await createAdminClient();
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/services');
    revalidatePath('/admin/services');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}

export async function toggleServicePublished(id: string, is_published: boolean) {
  try {
    const supabase = await createAdminClient();
    const { error } = await supabase
      .from('services')
      .update({ is_published })
      .eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/services');
    revalidatePath('/admin/services');
    return { success: true };
  } catch (e) {
    return { success: false, error: 'Unexpected error.' };
  }
}
