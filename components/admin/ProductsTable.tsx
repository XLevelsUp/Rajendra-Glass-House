'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { deleteProduct, toggleProductPublished } from '@/app/actions/products';
import type { DbProduct } from '@/lib/supabase/types';
import Image from 'next/image';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';

interface ProductsTableProps {
  products: DbProduct[];
}

function ProductRow({
  p,
  handleToggle,
  onDeleteRequest,
}: {
  p: DbProduct;
  handleToggle: (id: string, current: boolean) => void;
  onDeleteRequest: (id: string, name: string) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <tr className="hover:bg-ink-50/50 transition-colors">
      <td className="px-5 py-4 align-middle flex-shrink-0">
        <div className="flex flex-col gap-1.5 w-24">
          {p.images && p.images[activeIdx] ? (
            <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-ink-200 bg-ink-100 shadow-sm flex-shrink-0">
              <Image
                src={p.images[activeIdx]}
                alt={p.name}
                fill
                sizes="96px"
                className="object-cover animate-fade-in"
              />
            </div>
          ) : (
            <div className="w-24 h-24 rounded-xl bg-ink-100 flex items-center justify-center text-ink-400 border border-ink-200 text-xs font-medium flex-shrink-0">
              No Image
            </div>
          )}
          {p.images && p.images.length > 1 && (
            <div className="flex flex-wrap gap-1 max-w-full">
              {p.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative w-5 h-5 rounded overflow-hidden border bg-ink-100 flex-shrink-0 cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 ${
                    activeIdx === idx
                      ? 'border-gold ring-1 ring-gold shadow-sm'
                      : 'border-ink-200 hover:border-gold/50'
                  }`}
                  title={`Show image #${idx + 1} in preview`}
                >
                  <Image
                    src={img}
                    alt={`${p.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="20px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </td>
      <td className="px-5 py-4 align-middle">
        <p className="font-semibold text-ink-900">{p.name}</p>
      </td>
      <td className="px-4 py-4 align-middle hidden md:table-cell">
        <span className="text-ink-600 font-medium">{p.category_label}</span>
      </td>
      <td className="px-4 py-4 align-middle hidden lg:table-cell">
        <span className="text-ink-400 font-medium">{p.sub_category_label || '—'}</span>
      </td>
      <td className="px-4 py-4 align-middle">
        <button
          onClick={() => handleToggle(p.id, p.is_published)}
          className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
            p.is_published
              ? 'bg-green-50 text-green-700 hover:bg-green-100'
              : 'bg-ink-100 text-ink-500 hover:bg-ink-200'
          }`}
        >
          {p.is_published ? <Eye size={10} /> : <EyeOff size={10} />}
          {p.is_published ? 'Live' : 'Draft'}
        </button>
      </td>
      <td className="px-5 py-4 align-middle">
        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/admin/products/${p.id}/edit`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-ink-600 hover:text-gold border border-ink-200 hover:border-gold/50 rounded-lg transition-all"
          >
            <Pencil size={12} /> Edit
          </Link>
          <button
            onClick={() => onDeleteRequest(p.id, p.name)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-ink-400 hover:text-red-500 border border-ink-200 hover:border-red-200 rounded-lg transition-all cursor-pointer"
          >
            <Trash2 size={12} /> Delete
          </button>
        </div>
      </td>
    </tr>
  );
}

export function ProductsTable({ products }: ProductsTableProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteName, setDeleteName] = useState('');
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);
    await deleteProduct(deleteId);
    setDeleting(false);
    setDeleteId(null);
    startTransition(() => router.refresh());
  }

  async function handleToggle(id: string, current: boolean) {
    await toggleProductPublished(id, !current);
    startTransition(() => router.refresh());
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-ink-200 overflow-hidden">
        {products.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-ink-400 font-medium mb-4">No products yet.</p>
            <Link
              href="/admin/products/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-dark text-ink-950 font-bold text-sm rounded-xl transition-colors"
            >
              <Plus size={15} /> Add your first product
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-100 bg-ink-50">
                  <th className="text-left px-5 py-3.5 text-xs font-bold tracking-wider text-ink-500 uppercase w-28">Image</th>
                  <th className="text-left px-5 py-3.5 text-xs font-bold tracking-wider text-ink-500 uppercase">Name</th>
                  <th className="text-left px-4 py-3.5 text-xs font-bold tracking-wider text-ink-500 uppercase hidden md:table-cell">Category</th>
                  <th className="text-left px-4 py-3.5 text-xs font-bold tracking-wider text-ink-500 uppercase hidden lg:table-cell">Sub-category</th>
                  <th className="text-left px-4 py-3.5 text-xs font-bold tracking-wider text-ink-500 uppercase">Status</th>
                  <th className="text-right px-5 py-3.5 text-xs font-bold tracking-wider text-ink-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-50">
                {products.map((p) => (
                  <ProductRow
                    key={p.id}
                    p={p}
                    handleToggle={handleToggle}
                    onDeleteRequest={(id, name) => {
                      setDeleteId(id);
                      setDeleteName(name);
                    }}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
        title="Delete product?"
        description={`"${deleteName}" will be permanently removed from the catalogue and will no longer appear on the site.`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </>
  );
}
