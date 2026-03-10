import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { calculateDiscountPercentage, formatCLP } from '@/lib/format';
import { useEcommerceStore } from '@/store/ecommerce-store';
import type { Product } from '@/types/catalog';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useEcommerceStore((state) => state.addToCart);
  const toggleWishlist = useEcommerceStore((state) => state.toggleWishlist);
  const isWishlisted = useEcommerceStore((state) => state.wishlist.includes(product.id));
  const discount = calculateDiscountPercentage(product.price, product.originalPrice);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 250, damping: 16 }}
      className="group glass-panel overflow-hidden rounded-3xl border border-slate-200 shadow-md"
    >
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-3 top-3 rounded-full bg-white/85 p-2 text-slate-700 shadow transition hover:bg-white"
          aria-label={isWishlisted ? 'Quitar de wishlist' : 'Agregar a wishlist'}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-orange-500 text-orange-500' : ''}`} />
        </button>

        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="rounded-full bg-slate-100 px-2 py-1 font-semibold uppercase tracking-wider">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </div>

        <Link to={`/product/${product.slug}`} className="block">
          <h3 className="text-lg font-extrabold text-slate-900">{product.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-600">{product.shortDescription}</p>
        </Link>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-xl font-black text-slate-900">{formatCLP(product.price)}</p>
            {product.originalPrice ? (
              <p className="text-xs text-slate-500">
                <span className="line-through">{formatCLP(product.originalPrice)}</span>
                <span className="ml-2 font-bold text-emerald-600">-{discount}%</span>
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1)}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-slate-700"
          >
            <ShoppingBag className="h-4 w-4" />
            Agregar
          </button>
        </div>
      </div>
    </motion.article>
  );
}
