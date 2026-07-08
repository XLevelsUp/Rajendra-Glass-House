'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { createProduct, updateProduct, type ProductInput } from '@/app/actions/products';
import { quickCreateCategory, deactivateCategory, moveCategory } from '@/app/actions/categories';
import type { DbProduct, Spec, CategoryTree } from '@/lib/supabase/types';
import { Plus, Trash2, Loader2, GripVertical, Check, X, FolderInput } from 'lucide-react';

interface ProductFormProps {
  product?: DbProduct; // undefined = new product
  categories: CategoryTree[]; // active categories from the DB
}

function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const INPUT_CLS =
  'w-full border border-ink-200 rounded-lg px-3.5 py-2.5 text-sm text-ink-900 bg-white focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all placeholder-ink-400';

const LABEL_CLS = 'block text-xs font-bold tracking-wider text-ink-500 uppercase mb-1.5';

export function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter();
  const isEdit = !!product;

  // Find initial category + subcategory
  const initCat =
    categories.find((c) => c.id === product?.category) ?? categories[0] ?? null;
  const initSubCat =
    initCat?.subCategories.find((s) => s.id === product?.sub_category) ?? null;

  // Local copy so inline quick-add can extend the list without a reload
  const [cats, setCats] = useState<CategoryTree[]>(categories);

  const [name, setName] = useState(product?.name ?? '');
  const [slug, setSlug] = useState(product?.slug ?? '');
  const [category, setCategory] = useState<CategoryTree | null>(initCat);
  const [subCategory, setSubCategory] = useState(initSubCat);
  const [description, setDescription] = useState(product?.description ?? '');
  const [specs, setSpecs] = useState<Spec[]>(
    product?.specs?.length ? product.specs : [{ label: '', value: '' }]
  );
  const [images, setImages] = useState<string[]>(
    product?.images?.length ? product.images : ['']
  );
  const [imageFit, setImageFit] = useState<'cover' | 'contain'>(product?.image_fit ?? 'cover');
  const [displayOrder, setDisplayOrder] = useState(product?.display_order ?? 0);
  const [isPublished, setIsPublished] = useState(product?.is_published ?? true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-slug from name (only on create)
  function handleNameChange(val: string) {
    setName(val);
    if (!isEdit) setSlug(slugify(val));
  }

  // Category change
  function handleCategoryChange(catId: string) {
    const cat = cats.find((c) => c.id === catId) ?? null;
    setCategory(cat);
    setSubCategory(cat?.subCategories[0] ?? null);
  }

  // Inline quick-add for categories / subcategories
  const [addingCat, setAddingCat] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [addingSub, setAddingSub] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [quickSaving, setQuickSaving] = useState(false);
  const [quickError, setQuickError] = useState('');
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [movingSub, setMovingSub] = useState(false);
  const [moveTarget, setMoveTarget] = useState('');
  const [moveSaving, setMoveSaving] = useState(false);

  function openAddCat() {
    setAddingCat(true);
    setAddingSub(false);
    setQuickError('');
  }
  function openAddSub() {
    setAddingSub(true);
    setAddingCat(false);
    setQuickError('');
  }
  function closeQuickAdd() {
    setAddingCat(false);
    setAddingSub(false);
    setNewCatName('');
    setNewSubName('');
    setQuickError('');
  }

  async function handleQuickAddCategory() {
    if (!newCatName.trim() || quickSaving) return;
    setQuickSaving(true);
    setQuickError('');
    const result = await quickCreateCategory(newCatName, null);
    setQuickSaving(false);
    if (!result.success || !result.category) {
      setQuickError(result.error ?? 'Could not create category.');
      return;
    }
    const created: CategoryTree = {
      id: result.category.slug,
      label: result.category.name,
      isActive: true,
      subCategories: [],
    };
    setCats((list) => [...list, created]);
    setCategory(created);
    setSubCategory(null);
    closeQuickAdd();
  }

  async function handleQuickAddSub() {
    if (!newSubName.trim() || !category || quickSaving) return;
    setQuickSaving(true);
    setQuickError('');
    const result = await quickCreateCategory(newSubName, category.id);
    setQuickSaving(false);
    if (!result.success || !result.category) {
      setQuickError(result.error ?? 'Could not create subcategory.');
      return;
    }
    const sub = { id: result.category.slug, label: result.category.name, isActive: true };
    setCats((list) =>
      list.map((c) =>
        c.id === category.id ? { ...c, subCategories: [...c.subCategories, sub] } : c
      )
    );
    setCategory((c) => (c ? { ...c, subCategories: [...c.subCategories, sub] } : c));
    setSubCategory(sub);
    closeQuickAdd();
  }

  async function handleDeleteCategory() {
    if (!category || deletingSlug) return;
    if (!window.confirm(`Deactivate "${category.label}"? It will be hidden from the site but can be reactivated later.`)) return;
    setDeletingSlug(category.id);
    setQuickError('');
    const result = await deactivateCategory(category.id);
    setDeletingSlug(null);
    if (!result.success) {
      setQuickError(result.error ?? 'Could not deactivate category.');
      return;
    }
    const remaining = cats.filter((c) => c.id !== category.id);
    setCats(remaining);
    const next = remaining[0] ?? null;
    setCategory(next);
    setSubCategory(next?.subCategories[0] ?? null);
  }

  async function handleDeleteSubCategory() {
    if (!category || !subCategory || deletingSlug) return;
    if (!window.confirm(`Deactivate "${subCategory.label}"? It will be hidden from the site but can be reactivated later.`)) return;
    setDeletingSlug(subCategory.id);
    setQuickError('');
    const result = await deactivateCategory(subCategory.id);
    setDeletingSlug(null);
    if (!result.success) {
      setQuickError(result.error ?? 'Could not deactivate subcategory.');
      return;
    }
    const updatedSubs = category.subCategories.filter((s) => s.id !== subCategory.id);
    const updatedCat = { ...category, subCategories: updatedSubs };
    setCats((list) => list.map((c) => (c.id === category.id ? updatedCat : c)));
    setCategory(updatedCat);
    setSubCategory(updatedSubs[0] ?? null);
  }

  function openMoveSub() {
    setMovingSub(true);
    setMoveTarget(cats.find((c) => c.id !== category?.id)?.id ?? '');
    setQuickError('');
  }
  function closeMoveSub() {
    setMovingSub(false);
    setMoveTarget('');
    setQuickError('');
  }

  async function handleMoveSubCategory() {
    if (!category || !subCategory || !moveTarget || moveSaving) return;
    setMoveSaving(true);
    setQuickError('');
    const result = await moveCategory(subCategory.id, moveTarget);
    setMoveSaving(false);
    if (!result.success) {
      setQuickError(result.error ?? 'Could not move subcategory.');
      return;
    }
    const movedSub = { id: subCategory.id, label: subCategory.label, isActive: subCategory.isActive };
    const sourceUpdated = {
      ...category,
      subCategories: category.subCategories.filter((s) => s.id !== subCategory.id),
    };
    setCats((list) =>
      list.map((c) => {
        if (c.id === category.id) return sourceUpdated;
        if (c.id === moveTarget) return { ...c, subCategories: [...c.subCategories, movedSub] };
        return c;
      })
    );
    setCategory(sourceUpdated);
    setSubCategory(sourceUpdated.subCategories[0] ?? null);
    closeMoveSub();
  }

  // Specs
  function addSpec() { setSpecs((s) => [...s, { label: '', value: '' }]); }
  function removeSpec(i: number) { setSpecs((s) => s.filter((_, idx) => idx !== i)); }
  function updateSpec(i: number, field: 'label' | 'value', val: string) {
    setSpecs((s) => s.map((sp, idx) => (idx === i ? { ...sp, [field]: val } : sp)));
  }

  // Images
  function addImageRow() { setImages((imgs) => [...imgs, '']); }
  function removeImageRow(i: number) { setImages((imgs) => imgs.filter((_, idx) => idx !== i)); }
  function updateImage(i: number, val: string) {
    setImages((imgs) => imgs.map((img, idx) => (idx === i ? val : img)));
  }
  function handleUploaded(i: number, url: string) { updateImage(i, url); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    const validImages = images.filter((img) => img.trim() !== '');
    if (!name.trim()) { setError('Name is required.'); return; }
    if (!slug.trim()) { setError('Slug is required.'); return; }
    if (!category) { setError('Select a category, or create one with the "+ New" button.'); return; }

    setLoading(true);

    const payload: ProductInput = {
      name: name.trim(),
      slug: slug.trim(),
      category: category.id,
      category_label: category.label,
      sub_category: subCategory?.id ?? '',
      sub_category_label: subCategory?.label ?? '',
      description: description.trim(),
      specs: specs.filter((s) => s.label.trim() && s.value.trim()),
      images: validImages,
      image_fit: imageFit,
      display_order: displayOrder,
      is_published: isPublished,
    };

    const result = isEdit
      ? await updateProduct(product.id, payload)
      : await createProduct(payload);

    if (result.success) {
      router.push('/admin/products');
    } else {
      setError(result.error ?? 'Something went wrong.');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      {/* Basic Info */}
      <section className="bg-white rounded-2xl border border-ink-200 p-6 space-y-5">
        <h2 className="font-bold text-ink-950 text-base border-b border-ink-100 pb-3">
          Basic Information
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className={LABEL_CLS}>Product Name *</label>
            <input
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              className={INPUT_CLS}
              placeholder="e.g. Toughened Glass"
              required
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className={LABEL_CLS}>Slug (URL key) *</label>
            <input
              value={slug}
              onChange={(e) => setSlug(slugify(e.target.value))}
              className={INPUT_CLS}
              placeholder="toughened-glass"
              required
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className={LABEL_CLS}>Display Order</label>
            <input
              type="number"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className={INPUT_CLS}
              min={0}
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className={LABEL_CLS}>Category *</label>
              <div className="flex items-center gap-2 mb-1.5">
                {category && (
                  <button
                    type="button"
                    onClick={handleDeleteCategory}
                    disabled={deletingSlug === category.id}
                    title="Deactivate this category"
                    className="flex items-center gap-1 text-[11px] font-bold text-ink-400 hover:text-red-500 transition-colors cursor-pointer disabled:opacity-40"
                  >
                    {deletingSlug === category.id ? <Loader2 size={11} className="animate-spin" /> : <Trash2 size={11} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={addingCat ? closeQuickAdd : openAddCat}
                  className="flex items-center gap-1 text-[11px] font-bold text-gold hover:text-gold-dark transition-colors cursor-pointer"
                >
                  <Plus size={11} /> New
                </button>
              </div>
            </div>
            <select
              value={category?.id ?? ''}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className={INPUT_CLS}
            >
              {cats.map((c) => (
                <option key={c.id} value={c.id}>{c.label}{!c.isActive && ' (Inactive)'}</option>
              ))}
            </select>
            {category && !category.isActive && (
              <p className="text-[11px] text-amber-600 font-medium mt-1">
                This category is deactivated — save without changing it to keep the product here, or pick another.
              </p>
            )}
            {cats.length === 0 && !addingCat && (
              <p className="text-[11px] text-ink-400 font-medium mt-1">
                No categories yet. Click <span className="text-gold font-bold">+ New</span> to create one.
              </p>
            )}
            {addingCat && (
              <div className="mt-2 space-y-1.5">
                <div className="flex gap-2">
                  <input
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') { e.preventDefault(); handleQuickAddCategory(); }
                      if (e.key === 'Escape') closeQuickAdd();
                    }}
                    placeholder="New category name…"
                    className={INPUT_CLS + ' flex-1'}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleQuickAddCategory}
                    disabled={quickSaving || !newCatName.trim()}
                    title="Create category"
                    className="px-3 rounded-lg bg-gold hover:bg-gold-dark text-ink-950 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {quickSaving ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={closeQuickAdd}
                    title="Cancel"
                    className="px-3 rounded-lg border border-ink-200 text-ink-500 hover:bg-ink-50 transition-colors cursor-pointer"
                  >
                    <X size={13} />
                  </button>
                </div>
                {quickError && (
                  <p className="text-red-500 text-[11px] font-medium">{quickError}</p>
                )}
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className={LABEL_CLS}>Sub-category</label>
              <div className="flex items-center gap-2 mb-1.5">
                {subCategory && (
                  <button
                    type="button"
                    onClick={movingSub ? closeMoveSub : openMoveSub}
                    disabled={cats.length < 2}
                    title="Move to a different category"
                    className="flex items-center gap-1 text-[11px] font-bold text-ink-400 hover:text-ink-700 transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <FolderInput size={11} />
                  </button>
                )}
                {subCategory && (
                  <button
                    type="button"
                    onClick={handleDeleteSubCategory}
                    disabled={deletingSlug === subCategory.id}
                    title="Deactivate this subcategory"
                    className="flex items-center gap-1 text-[11px] font-bold text-ink-400 hover:text-red-500 transition-colors cursor-pointer disabled:opacity-40"
                  >
                    {deletingSlug === subCategory.id ? <Loader2 size={11} className="animate-spin" /> : <Trash2 size={11} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={addingSub ? closeQuickAdd : openAddSub}
                  disabled={!category}
                  title={category ? 'Add a subcategory under the selected category' : 'Select a category first'}
                  className="flex items-center gap-1 text-[11px] font-bold text-gold hover:text-gold-dark transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus size={11} /> New
                </button>
              </div>
            </div>
            <select
              value={subCategory?.id ?? ''}
              onChange={(e) => {
                const sub = category?.subCategories.find((s) => s.id === e.target.value) ?? null;
                setSubCategory(sub);
              }}
              className={INPUT_CLS}
            >
              <option value="">— None —</option>
              {(category?.subCategories ?? []).map((s) => (
                <option key={s.id} value={s.id}>{s.label}{!s.isActive && ' (Inactive)'}</option>
              ))}
            </select>
            {subCategory && !subCategory.isActive && (
              <p className="text-[11px] text-amber-600 font-medium mt-1">
                This subcategory is deactivated — save without changing it to keep the product here, or pick another.
              </p>
            )}
            {movingSub && subCategory && (
              <div className="mt-2 space-y-1.5">
                <div className="flex gap-2">
                  <select
                    value={moveTarget}
                    onChange={(e) => setMoveTarget(e.target.value)}
                    className={INPUT_CLS + ' flex-1'}
                    autoFocus
                  >
                    {cats.filter((c) => c.id !== category?.id).map((c) => (
                      <option key={c.id} value={c.id}>Move to {c.label}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleMoveSubCategory}
                    disabled={moveSaving || !moveTarget}
                    title="Confirm move"
                    className="px-3 rounded-lg bg-gold hover:bg-gold-dark text-ink-950 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {moveSaving ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={closeMoveSub}
                    title="Cancel"
                    className="px-3 rounded-lg border border-ink-200 text-ink-500 hover:bg-ink-50 transition-colors cursor-pointer"
                  >
                    <X size={13} />
                  </button>
                </div>
                {quickError && (
                  <p className="text-red-500 text-[11px] font-medium">{quickError}</p>
                )}
              </div>
            )}
            {quickError && !addingCat && !addingSub && !movingSub && (
              <p className="text-red-500 text-[11px] font-medium mt-1">{quickError}</p>
            )}
            {addingSub && (
              <div className="mt-2 space-y-1.5">
                <div className="flex gap-2">
                  <input
                    value={newSubName}
                    onChange={(e) => setNewSubName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') { e.preventDefault(); handleQuickAddSub(); }
                      if (e.key === 'Escape') closeQuickAdd();
                    }}
                    placeholder={`New subcategory under "${category?.label ?? ''}"…`}
                    className={INPUT_CLS + ' flex-1'}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleQuickAddSub}
                    disabled={quickSaving || !newSubName.trim()}
                    title="Create subcategory"
                    className="px-3 rounded-lg bg-gold hover:bg-gold-dark text-ink-950 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {quickSaving ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={closeQuickAdd}
                    title="Cancel"
                    className="px-3 rounded-lg border border-ink-200 text-ink-500 hover:bg-ink-50 transition-colors cursor-pointer"
                  >
                    <X size={13} />
                  </button>
                </div>
                {quickError && (
                  <p className="text-red-500 text-[11px] font-medium">{quickError}</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div>
          <label className={LABEL_CLS}>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className={INPUT_CLS + ' resize-none'}
            placeholder="Brief description of the product…"
          />
        </div>

        {/* Published toggle */}
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <div
            onClick={() => setIsPublished((v) => !v)}
            className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${isPublished ? 'bg-gold' : 'bg-ink-200'
              }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${isPublished ? 'translate-x-5' : 'translate-x-0'
                }`}
            />
          </div>
          <span className="text-sm font-semibold text-ink-700">
            {isPublished ? 'Published (visible on site)' : 'Hidden (draft)'}
          </span>
        </label>
      </section>

      {/* Specifications */}
      <section className="bg-white rounded-2xl border border-ink-200 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-ink-100 pb-3">
          <h2 className="font-bold text-ink-950 text-base">Technical Specs</h2>
          <button
            type="button"
            onClick={addSpec}
            className="flex items-center gap-1.5 text-xs font-bold text-gold hover:text-gold-dark transition-colors cursor-pointer"
          >
            <Plus size={13} /> Add Row
          </button>
        </div>

        <div className="space-y-2">
          {specs.map((spec, i) => (
            <div key={i} className="flex gap-2 items-center">
              <GripVertical size={14} className="text-ink-300 flex-shrink-0" />
              <input
                value={spec.label}
                onChange={(e) => updateSpec(i, 'label', e.target.value)}
                placeholder="Label (e.g. Thickness)"
                className={INPUT_CLS + ' flex-1'}
              />
              <input
                value={spec.value}
                onChange={(e) => updateSpec(i, 'value', e.target.value)}
                placeholder="Value (e.g. 4–12 mm)"
                className={INPUT_CLS + ' flex-1'}
              />
              <button
                type="button"
                onClick={() => removeSpec(i)}
                className="p-2 text-ink-400 hover:text-red-500 transition-colors cursor-pointer"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Images */}
      <section className="bg-white rounded-2xl border border-ink-200 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-ink-100 pb-3">
          <h2 className="font-bold text-ink-950 text-base">Images <span className="text-xs font-normal text-ink-400 ml-1.5">(Optional)</span></h2>
          <button
            type="button"
            onClick={addImageRow}
            className="flex items-center gap-1.5 text-xs font-bold text-gold hover:text-gold-dark transition-colors cursor-pointer"
          >
            <Plus size={13} /> Add Image
          </button>
        </div>

        <p className="text-xs text-ink-400 font-medium">
          Enter an existing path (e.g. <code className="bg-ink-100 px-1 rounded">/products/img.webp</code>) OR upload a new image below.
        </p>

        <div className="space-y-4">
          {images.map((img, i) => (
            <div key={i} className="border border-ink-100 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-ink-400 w-5">#{i + 1}</span>
                <input
                  value={img}
                  onChange={(e) => updateImage(i, e.target.value)}
                  placeholder="/products/my-image.webp or https://..."
                  className={INPUT_CLS + ' flex-1'}
                />
                <button
                  type="button"
                  onClick={() => removeImageRow(i)}
                  className="p-2 text-ink-400 hover:text-red-500 transition-colors cursor-pointer"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <ImageUpload onUploaded={(url) => handleUploaded(i, url)} />
            </div>
          ))}
        </div>

        <div>
          <label className={LABEL_CLS}>Image Fit</label>
          <div className="flex gap-4">
            {(['cover', 'contain'] as const).map((fit) => (
              <label key={fit} className="flex items-center gap-2 cursor-pointer text-sm font-medium text-ink-700">
                <input
                  type="radio"
                  name="imageFit"
                  value={fit}
                  checked={imageFit === fit}
                  onChange={() => setImageFit(fit)}
                  className="accent-gold"
                />
                {fit === 'cover' ? 'Cover (fill frame)' : 'Contain (show whole image)'}
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Error + Submit */}
      {error && (
        <p className="text-red-500 text-sm font-medium bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          {error}
        </p>
      )}

      <div className="flex gap-3 pb-8">
        <button
          type="button"
          onClick={() => router.push('/admin/products')}
          className="flex-1 py-3 rounded-xl border border-ink-200 text-ink-700 font-semibold text-sm hover:bg-ink-50 transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex-1 py-3 rounded-xl bg-gold hover:bg-gold-dark text-ink-950 font-bold text-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading && <Loader2 size={15} className="animate-spin" />}
          {loading ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Product'}
        </button>
      </div>
    </form>
  );
}
