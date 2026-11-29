'use client';

import { useState, useTransition } from 'react';
import {
  saveProductAction,
  deleteProductAction,
  createCategoryAction,
  type ActionResult,
  type ProductInput,
} from '@/app/actions/products';
import type { Category, Product } from '@/types/product';
import { formatPrice } from '@/lib/format';
import ProductImage from '@/components/products/ProductImage';

const EMPTY: ProductInput = { nombre: '', precio: '', descripcion: '', CategoryId: '', ImageUrl: '' };

function validate(form: ProductInput): string | null {
  const nombre = form.nombre.trim();
  if (nombre.length < 2 || nombre.length > 100) return 'El nombre debe tener entre 2 y 100 caracteres';
  const precio = Number(form.precio);
  if (!form.precio || !Number.isFinite(precio) || precio <= 0) return 'El precio debe ser un número mayor a 0';
  if (form.descripcion.length > 2000) return 'La descripción no debe superar los 2000 caracteres';
  const url = form.ImageUrl.trim();
  if (url) {
    try {
      const parsed = new URL(url);
      if (!['http:', 'https:'].includes(parsed.protocol)) return 'La URL de la imagen debe usar http o https';
    } catch {
      return 'La URL de la imagen no es válida';
    }
  }
  return null;
}

export default function AdminPanel({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [form, setForm] = useState<ProductInput>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [newCategory, setNewCategory] = useState('');
  const [notice, setNotice] = useState<ActionResult | null>(null);
  const [pending, startTransition] = useTransition();

  const set = (key: keyof ProductInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const run = (action: () => Promise<ActionResult>, onSuccess?: () => void) =>
    startTransition(async () => {
      const result = await action();
      setNotice(result);
      if (result.ok) onSuccess?.();
    });

  const reset = () => {
    setForm(EMPTY);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validate(form);
    if (error) return setNotice({ ok: false, message: error });
    run(() => saveProductAction(form, editingId ?? undefined), reset);
  };

  const handleEdit = (product: Product) => {
    setForm({
      nombre: product.nombre,
      precio: String(product.precio),
      descripcion: product.descripcion ?? '',
      CategoryId: product.CategoryId ? String(product.CategoryId) : '',
      ImageUrl: product.ImageUrl ?? '',
    });
    setEditingId(product.id);
    setConfirmId(null);
    setNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const nombre = newCategory.trim();
    if (nombre.length < 2 || nombre.length > 60) {
      return setNotice({ ok: false, message: 'El nombre de la categoría debe tener entre 2 y 60 caracteres' });
    }
    run(() => createCategoryAction(nombre), () => setNewCategory(''));
  };

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[400px_1fr] lg:items-start">
      {/* Formulario */}
      <div className="space-y-6 lg:sticky lg:top-24">
        <section className="panel p-7 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-carbon">
            {editingId ? 'Editar producto' : 'Nuevo producto'}
          </h2>
          <p className="mt-1 text-sm text-platino">
            {editingId ? 'Actualiza la información y guarda los cambios.' : 'Completa los datos para publicarlo en el catálogo.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
            <div>
              <label htmlFor="nombre" className="field-label">Nombre</label>
              <input id="nombre" required maxLength={100} value={form.nombre} onChange={set('nombre')}
                placeholder="Ej. MacBook Air 13″" className="field-input" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="precio" className="field-label">Precio (S/)</label>
                <input id="precio" type="number" inputMode="decimal" min="0.01" step="0.01" required
                  value={form.precio} onChange={set('precio')} placeholder="0.00" className="field-input" />
              </div>
              <div>
                <label htmlFor="categoria" className="field-label">Categoría</label>
                <select id="categoria" value={form.CategoryId} onChange={set('CategoryId')} className="field-input appearance-none">
                  <option value="">Sin categoría</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.nombre}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="imagen" className="field-label">URL de imagen</label>
              <input id="imagen" type="url" maxLength={500} value={form.ImageUrl} onChange={set('ImageUrl')}
                placeholder="https://…" className="field-input" />
              {form.ImageUrl.trim() && (
                <div className="mt-3 overflow-hidden rounded-2xl bg-blanco">
                  <ProductImage key={form.ImageUrl} src={form.ImageUrl.trim()} alt="Vista previa" className="aspect-[16/9] w-full" />
                </div>
              )}
            </div>

            <div>
              <label htmlFor="descripcion" className="field-label">Descripción</label>
              <textarea id="descripcion" rows={4} maxLength={2000} value={form.descripcion} onChange={set('descripcion')}
                placeholder="Describe brevemente el producto" className="field-input resize-none" />
            </div>

            <div className="flex gap-3 pt-1">
              <button type="submit" disabled={pending} className="btn-primary flex-1 py-3">
                {pending ? 'Guardando…' : editingId ? 'Guardar cambios' : 'Crear producto'}
              </button>
              {editingId && (
                <button type="button" onClick={reset} className="btn-outline py-3">Cancelar</button>
              )}
            </div>
          </form>
        </section>

        <section className="panel p-7 sm:p-8">
          <h2 className="text-lg font-semibold text-carbon">Categorías</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <li key={c.id} className="rounded-full bg-blanco px-3 py-1.5 text-sm text-platino">{c.nombre}</li>
            ))}
          </ul>
          <form onSubmit={handleCreateCategory} className="mt-5 flex gap-2">
            <label htmlFor="nueva-categoria" className="sr-only">Nueva categoría</label>
            <input id="nueva-categoria" maxLength={60} value={newCategory} onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Nueva categoría" className="field-input py-2.5" />
            <button type="submit" disabled={pending} className="btn-primary shrink-0">Agregar</button>
          </form>
        </section>
      </div>

      {/* Tabla */}
      <section className="panel overflow-hidden">
        <div className="flex items-center justify-between px-7 pb-4 pt-7 sm:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-carbon">Productos</h2>
          <span className="text-sm text-platino">{products.length} en total</span>
        </div>

        {notice && (
          <div role="status" className="mx-7 mb-4 rounded-2xl bg-blanco px-4 py-3 text-sm sm:mx-8">
            <span className={notice.ok ? 'text-carbon' : 'font-medium text-carbon'}>
              {notice.ok ? '✓ ' : '⚠ '}{notice.message}
            </span>
          </div>
        )}

        <div className="overflow-x-auto px-3 pb-4 sm:px-4">
          <table className="w-full min-w-[720px] table-fixed border-separate border-spacing-y-2 text-left">
            <thead>
              <tr className="text-xs font-semibold uppercase tracking-wider text-platino">
                <th className="px-4 py-2">Producto</th>
                <th className="w-[120px] px-4 py-2">Categoría</th>
                <th className="w-[120px] px-4 py-2">Precio</th>
                <th className="w-[236px] px-4 py-2 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 && (
                <tr>
                  <td colSpan={4} className="rounded-2xl bg-blanco px-4 py-10 text-center text-platino">
                    Aún no hay productos registrados.
                  </td>
                </tr>
              )}
              {products.map((product) => (
                <tr key={product.id} className={`bg-blanco ${editingId === product.id ? 'ring-2 ring-tec/40' : ''}`}>
                  <td className="rounded-l-2xl px-4 py-3">
                    <div className="flex items-center gap-4">
                      <ProductImage src={product.ImageUrl} alt={product.nombre} className="h-14 w-14 shrink-0 rounded-xl" />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-carbon">{product.nombre}</p>
                        <p className="line-clamp-1 text-sm text-platino">{product.descripcion || 'Sin descripción'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-platino">{product.Category?.nombre ?? '—'}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm text-platino">{formatPrice(product.precio)}</td>
                  <td className="rounded-r-2xl px-4 py-3 text-right">
                    {confirmId === product.id ? (
                      <div className="inline-flex items-center gap-2 whitespace-nowrap text-sm">
                        <span className="text-platino">¿Eliminar?</span>
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => run(() => deleteProductAction(product.id), () => {
                            setConfirmId(null);
                            if (editingId === product.id) reset();
                          })}
                          className="rounded-full bg-carbon px-3 py-1.5 font-medium text-blanco hover:bg-carbon/85"
                        >
                          Eliminar
                        </button>
                        <button type="button" onClick={() => setConfirmId(null)} className="link-tec px-1">No</button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleEdit(product)}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-tec hover:bg-plata"
                        >
                          <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                            <path d="M13.6 3.4a2 2 0 0 1 2.9 2.9L7 15.8l-3.6.8.8-3.6 9.4-9.6Z" strokeLinejoin="round" />
                          </svg>
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmId(product.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-plata-borde px-3 py-1.5 text-sm font-medium text-carbon hover:border-carbon"
                        >
                          <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                            <path d="M4 6h12M8 6V4.5h4V6m-6.5 0 .7 10h7.6l.7-10M8.5 9v4.5m3-4.5v4.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          Eliminar
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
