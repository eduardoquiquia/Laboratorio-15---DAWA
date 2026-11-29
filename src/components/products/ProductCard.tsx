import Link from 'next/link';
import type { Product } from '@/types/product';
import { formatPrice } from '@/lib/format';
import ProductImage from './ProductImage';

export default function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.id}`;

  return (
    <article className="group flex flex-col items-center rounded-[28px] bg-plata px-6 pb-8 pt-6 text-center transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(29,29,31,0.35)]">
      <Link href={href} className="block w-full overflow-hidden rounded-[20px]" tabIndex={-1} aria-hidden>
        <ProductImage
          src={product.ImageUrl}
          alt={product.nombre}
          className="aspect-[4/3] w-full rounded-[20px] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      {/* Puntos decorativos */}
      <div className="mt-5 flex items-center justify-center gap-1.5" aria-hidden>
        <span className="h-1.5 w-1.5 rounded-full bg-carbon" />
        <span className="h-1.5 w-1.5 rounded-full bg-platino/60" />
        <span className="h-1.5 w-1.5 rounded-full bg-plata-borde ring-1 ring-platino/30" />
      </div>

      {product.Category && (
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-platino">
          {product.Category.nombre}
        </p>
      )}
      <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-carbon">
        <Link href={href} className="focus-visible:outline-none">{product.nombre}</Link>
      </h2>
      <p className="mt-2 line-clamp-2 min-h-[2.75rem] text-[15px] leading-snug text-platino">
        {product.descripcion || 'Sin descripción disponible.'}
      </p>
      {/* mt-auto alinea precio y acciones al pie aunque el nombre ocupe dos líneas */}
      <p className="mt-auto pt-3 text-[15px] font-medium text-platino">
        {formatPrice(product.precio)}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        <Link href={href} className="btn-primary">Comprar Ahora</Link>
        <Link href={href} className="link-tec text-[15px]">
          Más información <span aria-hidden>&gt;</span>
        </Link>
      </div>
    </article>
  );
}
