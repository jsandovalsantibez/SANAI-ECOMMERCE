import { Trash2 } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { QuantitySelector } from '@/components/common/QuantitySelector';
import { PageSeo } from '@/components/seo/PageSeo';
import { useProductsQuery } from '@/hooks/use-catalog';
import { formatCLP } from '@/lib/format';
import { useEcommerceStore } from '@/store/ecommerce-store';

export function CartPage() {
  const { data: products = [] } = useProductsQuery();
  const cart = useEcommerceStore((state) => state.cart);
  const removeFromCart = useEcommerceStore((state) => state.removeFromCart);
  const updateCartQuantity = useEcommerceStore((state) => state.updateCartQuantity);
  const clearCart = useEcommerceStore((state) => state.clearCart);

  const cartLines = useMemo(
    () =>
      cart
        .map((item) => {
          const product = products.find((candidate) => candidate.id === item.productId);
          if (!product) {
            return null;
          }
          return {
            ...item,
            product,
            lineTotal: product.price * item.quantity,
          };
        })
        .filter((line): line is Exclude<typeof line, null> => Boolean(line)),
    [cart, products],
  );

  const subtotal = cartLines.reduce((total, line) => total + line.lineTotal, 0);
  const shipping = subtotal === 0 || subtotal >= 120000 ? 0 : 7990;
  const total = subtotal + shipping;

  if (cartLines.length === 0) {
    return (
      <>
        <PageSeo title="Carrito" description="Gestiona tu carrito de compras SANAI." path="/cart" />
        <EmptyState
          title="Tu carrito está vacío"
          description="Agrega productos a tu carrito para continuar con tu compra."
          actionLabel="Ir a la tienda"
        />
      </>
    );
  }

  return (
    <>
      <PageSeo title="Carrito" description="Revisa tu pedido y finaliza tu compra en SANAI." path="/cart" />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl font-black text-slate-950">Tu carrito</h1>
        <button
          type="button"
          onClick={clearCart}
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
        >
          Vaciar carrito
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <section className="space-y-4">
          {cartLines.map((line) => (
            <article
              key={line.product.id}
              className="glass-panel grid gap-4 rounded-3xl border border-slate-200 p-4 shadow-sm sm:grid-cols-[120px_1fr]"
            >
              <img
                src={line.product.images[0]}
                alt={line.product.name}
                className="h-28 w-full rounded-2xl object-cover sm:h-full"
              />
              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    {line.product.category}
                  </p>
                  <h2 className="text-lg font-extrabold text-slate-900">{line.product.name}</h2>
                </div>
                <p className="text-sm text-slate-600">{line.product.shortDescription}</p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <QuantitySelector
                    value={line.quantity}
                    onChange={(value) => updateCartQuantity(line.product.id, value)}
                  />
                  <p className="text-lg font-black text-slate-900">{formatCLP(line.lineTotal)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(line.product.id)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-rose-700 transition hover:text-rose-900"
                >
                  <Trash2 className="h-4 w-4" />
                  Quitar del carrito
                </button>
              </div>
            </article>
          ))}
        </section>

        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-black text-slate-900">Resumen</h2>
          <div className="mt-4 grid gap-2 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatCLP(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Despacho</span>
              <span className="font-semibold text-slate-900">
                {shipping === 0 ? 'Gratis' : formatCLP(shipping)}
              </span>
            </div>
            <div className="mt-1 border-t border-slate-200 pt-3 text-base">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Total</span>
                <span className="text-2xl font-black text-slate-900">{formatCLP(total)}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
          >
            Continuar al pago (próximamente)
          </button>
          <Link
            to="/shop"
            className="mt-3 inline-flex w-full justify-center rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
          >
            Seguir comprando
          </Link>
        </aside>
      </div>
    </>
  );
}
