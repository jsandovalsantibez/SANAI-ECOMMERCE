import { Link } from 'react-router-dom';
import { PageSeo } from '@/components/seo/PageSeo';

export function NotFoundPage() {
  return (
    <>
      <PageSeo title="Página no encontrada" description="La página solicitada no existe en SANAI." path="/404" />
      <section className="glass-panel mx-auto max-w-2xl rounded-3xl border border-slate-200 p-8 text-center shadow-lg">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-700">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-black text-slate-950">No encontramos esta página</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600">
          El enlace puede estar desactualizado o ya no disponible. Vuelve al inicio y sigue explorando
          el catálogo SANAI.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
        >
          Volver al inicio
        </Link>
      </section>
    </>
  );
}
