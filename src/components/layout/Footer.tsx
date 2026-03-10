import { Link } from 'react-router-dom';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-14 border-t border-slate-200 bg-white/80">
      <div className="mx-auto w-full max-w-[1260px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <section>
            <h2 className="font-display text-2xl font-black tracking-tight text-slate-950">SANAI</h2>
            <p className="mt-3 max-w-md text-sm text-slate-600">
              E-commerce de tecnología premium diseñado para entregar una experiencia fluida, segura
              y rápida en todo Chile.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-800">Navegación</h3>
            <div className="mt-3 grid gap-2 text-sm text-slate-600">
              <Link to="/" className="transition hover:text-slate-900">
                Inicio
              </Link>
              <Link to="/shop" className="transition hover:text-slate-900">
                Tienda
              </Link>
              <Link to="/wishlist" className="transition hover:text-slate-900">
                Wishlist
              </Link>
              <Link to="/cart" className="transition hover:text-slate-900">
                Carrito
              </Link>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-800">Confianza SANAI</h3>
            <ul className="mt-3 grid gap-2 text-sm text-slate-600">
              <li>Pagos seguros y encriptados</li>
              <li>Despacho nacional 24-72h</li>
              <li>Soporte humano 7 días</li>
              <li>Garantía oficial en cada producto</li>
            </ul>
          </section>
        </div>

        <p className="mt-10 border-t border-slate-200 pt-5 text-xs text-slate-500">
          © {year} SANAI E-Commerce. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
