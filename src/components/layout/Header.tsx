import { motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { useEcommerceStore } from '@/store/ecommerce-store';

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/shop', label: 'Tienda' },
];

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const wishlistCount = useEcommerceStore((state) => state.wishlist.length);
  const cartCount = useEcommerceStore((state) =>
    state.cart.reduce((total, item) => total + item.quantity, 0),
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!location.pathname.startsWith('/shop')) {
      return;
    }

    const params = new URLSearchParams(location.search);
    setSearchValue(params.get('q') ?? '');
  }, [location.pathname, location.search]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = searchValue.trim();
    navigate(value ? `/shop?q=${encodeURIComponent(value)}` : '/shop');
  };

  const navClassName = ({ isActive }: { isActive: boolean }) =>
    cn(
      'rounded-full px-3 py-2 text-sm font-semibold transition',
      isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
    );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center gap-4">
          <Link to="/" className="min-w-fit">
            <span className="font-display text-2xl font-black tracking-tight text-slate-950">SANAI</span>
            <span className="ml-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">Commerce</span>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={navClassName}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <form
            className="hidden flex-1 items-center rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm lg:flex"
            onSubmit={handleSearch}
          >
            <Search className="h-4 w-4 text-slate-500" />
            <input
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              type="search"
              placeholder="Buscar productos, categorías o marcas"
              className="w-full border-none bg-transparent px-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
              aria-label="Buscar productos"
            />
            <button
              type="submit"
              className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-slate-700"
            >
              Buscar
            </button>
          </form>

          <div className="ml-auto flex items-center gap-2">
            <NavLink
              to="/wishlist"
              className="relative rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              aria-label="Ver wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-bold text-white">
                  {wishlistCount}
                </span>
              ) : null}
            </NavLink>

            <NavLink
              to="/cart"
              className="relative rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              aria-label="Ver carrito"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-600 px-1 text-xs font-bold text-white">
                  {cartCount}
                </span>
              ) : null}
            </NavLink>

            <button
              type="button"
              onClick={() => setMobileOpen((previous) => !previous)}
              className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 md:hidden"
              aria-expanded={mobileOpen}
              aria-label="Abrir menú de navegación"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="border-t border-slate-200 bg-white p-4 md:hidden"
        >
          <form className="mb-3 flex items-center gap-2" onSubmit={handleSearch}>
            <div className="flex flex-1 items-center rounded-xl border border-slate-300 px-3 py-2">
              <Search className="h-4 w-4 text-slate-500" />
              <input
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                type="search"
                placeholder="Buscar en SANAI"
                className="w-full bg-transparent px-2 text-sm outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              Ir
            </button>
          </form>
          <nav className="grid gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-3 py-2 text-sm font-semibold',
                    isActive ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </motion.div>
      ) : null}
    </header>
  );
}
