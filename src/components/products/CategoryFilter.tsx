import Link from 'next/link';
import type { Category } from '@/types/product';

interface CategoryFilterProps {
  categories: Category[];
  activeId: number | null;
}

/** Filtro basado en la URL (?categoria=ID): funciona sin JavaScript y se puede compartir. */
export default function CategoryFilter({ categories, activeId }: CategoryFilterProps) {
  const pill = (active: boolean) =>
    `whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      active ? 'bg-carbon text-blanco' : 'bg-plata text-tec hover:bg-plata-borde'
    }`;

  return (
    <nav aria-label="Filtrar por categoría" className="-mx-5 overflow-x-auto overflow-y-hidden px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
      <ul className="flex gap-2 py-1">
        <li>
          <Link href="/" className={pill(activeId === null)} aria-current={activeId === null ? 'page' : undefined}>
            Todas
          </Link>
        </li>
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              href={`/?categoria=${category.id}`}
              className={pill(activeId === category.id)}
              aria-current={activeId === category.id ? 'page' : undefined}
            >
              {category.nombre}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
