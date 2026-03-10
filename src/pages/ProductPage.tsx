import { Check, Heart, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { QuantitySelector } from '@/components/common/QuantitySelector';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ProductCard } from '@/components/product/ProductCard';
import { PageSeo } from '@/components/seo/PageSeo';
import { useProductBySlugQuery, useProductsQuery } from '@/hooks/use-catalog';
import { calculateDiscountPercentage, formatCLP } from '@/lib/format';
import { useEcommerceStore } from '@/store/ecommerce-store';

export function ProductPage() {
  const { slug = '' } = useParams();
  const { data: product, isLoading } = useProductBySlugQuery(slug);
  const { data: products = [] } = useProductsQuery();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const addToCart = useEcommerceStore((state) => state.addToCart);
  const toggleWishlist = useEcommerceStore((state) => state.toggleWishlist);
  const isWishlisted = useEcommerceStore((state) => (product ? state.wishlist.includes(product.id) : false));
  const discount = calculateDiscountPercentage(product?.price ?? 0, product?.originalPrice);

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
  }, [product?.id]);

  const relatedProducts = useMemo(() => {
    if (!product) {
      return [];
    }
    return products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  }, [products, product]);

  if (isLoading) {
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-[420px] animate-pulse rounded-3xl bg-slate-200" />
        <div className="h-[420px] animate-pulse rounded-3xl bg-slate-200" />
      </div>
    );
  }

  if (!product) {
    return (
      <EmptyState
        title="Producto no disponible"
        description="Este producto ya no se encuentra en el catálogo o cambió su URL."
        actionLabel="Volver a la tienda"
      />
    );
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    sku: product.id,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'CLP',
      price: product.price,
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `https://sanai-ecommerce.cl/product/${product.slug}`,
    },
  };

  return (
    <>
      <PageSeo
        title={product.name}
        description={product.shortDescription}
        path={`/product/${product.slug}`}
        image={product.images[0]}
        type="product"
        structuredData={productSchema}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="space-y-3">
          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
            <img src={product.images[selectedImage]} alt={product.name} className="h-[420px] w-full object-cover" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setSelectedImage(index)}
                className={`overflow-hidden rounded-2xl border ${selectedImage === index ? 'border-sky-600' : 'border-slate-200'}`}
              >
                <img src={image} alt={`${product.name} vista ${index + 1}`} className="h-28 w-full object-cover" />
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <p className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
            {product.category}
          </p>

          <h1 className="font-display text-4xl font-black text-slate-950">{product.name}</h1>
          <p className="text-sm text-slate-600 sm:text-base">{product.description}</p>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-3xl font-black text-slate-900">{formatCLP(product.price)}</p>
            {product.originalPrice ? (
              <p className="mt-1 text-sm text-slate-500">
                Antes <span className="line-through">{formatCLP(product.originalPrice)}</span>
                <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
                  -{discount}% OFF
                </span>
              </p>
            ) : null}
            <p className="mt-2 text-xs font-semibold text-slate-500">{product.shippingDays}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <QuantitySelector value={quantity} onChange={setQuantity} />
            <button
              type="button"
              onClick={() => addToCart(product.id, quantity)}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
            >
              <ShoppingBag className="h-4 w-4" />
              Agregar al carrito
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400"
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-orange-500 text-orange-500' : ''}`} />
              {isWishlisted ? 'Guardado' : 'Wishlist'}
            </button>
          </div>

          <ul className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
            {product.specs.map((spec) => (
              <li key={spec} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                {spec}
              </li>
            ))}
          </ul>

          <div className="grid gap-3 sm:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <Truck className="h-5 w-5 text-sky-700" />
              <p className="mt-2 text-sm font-semibold text-slate-900">Despacho rápido</p>
              <p className="text-xs text-slate-600">Seguimiento activo desde la compra hasta la entrega.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <ShieldCheck className="h-5 w-5 text-emerald-700" />
              <p className="mt-2 text-sm font-semibold text-slate-900">Garantía oficial</p>
              <p className="text-xs text-slate-600">Cobertura por defecto y soporte especializado SANAI.</p>
            </article>
          </div>
        </section>
      </div>

      <section className="mt-16">
        <div className="mb-5 flex items-center justify-between gap-3">
          <SectionHeader
            eyebrow="Relacionados"
            title="También te puede interesar"
            subtitle="Combinaciones recomendadas para potenciar tu setup."
          />
          <Link
            to="/shop"
            className="hidden rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 md:inline-flex"
          >
            Ver tienda
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </>
  );
}
