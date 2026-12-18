import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { buildCityLocalBusinessSchema } from '../utils/localBusinessSchema';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  schema?: Record<string, any> | Record<string, any>[];
  localBusinessCity?: string;
  type?: 'website' | 'article' | 'profile';
  keywords?: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
}

const BREADCRUMB_LABELS: Record<string, { en: string; fr: string }> = {
  solutions: { en: 'Business AI Integrations', fr: 'Intégrations IA' },
  security: { en: 'Canadian Data Residency & Law 25', fr: 'Résidence & Loi 25' },
  grader: { en: 'ROI & Security Grader', fr: 'Évaluateur ROI & Sécurité' },
  'atlantic-canada': { en: 'Atlantic Canada', fr: 'Canada Atlantique' },
  roadmap: { en: '48-Hr Roadmap', fr: 'Feuille de route 48 h' },
  'case-studies': { en: 'Case Studies', fr: 'Études de cas' },
  insights: { en: 'Insights', fr: 'Perspectives' },
  locations: { en: 'Locations', fr: 'Régions' },
  compliance: { en: 'Compliance', fr: 'Conformité' },
  privacy: { en: 'Privacy', fr: 'Confidentialité' }
};

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonical,
  schema,
  localBusinessCity,
  type = 'website',
  keywords,
  image = '/og-image.png',
  imageAlt,
  noindex = false
}) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const siteUrl = 'https://www.oakivo.com';
  const location = useLocation();
  const rawPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');

  // Resolve clean English base URL (keep root as https://www.oakivo.com/)
  const normalizedTarget = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${siteUrl}${canonical === '/' ? '/' : canonical.replace(/\/+$/, '')}`
    : `${siteUrl}${rawPath === '/' ? '/' : rawPath}`;

  const enUrl = normalizedTarget.split('?')[0];
  const frUrl = enUrl.includes('?') ? `${enUrl}&lang=fr` : `${enUrl}?lang=fr`;
  const selfCanonical = isFr ? frUrl : enUrl;
  const fullImageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`;

  // Clean up pre-hydration SSR schema tag once Helmet takes over so zero duplicate schemas exist in DOM
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const ssrNodes = document.head.querySelectorAll('script[data-oakivo-ssr-schema="true"]');
    ssrNodes.forEach((node) => node.parentNode?.removeChild(node));
  }, [selfCanonical, title]);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#organization`,
    name: 'Oakivo Solutions',
    legalName: 'Oakivo Solutions Inc.',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/logo.png`,
    image: fullImageUrl,
    telephone: '+1-506-800-2440',
    email: 'hello@oakivo.com',
    description: isFr
      ? 'Firme technique d’ingénierie IA et de sécurité au Canada atlantique aidant les entreprises à intégrer l’IA dans leurs logiciels pour réduire les délais et accroître les profits.'
      : 'Technical AI engineering and data-security firm helping Atlantic Canadian businesses implement AI inside existing tools to cut cycle times and grow bottom-line profitability.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dieppe',
      addressRegion: 'New Brunswick',
      addressCountry: 'CA'
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'New Brunswick' },
      { '@type': 'AdministrativeArea', name: 'Nova Scotia' },
      { '@type': 'AdministrativeArea', name: 'Prince Edward Island' },
      { '@type': 'AdministrativeArea', name: 'Newfoundland and Labrador' },
      { '@type': 'AdministrativeArea', name: 'Quebec' },
      { '@type': 'AdministrativeArea', name: 'Ontario' },
      { '@type': 'AdministrativeArea', name: 'Alberta' }
    ],
    serviceType: [
      'Commercial Quote Drafting Automation (QuickBooks, Jobber, Odoo)',
      'Three-Way Purchase Order & Vendor Invoice Matching',
      'Private Bilingual Enterprise AI Search & Governance (Microsoft 365 & Google)',
      'Montreal-Hosted AI Security & Shadow AI Prevention',
      'PIPEDA, Quebec Law 25, PHIPA & SOC 2 Type II Audit Readiness'
    ],
    priceRange: '$$$',
    knowsAbout: [
      'Business AI Consulting Atlantic Canada',
      'Commercial Quote Automation',
      'Accounts Payable Reconciliation',
      'Shadow AI Prevention',
      'QuickBooks & Jobber API Integration',
      'Microsoft 365 Role-Based Access',
      'PIPEDA Compliance',
      'Quebec Law 25 Data Residency',
      'SOC 2 Type II Readiness',
      'Canadian Cloud Hosting (Montreal)'
    ]
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'Oakivo Solutions',
    url: `${siteUrl}/`,
    inLanguage: ['en-CA', 'fr-CA'],
    description:
      'Technical business AI engineering and Canadian data-security firm helping companies deploy AI inside existing tools to cut time and grow net profit.',
    publisher: {
      '@id': `${siteUrl}/#organization`
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/insights?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${selfCanonical}#webpage`,
    url: selfCanonical,
    name: title,
    description,
    inLanguage: isFr ? 'fr-CA' : 'en-CA',
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: fullImageUrl
    }
  };

  const canonicalPathForCrumbs = (canonical && !canonical.startsWith('http') ? canonical : rawPath).replace(/\/+$/, '');
  const pathParts = canonicalPathForCrumbs === '/' || canonicalPathForCrumbs === '' ? [] : canonicalPathForCrumbs.split('/').filter(Boolean);
  const breadcrumbSchema =
    pathParts.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          '@id': `${selfCanonical}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: isFr ? 'Accueil' : 'Home',
              item: `${siteUrl}/`
            },
            ...pathParts.map((part, index) => {
              const mapped = BREADCRUMB_LABELS[part.toLowerCase()];
              const fallbackLabel =
                part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' ');
              const pathStr = `/${pathParts.slice(0, index + 1).join('/')}`;
              return {
                '@type': 'ListItem',
                position: index + 2,
                name: mapped ? (isFr ? mapped.fr : mapped.en) : fallbackLabel,
                item: isFr ? `${siteUrl}${pathStr}?lang=fr` : `${siteUrl}${pathStr}`
              };
            })
          ]
        }
      : null;

  const renderSchema = () => {
    const userSchemas = schema ? (Array.isArray(schema) ? schema : [schema]) : [];
    const allSchemas: any[] = [organizationSchema, websiteSchema, webPageSchema];
    if (breadcrumbSchema) allSchemas.push(breadcrumbSchema);
    if (localBusinessCity) {
      allSchemas.push(buildCityLocalBusinessSchema(localBusinessCity, language));
    }
    allSchemas.push(...userSchemas);

    return allSchemas.map((s, idx) => (
      <script key={idx} type="application/ld+json">
        {JSON.stringify(s)}
      </script>
    ));
  };

  return (
    <Helmet htmlAttributes={{ lang: language }}>
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      {keywords && !noindex && <meta name="keywords" content={keywords} />}
      {!noindex && <link rel="canonical" href={selfCanonical} />}

      {!noindex && (
        <>
          <link rel="alternate" hrefLang="en-CA" href={enUrl} />
          <link rel="alternate" hrefLang="fr-CA" href={frUrl} />
          <link rel="alternate" hrefLang="x-default" href={enUrl} />
          <link
            rel="alternate"
            type="text/plain"
            href={`${siteUrl}/llms.txt`}
            title="LLM Knowledge Specification"
          />
        </>
      )}

      {noindex ? (
        <>
          <meta name="robots" content="noindex, nofollow" />
          <meta name="googlebot" content="noindex, nofollow" />
        </>
      ) : (
        <>
          <meta
            name="robots"
            content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
          />
          <meta
            name="googlebot"
            content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
          />
        </>
      )}

      <meta property="og:type" content={type} />
      {!noindex && <meta property="og:url" content={selfCanonical} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="Oakivo Solutions" />
      <meta property="og:locale" content={isFr ? 'fr_CA' : 'en_CA'} />
      <meta property="og:locale:alternate" content={isFr ? 'en_CA' : 'fr_CA'} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:image:secure_url" content={fullImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt || title} />

      <meta name="twitter:card" content="summary_large_image" />
      {!noindex && <meta name="twitter:url" content={selfCanonical} />}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImageUrl} />
      <meta name="twitter:image:alt" content={imageAlt || title} />
      <meta name="twitter:site" content="@oakivosolutions" />
      <meta name="twitter:creator" content="@oakivosolutions" />

      {!noindex && renderSchema()}
    </Helmet>
  );
};

export default SEO;
