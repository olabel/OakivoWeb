import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Sparkles, MapPin, CheckCircle2, ArrowLeft, ArrowRight, Shield, Globe, Building2 } from 'lucide-react';
import Section from '../components/Section';
import SEO from '../components/SEO';
import NotFound from './NotFound';
import LeadDrawer from '../components/LeadDrawer';
import { NavRoute } from '../types';
import { useLanguage } from '../context/LanguageContext';
import {
  CANADIAN_CITIES,
  resolveCanadianCity,
  buildCityLocalBusinessSchema,
  injectLocalBusinessSchema,
  injectCanadianNetworkLocalBusinessSchemas,
  clearInjectedLocalBusinessSchemas
} from '../utils/localBusinessSchema';

interface LocationData {
  name: string;
  regionCode: string;
  keyHubs: string[];
  heroTitle: string;
  heroSubtitle: string;
  regionalContext: string;
  commonWorkflows: string[];
  localProof: {
    client: string;
    city: string;
    result: string;
  };
}

const locationsMapEn: Record<string, LocationData> = {
  'new-brunswick': {
    name: 'New Brunswick',
    regionCode: 'CA-NB',
    keyHubs: ['Moncton', 'Dieppe', 'Fredericton', 'Saint John', 'Miramichi'],
    heroTitle: 'DevSecOps, ERP & Cloud Security in New Brunswick (Moncton & Dieppe)',
    heroSubtitle: 'Continuous SOC 2 compliance, Bill C-26 readiness, digital experiences, and automated cloud infrastructure for New Brunswick enterprises.',
    regionalContext: 'From cybersecurity and fintech clusters in Moncton and Dieppe to critical supply chains in Saint John and government contractors in Fredericton, New Brunswick enterprises require robust cloud security posture management (CSPM) and automated DevSecOps pipelines that withstand modern regulatory scrutiny.',
    commonWorkflows: [
      'Moncton DevSecOps: Automated CI/CD security gating and Policy-as-Code',
      'Dieppe Cloud Security: Continuous SOC 2 and PIPEDA audit evidence collection',
      'Saint John Infrastructure: Terraform AWS EKS hardening and CIS benchmark validation'
    ],
    localProof: {
      client: 'Atlantic Supply Chain & Enterprise Logistics',
      city: 'Moncton, NB',
      result: 'Automated 100% of SOC 2 evidence collection and hardened AWS EKS clusters against lateral movement.'
    }
  },
  'quebec': {
    name: 'Quebec',
    regionCode: 'CA-QC',
    keyHubs: ['Montréal', 'Quebec City'],
    heroTitle: 'Quebec Law 25 Compliance, Bilingual Digital Experiences & Sovereign Cloud (Montréal)',
    heroSubtitle: 'Native AWS ca-central-1 Montréal hosting, automated Law 25 / Loi 25 privacy impact governance, and bilingual enterprise automation.',
    regionalContext: 'Quebec organizations face North America’s strictest privacy mandate under Law 25 (Loi 25), carrying fines up to $25M CAD or 4% of global turnover. From Montréal FinTech and SaaS teams to Quebec City insurers and industrial firms, Oakivo delivers 100% bilingual (FR/EN) engineering anchored in Montreal AWS ca-central-1.',
    commonWorkflows: [
      'Montréal Law 25 Governance: Automated EFVP / PIA workflows and 72-hour CAI breach telemetry',
      'Sovereign AWS ca-central-1 Hosting: Customer Managed Keys (CMK) protecting personal data inside Quebec',
      'Bilingual Digital Experiences & ERP: High-converting French-first web portals synced with accounting'
    ],
    localProof: {
      client: 'Bilingual Distribution & FinTech Group',
      city: 'Montréal, QC',
      result: 'Achieved 100% Law 25 data residency in AWS ca-central-1 and launched bilingual quote automation in 14 days.'
    }
  },
  'alberta': {
    name: 'Alberta',
    regionCode: 'CA-AB',
    keyHubs: ['Calgary', 'Edmonton'],
    heroTitle: 'DevSecOps & Cloud Security in Alberta (Calgary & Edmonton)',
    heroSubtitle: 'Terraform AWS EKS hardening, Bill C-26 energy infrastructure security, and continuous compliance for Alberta tech leaders.',
    regionalContext: 'Calgary and Edmonton tech hubs in energy, fintech, and enterprise software demand resilient, high-velocity cloud engineering. Oakivo engineers hardened Kubernetes clusters, automated zero-trust IAM, and SOC 2 Type II readiness across Western Canada.',
    commonWorkflows: [
      'Calgary Cloud Security: Terraform AWS EKS hardening and Kyverno admission controls',
      'Edmonton Energy Infrastructure: Bill C-26 critical cyber systems defense & continuous monitoring',
      'Western FinTech: Multi-account AWS architecture with PIPEDA data sovereignty'
    ],
    localProof: {
      client: 'Calgary Energy SaaS Platform',
      city: 'Calgary, AB',
      result: 'Hardened production EKS infrastructure to 99.99% uptime and passed SOC 2 Type II audit with zero findings.'
    }
  },
  'ontario': {
    name: 'Ontario',
    regionCode: 'CA-ON',
    keyHubs: ['Toronto', 'Ottawa', 'Waterloo'],
    heroTitle: 'Enterprise DevSecOps & Cloud Compliance in Ontario (Toronto & Ottawa)',
    heroSubtitle: 'SOC 2 Type II audit readiness, OSFI B-13 & Bill C-26 compliance roadmaps, and sovereign Kubernetes infrastructure for Ontario enterprises.',
    regionalContext: 'Serving Toronto financial institutions, Waterloo scale-ups, and Ottawa federal defense contractors, Oakivo provides certified DevSecOps engineering, Policy-as-Code automation, and sovereign cloud architectures.',
    commonWorkflows: [
      'Toronto FinTech: Continuous SOC 2 Type II, OSFI B-13 & PCI-DSS compliance automation',
      'Ottawa Federal Contractors: Sovereign cloud architecture and Bill C-26 alignment',
      'Waterloo Scale-Ups: Automated shift-left SAST/DAST container security pipelines'
    ],
    localProof: {
      client: 'Financial Technology Provider',
      city: 'Toronto, ON',
      result: 'Reduced compliance audit preparation time by 75% with automated evidence pipelines.'
    }
  },
  'nova-scotia': {
    name: 'Nova Scotia',
    regionCode: 'CA-NS',
    keyHubs: ['Halifax', 'Dartmouth', 'Sydney'],
    heroTitle: 'DevSecOps & Cloud Security Architecture in Nova Scotia (Halifax)',
    heroSubtitle: 'Helping Nova Scotia defense, health-tech, and marine enterprises implement zero-trust cloud infrastructure and continuous compliance.',
    regionalContext: 'Nova Scotia businesses in Halifax, Dartmouth, and Sydney are scaling rapidly across ocean tech, defense, and healthcare. Oakivo provides Terraform AWS EKS hardening, PIPEDA data sovereignty, and automated DevSecOps.',
    commonWorkflows: [
      'Halifax Health-Tech: PIPEDA and PHIA compliant sovereign cloud storage architecture',
      'Dartmouth Defense: Zero-trust microsegmentation and automated container scanning',
      'Sydney Ocean Tech: Offshore telemetry security and resilient edge computing'
    ],
    localProof: {
      client: 'Atlantic Marine & Technology Supply',
      city: 'Halifax, NS',
      result: 'Implemented automated CI/CD security scanning across 40+ microservices.'
    }
  },
  'prince-edward-island': {
    name: 'Prince Edward Island',
    regionCode: 'CA-PE',
    keyHubs: ['Charlottetown', 'Summerside'],
    heroTitle: 'DevSecOps & Cloud Security in Prince Edward Island',
    heroSubtitle: 'Connecting cloud security, automated compliance, and resilient infrastructure for PEI enterprises.',
    regionalContext: 'PEI organizations face growing digital demands in bioscience, food processing, and financial services. Oakivo helps island businesses implement robust cloud security postures without expanding internal headcount.',
    commonWorkflows: [
      'Charlottetown Bioscience: Encrypted sovereign data pipelines adhering to PIPEDA',
      'Summerside Food Processing: Secure IoT telemetry and cloud infrastructure',
      'Island Financial: SOC 2 Type II audit readiness and automated evidence gathering'
    ],
    localProof: {
      client: 'Island Food Processing Cooperative',
      city: 'Charlottetown, PEI',
      result: 'Deployed secure cloud infrastructure with 100% automated backup encryption.'
    }
  },
  'newfoundland-labrador': {
    name: 'Newfoundland & Labrador',
    regionCode: 'CA-NL',
    keyHubs: ["St. John's", 'Corner Brook'],
    heroTitle: 'Turnkey Workflow Automation & Cloud Security in Newfoundland & Labrador',
    heroSubtitle: 'Connecting operations, dispatch, and financial software for Newfoundland and Labrador businesses.',
    regionalContext: "Operating across vast distances requires tight communication between field teams, warehouses, and head offices in St. John's and Corner Brook. We connect your existing software endpoints so work logs and invoices flow without manual delays.",
    commonWorkflows: [
      "St. John's Fleet Operations: Automated equipment hour tracking to job costing",
      'Corner Brook Supply: Synchronizing purchase orders with vendor invoices',
      'Labrador Industrial: Remote site time tracking pushed to payroll'
    ],
    localProof: {
      client: 'NL Logistics & Field Services',
      city: "St. John's, NL",
      result: 'Cut billing turnaround time from 7 days to 2 hours after job completion.'
    }
  },
  'british-columbia': {
    name: 'British Columbia',
    regionCode: 'CA-BC',
    keyHubs: ['Vancouver'],
    heroTitle: 'Sovereign Cloud Security & Digital Experiences in British Columbia (Vancouver)',
    heroSubtitle: 'Automated SOC 2 compliance, FIPPA/PIPEDA Canadian data residency, and high-converting digital platforms for BC enterprises.',
    regionalContext: 'Vancouver clean-tech, SaaS, and Pacific logistics leaders require fast software velocity backed by sovereign Canadian cloud security and FIPPA-aligned data boundaries.',
    commonWorkflows: [
      'Vancouver SaaS & Clean-Tech: Automated SOC 2 Type II & ISO 27001 evidence pipelines',
      'BC Health & Public Sector: Domestic Canadian data residency & zero-trust IAM',
      'Pacific Distribution: Modern ERP and automated order-to-cash synchronization'
    ],
    localProof: {
      client: 'Pacific Clean-Tech Software',
      city: 'Vancouver, BC',
      result: 'Passed enterprise vendor security review in 4 weeks with automated Policy-as-Code controls.'
    }
  }
};

const locationsMapFr: Record<string, LocationData> = {
  'new-brunswick': {
    name: 'Nouveau-Brunswick',
    regionCode: 'CA-NB',
    keyHubs: ['Moncton', 'Dieppe', 'Fredericton', 'Saint John', 'Miramichi'],
    heroTitle: 'DevSecOps, ERP & Sécurité Cloud au Nouveau-Brunswick (Moncton & Dieppe)',
    heroSubtitle: 'Conformité continue SOC 2, préparation à la Loi C-26, expériences numériques et infrastructure infonuagique Zero-Trust automatisée.',
    regionalContext: 'Des pôles cybersécurité et FinTech de Moncton et Dieppe aux chaînes d’approvisionnement de Saint John et aux partenaires gouvernementaux de Fredericton, les entreprises du Nouveau-Brunswick exigent une posture infonuagique souveraine et des pipelines DevSecOps rigoureux.',
    commonWorkflows: [
      'Moncton DevSecOps : Portails CI/CD automatisés et Policy-as-Code',
      'Dieppe Sécurité Cloud : Collecte continue de preuves SOC 2 et LPRPDE',
      'Infrastructure Saint John : Durcissement Terraform AWS EKS et benchmarks CIS'
    ],
    localProof: {
      client: 'Atlantic Supply Chain & Enterprise Logistics',
      city: 'Moncton, N.-B.',
      result: '100 % des preuves d’audit SOC 2 automatisées et grappes AWS EKS cloisonnées contre les mouvements latéraux.'
    }
  },
  'quebec': {
    name: 'Québec',
    regionCode: 'CA-QC',
    keyHubs: ['Montréal', 'Québec'],
    heroTitle: 'Conformité Loi 25, Expériences Numériques Bilingues & Cloud Souverain (Montréal)',
    heroSubtitle: 'Hébergement souverain AWS ca-central-1 à Montréal, gouvernance automatisée Loi 25 / EFVP et automatisation d’entreprise bilingue.',
    regionalContext: 'Les organisations québécoises sont soumises aux exigences les plus strictes en Amérique du Nord avec la Loi 25 (amendes jusqu’à 25 M$ CAD ou 4 % du chiffre d’affaires mondial). De Montréal à Québec, Oakivo déploie une ingénierie 100 % francophone et anglophone ancrée dans AWS ca-central-1 à Montréal.',
    commonWorkflows: [
      'Montréal Gouvernance Loi 25 : Automatisation EFVP et télémétrie de signalement CAI sous 72 h',
      'Cloud Souverain AWS ca-central-1 : Clés gérées par le client (CMK) conservées au Québec',
      'Expériences Numériques & ERP Bilingues : Portails web performants connectés à votre comptabilité'
    ],
    localProof: {
      client: 'Groupe Distribution & FinTech Bilingue',
      city: 'Montréal, QC',
      result: 'Résidence 100 % Loi 25 atteinte sur AWS ca-central-1 et automatisation des devis bilingues livrée en 14 jours.'
    }
  },
  'alberta': {
    name: 'Alberta',
    regionCode: 'CA-AB',
    keyHubs: ['Calgary', 'Edmonton'],
    heroTitle: 'DevSecOps & Sécurité Cloud en Alberta (Calgary & Edmonton)',
    heroSubtitle: 'Durcissement Terraform AWS EKS, protection des infrastructures énergétiques Loi C-26 et conformité continue pour les leaders albertains.',
    regionalContext: 'Les pôles technologiques de Calgary et Edmonton exigent une ingénierie infonuagique résiliente à haute vélocité. Oakivo déploie des grappes Kubernetes durcies, des contrôles IAM Zero-Trust et la conformité SOC 2 Type II dans l’Ouest canadien.',
    commonWorkflows: [
      'Calgary Cloud Security : Durcissement Terraform AWS EKS et contrôles Kyverno',
      'Edmonton Infrastructures Critiques : Défense Loi C-26 et télémétrie continue',
      'FinTech de l’Ouest : Architecture AWS multi-comptes avec souveraineté LPRPDE'
    ],
    localProof: {
      client: 'Plateforme SaaS Énergie Calgary',
      city: 'Calgary, AB',
      result: 'Infrastructure EKS portée à 99,99 % de disponibilité et audit SOC 2 Type II réussi sans aucune réserve.'
    }
  },
  'ontario': {
    name: 'Ontario',
    regionCode: 'CA-ON',
    keyHubs: ['Toronto', 'Ottawa', 'Waterloo'],
    heroTitle: 'DevSecOps Entreprise & Conformité Cloud en Ontario (Toronto & Ottawa)',
    heroSubtitle: 'Préparation SOC 2 Type II, feuilles de route BSIF B-13 & Loi C-26 et infrastructure Kubernetes souveraine pour les organisations ontariennes.',
    regionalContext: 'Au service des institutions financières de Toronto, des entreprises en croissance de Waterloo et des entrepreneurs fédéraux d’Ottawa, Oakivo livre des architectures DevSecOps certifiées et souveraines.',
    commonWorkflows: [
      'FinTech Toronto : Conformité continue SOC 2 Type II, BSIF B-13 et PCI-DSS',
      'Partenaires Fédéraux Ottawa : Architecture infonuagique souveraine et Loi C-26',
      'Waterloo Scale-Ups : Pipelines automatisés d’analyse SAST/DAST en continu'
    ],
    localProof: {
      client: 'Fournisseur de Technologies Financières',
      city: 'Toronto, ON',
      result: 'Réduction de 75 % du temps de préparation aux audits grâce à la collecte automatisée de preuves.'
    }
  },
  'nova-scotia': {
    name: 'Nouvelle-Écosse',
    regionCode: 'CA-NS',
    keyHubs: ['Halifax', 'Dartmouth', 'Sydney'],
    heroTitle: 'Architecture DevSecOps & Sécurité Cloud en Nouvelle-Écosse (Halifax)',
    heroSubtitle: 'Accompagnement des secteurs défense, santé numérique et maritime vers une infrastructure Zero-Trust et une conformité continue.',
    regionalContext: 'À Halifax, Dartmouth et Sydney, les entreprises maritimes, de défense et de santé évoluent rapidement. Oakivo fournit le durcissement AWS EKS, la souveraineté LPRPDE et l’automatisation DevSecOps.',
    commonWorkflows: [
      'Halifax Santé Numérique : Stockage infonuagique souverain conforme LPRPDE et PHIA',
      'Dartmouth Défense : Microsegmentation Zero-Trust et scan continu de conteneurs',
      'Sydney Technologies Maritimes : Télémétrie offshore sécurisée et Edge résilient'
    ],
    localProof: {
      client: 'Atlantic Marine & Technology Supply',
      city: 'Halifax, N.-É.',
      result: 'Déploiement du balayage de sécurité CI/CD automatisé sur plus de 40 microservices.'
    }
  },
  'prince-edward-island': {
    name: 'Île-du-Prince-Édouard',
    regionCode: 'CA-PE',
    keyHubs: ['Charlottetown', 'Summerside'],
    heroTitle: 'DevSecOps & Sécurité Cloud à l’Île-du-Prince-Édouard',
    heroSubtitle: 'Sécurité infonuagique, conformité automatisée et infrastructure résiliente pour les entreprises insulaires.',
    regionalContext: 'Les organisations de l’Î.-P.-É. dans les biosciences, la transformation alimentaire et la finance doivent répondre à des exigences numériques croissantes sans alourdir leur masse salariale interne.',
    commonWorkflows: [
      'Charlottetown Biosciences : Flux de données souverains chiffrés conformes à la LPRPDE',
      'Summerside Agroalimentaire : Télémétrie IoT sécurisée et infrastructure infonuagique',
      'Services Financiers : Préparation SOC 2 Type II et collecte automatique de preuves'
    ],
    localProof: {
      client: 'Coopérative Agroalimentaire de l’Île',
      city: 'Charlottetown, Î.-P.-É.',
      result: 'Infrastructure infonuagique sécurisée avec chiffrement automatisé de 100 % des sauvegardes.'
    }
  },
  'newfoundland-labrador': {
    name: 'Terre-Neuve-et-Labrador',
    regionCode: 'CA-NL',
    keyHubs: ["St. John's", 'Corner Brook'],
    heroTitle: 'Automatisation Clé en Main à Terre-Neuve-et-Labrador',
    heroSubtitle: 'Interconnexion des opérations, de la répartition et de la comptabilité pour les entreprises de Terre-Neuve-et-Labrador.',
    regionalContext: "Opérer sur de vastes distances exige une synchronisation fluide entre les équipes terrain, les entrepôts et les sièges sociaux à St. John's et Corner Brook. Nous connectons vos outils existants pour supprimer les délais de saisie manuelle.",
    commonWorkflows: [
      "Flottes de St. John's : Suivi automatisé des heures d'équipement vers le coût de revient",
      'Approvisionnement Corner Brook : Synchronisation des bons de commande et factures fournisseurs',
      'Industrie Labrador : Remontée directe des feuilles de temps distantes vers la paie'
    ],
    localProof: {
      client: 'NL Logistics & Field Services',
      city: "St. John's, T.-N.-L.",
      result: 'Délai de facturation réduit de 7 jours à 2 heures après achèvement des interventions.'
    }
  },
  'british-columbia': {
    name: 'Colombie-Britannique',
    regionCode: 'CA-BC',
    keyHubs: ['Vancouver'],
    heroTitle: 'Sécurité Cloud Souveraine & Expériences Numériques en C.-B. (Vancouver)',
    heroSubtitle: 'Conformité SOC 2 automatisée, résidence canadienne des données FIPPA/LPRPDE et plateformes numériques haute performance.',
    regionalContext: 'Les entreprises SaaS, technologies propres et logistiques de Vancouver exigent une vélocité logicielle élevée associée à une souveraineté infonuagique stricte au Canada.',
    commonWorkflows: [
      'Vancouver SaaS & Technologies Propres : Pipelines automatisés SOC 2 Type II & ISO 27001',
      'Secteur Santé & Public : Résidence des données au Canada et contrôles IAM Zero-Trust',
      'Distribution du Pacifique : ERP moderne et automatisation devis-encaissement'
    ],
    localProof: {
      client: 'Pacific Clean-Tech Software',
      city: 'Vancouver, C.-B.',
      result: 'Évaluation sécurité fournisseur réussie en 4 semaines grâce aux garde-fous Policy-as-Code.'
    }
  }
};

locationsMapEn['newfoundland'] = locationsMapEn['newfoundland-labrador'];
locationsMapFr['newfoundland'] = locationsMapFr['newfoundland-labrador'];

const LocationDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const locKey = slug ? slug.toLowerCase() : null;
  const cityProfile = locKey ? CANADIAN_CITIES[locKey] || resolveCanadianCity(locKey) : null;
  const provinceSlug = cityProfile ? cityProfile.provinceSlug : locKey;
  const provinceData = provinceSlug ? (isFr ? locationsMapFr[provinceSlug] : locationsMapEn[provinceSlug]) : null;

  const location: LocationData | null = useMemo(() => {
    if (cityProfile && provinceData) {
      const cityName = isFr ? cityProfile.cityFr : cityProfile.city;
      const provName = isFr ? cityProfile.provinceNameFr : cityProfile.provinceName;
      return {
        name: `${cityName}, ${cityProfile.provinceCode}`,
        regionCode: `CA-${cityProfile.provinceCode}`,
        keyHubs: provinceData.keyHubs,
        heroTitle: isFr
          ? `Expériences Numériques, ERP & Sécurité Cloud à ${cityName} (${provName})`
          : `Digital Experiences, Modern ERP & Cloud Security in ${cityName}, ${cityProfile.provinceCode}`,
        heroSubtitle: isFr
          ? `${cityProfile.hubHighlightFr} Au service des entreprises de ${cityName} avec une souveraineté 100 % canadienne.`
          : `${cityProfile.hubHighlightEn} Built for growing ${cityName} organizations with 100% Canadian data sovereignty.`,
        regionalContext: isFr
          ? `À ${cityName} (${provName}), nous accompagnons les dirigeants dans ${cityProfile.economicFocusFr.toLowerCase()}. ${provinceData.regionalContext}`
          : `Serving ${cityName} (${provName}) across ${cityProfile.economicFocusEn}. ${provinceData.regionalContext}`,
        commonWorkflows: [
          isFr
            ? `${cityName} Expériences Numériques & Croissance : Sites web haute conversion et capture de prospects sous 45 secondes`
            : `${cityName} High-Impact Digital Experiences: Conversion-engineered portals & 45-second speed-to-lead`,
          ...provinceData.commonWorkflows
        ],
        localProof: {
          client: provinceData.localProof.client,
          city: `${cityName}, ${cityProfile.provinceCode}`,
          result: provinceData.localProof.result
        }
      };
    }
    return provinceData || null;
  }, [cityProfile, provinceData, isFr]);

  // Programmatically inject hyper-local LocalBusiness JSON-LD markup into document.head
  const injectedSchemas = useMemo(() => {
    if (!locKey) return [];
    if (cityProfile) {
      return [buildCityLocalBusinessSchema({ citySlug: cityProfile.slug, language, pagePath: `/locations/${locKey}` }, language)];
    }
    if (provinceSlug) {
      return Object.values(CANADIAN_CITIES)
        .filter(c => c.provinceSlug === provinceSlug)
        .map(c => buildCityLocalBusinessSchema({ citySlug: c.slug, language, pagePath: `/locations/${c.slug}` }, language));
    }
    return [];
  }, [locKey, cityProfile, provinceSlug, language]);

  useEffect(() => {
    if (!locKey) return;
    clearInjectedLocalBusinessSchemas();
    if (cityProfile) {
      injectLocalBusinessSchema(
        { citySlug: cityProfile.slug, language, pagePath: `/locations/${locKey}` },
        language
      );
    } else if (provinceSlug) {
      injectCanadianNetworkLocalBusinessSchemas(provinceSlug, language);
    }
    return () => {
      clearInjectedLocalBusinessSchemas();
    };
  }, [locKey, cityProfile, provinceSlug, language]);

  if (!location || !locKey) {
    return <NotFound />;
  }

  const regionalCities = Object.values(CANADIAN_CITIES).filter(c => c.provinceSlug === provinceSlug);
  const allCitiesList = Object.values(CANADIAN_CITIES);

  return (
    <>
      <SEO 
        title={cityProfile
          ? (isFr
              ? `Expériences Numériques, ERP & DevSecOps à ${cityProfile.cityFr} (${cityProfile.provinceCode}) | Oakivo`
              : `Digital Experiences, Modern ERP & Cloud Security ${cityProfile.city}, ${cityProfile.provinceCode} | Oakivo`)
          : (isFr
              ? `DevSecOps, ERP & Sécurité Cloud ${location.name} | Oakivo`
              : `DevSecOps, ERP & Cloud Security ${location.name} | Oakivo Solutions`)}
        description={location.heroSubtitle}
        keywords={`DevSecOps ${location.name}, Cloud Security ${location.name}, Digital Experiences ${location.name}, Modern ERP ${location.name}, Law 25 PIPEDA Canada, SOC 2 audit readiness Canada`}
        canonical={`/locations/${locKey}`}
        schema={injectedSchemas}
      />

      <section className="bg-slate-950 text-white pt-36 pb-20 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Link to={NavRoute.HOME} className="inline-flex items-center gap-2 text-cyan-400 hover:underline font-mono font-bold uppercase tracking-wider text-xs">
              <ArrowLeft size={16} /> {isFr ? "Retour à l'accueil" : "Back to Home"}
            </Link>
            {cityProfile && provinceData && (
              <>
                <span className="text-slate-700">·</span>
                <Link to={`/locations/${cityProfile.provinceSlug}`} className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 font-mono text-xs uppercase tracking-wider">
                  <Globe size={13} /> {provinceData.name}
                </Link>
              </>
            )}
          </div>

          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1.5 rounded-full mb-6">
            <MapPin size={16} className="text-cyan-400" />
            <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-widest">
              {isFr ? `Ingénierie Locale • ${location.name}` : `Hyper-Local Engineering • ${location.name}`}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100 mb-6">
            {location.heroTitle}
          </h1>

          <p className="text-base md:text-xl text-[#8A8F98] leading-relaxed font-normal mb-8">
            {location.heroSubtitle}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to={`/booking?focus=sovereign_cloud_security&source=location-${locKey}`}
              className="px-8 py-4 rounded-full bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wide shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105 transition-all inline-flex items-center gap-2"
            >
              <Sparkles size={16} /> {isFr ? "Réserver un Audit (30 Min)" : "Book 30-Min Discovery Audit"}
            </Link>
            <Link
              to="/compliance-grader"
              className="px-6 py-4 rounded-full bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 font-semibold text-xs tracking-wide transition-all inline-flex items-center gap-2"
            >
              <Shield size={16} className="text-cyan-400" /> {isFr ? "Évaluer Votre Conformité (2 Min)" : "Run 2-Min Compliance Grader"}
            </Link>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="px-5 py-4 rounded-full bg-transparent border border-white/15 hover:border-white/40 text-slate-300 font-mono text-xs tracking-wide transition-all cursor-pointer"
            >
              {isFr ? "Demande Rapide" : "Quick Brief"}
            </button>
          </div>
        </div>
      </section>

      <Section className="bg-slate-900 text-white py-20 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-16">
          
          {/* Interactive City Hubs */}
          <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl p-8 border border-white/10 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin size={18} className="text-cyan-400" /> 
              {isFr ? `Villes & Pôles Desservis (${provinceData?.name || location.name})` : `Canadian Cities Served in ${provinceData?.name || location.name}`}
            </h2>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {regionalCities.map((c) => {
                const isActive = cityProfile?.slug === c.slug;
                return (
                  <Link
                    key={c.slug}
                    to={`/locations/${c.slug}`}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                      isActive
                        ? 'bg-cyan-500/20 border-cyan-400 text-white font-bold'
                        : 'bg-white/5 border-white/10 text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-500/10'
                    }`}
                  >
                    {isFr ? c.cityFr : c.city}, {c.provinceCode}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Regional Context */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">
              {isFr ? "Contexte Opérationnel et Réglementaire" : "Local Operational Context"}
            </h2>
            <p className="text-base text-gray-300 leading-relaxed font-light">{location.regionalContext}</p>
          </div>

          {/* Typical Regional Integrations */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">
              {isFr ? `Solutions Déployées (${location.name})` : `Common Solutions & Security Architecture in ${location.name}`}
            </h2>
            <div className="space-y-3">
              {location.commonWorkflows.map((flow, i) => (
                <div key={i} className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-xs md:text-sm text-gray-200 font-medium">{flow}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Canadian Compliance Deep-Dive Callout */}
          <div className="bg-gradient-to-r from-cyan-950/40 to-slate-950 border border-cyan-500/30 rounded-3xl p-8 space-y-4">
            <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold tracking-widest block">
              {isFr ? "Cadres Fédéraux & Souveraineté Canadienne" : "Canadian Sovereign Cloud & Federal Mandates"}
            </span>
            <h3 className="text-xl font-bold text-white">
              {isFr 
                ? "Alignement Immédiat avec la Loi 25, la Loi C-26 et la LPRPDE"
                : "Continuous Alignment with Law 25, Bill C-26, PIPEDA & SOC 2"}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed font-light">
              {isFr
                ? "Les entreprises canadiennes doivent prouver leur souveraineté des données et leur conformité continue. Découvrez nos architectures de référence et roadmaps d'audit spécialisées."
                : "Canadian enterprises must guarantee domestic data residency and proactive threat telemetry. Explore our dedicated compliance roadmaps and interactive diagnostic grader."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link 
                to="/compliance/law-25"
                className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-medium hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
              >
                {isFr ? 'Conformité Loi 25 (Québec)' : 'Quebec Law 25 Guide'} <ArrowRight size={12} />
              </Link>
              <Link 
                to="/compliance/bill-c26"
                className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-medium hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
              >
                {isFr ? 'Feuille de route Loi C-26' : 'Bill C-26 (CCSPA) Roadmap'} <ArrowRight size={12} />
              </Link>
              <Link 
                to="/compliance/pipeda"
                className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-medium hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
              >
                {isFr ? 'Cloud Souverain LPRPDE' : 'PIPEDA Sovereign Cloud'} <ArrowRight size={12} />
              </Link>
              <Link 
                to="/compliance/soc2"
                className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-medium hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
              >
                {isFr ? 'Liste de contrôle SOC 2 Type II' : 'SOC 2 Type II Checklist'} <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Local Outcome */}
          <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl p-8 border border-white/10 space-y-4">
            <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold tracking-widest block">
              {isFr ? "Étude de Cas Régionale" : "Regional Client Spotlight"}
            </span>
            <h3 className="text-xl font-bold text-white">{location.localProof.client} ({location.localProof.city})</h3>
            <p className="text-sm text-gray-300 leading-relaxed font-light">{location.localProof.result}</p>
          </div>

          {/* National Canadian City Network Directory */}
          <div className="bg-slate-950/60 rounded-3xl p-8 border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">
              <Building2 size={15} />
              <span>{isFr ? 'Réseau Canadien d’Ingénierie Oakivo' : 'Pan-Canadian LocalBusiness Coverage'}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {allCitiesList.map((cityItem) => (
                <Link
                  key={cityItem.slug}
                  to={`/locations/${cityItem.slug}`}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-mono border transition-colors ${
                    cityItem.slug === locKey
                      ? 'bg-cyan-500/20 border-cyan-400 text-white'
                      : 'bg-slate-900/80 border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40'
                  }`}
                >
                  {isFr ? cityItem.cityFr : cityItem.city} ({cityItem.provinceCode})
                </Link>
              ))}
            </div>
          </div>

          {/* Final Callout */}
          <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 text-center space-y-6">
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest block">
              {isFr ? "Consultation Stratégique" : "Operational & Security Audit"}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {isFr 
                ? `Passez vos audits sans friction et accélérez vos opérations (${location.name}).`
                : `Eliminate audit anxiety and accelerate operations in ${location.name}.`}
            </h2>
            <p className="text-xs md:text-sm text-gray-400 font-light max-w-xl mx-auto">
              {isFr
                ? "Planifiez une session de 30 minutes avec un associé fondateur pour évaluer votre posture infonuagique, vos expériences numériques et votre conformité."
                : "Schedule a 30-minute architecture review with an Oakivo senior partner to evaluate your digital experiences, automation ROI, and compliance posture."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to={`/booking?focus=sovereign_cloud_security&source=location-${locKey}`}
                className="px-8 py-4 rounded-full bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wide shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105 transition-all inline-flex items-center gap-2"
              >
                <Sparkles size={16} /> {isFr ? "Planifier un Audit (30 Min)" : "Schedule 30-Min Audit Review"}
              </Link>
              <Link
                to="/services#roi-calculator"
                className="px-6 py-4 rounded-full bg-slate-800/80 hover:bg-slate-800 border border-white/10 text-white font-mono text-xs tracking-wide transition-all inline-flex items-center gap-2"
              >
                {isFr ? "Calculer Votre ROI" : "Calculate Automation ROI"} <ArrowRight size={14} />
              </Link>
            </div>
          </div>

        </div>
      </Section>

      <LeadDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
};

export default LocationDetail;
