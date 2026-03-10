import { PackageSearch } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  icon?: LucideIcon;
}

export function EmptyState({
  title,
  description,
  actionLabel = 'Explorar tienda',
  actionTo = '/shop',
  icon: Icon = PackageSearch,
}: EmptyStateProps) {
  return (
    <section className="glass-panel rounded-3xl border border-slate-200 p-8 text-center shadow-lg">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-sky-700">
        <Icon className="h-7 w-7" />
      </div>
      <h2 className="text-2xl font-extrabold text-slate-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">{description}</p>
      <Link
        to={actionTo}
        className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
      >
        {actionLabel}
      </Link>
    </section>
  );
}
