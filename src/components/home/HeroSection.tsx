import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { TrustMetric } from '@/types/catalog';

interface HeroSectionProps {
  metrics: TrustMetric[];
}

export function HeroSection({ metrics }: HeroSectionProps) {
  return (
    <section className="hero-noise relative overflow-hidden rounded-[2rem] p-6 text-white shadow-2xl sm:p-10 lg:p-14">
      <div className="absolute -right-20 -top-20 h-64 w-64 animate-float rounded-full bg-cyan-300/20 blur-2xl" />
      <div className="absolute -left-16 bottom-0 h-52 w-52 rounded-full bg-orange-300/20 blur-2xl" />

      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.22em]"
          >
            Experiencia E-Commerce Premium
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="font-display text-4xl font-black leading-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Tecnología que eleva tu día a día, sin fricciones.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.45 }}
            className="max-w-xl text-sm text-slate-100 sm:text-base"
          >
            Descubre productos seleccionados para rendimiento, diseño y productividad. SANAI combina
            experiencia visual, velocidad y confianza de compra en todo Chile.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.45 }}
            className="flex flex-wrap gap-3"
          >
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
            >
              Explorar tienda
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/shop?category=audio"
              className="inline-flex items-center rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Ver lanzamientos
            </Link>
          </motion.div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {metrics.map((metric, index) => (
            <motion.article
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.06, duration: 0.45 }}
              className="rounded-2xl border border-white/25 bg-white/10 p-5 shadow-lg backdrop-blur"
            >
              <p className="text-3xl font-black">{metric.value}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-100/85">
                {metric.label}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
