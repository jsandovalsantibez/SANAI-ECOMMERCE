import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/common/SectionHeader';
import { BenefitsSection } from '@/components/home/BenefitsSection';
import { HeroSection } from '@/components/home/HeroSection';
import { NewsletterSection } from '@/components/home/NewsletterSection';
import { ProductCard } from '@/components/product/ProductCard';
import { PageSeo } from '@/components/seo/PageSeo';
import { categories, trustMetrics } from '@/data/catalog';
import { useProductsQuery } from '@/hooks/use-catalog';

export function HomePage() {
  const { data: products = [], isLoading } = useProductsQuery();
  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);

  return (
    <>
      <PageSeo
        title="Inicio"
        description="Tienda online de tecnología premium en Chile. Descubre productos top con despacho rápido, diseño moderno y soporte real."
        path="/"
        keywords="ecommerce chile, tienda tecnologia, audifonos premium, setup gamer, smart home"
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'SANAI E-Commerce',
            url: 'https://sanai-ecommerce.cl',
            logo: 'https://sanai-ecommerce.cl/sanai-mark.svg',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'SANAI E-Commerce',
            url: 'https://sanai-ecommerce.cl',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://sanai-ecommerce.cl/shop?q={search_term_string}',
              'query-input': 'required name=search_term_string',
            },
          },
        ]}
      />

      <HeroSection metrics={trustMetrics} />

      <section className="mt-16">
        <SectionHeader
          eyebrow="Categorías"
          title="Explora por universo"
          subtitle="Cada categoría está curada para ofrecer lo mejor en calidad, rendimiento y estética."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 shadow-lg"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${category.accent} opacity-80`} />
              <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
                <h3 className="text-2xl font-extrabold">{category.name}</h3>
                <p className="mt-1 text-sm text-slate-100">{category.description}</p>
                <Link
                  to={`/shop?category=${category.id}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold"
                >
                  Ver productos
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeader
          eyebrow="Destacados"
          title="Los favoritos de la semana"
          subtitle="Selección top por diseño, valor y rendimiento, actualizada con tendencia real de compra."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-[390px] animate-pulse rounded-3xl bg-slate-200" />
              ))
            : featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>

        <div className="mt-7 flex justify-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
          >
            Ver todo el catálogo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <BenefitsSection />
      <NewsletterSection />
    </>
  );
}
