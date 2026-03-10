import { motion } from 'framer-motion';
import { Headset, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';

const benefits = [
  {
    icon: Truck,
    title: 'Despacho ultrarrápido',
    description: 'Cobertura nacional y seguimiento en tiempo real desde tu panel.',
  },
  {
    icon: ShieldCheck,
    title: 'Compra protegida',
    description: 'Seguridad de datos y validaciones antifraude en cada pedido.',
  },
  {
    icon: RotateCcw,
    title: 'Cambios simplificados',
    description: 'Proceso de devolución claro, con soporte guiado por nuestro equipo.',
  },
  {
    icon: Headset,
    title: 'Soporte experto',
    description: 'Asesoría técnica pre y post venta para que compres con total confianza.',
  },
];

export function BenefitsSection() {
  return (
    <section className="mt-16">
      <SectionHeader
        eyebrow="Ventajas SANAI"
        title="Todo lo que esperas de un e-commerce premium"
        subtitle="Diseño impecable, logística confiable y atención real para que tu experiencia sea tan buena como el producto que compras."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => (
          <motion.article
            key={benefit.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.05, duration: 0.35 }}
            className="glass-panel rounded-2xl border border-slate-200 p-5 shadow-md"
          >
            <div className="mb-3 inline-flex rounded-xl bg-sky-100 p-2 text-sky-700">
              <benefit.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">{benefit.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{benefit.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
