import { apiFetch } from '@/lib/api';
import { requireSession } from '@/lib/session';
import type { Category, Product } from '@/types/product';
import CategoryFilter from '@/components/products/CategoryFilter';
import ProductCard from '@/components/products/ProductCard';

async function getCatalog(categoryId: number | null) {
  try {
    const query = categoryId ? `?categoryId=${categoryId}` : '';
    const [products, categories] = await Promise.all([
      apiFetch<Product[]>(`/products${query}`),
      apiFetch<Category[]>('/categories'),
    ]);
    return { products, categories, error: null };
  } catch (error) {
    console.error('Error al obtener el catálogo:', error);
    return { products: [], categories: [], error: 'No se pudo cargar el catálogo. Inténtalo nuevamente.' };
  }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; acceso?: string }>;
}) {
  await requireSession();
  const { categoria, acceso } = await searchParams;
  const parsed = Number(categoria);
  const categoryId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  const { products, categories, error } = await getCatalog(categoryId);
  const active = categories.find((c) => c.id === categoryId);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
      {acceso === 'denegado' && (
        <div role="alert" className="mb-10 rounded-2xl bg-plata px-5 py-4 text-sm text-carbon">
          <span className="font-semibold">Acceso denegado.</span>{' '}
          <span className="text-platino">Tu cuenta no tiene permisos para ingresar a esa sección.</span>
        </div>
      )}

      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-platino">Catálogo</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight text-carbon sm:text-6xl">
          {active ? active.nombre : 'Tecnología que inspira.'}
        </h1>
        <p className="mt-4 text-lg text-platino sm:text-xl">
          {active?.descripcion ?? 'Descubre equipos seleccionados para estudiar, crear y trabajar sin límites.'}
        </p>
      </header>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CategoryFilter categories={categories} activeId={categoryId} />
        <p className="shrink-0 text-sm text-platino">
          {products.length} {products.length === 1 ? 'producto' : 'productos'}
        </p>
      </div>

      {error ? (
        <div className="panel mt-10 px-6 py-16 text-center text-platino">{error}</div>
      ) : products.length === 0 ? (
        <div className="panel mt-10 px-6 py-16 text-center">
          <p className="text-lg font-medium text-carbon">No hay productos en esta categoría</p>
          <p className="mt-1 text-platino">Prueba con otra categoría o revisa todo el catálogo.</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
