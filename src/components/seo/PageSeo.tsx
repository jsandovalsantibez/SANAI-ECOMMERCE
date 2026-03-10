import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'SANAI E-Commerce';
const SITE_URL = 'https://sanai-ecommerce.cl';
const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1200&q=80';

interface PageSeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string;
  type?: 'website' | 'product';
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export function PageSeo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  keywords,
  type = 'website',
  structuredData,
}: PageSeoProps) {
  const canonicalUrl = `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${SITE_NAME}`;
  const dataEntries = structuredData ? (Array.isArray(structuredData) ? structuredData : [structuredData]) : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="es_CL" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {dataEntries.map((entry, index) => (
        <script key={`schema-${index}`} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
}
