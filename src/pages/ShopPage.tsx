import { SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ProductCard } from '@/components/product/ProductCard';
import { PageSeo } from '@/components/seo/PageSeo';
import { categories } from '@/data/catalog';
import { useProductsQuery } from '@/hooks/use-catalog';
import { cn } from '@/lib/cn';
import type { Product } from '@/types/catalog';

type SortKey = 'relevance' | 'price-asc' | 'price-desc' | 'rating';

const sortOptions: { id: SortKey; label: string }[] = [
  { id: 'relevance', label: 'Más relevantes' },
  { id: 'price-asc', label: 'Precio: menor a mayor' },
  { id: 'price-desc', label: 'Precio: mayor a menor' },
  { id: 'rating', label: 'Mejor valorados' },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: products = [], isLoading } = useProductsQuery();
  const [sortBy, setSortBy] = useState<SortKey>('relevance');
  const [searchInput, setSearchInput] = useState(searchParams.get('q') ?? '');

  const categoryParam = searchParams.get('category') ?? 'all';
  const searchQuery = (searchParams.get('q') ?? '').trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (categoryParam !== 'all') {
      list = list.filter((product) => product.category === categoryParam);
    }

    if (searchQuery) {
      list = list.filter((product) => {
        const searchable = `${product.name} ${product.shortDescription} ${product.tags.join(' ')}`.toLowerCase();
        return searchable.includes(searchQuery);
      });
    }

    const sortingStrategies: Record<SortKey, (a: Product, b: Product) => number> = {
      relevance: (a, b) => Number(b.featured) - Number(a.featured),
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
    };

    return list.sort(sortingStrategies[sortBy]);
  }, [products, categoryParam, searchQuery, sortBy]);

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'all') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next);
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateParams({ q: searchInput.trim() || null });
  };

  return (
    <>
      <PageSeo
        title="Tienda"
        description="Explora el catálogo SANAI: audio, gaming, oficina y smart home con entrega rápida y experiencia premium."
        path="/shop"
        keywords="catalogo tecnologia chile, comprar online gadgets, tienda gamer chile"
      />

      <SectionHeader
        eyebrow="Catálogo"
        title="Encuentra tecnología diseñada para rendir"
        subtitle="Filtra por categoría, busca por necesidad y compara opciones con una experiencia fluida."
      />

      <section className="glass-panel rounded-3xl border border-slate-200 p-4 shadow-md sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <form onSubmit={handleSearchSubmit} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Buscar por producto, categoría o uso"
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500"
            />
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Buscar
            </button>
          </form>

          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-500" />
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortKey)}
              className="bg-transparent text-sm text-slate-700 outline-none"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => updateParams({ category: null })}
            className={cn(
              'rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition',
              categoryParam === 'all'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400',
            )}
          >
            Todo
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => updateParams({ category: category.id })}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition',
                categoryParam === category.id
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400',
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4 text-sm text-slate-600">
          {isLoading
            ? 'Cargando catálogo...'
            : `${filteredProducts.length} producto${filteredProducts.length === 1 ? '' : 's'} encontrados`}
        </div>

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="h-[380px] animate-pulse rounded-3xl bg-slate-200" />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No encontramos coincidencias"
            description="Prueba con otra categoría o una búsqueda diferente para descubrir más productos."
          />
        )}
      </section>
    </>
  );
}
