import type { Metadata } from 'next';
import { apiFetch } from '@/lib/api';
import { requireSession } from '@/lib/session';
import type { Category, Product } from '@/types/product';
import AdminPanel from '@/components/admin/AdminPanel';

export const metadata: Metadata = { title: 'Administración · Mini Marketplace' };

export default async function AdminPage() {
  // Segunda barrera tras proxy.ts: la página se niega a renderizar para no-ADMIN.
  await requireSession({ admin: true });

  let products: Product[] = [];
  let categories: Category[] = [];
  let error: string | null = null;
  try {
    [products, categories] = await Promise.all([
      apiFetch<Product[]>('/products'),
      apiFetch<Category[]>('/categories'),
    ]);
  } catch (err) {
    console.error('Error al cargar administración:', err);
    error = 'No se pudieron cargar los datos. Inténtalo nuevamente.';
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-platino">Panel</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight text-carbon">Administración</h1>
        <p className="mt-4 text-lg text-platino">
          Crea, edita y organiza los productos del catálogo.
        </p>
      </header>

      {error ? (
        <div className="panel mt-10 px-6 py-16 text-center text-platino">{error}</div>
      ) : (
        <AdminPanel products={products} categories={categories} />
      )}
    </div>
  );
}
