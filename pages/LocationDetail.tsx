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
    heroTitle: 'Faster Quoting, Clean Accounting & Canadian Data Safety in New Brunswick',
    heroSubtitle: 'Bilingual AI automation and Montreal-hosted privacy protection for distributors, builders, clinics, and contractors in Moncton, Dieppe, Saint John, and Fredericton.',
    regionalContext: 'From bilingual distribution hubs in Moncton and Dieppe to port logistics in Saint John and public-sector suppliers in Fredericton, New Brunswick firms win more work when quotes go out first and client files never touch public US chatbots.',
    commonWorkflows: [
      'Moncton & Dieppe Quoting: Turn emailed PDFs into ready-to-approve QuickBooks or Jobber bids in 2 minutes',
      'Saint John Supply & Finance: Automatic PO-to-invoice checks plus audit proof for large enterprise buyers',
      'Fredericton Bilingual Docs: Private EN/FR tender and manual search kept strictly inside Canada'
    ],
    localProof: {
      client: 'Atlantic Supply Chain & Enterprise Logistics',
      city: 'Moncton, NB',
      result: 'Cut office admin by 15 hours per week and passed client security checks with zero data leaving Canada.'
    }
  },
  'quebec': {
    name: 'Quebec',
    regionCode: 'CA-QC',
    keyHubs: ['Montréal', 'Quebec City'],
    heroTitle: 'Law 25 Data Protection & Bilingual Office Automation in Quebec',
    heroSubtitle: 'Montreal-hosted AI workflows built for French-first teams across Montréal and Quebec City—no manual invoice entry, no foreign data transfers.',
    regionalContext: 'Quebec businesses operate under North America’s strictest privacy rules (Law 25). From Montréal wholesalers to Quebec City insurers and fabricators, Oakivo connects to your existing tools in French and English while keeping every customer record locked inside Montreal.',
    commonWorkflows: [
      'Law 25 Custody & Audit Logs: Personal records stay inside Montreal with clear privacy impact documentation',
      'Bilingual Quote & PO Automation: Draft accurate French and English bids without double typing',
      'Private Staff Knowledge Base: Instant answers from approved SOPs without public ChatGPT risks'
    ],
    localProof: {
      client: 'Bilingual Distribution & FinTech Group',
      city: 'Montréal, QC',
      result: 'Met full Law 25 residency inside Montreal and launched bilingual quote drafting in 14 days.'
    }
  },
  'alberta': {
    name: 'Alberta',
    regionCode: 'CA-AB',
    keyHubs: ['Calgary', 'Edmonton'],
    heroTitle: 'Commercial Quoting & Canadian Data Protection in Alberta',
    heroSubtitle: 'Help Calgary and Edmonton service firms turn around bids faster and clear client security reviews without growing IT overhead.',
    regionalContext: 'Energy suppliers, logistics operators, and service contractors across Calgary and Edmonton lose valuable field and estimator hours re-typing job tickets and vendor bills—while strict client contracts forbid uploading specs to free AI.',
    commonWorkflows: [
      'Calgary Commercial Bidding: Turn multi-page RFQ packets into draft quotes in minutes',
      'Edmonton Field & Billing Sync: Push site logs straight to accounting with 1-click manager sign-off',
      'Enterprise Buyer Readiness: Clean Canadian audit trails for energy and industrial supply chains'
    ],
    localProof: {
      client: 'Calgary Energy Service Group',
      city: 'Calgary, AB',
      result: 'Cut bid preparation time by 70% and passed large operator security questionnaires with zero findings.'
    }
  },
  'ontario': {
    name: 'Ontario',
    regionCode: 'CA-ON',
    keyHubs: ['Toronto', 'Ottawa', 'Waterloo'],
    heroTitle: 'Faster Office Workflows & Audit-Ready Privacy in Ontario',
    heroSubtitle: 'Automated invoice matching, private internal search, and PIPEDA / PHIPA / SOC 2 safeguards for teams in Toronto, Ottawa, and Waterloo.',
    regionalContext: 'Serving Ottawa government suppliers, Toronto financial firms, and Ontario clinics, our engineers eliminate weekly office bottlenecks and deploy a safe Canadian AI environment.',
    commonWorkflows: [
      'Toronto Finance & Suppliers: Automated PO matching and audit-ready approval logs for enterprise buyers',
      'Ottawa Public-Sector Vendors: Bilingual tender prep kept strictly inside Montreal servers',
      'Private Clinic & Legal Intake: Masked personal IDs and role-restricted folders'
    ],
    localProof: {
      client: 'Ontario Commercial & Financial Services',
      city: 'Toronto, ON',
      result: 'Reduced weekly invoice reconciliation by 14 hours and cleared SOC 2 audit prep ahead of schedule.'
    }
  },
  'nova-scotia': {
    name: 'Nova Scotia',
    regionCode: 'CA-NS',
    keyHubs: ['Halifax', 'Dartmouth', 'Sydney'],
    heroTitle: 'Win More Commercial Bids & Clear Vendor Audits in Nova Scotia',
    heroSubtitle: 'Helping Halifax marine suppliers, commercial contractors, and defence vendors quote faster and satisfy strict Canadian privacy rules.',
    regionalContext: 'Across Halifax, Dartmouth, and Sydney, fast-growing marine, defence, and commercial trade businesses win contracts by quoting first and proving their client files never leave Canada.',
    commonWorkflows: [
      'Halifax Marine & Trade Quoting: Build multi-supplier quotes in QuickBooks or Jobber inside 2 minutes',
      'Dartmouth Defence & Public Vendors: Keep tender specs and margins locked inside Canada',
      'Clinics & Healthcare Teams: PIPEDA & PHIA-safe patient referral sorting'
    ],
    localProof: {
      client: 'Atlantic Marine & Technology Supply',
      city: 'Halifax, NS',
      result: 'Cut commercial bid turnaround in half and passed federal supplier security screening without hiring IT staff.'
    }
  },
  'prince-edward-island': {
    name: 'Prince Edward Island',
    regionCode: 'CA-PE',
    keyHubs: ['Charlottetown', 'Summerside'],
    heroTitle: 'Save Weekly Office Hours & Protect Client Records in PEI',
    heroSubtitle: 'Seasonal harvest billing, freight paperwork, and private Canadian data protection for Island businesses.',
    regionalContext: 'Island processors, agri-food shippers, and service teams in Charlottetown and Summerside face intense peak seasons where office staff get buried in catch-up entry.',
    commonWorkflows: [
      'Charlottetown Dispatch & Billing: Turn incoming orders and driver slips directly into QuickBooks invoices',
      'Summerside Seasonal Operations: Handle peak-harvest volume without adding summer office headcount',
      'Canadian Client Privacy: Keep buyer agreements and payroll folders strictly locked inside Canada'
    ],
    localProof: {
      client: 'Island Food Processing Cooperative',
      city: 'Charlottetown, PE',
      result: 'Reclaimed 15 hours of weekly admin work during peak season with 100% Montreal data custody.'
    }
  },
  'newfoundland-labrador': {
    name: 'Newfoundland & Labrador',
    regionCode: 'CA-NL',
    keyHubs: ["St. John's", 'Corner Brook'],
    heroTitle: 'Connect Field Operations to Billing in Newfoundland & Labrador',
    heroSubtitle: 'Turn remote job logs, purchase orders, and inspection sheets into clean invoices in St. John’s and Corner Brook without manual delays.',
    regionalContext: "Operating across vast distances requires clean handoffs between field crews, vessels, warehouses, and billing desks in St. John's and Corner Brook. We connect your existing software so paperwork clears the same day.",
    commonWorkflows: [
      "St. John's Marine & Offshore Support: Push remote job hours straight into job costing",
      'Corner Brook Supply: Match incoming purchase orders with vendor bills in seconds',
      'Canadian Security Custody: Keep sensitive client and contractor bids locked inside Canada'
    ],
    localProof: {
      client: 'NL Logistics & Field Services',
      city: "St. John's, NL",
      result: 'Cut billing turnaround from 7 days to 2 hours after job completion.'
    }
  },
  'british-columbia': {
    name: 'British Columbia',
    regionCode: 'CA-BC',
    keyHubs: ['Vancouver'],
    heroTitle: 'Canadian-Hosted Business AI & FIPPA Privacy in British Columbia',
    heroSubtitle: 'Eliminate manual office entry and keep client contracts safely inside Canada for teams across Vancouver and BC.',
    regionalContext: 'BC logistics, clean-tech, and service companies need fast quoting and clean books backed by strict domestic Canadian hosting under FIPPA and PIPEDA.',
    commonWorkflows: [
      'Vancouver Quoting & Accounting: End copy-pasting between email PDFs and QuickBooks or Xero',
      'FIPPA & PIPEDA Protection: Keep every prompt and customer file strictly inside Canada',
      'Enterprise Audit Proof: Ready-to-share approval logs for large commercial buyers'
    ],
    localProof: {
      client: 'Pacific Clean-Tech & Distribution',
      city: 'Vancouver, BC',
      result: 'Cleared enterprise vendor security review in 4 weeks while saving 12 admin hours weekly.'
    }
  }
};

const locationsMapFr: Record<string, LocationData> = {
  'new-brunswick': {
    name: 'Nouveau-Brunswick',
    regionCode: 'CA-NB',
    keyHubs: ['Moncton', 'Dieppe', 'Fredericton', 'Saint John', 'Miramichi'],
    heroTitle: 'Devis Rapides, Comptabilité Propre & Protection des Données au Nouveau-Brunswick',
    heroSubtitle: 'Automatisation IA bilingue et hébergement à Montréal pour les distributeurs, entrepreneurs, cliniques et fournisseurs de Moncton, Dieppe, Saint John et Fredericton.',
    regionalContext: 'Des pôles commerciaux bilingues de Moncton et Dieppe à la logistique portuaire de Saint John et aux fournisseurs publics de Fredericton, les entreprises d’ici gagnent plus de contrats quand leurs devis partent en premier sans exposer de dossiers clients.',
    commonWorkflows: [
      'Devis à Moncton & Dieppe : Transformez vos demandes PDF en brouillons QuickBooks ou Jobber prêts en 2 minutes',
      'Saint John Supply & Finance : Rapprochement auto des factures et preuves d’audit pour grands donneurs d’ordres',
      'Fredericton Bilingue : Recherche interne FR/EN dans vos contrats gardée strictement au Canada'
    ],
    localProof: {
      client: 'Atlantic Supply Chain & Enterprise Logistics',
      city: 'Moncton, N.-B.',
      result: '15 heures libérées par semaine au bureau et audits de sécurité clients réussis sans fuite hors Canada.'
    }
  },
  'quebec': {
    name: 'Québec',
    regionCode: 'CA-QC',
    keyHubs: ['Montréal', 'Québec'],
    heroTitle: 'Conformité Loi 25 & Automatisation de Bureau Bilingue au Québec',
    heroSubtitle: 'Flux IA hébergés à Montréal pour les équipes francophones et bilingues de Montréal et Québec — sans double saisie ni transfert à l’étranger.',
    regionalContext: 'Les organisations québécoises doivent respecter la Loi 25 sur la protection des renseignements personnels. De Montréal à Québec, Oakivo se connecte à vos outils actuels tout en gardant chaque dossier client verrouillé à Montréal.',
    commonWorkflows: [
      'Gouvernance Loi 25 : Renseignements conservés à Montréal avec journalisation prête pour vos audits EFVP',
      'Devis & Bons de Commande Bilingues : Préparation rapide en français et en anglais sans ressaisie',
      'Base Interne Privée : Réponses sourcées depuis vos manuels sans exposer vos secrets dans ChatGPT'
    ],
    localProof: {
      client: 'Groupe Distribution & FinTech Bilingue',
      city: 'Montréal, QC',
      result: 'Résidence 100 % Loi 25 assurée à Montréal et automatisation des devis livrée en 14 jours.'
    }
  },
  'alberta': {
    name: 'Alberta',
    regionCode: 'CA-AB',
    keyHubs: ['Calgary', 'Edmonton'],
    heroTitle: 'Devis Commerciaux & Protection des Données au Canada en Alberta',
    heroSubtitle: 'Aidez vos équipes de Calgary et d’Edmonton à répondre plus vite aux soumissions et réussir les vérifications clients.',
    regionalContext: 'Les fournisseurs énergétiques, transporteurs et entrepreneurs d’Alberta perdent des heures précieuses en ressaisie manuelle pendant que les grands donneurs d’ordres interdisent l’envoi de plans sur des IA grand public.',
    commonWorkflows: [
      'Soumissions à Calgary : Transformez les cahiers des charges reçus par courriel en devis structurés',
      'Terrain & Facturation à Edmonton : Synchronisation vers votre comptabilité après accord en 1 clic',
      'Preuves d’Audit Énergie : Traçabilité canadienne propre exigée par les grands opérateurs'
    ],
    localProof: {
      client: 'Calgary Energy Service Group',
      city: 'Calgary, AB',
      result: 'Temps de montage des soumissions réduit de 70 % et questionnaires sécurité validés sans réserve.'
    }
  },
  'ontario': {
    name: 'Ontario',
    regionCode: 'CA-ON',
    keyHubs: ['Toronto', 'Ottawa', 'Waterloo'],
    heroTitle: 'Gains de Temps Administratifs & Confidentialité Canadienne en Ontario',
    heroSubtitle: 'Rapprochement automatique de factures, recherche interne privée et conformité LPRPDE / PHIPA / SOC 2 à Toronto, Ottawa et Waterloo.',
    regionalContext: 'Au service des fournisseurs publics d’Ottawa, des cabinets financiers de Toronto et des cliniques ontariennes, Oakivo élimine la ressaisie et remplace l’usage non encadré des IA publiques.',
    commonWorkflows: [
      'Finance & Fournisseurs à Toronto : Rapprochement bons/factures et journaux d’approbation prêts pour audit',
      'Fournisseurs Fédéraux à Ottawa : Préparation bilingue des appels d’offres hébergée au Canada',
      'Cliniques & Cabinets : Masquage automatique des identifiants sensibles et accès par service'
    ],
    localProof: {
      client: 'Services Commerciaux & Financiers Ontario',
      city: 'Toronto, ON',
      result: '14 heures économisées par semaine au rapprochement comptable et conformité SOC 2 accélérée.'
    }
  },
  'nova-scotia': {
    name: 'Nouvelle-Écosse',
    regionCode: 'CA-NS',
    keyHubs: ['Halifax', 'Dartmouth', 'Sydney'],
    heroTitle: 'Remportez Plus de Contrats Commerciaux en Nouvelle-Écosse',
    heroSubtitle: 'Aidez les fournisseurs maritimes, entrepreneurs et partenaires de défense de Halifax à soumissionner plus vite tout en protégeant leurs données au Canada.',
    regionalContext: 'À Halifax, Dartmouth et Sydney, les entreprises maritimes, de défense et de services remportent les marchés en répondant rapidement tout en garantissant que leurs dossiers restent au Canada.',
    commonWorkflows: [
      'Devis Maritimes & Métiers à Halifax : Brouillons prêts dans QuickBooks ou Jobber en 2 minutes',
      'Fournisseurs Défense à Dartmouth : Prix et plans verrouillés au Canada sans outil public',
      'Cliniques & Santé : Classement sécurisé des demandes de consultation conforme LPRPDE / PHIA'
    ],
    localProof: {
      client: 'Atlantic Marine & Technology Supply',
      city: 'Halifax, N.-É.',
      result: 'Délai de soumission réduit de moitié et exigences de sécurité fédérales satisfaites sans embauche TI.'
    }
  },
  'prince-edward-island': {
    name: 'Île-du-Prince-Édouard',
    regionCode: 'CA-PE',
    keyHubs: ['Charlottetown', 'Summerside'],
    heroTitle: 'Gagnez des Heures Chaque Semaine & Protégez Vos Dossiers à l’Î.-P.-É.',
    heroSubtitle: 'Facturation saisonnière, bons de transport et protection des données au Canada pour les entreprises insulaires.',
    regionalContext: 'Les transformateurs, producteurs agroalimentaires et transporteurs de Charlottetown et Summerside absorbent de forts pics saisonniers où le bureau manque souvent de bras.',
    commonWorkflows: [
      'Répartition & Facturation Charlottetown : Bons de livraison et commandes poussés dans QuickBooks sans ressaisie',
      'Opérations Saisonnières Summerside : Absorbez la haute saison sans embauche administrative temporaire',
      'Confidentialité Canadienne : Contrats acheteurs et dossiers paie verrouillés au Canada'
    ],
    localProof: {
      client: 'Coopérative Agroalimentaire de l’Île',
      city: 'Charlottetown, Î.-P.-É.',
      result: '15 heures par semaine récupérées en pleine récolte avec hébergement 100 % canadien.'
    }
  },
  'newfoundland-labrador': {
    name: 'Terre-Neuve-et-Labrador',
    regionCode: 'CA-NL',
    keyHubs: ["St. John's", 'Corner Brook'],
    heroTitle: 'Reliez Chantiers & Facturation à Terre-Neuve-et-Labrador',
    heroSubtitle: 'Transformez rapports d’intervention, bons de commande et feuilles d’inspection en factures prêtes le jour même à St. John’s et Corner Brook.',
    regionalContext: "Opérer sur de vastes distances exige une liaison fluide entre les équipes terrain, les navires, les entrepôts et votre facturation à St. John's et Corner Brook.",
    commonWorkflows: [
      "Opérations Maritimes St. John's : Heures d’équipement transférées vers le coût de revient automatiquement",
      'Approvisionnement Corner Brook : Rapprochement rapide des bons de commande et factures fournisseurs',
      'Protection Canadienne : Dossiers sensibles et soumissions conservés au Canada'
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
    heroTitle: 'IA Privée & Protection FIPPA au Canada en Colombie-Britannique',
    heroSubtitle: 'Supprimez la double saisie administrative et gardez vos dossiers clients au Canada à Vancouver et en C.-B.',
    regionalContext: 'Les entreprises logistiques, de services et technologies de Vancouver recherchent plus de rapidité administrative tout en respectant strictement la résidence canadienne FIPPA et LPRPDE.',
    commonWorkflows: [
      'Devis & Comptabilité Vancouver : Fin du copier-coller entre PDF reçus et QuickBooks ou Xero',
      'Protection FIPPA & LPRPDE : Chaque document demeure strictement chiffré au Canada',
      'Preuves Clients : Historique complet de validation humaine pour les grands acheteurs'
    ],
    localProof: {
      client: 'Pacific Clean-Tech & Distribution',
      city: 'Vancouver, C.-B.',
      result: 'Audit sécurité fournisseur réussi en 4 semaines avec 12 heures d’administration gagnées par semaine.'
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
          ? `Devis Rapides, Comptabilité & Sécurité des Données à ${cityName} (${provName})`
          : `Faster Quoting, Clean Books & Canadian Data Safety in ${cityName}, ${cityProfile.provinceCode}`,
        heroSubtitle: isFr
          ? `${cityProfile.hubHighlightFr} Au service des entreprises de ${cityName} avec hébergement strictement canadien.`
          : `${cityProfile.hubHighlightEn} Built for growing ${cityName} teams with all files locked inside Canada.`,
        regionalContext: isFr
          ? `À ${cityName} (${provName}), nous accompagnons les dirigeants dans ${cityProfile.economicFocusFr.toLowerCase()}. ${provinceData.regionalContext}`
          : `Serving ${cityName} (${provName}) across ${cityProfile.economicFocusEn}. ${provinceData.regionalContext}`,
        commonWorkflows: [
          isFr
            ? `${cityName} Devis & Soumissions : Répondez aux demandes clients en 2 minutes dans vos outils actuels`
            : `${cityName} 2-Minute Quoting: Turn emailed PDFs into ready-to-approve quotes inside your current tools`,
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
              ? `IA & Sécurité à ${cityProfile.cityFr} (${cityProfile.provinceCode}) | Oakivo`
              : `Business AI & Security — ${cityProfile.city}, ${cityProfile.provinceCode} | Oakivo`)
          : (isFr
              ? `IA & Sécurité — ${location.name} | Oakivo`
              : `Business AI & Security — ${location.name} | Oakivo`)}
        description={location.heroSubtitle.slice(0, 158)}
        keywords={`business AI ${location.name}, data protection ${location.name}, QuickBooks billing reconciliation ${location.name}, Law 25 PIPEDA Canada`}
        canonical={`/locations/${locKey}`}
        schema={injectedSchemas}
      />

      <section className="bg-[#000000] text-[#f7faf9] pt-36 pb-20 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[#0f5e4a]/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Link to={NavRoute.HOME} className="inline-flex items-center gap-2 text-[#23c694] hover:underline font-mono font-bold uppercase tracking-wider text-xs">
              <ArrowLeft size={16} /> {isFr ? "Retour à l'accueil" : "Back to Home"}
            </Link>
            {cityProfile && provinceData && (
              <>
                <span className="text-[#7c8581]">·</span>
                <Link to={`/locations/${cityProfile.provinceSlug}`} className="inline-flex items-center gap-1.5 text-[#a8b0ad] hover:text-[#23c694] font-mono text-xs uppercase tracking-wider">
                  <Globe size={13} /> {provinceData.name}
                </Link>
              </>
            )}
          </div>

          <div className="inline-flex items-center gap-2 bg-[#0f5e4a]/20 border border-[#23c694]/30 px-3.5 py-1.5 rounded-full mb-6">
            <MapPin size={16} className="text-[#23c694]" />
            <span className="text-[11px] font-mono text-[#23c694] font-bold uppercase tracking-widest">
              {isFr ? `Accompagnement Régional • ${location.name}` : `Atlantic & Canadian Team • ${location.name}`}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            {location.heroTitle}
          </h1>

          <p className="text-base md:text-xl text-[#a8b0ad] leading-relaxed font-normal mb-8">
            {location.heroSubtitle}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to={`/booking?focus=faster_quoting&source=location-${locKey}`}
              className="kpmg-primary-btn px-8 py-4 inline-flex items-center gap-2"
            >
              <Sparkles size={16} /> {isFr ? "Audit Gratuit de Vos Flux (15 Min)" : "Book Free 15-Min Workflow Audit"}
            </Link>
            <Link
              to="/compliance-grader"
              className="nova-outline-btn px-6 py-4 inline-flex items-center gap-2"
            >
              <Shield size={16} className="text-[#23c694]" /> {isFr ? "Évaluer Votre Protection IA (90 s)" : "Run 90-Sec Safety Grader"}
            </Link>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="px-5 py-4 rounded-full bg-transparent border border-[#1e2d27] hover:border-[#23c694]/50 text-[#dce3e0] font-mono text-xs tracking-wide transition-all cursor-pointer"
            >
              {isFr ? "Demande Rapide" : "Quick Brief"}
            </button>
          </div>
        </div>
      </section>

      <Section className="bg-[#040706] text-[#f7faf9] py-20 border-t border-[#1e2d27]">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-16">
          
          {/* Interactive City Hubs */}
          <div className="nova-card p-8 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin size={18} className="text-[#23c694]" /> 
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
                        ? 'bg-[#0f5e4a]/40 border-[#23c694] text-white font-bold'
                        : 'bg-[#000000]/60 border-[#1e2d27] text-[#85e1bf] hover:border-[#23c694]/60 hover:bg-[#0f5e4a]/20'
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
            <p className="text-base text-[#dce3e0] leading-relaxed font-light">{location.regionalContext}</p>
          </div>

          {/* Typical Regional Integrations */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">
              {isFr ? `Solutions Déployées (${location.name})` : `How Local Teams Save Time (${location.name})`}
            </h2>
            <div className="space-y-3">
              {location.commonWorkflows.map((flow, i) => (
                <div key={i} className="nova-card p-5 flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#23c694] shrink-0 mt-0.5" />
                  <span className="text-xs md:text-sm text-[#dce3e0] font-medium">{flow}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Canadian Compliance Deep-Dive Callout */}
          <div className="bg-gradient-to-r from-[#0f5e4a]/25 to-[#070a09] border border-[#23c694]/30 rounded-3xl p-8 space-y-4">
            <span className="text-[10px] font-mono uppercase text-[#23c694] font-bold tracking-widest block">
              {isFr ? "Cadres Fédéraux & Protection au Canada" : "Canadian Data Custody & Audit Readiness"}
            </span>
            <h3 className="text-xl font-bold text-white">
              {isFr 
                ? "Réussissez Vos Audits Loi 25, Loi C-26 et LPRPDE"
                : "Pass Law 25, Bill C-26, PIPEDA & SOC 2 Reviews Faster"}
            </h3>
            <p className="text-sm text-[#dce3e0] leading-relaxed font-light">
              {isFr
                ? "Les entreprises canadiennes doivent démontrer que leurs dossiers restent au Canada et sous contrôle humain. Explorez nos guides pratiques et notre auto-évaluation."
                : "Canadian suppliers win larger contracts when they prove client files never cross the border and staff follow clear approval controls."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link 
                to="/compliance/law-25"
                className="px-4 py-2 rounded-xl bg-[#0f5e4a]/30 border border-[#23c694]/40 text-[#85e1bf] text-xs font-mono font-medium hover:bg-[#0f5e4a]/50 transition-colors flex items-center gap-1.5"
              >
                {isFr ? 'Conformité Loi 25 (Québec)' : 'Quebec Law 25 Guide'} <ArrowRight size={12} />
              </Link>
              <Link 
                to="/compliance/bill-c26"
                className="px-4 py-2 rounded-xl bg-[#0f5e4a]/30 border border-[#23c694]/40 text-[#85e1bf] text-xs font-mono font-medium hover:bg-[#0f5e4a]/50 transition-colors flex items-center gap-1.5"
              >
                {isFr ? 'Feuille de route Loi C-26' : 'Bill C-26 Roadmap'} <ArrowRight size={12} />
              </Link>
              <Link 
                to="/compliance/pipeda"
                className="px-4 py-2 rounded-xl bg-[#0f5e4a]/30 border border-[#23c694]/40 text-[#85e1bf] text-xs font-mono font-medium hover:bg-[#0f5e4a]/50 transition-colors flex items-center gap-1.5"
              >
                {isFr ? 'Protection LPRPDE' : 'PIPEDA Privacy Guide'} <ArrowRight size={12} />
              </Link>
              <Link 
                to="/compliance/soc2"
                className="px-4 py-2 rounded-xl bg-[#0f5e4a]/30 border border-[#23c694]/40 text-[#85e1bf] text-xs font-mono font-medium hover:bg-[#0f5e4a]/50 transition-colors flex items-center gap-1.5"
              >
                {isFr ? 'Liste de contrôle SOC 2 Type II' : 'SOC 2 Type II Checklist'} <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Local Outcome */}
          <div className="nova-card p-8 space-y-4">
            <span className="text-[10px] font-mono uppercase text-[#23c694] font-bold tracking-widest block">
              {isFr ? "Étude de Cas Régionale" : "Regional Client Spotlight"}
            </span>
            <h3 className="text-xl font-bold text-white">{location.localProof.client} ({location.localProof.city})</h3>
            <p className="text-sm text-[#dce3e0] leading-relaxed font-light">{location.localProof.result}</p>
          </div>

          {/* National Canadian City Network Directory */}
          <div className="bg-[#000000] rounded-3xl p-8 border border-[#1e2d27] space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#23c694] font-bold">
              <Building2 size={15} />
              <span>{isFr ? 'Villes Desservies au Canada' : 'Canadian Cities Served'}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {allCitiesList.map((cityItem) => (
                <Link
                  key={cityItem.slug}
                  to={`/locations/${cityItem.slug}`}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-mono border transition-colors ${
                    cityItem.slug === locKey
                      ? 'bg-[#0f5e4a]/40 border-[#23c694] text-white'
                      : 'bg-[#070a09] border-[#1e2d27] text-[#a8b0ad] hover:text-[#85e1bf] hover:border-[#23c694]/40'
                  }`}
                >
                  {isFr ? cityItem.cityFr : cityItem.city} ({cityItem.provinceCode})
                </Link>
              ))}
            </div>
          </div>

          {/* Final Callout */}
          <div className="nova-card p-8 md:p-12 text-center space-y-6">
            <span className="text-[10px] font-mono text-[#23c694] font-bold uppercase tracking-widest block">
              {isFr ? "Consultation Stratégique" : "Operational & Security Audit"}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {isFr 
                ? `Passez vos audits sans friction et accélérez vos opérations (${location.name}).`
                : `Eliminate audit anxiety and accelerate operations in ${location.name}.`}
            </h2>
            <p className="text-xs md:text-sm text-[#a8b0ad] font-light max-w-xl mx-auto">
              {isFr
                ? "Réservez un audit gratuit de 15 minutes avec un associé fondateur pour évaluer vos délais de devis, la saisie des factures et la conformité canadienne."
                : "Book a complimentary 15-minute workflow audit with an Oakivo partner to review your quoting turnaround, billing sync, and Canadian data privacy."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to={`/booking?focus=faster_quoting&source=location-${locKey}`}
                className="kpmg-primary-btn px-8 py-4 inline-flex items-center gap-2"
              >
                <Sparkles size={16} /> {isFr ? "Audit Gratuit de Vos Flux (15 Min)" : "Book Free 15-Min Workflow Audit"}
              </Link>
              <Link
                to="/services#roi-calculator"
                className="nova-outline-btn px-6 py-4 inline-flex items-center gap-2"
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
