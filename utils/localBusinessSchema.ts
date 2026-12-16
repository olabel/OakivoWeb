export interface CanadianCityProfile {
  slug: string;
  city: string;
  cityFr: string;
  provinceName: string;
  provinceNameFr: string;
  provinceCode: string;
  provinceSlug: string;
  latitude: number;
  longitude: number;
  postalRegion: string;
  timezone: string;
  economicFocusEn: string;
  economicFocusFr: string;
  hubHighlightEn: string;
  hubHighlightFr: string;
}

export const CANADIAN_CITIES: Record<string, CanadianCityProfile> = {
  moncton: {
    slug: 'moncton',
    city: 'Moncton',
    cityFr: 'Moncton',
    provinceName: 'New Brunswick',
    provinceNameFr: 'Nouveau-Brunswick',
    provinceCode: 'NB',
    provinceSlug: 'new-brunswick',
    latitude: 46.0878,
    longitude: -64.7782,
    postalRegion: 'E1C',
    timezone: 'America/Moncton',
    economicFocusEn: 'Greater Moncton logistics, distribution, fintech, and bilingual enterprise operations',
    economicFocusFr: 'Logistique, distribution, FinTech et opérations bilingues du Grand Moncton',
    hubHighlightEn: '2-minute quote preparation, QuickBooks & Odoo invoice sync with 1-click staff approval, and Canadian Law 25 data residency.',
    hubHighlightFr: 'Préparation de devis en 2 minutes, synchronisation QuickBooks et Odoo avec validation en 1 clic et hébergement Loi 25.'
  },
  dieppe: {
    slug: 'dieppe',
    city: 'Dieppe',
    cityFr: 'Dieppe',
    provinceName: 'New Brunswick',
    provinceNameFr: 'Nouveau-Brunswick',
    provinceCode: 'NB',
    provinceSlug: 'new-brunswick',
    latitude: 46.0785,
    longitude: -64.6873,
    postalRegion: 'E1A',
    timezone: 'America/Moncton',
    economicFocusEn: 'Oakivo Atlantic Headquarters — Distribution, custom manufacturing, and bilingual B2B operations',
    economicFocusFr: 'Siège social atlantique d’Oakivo — Distribution, fabrication sur mesure et opérations B2B bilingues',
    hubHighlightEn: 'Home to Oakivo Solutions Inc. headquarters, delivering 14-day quote-to-billing pilots connected to QuickBooks, Xero, and Odoo.',
    hubHighlightFr: 'Siège social d’Oakivo Solutions Inc., déployant en 14 jours l’automatisation devis-facturation sur QuickBooks, Xero et Odoo.'
  },
  fredericton: {
    slug: 'fredericton',
    city: 'Fredericton',
    cityFr: 'Fredericton',
    provinceName: 'New Brunswick',
    provinceNameFr: 'Nouveau-Brunswick',
    provinceCode: 'NB',
    provinceSlug: 'new-brunswick',
    latitude: 45.9636,
    longitude: -66.6431,
    postalRegion: 'E3B',
    timezone: 'America/Moncton',
    economicFocusEn: 'Commercial contractors, public-sector vendors, and bilingual B2B service firms',
    economicFocusFr: 'Entrepreneurs commerciaux, fournisseurs du secteur public et services B2B bilingues',
    hubHighlightEn: 'Automated RFP quote prep, zero-typing vendor bill entry, and Canadian cloud privacy compliance.',
    hubHighlightFr: 'Préparation rapide de soumissions, saisie auto des factures fournisseurs et hébergement conforme au Canada.'
  },
  'saint-john': {
    slug: 'saint-john',
    city: 'Saint John',
    cityFr: 'Saint John',
    provinceName: 'New Brunswick',
    provinceNameFr: 'Nouveau-Brunswick',
    provinceCode: 'NB',
    provinceSlug: 'new-brunswick',
    latitude: 45.2733,
    longitude: -66.0633,
    postalRegion: 'E2L',
    timezone: 'America/Moncton',
    economicFocusEn: 'Port logistics, industrial supply chains, and regional distribution teams',
    economicFocusFr: 'Logistique portuaire, chaînes industrielles et équipes de distribution régionales',
    hubHighlightEn: 'Fast freight quote drafting, purchase order matching, and Canadian-hosted approval logs.',
    hubHighlightFr: 'Rédaction rapide de devis de fret, rapprochement des bons de commande et journaux d’approbation au Canada.'
  },
  miramichi: {
    slug: 'miramichi',
    city: 'Miramichi',
    cityFr: 'Miramichi',
    provinceName: 'New Brunswick',
    provinceNameFr: 'Nouveau-Brunswick',
    provinceCode: 'NB',
    provinceSlug: 'new-brunswick',
    latitude: 47.0289,
    longitude: -65.5019,
    postalRegion: 'E1V',
    timezone: 'America/Moncton',
    economicFocusEn: 'Regional trades, forestry supply, multi-site clinics, and field service contractors',
    economicFocusFr: 'Métiers spécialisés, fournitures forestières, cliniques et entrepreneurs de terrain',
    hubHighlightEn: 'Zero-typing invoice entry, Jobber & QuickBooks sync, and 1-click estimate sign-off.',
    hubHighlightFr: 'Saisie zéro frappe des factures, synchronisation Jobber & QuickBooks et validation des devis en 1 clic.'
  },
  halifax: {
    slug: 'halifax',
    city: 'Halifax',
    cityFr: 'Halifax',
    provinceName: 'Nova Scotia',
    provinceNameFr: 'Nouvelle-Écosse',
    provinceCode: 'NS',
    provinceSlug: 'nova-scotia',
    latitude: 44.6488,
    longitude: -63.5752,
    postalRegion: 'B3J',
    timezone: 'America/Halifax',
    economicFocusEn: 'Marine supply, commercial distributors, health clinics, and Atlantic service firms',
    economicFocusFr: 'Fournitures maritimes, distributeurs commerciaux, cliniques de santé et firmes de services',
    hubHighlightEn: 'Automated quote preparation, supplier invoice matching, and PIPEDA-compliant Canadian cloud storage.',
    hubHighlightFr: 'Préparation automatisée de devis, rapprochement des factures fournisseurs et hébergement conforme LPRPDE.'
  },
  dartmouth: {
    slug: 'dartmouth',
    city: 'Dartmouth',
    cityFr: 'Dartmouth',
    provinceName: 'Nova Scotia',
    provinceNameFr: 'Nouvelle-Écosse',
    provinceCode: 'NS',
    provinceSlug: 'nova-scotia',
    latitude: 44.6713,
    longitude: -63.5772,
    postalRegion: 'B2Y',
    timezone: 'America/Halifax',
    economicFocusEn: 'Burnside industrial distribution, equipment suppliers, and wholesale logistics',
    economicFocusFr: 'Parc industriel de Burnside, fournisseurs d’équipement et distribution de gros',
    hubHighlightEn: '2-minute price-list quoting, automated PO-to-accounting sync, and 1-click staff approvals.',
    hubHighlightFr: 'Devis en 2 minutes selon votre liste de prix, synchronisation auto des bons de commande et validation 1 clic.'
  },
  sydney: {
    slug: 'sydney',
    city: 'Sydney',
    cityFr: 'Sydney',
    provinceName: 'Nova Scotia',
    provinceNameFr: 'Nouvelle-Écosse',
    provinceCode: 'NS',
    provinceSlug: 'nova-scotia',
    latitude: 46.1368,
    longitude: -60.1942,
    postalRegion: 'B1P',
    timezone: 'America/Halifax',
    economicFocusEn: 'Cape Breton marine contractors, trades, and regional commercial distributors',
    economicFocusFr: 'Entrepreneurs maritimes du Cap-Breton, métiers spécialisés et distributeurs commerciaux',
    hubHighlightEn: 'Quote-to-billing automation, QuickBooks receipt capture, and Canadian-hosted data backups.',
    hubHighlightFr: 'Automatisation devis-facturation, capture de factures QuickBooks et sauvegardes hébergées au Canada.'
  },
  charlottetown: {
    slug: 'charlottetown',
    city: 'Charlottetown',
    cityFr: 'Charlottetown',
    provinceName: 'Prince Edward Island',
    provinceNameFr: 'Île-du-Prince-Édouard',
    provinceCode: 'PE',
    provinceSlug: 'prince-edward-island',
    latitude: 46.2382,
    longitude: -63.1311,
    postalRegion: 'C1A',
    timezone: 'America/Halifax',
    economicFocusEn: 'Agri-food wholesalers, bioscience suppliers, and island accounting firms',
    economicFocusFr: 'Grossistes agroalimentaires, fournisseurs biosciences et cabinets comptables insulaires',
    hubHighlightEn: 'Automated vendor bill extraction, clean Xero & QuickBooks sync, and strict Canadian data privacy.',
    hubHighlightFr: 'Extraction auto des factures fournisseurs, synchronisation Xero et QuickBooks et confidentialité canadienne.'
  },
  summerside: {
    slug: 'summerside',
    city: 'Summerside',
    cityFr: 'Summerside',
    provinceName: 'Prince Edward Island',
    provinceNameFr: 'Île-du-Prince-Édouard',
    provinceCode: 'PE',
    provinceSlug: 'prince-edward-island',
    latitude: 46.3959,
    longitude: -63.7902,
    postalRegion: 'C1N',
    timezone: 'America/Halifax',
    economicFocusEn: 'Agri-food manufacturing, contractors, and regional aerospace suppliers',
    economicFocusFr: 'Transformation agroalimentaire, entrepreneurs et fournisseurs aéronautiques',
    hubHighlightEn: 'Zero-typing vendor invoice intake, fast customer quoting, and 1-click approval controls.',
    hubHighlightFr: 'Saisie automatisée des factures fournisseurs, devis rapides et contrôle de validation en 1 clic.'
  },
  'st-johns': {
    slug: 'st-johns',
    city: "St. John's",
    cityFr: "St. John's",
    provinceName: 'Newfoundland and Labrador',
    provinceNameFr: 'Terre-Neuve-et-Labrador',
    provinceCode: 'NL',
    provinceSlug: 'newfoundland-labrador',
    latitude: 47.5615,
    longitude: -52.7126,
    postalRegion: 'A1C',
    timezone: 'America/St_Johns',
    economicFocusEn: 'Marine suppliers, fleet service teams, and multi-site field contractors',
    economicFocusFr: 'Fournisseurs maritimes, flottes de service et entrepreneurs multi-sites',
    hubHighlightEn: 'Same-day field-to-invoice billing sync, PDF quote drafting, and Canadian cloud privacy.',
    hubHighlightFr: 'Facturation terrain le jour même, préparation de devis PDF et confidentialité infonuagique canadienne.'
  },
  'corner-brook': {
    slug: 'corner-brook',
    city: 'Corner Brook',
    cityFr: 'Corner Brook',
    provinceName: 'Newfoundland and Labrador',
    provinceNameFr: 'Terre-Neuve-et-Labrador',
    provinceCode: 'NL',
    provinceSlug: 'newfoundland-labrador',
    latitude: 48.9501,
    longitude: -57.9520,
    postalRegion: 'A2H',
    timezone: 'America/St_Johns',
    economicFocusEn: 'Western Newfoundland supply chains, forestry, industrial distribution, and healthcare',
    economicFocusFr: 'Chaînes d’approvisionnement, distribution industrielle et santé dans l’Ouest de T.-N.-L.',
    hubHighlightEn: 'Automated purchase order matching, accounting ledger sync, and paperless job costing.',
    hubHighlightFr: 'Rapprochement automatisé des bons de commande, synchronisation comptable et suivi sans papier.'
  },
  montreal: {
    slug: 'montreal',
    city: 'Montréal',
    cityFr: 'Montréal',
    provinceName: 'Quebec',
    provinceNameFr: 'Québec',
    provinceCode: 'QC',
    provinceSlug: 'quebec',
    latitude: 45.5017,
    longitude: -73.5673,
    postalRegion: 'H3B',
    timezone: 'America/Toronto',
    economicFocusEn: 'Quebec Law 25 operations, wholesale distributors, custom manufacturers, and bilingual B2B firms',
    economicFocusFr: 'Opérations Loi 25, grossistes, manufacturiers sur mesure et entreprises B2B bilingues',
    hubHighlightEn: 'Bilingual quote-to-billing automation hosted strictly in AWS Montreal (ca-central-1) with Law 25 consent logs.',
    hubHighlightFr: 'Automatisation bilingue devis-facturation hébergée à Montréal (ca-central-1) avec registre Loi 25.'
  },
  'quebec-city': {
    slug: 'quebec-city',
    city: 'Quebec City',
    cityFr: 'Québec',
    provinceName: 'Quebec',
    provinceNameFr: 'Québec',
    provinceCode: 'QC',
    provinceSlug: 'quebec',
    latitude: 46.8139,
    longitude: -71.2080,
    postalRegion: 'G1R',
    timezone: 'America/Toronto',
    economicFocusEn: 'Commercial contractors, industrial distributors, clinics, and Law 25 compliant offices',
    economicFocusFr: 'Entrepreneurs commerciaux, distributeurs industriels, cliniques et bureaux conformes Loi 25',
    hubHighlightEn: 'French/English quote drafting, automated PO & invoice sync, and strict Quebec Law 25 hosting.',
    hubHighlightFr: 'Rédaction de devis FR/EN, synchronisation des bons et factures et hébergement strict Loi 25.'
  },
  toronto: {
    slug: 'toronto',
    city: 'Toronto',
    cityFr: 'Toronto',
    provinceName: 'Ontario',
    provinceNameFr: 'Ontario',
    provinceCode: 'ON',
    provinceSlug: 'ontario',
    latitude: 43.6532,
    longitude: -79.3832,
    postalRegion: 'M5J',
    timezone: 'America/Toronto',
    economicFocusEn: 'GTA wholesale distribution, accounting firms, custom shops, and multi-site clinics',
    economicFocusFr: 'Distributeurs du Grand Toronto, cabinets comptables, manufacturiers et cliniques multi-sites',
    hubHighlightEn: 'Automated quote preparation, multi-invoice reconciliation into QuickBooks & Xero, and 1-click sign-off.',
    hubHighlightFr: 'Préparation de devis, rapprochement comptable QuickBooks & Xero et validation en 1 clic.'
  },
  ottawa: {
    slug: 'ottawa',
    city: 'Ottawa',
    cityFr: 'Ottawa',
    provinceName: 'Ontario',
    provinceNameFr: 'Ontario',
    provinceCode: 'ON',
    provinceSlug: 'ontario',
    latitude: 45.4215,
    longitude: -75.6972,
    postalRegion: 'K1P',
    timezone: 'America/Toronto',
    economicFocusEn: 'Bilingual commercial suppliers, service contractors, and regional professional practices',
    economicFocusFr: 'Fournisseurs commerciaux bilingues, entrepreneurs et cabinets professionnels régionaux',
    hubHighlightEn: 'Bilingual quote-to-billing workflows hosted strictly in Canada with PIPEDA audit trails.',
    hubHighlightFr: 'Flux bilingues devis-facturation hébergés au Canada avec pistes d’audit conformes LPRPDE.'
  },
  waterloo: {
    slug: 'waterloo',
    city: 'Waterloo',
    cityFr: 'Waterloo',
    provinceName: 'Ontario',
    provinceNameFr: 'Ontario',
    provinceCode: 'ON',
    provinceSlug: 'ontario',
    latitude: 43.4643,
    longitude: -80.5204,
    postalRegion: 'N2L',
    timezone: 'America/Toronto',
    economicFocusEn: 'Custom fabrication shops, regional logistics, and B2B industrial equipment distributors',
    economicFocusFr: 'Ateliers de fabrication sur mesure, logistique régionale et distributeurs industriels B2B',
    hubHighlightEn: '14-day quote-to-billing rollout connected directly to Odoo, QuickBooks, Microsoft 365, and Jobber.',
    hubHighlightFr: 'Déploiement devis-facturation en 14 jours relié à Odoo, QuickBooks, Microsoft 365 et Jobber.'
  },
  calgary: {
    slug: 'calgary',
    city: 'Calgary',
    cityFr: 'Calgary',
    provinceName: 'Alberta',
    provinceNameFr: 'Alberta',
    provinceCode: 'AB',
    provinceSlug: 'alberta',
    latitude: 51.0447,
    longitude: -114.0719,
    postalRegion: 'T2P',
    timezone: 'America/Edmonton',
    economicFocusEn: 'Energy service contractors, industrial equipment supply, and transport fleets',
    economicFocusFr: 'Entrepreneurs en services énergétiques, équipement industriel et flottes de transport',
    hubHighlightEn: '2-minute field quote assembly, zero-typing vendor bill sync, and 100% Canadian cloud residency.',
    hubHighlightFr: 'Montage de devis en 2 minutes, saisie auto des factures et résidence infonuagique 100 % canadienne.'
  },
  edmonton: {
    slug: 'edmonton',
    city: 'Edmonton',
    cityFr: 'Edmonton',
    provinceName: 'Alberta',
    provinceNameFr: 'Alberta',
    provinceCode: 'AB',
    provinceSlug: 'alberta',
    latitude: 53.5461,
    longitude: -113.4938,
    postalRegion: 'T5J',
    timezone: 'America/Edmonton',
    economicFocusEn: 'Industrial fabrication, oilfield supply chains, contractors, and distribution warehouses',
    economicFocusFr: 'Fabrication industrielle, chaînes d’approvisionnement, entrepreneurs et entrepôts',
    hubHighlightEn: 'Automated PO-to-invoice matching, price-list quote prep, and staff 1-click sign-off.',
    hubHighlightFr: 'Rapprochement bons de commande et factures, devis selon liste de prix et validation 1 clic.'
  },
  vancouver: {
    slug: 'vancouver',
    city: 'Vancouver',
    cityFr: 'Vancouver',
    provinceName: 'British Columbia',
    provinceNameFr: 'Colombie-Britannique',
    provinceCode: 'BC',
    provinceSlug: 'british-columbia',
    latitude: 49.2827,
    longitude: -123.1207,
    postalRegion: 'V6B',
    timezone: 'America/Vancouver',
    economicFocusEn: 'Pacific Rim import/wholesale distributors, contractors, and multi-clinic healthcare groups',
    economicFocusFr: 'Distributeurs et importateurs du Pacifique, entrepreneurs et cliniques multi-sites',
    hubHighlightEn: 'Zero-typing supplier bill sync, fast customer quotes, and PIPEDA / FIPPA Canadian data residency.',
    hubHighlightFr: 'Saisie auto des factures fournisseurs, devis rapides et hébergement canadien conforme LPRPDE/FIPPA.'
  }
};

export const CANADIAN_CITY_SLUGS = Object.keys(CANADIAN_CITIES);

const SITE_URL = 'https://www.oakivo.com';

export interface LocalBusinessSchemaOptions {
  citySlug?: string;
  cityName?: string;
  provinceName?: string;
  provinceCode?: string;
  latitude?: number;
  longitude?: number;
  language?: 'en' | 'fr';
  pagePath?: string;
}

/**
 * Resolves a CanadianCityProfile from a slug or city display name (case/accent insensitive).
 */
export function resolveCanadianCity(input: string): CanadianCityProfile | null {
  if (!input) return null;
  const normalized = input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  if (CANADIAN_CITIES[normalized]) {
    return CANADIAN_CITIES[normalized];
  }

  return (
    Object.values(CANADIAN_CITIES).find((c) => {
      const cleanName = c.city
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/['’]/g, '')
        .replace(/[^a-z0-9]+/g, '-');
      return cleanName === normalized;
    }) || null
  );
}

/**
 * Builds a complete Schema.org LocalBusiness JSON-LD object tailored for an individual Canadian city served.
 */
export function buildCityLocalBusinessSchema(
  cityOrOptions: string | LocalBusinessSchemaOptions,
  languageArg: 'en' | 'fr' = 'en'
): Record<string, any> {
  const opts: LocalBusinessSchemaOptions =
    typeof cityOrOptions === 'string'
      ? { citySlug: cityOrOptions, language: languageArg }
      : cityOrOptions;

  const lang = opts.language || languageArg;
  const isFr = lang === 'fr';

  const resolved =
    (opts.citySlug && resolveCanadianCity(opts.citySlug)) ||
    (opts.cityName && resolveCanadianCity(opts.cityName)) ||
    null;

  const city = resolved ? (isFr ? resolved.cityFr : resolved.city) : opts.cityName || 'Moncton';
  const province = resolved
    ? isFr
      ? resolved.provinceNameFr
      : resolved.provinceName
    : opts.provinceName || 'New Brunswick';
  const provinceCode = resolved?.provinceCode || opts.provinceCode || 'NB';
  const slug = resolved?.slug || city.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const pageUrl = `${SITE_URL}${opts.pagePath || `/locations/${slug}`}`;

  const latitude = resolved?.latitude ?? opts.latitude;
  const longitude = resolved?.longitude ?? opts.longitude;

  const description = resolved
    ? isFr
      ? `Oakivo Solutions — ${resolved.hubHighlightFr} Au service de ${city} (${provinceCode}) pour l’accélération des devis, le contrôle des factures et la conformité Loi 25.`
      : `Oakivo Solutions — ${resolved.hubHighlightEn} Serving ${city}, ${provinceCode} with private AI for commercial quoting, invoice matching, and Canadian data protection.`
    : isFr
    ? `Oakivo Solutions à ${city} (${province}) — Accélération des devis, rapprochement des factures et hébergement privé au Canada conforme Loi 25.`
    : `Oakivo Solutions in ${city}, ${province} — Commercial quoting, vendor bill matching, and Montreal-hosted AI security connected to QuickBooks, Xero, and Jobber.`;

  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${pageUrl}#localbusiness`,
    name: `Oakivo Solutions — ${city}, ${provinceCode}`,
    legalName: 'Oakivo Solutions Inc.',
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/logo.png`,
    telephone: '+1-506-800-2440',
    email: 'hello@oakivo.com',
    priceRange: '$$$',
    inLanguage: isFr ? 'fr-CA' : 'en-CA',
    description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: city,
      addressRegion: provinceCode,
      ...(resolved?.postalRegion ? { postalCode: resolved.postalRegion } : {}),
      addressCountry: 'CA'
    },
    ...(typeof latitude === 'number' && typeof longitude === 'number'
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude,
            longitude
          }
        }
      : {}),
    areaServed: {
      '@type': 'City',
      name: `${city}, ${province}`
    },
    parentOrganization: {
      '@type': 'Organization',
      name: 'Oakivo Solutions Inc.',
      url: SITE_URL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dieppe',
        addressRegion: 'NB',
        addressCountry: 'CA'
      }
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:30',
        closes: '17:30'
      }
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+1-506-800-2440',
      email: 'hello@oakivo.com',
      availableLanguage: ['English', 'French'],
      areaServed: 'CA'
    },
    knowsAbout: [
      `Commercial Quoting Automation ${city}`,
      `QuickBooks Xero Jobber Integration ${city}`,
      `Purchase Order & Vendor Bill Matching ${city}`,
      `Shadow AI Prevention & Data Protection ${city}`,
      'PIPEDA & Quebec Law 25 Data Residency',
      'SOC 2 Type II Buyer Readiness'
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isFr ? `IA d'Affaires & Sécurité à ${city}` : `Oakivo Business AI & Security — ${city}`,
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isFr
              ? `Préparation de Devis en Moins de 2 Minutes (${city})`
              : `Under 2-Minute Commercial Quote Drafting (${city})`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isFr
              ? `Rapprochement Bons de Commande & Factures (${city})`
              : `PO & Vendor Invoice Exception Matching (${city})`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isFr
              ? `Protection Shadow AI & Hébergement Canadien (${city})`
              : `Montreal-Hosted Private AI & Audit Logs (${city})`
          }
        }
      ]
    }
  };
}

/**
 * Removes any previously programmatically injected LocalBusiness JSON-LD tags from document.head.
 */
export function clearInjectedLocalBusinessSchemas(): void {
  if (typeof document === 'undefined') return;
  const existing = document.head.querySelectorAll('script[data-oakivo-local-business]');
  existing.forEach((node) => node.parentNode?.removeChild(node));
}

/**
 * Programmatically injects (or updates) a `LocalBusiness` JSON-LD `<script>` tag
 * into `document.head` for a specific Canadian city served (e.g., 'moncton', 'halifax', 'montreal').
 * Safe in SSR/non-DOM environments and deduplicates by city key.
 * Returns the generated schema object for inspection or concurrent Helmet SSR usage.
 */
export function injectLocalBusinessSchema(
  cityOrOptions: string | LocalBusinessSchemaOptions,
  language: 'en' | 'fr' = 'en'
): Record<string, any> {
  const schema = buildCityLocalBusinessSchema(cityOrOptions, language);
  const rawKey =
    typeof cityOrOptions === 'string'
      ? cityOrOptions
      : cityOrOptions.citySlug || cityOrOptions.cityName || 'canadian-city';
  const resolved = resolveCanadianCity(rawKey);
  const dataKey = resolved ? resolved.slug : rawKey.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  if (typeof document !== 'undefined' && document.head) {
    const selector = `script[data-oakivo-local-business="${dataKey}"]`;
    let scriptEl = document.head.querySelector(selector) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-oakivo-local-business', dataKey);
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schema);
  }

  return schema;
}

/**
 * Programmatically injects individual `LocalBusiness` JSON-LD scripts for every city
 * in a Canadian province (e.g., 'new-brunswick') or across all served Canadian cities.
 */
export function injectCanadianNetworkLocalBusinessSchemas(
  provinceSlug?: string,
  language: 'en' | 'fr' = 'en'
): Record<string, any>[] {
  const targetCities = provinceSlug
    ? Object.values(CANADIAN_CITIES).filter((c) => c.provinceSlug === provinceSlug.toLowerCase())
    : Object.values(CANADIAN_CITIES);

  return targetCities.map((city) =>
    injectLocalBusinessSchema(
      {
        citySlug: city.slug,
        language,
        pagePath: `/locations/${city.slug}`
      },
      language
    )
  );
}
