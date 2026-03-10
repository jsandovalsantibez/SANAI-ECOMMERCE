import { Heart } from 'lucide-react';
import { EmptyState } from '@/components/common/EmptyState';
import { ProductCard } from '@/components/product/ProductCard';
import { PageSeo } from '@/components/seo/PageSeo';
import { useProductsQuery } from '@/hooks/use-catalog';
import { useEcommerceStore } from '@/store/ecommerce-store';

export function WishlistPage() {
  const wishlist = useEcommerceStore((state) => state.wishlist);
  const { data: products = [] } = useProductsQuery();

  const wishlistProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <>
      <PageSeo
        title="Wishlist"
        description="Guarda tus productos favoritos y vuelve cuando quieras para completar tu compra."
        path="/wishlist"
      />

      <header className="mb-6 flex items-center gap-3">
        <div className="rounded-full bg-orange-100 p-3 text-orange-600">
          <Heart className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-display text-4xl font-black text-slate-950">Wishlist</h1>
          <p className="text-sm text-slate-600">Tus productos guardados para la próxima compra.</p>
        </div>
      </header>

      {wishlistProducts.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Tu wishlist está vacía"
          description="Marca productos como favoritos para tenerlos siempre a mano."
          actionLabel="Descubrir productos"
        />
      )}
    </>
  );
}
