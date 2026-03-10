import { Outlet } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';

export function MainLayout() {
  return (
    <div className="min-h-screen text-slate-900">
      <Header />
      <main className="mx-auto w-full max-w-[1260px] px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
