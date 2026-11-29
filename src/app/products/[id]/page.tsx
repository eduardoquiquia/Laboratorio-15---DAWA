import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiFetch, ApiError } from '@/lib/api';
import { requireSession } from '@/lib/session';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/types/product';
import ProductImage from '@/components/products/ProductImage';
import BuyButton from '@/components/products/BuyButton';

async function getProduct(id: string): Promise<Product | null> {
  if (!/^\d+$/.test(id)) return null;
  try {
    return await apiFetch<Product>(`/products/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireSession();
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <Link href="/" className="link-tec inline-flex items-center gap-1 text-[15px]">
        <span aria-hidden>&lt;</span> Volver al catálogo
      </Link>

      <section className="panel mt-6 grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-14">
        <div className="overflow-hidden rounded-[22px] bg-blanco">
          <ProductImage src={product.ImageUrl} alt={product.nombre} className="aspect-square w-full" />
        </div>

        <div>
          {product.Category && (
            <Link
              href={`/?categoria=${product.Category.id}`}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-platino hover:text-tec"
            >
              {product.Category.nombre}
            </Link>
          )}
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-carbon sm:text-5xl">
            {product.nombre}
          </h1>
          <p className="mt-6 text-2xl font-medium text-platino">{formatPrice(product.precio)}</p>
          <p className="mt-6 whitespace-pre-line text-[17px] leading-relaxed text-platino">
            {product.descripcion || 'Este producto aún no tiene una descripción.'}
          </p>

          <div className="mt-10 border-t border-plata-borde pt-8">
            <BuyButton productName={product.nombre} />
          </div>
        </div>
      </section>
    </div>
  );
}
