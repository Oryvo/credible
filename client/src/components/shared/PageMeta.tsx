import { Helmet } from 'react-helmet-async';

interface PageMetaProps {
  title: string;
  description: string;
}

export function PageMeta({ title, description }: PageMetaProps) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: 'Credible',
    url: `https://credible.co.nz${pathname}`,
    description,
    areaServed: 'New Zealand'
  };

  return (
    <Helmet>
      <title>{title} | Credible</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={`${title} | Credible`} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href={`https://credible.co.nz${pathname}`} />
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
}
