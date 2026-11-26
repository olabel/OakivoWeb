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
    hubHighlightEn: 'Automated CI/CD security gating, modern ERP deployments, and 45-second speed-to-lead engines.',
    hubHighlightFr: 'Portails CI/CD automatisés, déploiements ERP modernes et moteurs de réponse commerciale en 45 secondes.'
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
    economicFocusEn: 'Oakivo Atlantic Headquarters — Aerospace, manufacturing, and bilingual cloud engineering',
    economicFocusFr: 'Siège social atlantique d’Oakivo — Aérospatiale, fabrication et ingénierie cloud bilingue',
    hubHighlightEn: 'Home to Oakivo Solutions Inc. headquarters, delivering direct founder access and 14-day automation sprints.',
    hubHighlightFr: 'Siège social d’Oakivo Solutions Inc., offrant un accès direct aux fondateurs et des sprints de 14 jours.'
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
    economicFocusEn: 'Cybersecurity corridor, provincial public sector vendors, and R&D scale-ups',
    economicFocusFr: 'Corridor cybersécurité, fournisseurs du secteur public et entreprises en R&D',
    hubHighlightEn: 'Continuous SOC 2 Type II evidence automation, Protected B cloud readiness, and GovTech hardening.',
    hubHighlightFr: 'Collecte continue de preuves SOC 2 Type II, préparation Protégé B et durcissement GovTech.'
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
    economicFocusEn: 'Port logistics, industrial supply chains, energy infrastructure, and marine enterprises',
    economicFocusFr: 'Logistique portuaire, chaînes industrielles, énergie et entreprises maritimes',
    hubHighlightEn: 'Bill C-26 critical infrastructure compliance, Terraform AWS EKS hardening, and dispatch automation.',
    hubHighlightFr: 'Conformité Loi C-26 pour infrastructures critiques, durcissement AWS EKS et automatisation logistique.'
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
    economicFocusEn: 'Regional trades, forestry, healthcare clinics, and field service operations',
    economicFocusFr: 'Métiers spécialisés, foresterie, cliniques de santé et opérations de terrain',
    hubHighlightEn: 'Zero-typing invoice automation, paperless field dispatch, and bilingual customer portals.',
    hubHighlightFr: 'Facturation zéro saisie, répartition sans papier et portails clients bilingues.'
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
    economicFocusEn: 'Ocean tech, defense contractors, health-tech clinics, and Atlantic SaaS scale-ups',
    economicFocusFr: 'Technologies océaniques, défense, santé numérique et SaaS en Nouvelle-Écosse',
    hubHighlightEn: 'PIPEDA/PHIA sovereign cloud architecture, high-yield digital experiences, and DevSecOps automation.',
    hubHighlightFr: 'Architecture cloud souveraine LPRPDE/PHIA, expériences numériques d’élite et automatisation DevSecOps.'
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
    economicFocusEn: 'Burnside industrial distribution, aerospace, defense, and wholesale logistics',
    economicFocusFr: 'Parc industriel de Burnside, aérospatiale, défense et logistique de gros',
    hubHighlightEn: 'Zero-trust microsegmentation, automated inventory ERP sync, and continuous container scanning.',
    hubHighlightFr: 'Microsegmentation Zero-Trust, synchronisation ERP des stocks et analyse continue de conteneurs.'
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
    economicFocusEn: 'Cape Breton marine engineering, clean energy, and regional commercial services',
    economicFocusFr: 'Ingénierie maritime du Cap-Breton, énergie propre et services commerciaux',
    hubHighlightEn: 'Resilient edge telemetry security, quote-to-cash automation, and sovereign cloud backups.',
    hubHighlightFr: 'Sécurité télémétrique résiliente, automatisation devis-facturation et sauvegardes souveraines.'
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
    economicFocusEn: 'Bioscience, fintech, agri-food processing, and island financial services',
    economicFocusFr: 'Biosciences, FinTech, agroalimentaire et services financiers insulaires',
    hubHighlightEn: 'Encrypted sovereign data pipelines, SOC 2 Type II readiness, and modern ERP modernization.',
    hubHighlightFr: 'Pipelines de données souverains chiffrés, préparation SOC 2 Type II et modernisation ERP.'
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
    economicFocusEn: 'Clean energy innovation, agri-food manufacturing, and commercial aerospace',
    economicFocusFr: 'Énergie propre, transformation agroalimentaire et aéronautique commerciale',
    hubHighlightEn: 'Secure IoT telemetry, automated vendor invoice intake, and deterministic billing workflows.',
    hubHighlightFr: 'Télémétrie IoT sécurisée, saisie automatisée des factures et flux de facturation déterministes.'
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
    economicFocusEn: 'Offshore energy, ocean technology, fleet logistics, and multi-site field engineering',
    economicFocusFr: 'Énergie extracôtière, technologies marines, flottes logistiques et ingénierie terrain',
    hubHighlightEn: '2-hour field-to-invoice billing automation, rugged remote telemetry, and sovereign cloud controls.',
    hubHighlightFr: 'Cycle de facturation terrain réduit à 2 heures, télémétrie distante et contrôles cloud souverains.'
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
    hubHighlightEn: 'Automated purchase order matching, ERP inventory synchronization, and paperless job costing.',
    hubHighlightFr: 'Rapprochement automatisé des bons de commande, synchronisation des stocks et coût de revient sans papier.'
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
    economicFocusEn: 'Quebec Law 25 governance, AWS ca-central-1 sovereign cloud, FinTech, and bilingual SaaS',
    economicFocusFr: 'Gouvernance Loi 25, cloud souverain AWS ca-central-1, FinTech et SaaS bilingues',
    hubHighlightEn: 'Native Montreal ca-central-1 infrastructure, automated EFVP/PIA readiness, and Law 25 consent governance.',
    hubHighlightFr: 'Infrastructure native AWS ca-central-1 à Montréal, automatisation EFVP et gouvernance Loi 25.'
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
    economicFocusEn: 'Insurance, optics/industrial tech, public sector suppliers, and Loi 25 compliance',
    economicFocusFr: 'Assurances, technologies industrielles, secteur public et conformité Loi 25',
    hubHighlightEn: 'Bilingual digital experiences, Law 25 incident registers, and deterministic ERP modernization.',
    hubHighlightFr: 'Expériences numériques bilingues, registre d’incidents Loi 25 et modernisation ERP déterministe.'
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
    economicFocusEn: 'OSFI B-13 regulated FinTech, Bay Street enterprise SaaS, and SOC 2 Type II procurement',
    economicFocusFr: 'FinTech régie par BSIF B-13, SaaS d’entreprise et audits SOC 2 Type II',
    hubHighlightEn: 'Continuous SOC 2 & PCI-DSS v4.0 automation, high-conversion B2B digital experiences, and Policy-as-Code.',
    hubHighlightFr: 'Automatisation continue SOC 2 et PCI-DSS v4.0, expériences B2B à forte conversion et Policy-as-Code.'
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
    economicFocusEn: 'Federal GovTech, Protected B cloud enclaves, defense contractors, and bilingual SaaS',
    economicFocusFr: 'GovTech fédéral, enclaves Protégé B, défense et SaaS bilingues',
    hubHighlightEn: 'Bill C-26 CCSPA compliance pipelines, FedRAMP / Protected B enclaves, and bilingual engineering.',
    hubHighlightFr: 'Pipelines de conformité Loi C-26, enclaves Protégé B / FedRAMP et ingénierie bilingue.'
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
    economicFocusEn: 'B2B software scale-ups, high-velocity DevSecOps, and enterprise security readiness',
    economicFocusFr: 'Scale-ups logicielles B2B, DevSecOps à haute vélocité et préparation aux audits',
    hubHighlightEn: 'Shift-left SAST/DAST container security gates, Cosign provenance, and 4-week SOC 2 readiness.',
    hubHighlightFr: 'Portails de sécurité SAST/DAST intégrés, signature Cosign et préparation SOC 2 en 4 semaines.'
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
    economicFocusEn: 'Energy SaaS, AWS ca-west-1 sovereign workloads, and Bill C-26 critical infrastructure',
    economicFocusFr: 'SaaS énergétique, cloud souverain AWS ca-west-1 et infrastructures critiques Loi C-26',
    hubHighlightEn: 'Terraform AWS EKS hardening, 99.99% SLA energy telemetry, and zero-finding SOC 2 Type II audits.',
    hubHighlightFr: 'Durcissement Terraform AWS EKS, télémétrie énergétique 99,99 % et audits SOC 2 sans réserve.'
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
    economicFocusEn: 'Industrial automation, energy supply chains, public infrastructure, and AI governance',
    economicFocusFr: 'Automatisation industrielle, énergie, secteur public et gouvernance IA',
    hubHighlightEn: 'Bill C-26 critical cyber systems defense, multi-account AWS sovereignty, and ERP automation.',
    hubHighlightFr: 'Défense Loi C-26 des systèmes critiques, souveraineté AWS multi-comptes et automatisation ERP.'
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
    economicFocusEn: 'Pacific Rim SaaS, clean-tech, logistics, and FIPPA/PIPEDA sovereign cloud security',
    economicFocusFr: 'SaaS du Pacifique, technologies propres, logistique et sécurité cloud LPRPDE/FIPPA',
    hubHighlightEn: 'Sovereign cloud architecture, high-conversion digital experiences, and automated compliance.',
    hubHighlightFr: 'Architecture cloud souveraine, expériences numériques performantes et conformité automatisée.'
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
      ? `Oakivo Solutions — ${resolved.hubHighlightFr} Au service de ${city} (${provinceCode}) pour les expériences numériques, l’ERP moderne, l’automatisation des flux et la sécurité infonuagique souveraine.`
      : `Oakivo Solutions — ${resolved.hubHighlightEn} Serving ${city}, ${provinceCode} with high-impact digital experiences, modern ERP, workflow automation, and sovereign Canadian cloud security.`
    : isFr
    ? `Oakivo Solutions à ${city} (${province}) — Expériences numériques, automatisation des processus, ERP moderne et cybersécurité infonuagique souveraine au Canada.`
    : `Oakivo Solutions in ${city}, ${province} — Digital experiences, deterministic workflow automation, modern ERP, and sovereign Canadian cloud security.`;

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
      `Digital Experiences & Web Studio ${city}`,
      `Modern ERP Implementation ${city}`,
      `Workflow Automation ${city}`,
      `DevSecOps & Cloud Security ${city}`,
      'PIPEDA & Quebec Law 25 Compliance',
      'SOC 2 Type II Audit Readiness',
      'Bill C-26 Critical Infrastructure Security'
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isFr ? `Services Oakivo à ${city}` : `Oakivo Enterprise Services — ${city}`,
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isFr
              ? `Expériences Numériques & Studio Web (${city})`
              : `High-Impact Digital Experiences (${city})`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isFr
              ? `ERP Moderne & Automatisation des Flux (${city})`
              : `Modern ERP & Workflow Automation (${city})`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isFr
              ? `Cloud Souverain & Conformité LPRPDE / Loi 25 (${city})`
              : `Sovereign Cloud & PIPEDA / Law 25 Compliance (${city})`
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
