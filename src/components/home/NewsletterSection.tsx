import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const newsletterSchema = z.object({
  name: z.string().trim().min(2, 'Ingresa tu nombre.'),
  email: z.string().trim().email('Email no válido.'),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function NewsletterSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });

  const onSubmit = async () => {
    await wait(400);
    reset();
  };

  return (
    <section className="mt-16 rounded-[2rem] border border-slate-200 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 p-6 text-white shadow-xl sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">Comunidad SANAI</p>
          <h2 className="mt-3 font-display text-3xl font-black leading-tight text-balance sm:text-4xl">
            Novedades y ofertas exclusivas directo a tu correo
          </h2>
          <p className="mt-3 max-w-lg text-sm text-slate-200 sm:text-base">
            Recibe lanzamientos, beneficios y recomendaciones personalizadas para potenciar tu setup.
          </p>
          {isSubmitSuccessful ? (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Te suscribiste correctamente.
            </p>
          ) : null}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur sm:p-5">
          <label className="grid gap-1 text-sm">
            Nombre
            <input
              {...register('name')}
              className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-white outline-none placeholder:text-slate-300 focus:border-cyan-300"
              placeholder="Tu nombre"
            />
            {errors.name ? <span className="text-xs text-amber-300">{errors.name.message}</span> : null}
          </label>

          <label className="grid gap-1 text-sm">
            Email
            <input
              {...register('email')}
              type="email"
              className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-white outline-none placeholder:text-slate-300 focus:border-cyan-300"
              placeholder="tu@email.com"
            />
            {errors.email ? <span className="text-xs text-amber-300">{errors.email.message}</span> : null}
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Enviando...' : 'Quiero recibir novedades'}
          </button>
        </form>
      </div>
    </section>
  );
}
