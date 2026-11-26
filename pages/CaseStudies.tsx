import React from 'react';
import { 
  TrendingUp, ArrowRight, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import DownloadBrochureButton from '../components/DownloadBrochureButton';

export interface CaseStudyItem {
  id: string;
  client: string;
  industry: string;
  location: string;
  title: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    label: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export const caseStudiesData: CaseStudyItem[] = [
  {
    id: 'atlantic-health-informatics',
    client: 'Atlantic Health Informatics',
    industry: 'Healthcare & Life Sciences',
    location: 'Moncton, New Brunswick',
    title: 'Securing Multi-Clinic Diagnostic Telemetry & Law 25 / PHIPA Compliance',
    challenge: 'A coalition of regional medical clinics sharing biometric diagnostic feeds faced critical compliance hurdles under PIPEDA, Ontario PHIPA, and Quebec Law 25. Legacy manual pseudonymization workflows caused 48-hour diagnostic delays and high risk of cross-border data spillage.',
    solution: 'Oakivo architected zero-trust microsegmentation and automated KMS envelope encryption strictly within AWS ca-central-1 (Montreal), deploying automated redaction proxies and cryptographic audit trails for every electronic health record (EHR) query.',
    results: [
      { metric: '100%', label: 'Zero-Trust Patient Record Isolation' },
      { metric: '0 Violations', label: 'In Provincial & Federal Privacy Audits' },
      { metric: '4x Faster', label: 'Secure Clinical Telemetry Ingestion' }
    ],
    testimonial: {
      quote: 'Oakivo engineered mathematical assurance into our patient data pipeline. Our clinicians now access diagnostic insights instantaneously while maintaining flawless compliance with Canadian data sovereignty laws.',
      author: 'Dr. Marc Bourque',
      role: 'Chief Medical Information Officer'
    }
  },
  {
    id: 'fundy-digital-capital',
    client: 'Fundy Digital Capital',
    industry: 'Financial Services & FinTech',
    location: 'Saint John, New Brunswick',
    title: 'Automating SOC 2 Type II Continuous Audit & Zero-Trust Cloud Ledger',
    challenge: 'Securing venture institutional banking partnerships required immediate SOC 2 Type II certification and continuous validation of cloud workload integrity that exceeded their internal 3-person DevOps capacity.',
    solution: 'Oakivo implemented automated Policy-as-Code using OPA Gatekeeper, continuous container image cryptographic signing with Cosign, and automated cloud evidence collection syncing directly into their compliance registry.',
    results: [
      { metric: '6 Weeks', label: 'To Complete SOC 2 Type II Readiness' },
      { metric: '85%', label: 'Reduction in Audit Preparation Overhead' },
      { metric: '100%', label: 'Automated CI/CD Cryptographic Verification' }
    ],
    testimonial: {
      quote: 'Passing our SOC 2 Type II audit in six weeks without hiring two additional senior security engineers would have been impossible without Oakivo’s policy automation.',
      author: 'Elena Vance',
      role: 'VP of Technology & Risk'
    }
  },
  {
    id: 'atlantic-seafood-logistics',
    client: 'Maritime Seafood & Cold Storage',
    industry: 'Seafood Processing & Distribution',
    location: 'Shediac, New Brunswick',
    title: 'Automating Order Intake & Cold-Chain Inventory Sync',
    challenge: 'Staff were spending 3 hours every morning manually re-entering faxed, emailed, and phone orders into both QuickBooks accounting and their warehouse cold-storage tracking software, leading to order typos and shipping delays during peak lobster season.',
    solution: 'Oakivo built an automated workflow bridge connecting incoming digital orders directly to QuickBooks and warehouse inventory tags. Invoices and shipping manifests are now generated instantly upon order confirmation.',
    results: [
      { metric: '15 Hours', label: 'Saved Per Week in Office Admin' },
      { metric: '0 Typo Errors', label: 'In Bill-of-Lading & Invoices' },
      { metric: 'Same-Day', label: 'Fulfillment Processing Time' }
    ],
    testimonial: {
      quote: 'Oakivo saved our office staff 15 hours of painful data entry every single week. Peak harvest season used to be pure panic - now our orders flow automatically without missing a beat.',
      author: 'Robert LeBlanc',
      role: 'General Manager'
    }
  },
  {
    id: 'maritime-equipment-supplier',
    client: 'Acadian Industrial Parts',
    industry: 'Equipment & Auto Parts Wholesaler',
    location: 'Halifax, Nova Scotia',
    title: 'Connecting E-Commerce Orders with Regional Supplier Inventories',
    challenge: 'Customer service agents had to manually open three separate supplier portals to copy part numbers and verify stock levels whenever a regional client submitted a wholesale order.',
    solution: 'Oakivo created an automated background integration that syncs real-time inventory counts across supplier feeds directly into Acadian’s online portal and accounting logs.',
    results: [
      { metric: '12 Hours', label: 'Reclaimed Staff Hours / Week' },
      { metric: 'Instant', label: 'Stock Verification for Clients' },
      { metric: '25%', label: 'Increase in Daily Order Capacity' }
    ],
    testimonial: {
      quote: 'We didn’t have to buy expensive new software or change how we work. Oakivo made our existing tools talk to each other seamlessly. Our team can handle 25% more orders effortlessly.',
      author: 'David Cormier',
      role: 'Operations Director'
    }
  },
  {
    id: 'pei-potato-distribution',
    client: 'Island Harvest Logistics',
    industry: 'Agricultural Produce Transport',
    location: 'Charlottetown, PEI',
    title: 'Automating Truck Dispatching & Weekly Driver Payroll Collation',
    challenge: 'Every Friday, the office manager spent 6 grueling hours collecting paper trip tickets and copy-pasting haul metrics into spreadsheets to prepare driver payments and client billing.',
    solution: 'Oakivo implemented a simple mobile trip logging form that feeds directly into QuickBooks and automated payroll sheets in real time, eliminating paper forms entirely.',
    results: [
      { metric: '6 Hours', label: 'Saved Every Friday Afternoon' },
      { metric: '100%', label: 'Paperless Dispatch Logs' },
      { metric: '24-Hour', label: 'Faster Client Invoicing Cycle' }
    ],
    testimonial: {
      quote: 'Friday afternoon payroll used to take up my entire day. Oakivo turned a 6-hour nightmare into a 5-minute automated click. I finally get my Fridays back.',
      author: 'Karen MacLeod',
      role: 'Finance & Operations Lead'
    }
  }
];

export const caseStudiesDataFr: CaseStudyItem[] = [
  {
    id: 'atlantic-health-informatics',
    client: 'Atlantic Health Informatics',
    industry: 'Santé & Sciences de la Vie',
    location: 'Moncton, Nouveau-Brunswick',
    title: 'Sécurisation de la Télémétrie Diagnostique & Conformité Loi 25 / LPRPDE',
    challenge: 'Un réseau de cliniques médicales régionales partageant des flux diagnostiques biométriques faisait face à des exigences critiques sous la LPRPDE, PHIPA (Ontario) et la Loi 25 (Québec). Les processus manuels de pseudonymisation causaient 48 heures de retard et des risques de fuite transfrontalière.',
    solution: 'Oakivo a déployé une microsegmentation Zero-Trust et un chiffrement automatisé par enveloppe KMS strictement hébergé dans AWS ca-central-1 (Montréal), avec mandataires d’anonymisation et journaux d’audit cryptographiques pour chaque requête DSE.',
    results: [
      { metric: '100 %', label: 'Isolation Zero-Trust des Dossiers Patients' },
      { metric: '0 Écart', label: 'Lors des Audits de Confidentialité' },
      { metric: '4x Plus Rapide', label: 'Ingestion Clinique Sécurisée' }
    ],
    testimonial: {
      quote: 'Oakivo a apporté une certitude mathématique à notre chaîne de données patients. Nos cliniciens accèdent aux résultats instantanément tout en respectant strictement la souveraineté canadienne des données.',
      author: 'Dr Marc Bourque',
      role: 'Directeur de l’Information Médicale'
    }
  },
  {
    id: 'fundy-digital-capital',
    client: 'Fundy Digital Capital',
    industry: 'Services Financiers & FinTech',
    location: 'Saint John, Nouveau-Brunswick',
    title: 'Conformité Continue SOC 2 Type II & Grand Livre Cloud Zero-Trust',
    challenge: 'La signature de partenariats bancaires institutionnels exigeait une certification SOC 2 Type II immédiate et une validation continue des charges cloud dépassant la capacité de leur équipe DevOps de 3 personnes.',
    solution: 'Oakivo a implanté des politiques automatisées (Policy-as-Code) via OPA Gatekeeper, la signature cryptographique des images de conteneurs avec Cosign et la collecte continue de preuves directement dans leur registre de conformité.',
    results: [
      { metric: '6 Semaines', label: 'Pour la Préparation Complète SOC 2 Type II' },
      { metric: '85 %', label: 'Réduction des Heures de Préparation d’Audit' },
      { metric: '100 %', label: 'Vérification Cryptographique CI/CD' }
    ],
    testimonial: {
      quote: 'Réussir notre audit SOC 2 Type II en six semaines sans embaucher deux ingénieurs sécurité supplémentaires aurait été impossible sans l’automatisation d’Oakivo.',
      author: 'Elena Vance',
      role: 'VP Technologie & Risques'
    }
  },
  {
    id: 'atlantic-seafood-logistics',
    client: 'Maritime Seafood & Cold Storage',
    industry: 'Transformation & Distribution Alimentaire',
    location: 'Shediac, Nouveau-Brunswick',
    title: 'Automatisation des Commandes & Inventaire Frigorifique en Temps Réel',
    challenge: 'Le personnel consacrait 3 heures chaque matin à recopier manuellement des commandes reçues par courriel, télécopieur et téléphone dans QuickBooks et le logiciel d’entrepôt, provoquant erreurs de saisie et retards en haute saison.',
    solution: 'Oakivo a déployé une passerelle déterministe reliant directement les commandes entrantes à QuickBooks et aux étiquettes d’entrepôt. Factures et connaissements se génèrent instantanément dès validation.',
    results: [
      { metric: '15 Heures', label: 'Économisées / Semaine au Bureau' },
      { metric: '0 Erreur', label: 'Sur les Connaissements & Factures' },
      { metric: 'Jour Même', label: 'Traitement & Expédition des Commandes' }
    ],
    testimonial: {
      quote: 'Oakivo a libéré 15 heures de saisie pénible chaque semaine pour notre équipe. La haute saison était autrefois source de panique : nos commandes circulent désormais sans accroc.',
      author: 'Robert LeBlanc',
      role: 'Directeur Général'
    }
  },
  {
    id: 'maritime-equipment-supplier',
    client: 'Acadian Industrial Parts',
    industry: 'Grossiste en Équipement & Pièces',
    location: 'Halifax, Nouvelle-Écosse',
    title: 'Synchronisation des Commandes Web et Stocks Fournisseurs Régionaux',
    challenge: 'Les agents de service client devaient consulter manuellement trois portails fournisseurs distincts pour copier les références et vérifier les disponibilités à chaque commande en gros.',
    solution: 'Oakivo a conçu une intégration en arrière-plan synchronisant les niveaux de stocks en temps réel depuis les flux fournisseurs directement vers le portail Acadian et la comptabilité.',
    results: [
      { metric: '12 Heures', label: 'Récupérées Chaque Semaine' },
      { metric: 'Instantanée', label: 'Vérification des Stocks Clients' },
      { metric: '+25 %', label: 'Capacité Quotidienne de Commandes' }
    ],
    testimonial: {
      quote: 'Nous n’avons eu aucun logiciel coûteux à remplacer. Oakivo a fait dialoguer nos outils existants en toute fluidité et nous traitons 25 % de commandes en plus.',
      author: 'David Cormier',
      role: 'Directeur des Opérations'
    }
  },
  {
    id: 'pei-potato-distribution',
    client: 'Island Harvest Logistics',
    industry: 'Transport Agricole & Logistique',
    location: 'Charlottetown, Î.-P.-É.',
    title: 'Automatisation de la Répartition & Préparation de la Paie Chauffeurs',
    challenge: 'Chaque vendredi, la responsable administrative passait 6 heures à compiler les bordereaux papier de trajet et à saisir les données dans des chiffriers pour la paie et la facturation client.',
    solution: 'Oakivo a mis en place un formulaire mobile simple de saisie de trajet alimentant directement QuickBooks et la paie automatisée en temps réel, éliminant complètement le papier.',
    results: [
      { metric: '6 Heures', label: 'Libérées Chaque Vendredi Après-Midi' },
      { metric: '100 %', label: 'Journaux de Répartition Zéro Papier' },
      { metric: '24 Heures', label: 'Facturation Client Accélérée' }
    ],
    testimonial: {
      quote: 'La paie du vendredi accaparait toute ma journée. Oakivo a transformé 6 heures de saisie en un clic automatisé de 5 minutes.',
      author: 'Karen MacLeod',
      role: 'Responsable Finances & Opérations'
    }
  }
];

const CaseStudies: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const activeStudies = isFr ? caseStudiesDataFr : caseStudiesData;

  return (
    <>
      <SEO 
        title={isFr
          ? 'Études de Cas & Architectures Éprouvées pour PME | Oakivo'
          : 'Tested Small Business Blueprints & Operational Architectures | Oakivo'}
        description={isFr
          ? 'Découvrez des déploiements concrets pour PME canadiennes : accélération des ventes, réduction des coûts administratifs, expériences numériques et cybersécurité souveraine.'
          : 'Explore concrete operational blueprints for Canadian small businesses: speed-to-lead automation, operational cost cutting, custom digital experiences, and sovereign cybersecurity.'}
        canonical="/case-studies"
      />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-white/[0.08] overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0f5e4a]/25 border border-[#23c694]/35 backdrop-blur-md">
              <TrendingUp size={13} className="text-[#23c694]" />
              <span className="text-[11px] font-mono font-medium text-[#dce3e0]">
                {isFr ? 'Schémas d’Architecture & Benchmarks Réalistes' : 'Architecture Blueprints & Grounded Benchmarks'}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-100 leading-[1.06]">
              {isFr ? 'Gains Concrets & Chiffrés pour les ' : 'Measurable Operational Wins for '}{' '}
              <span className="text-[#23c694] font-semibold">
                {isFr ? 'PME Canadiennes' : 'Canadian Small Businesses'}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#8A8F98] font-normal leading-relaxed max-w-3xl">
              {isFr
                ? 'Pas de battage publicitaire ni de fausses promesses. Découvrez nos schémas techniques rigoureux pour accroître vos ventes, réduire vos coûts administratifs et verrouiller votre cybersécurité au Canada.'
                : 'No vanity hype or inflated promises. Explore our verified technical architectures designed to accelerate sales, slash 10+ hours of weekly admin toil, and lock down Canadian cybersecurity.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-lead-drawer'))}
                className="px-7 py-4 rounded-full bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wide transition-all shadow-[0_0_25px_rgba(255,255,255,0.25)] flex items-center gap-2 group cursor-pointer"
              >
                <span>{isFr ? 'Planifier une Découverte (30 min)' : 'Schedule 30-Min Discovery'}</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              <DownloadBrochureButton size="lg" variant="outline" />
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Cards */}
      <section className="py-16 md:py-24 relative border-b border-white/[0.08]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="space-y-16">
            {activeStudies.map((study, idx) => (
              <div 
                key={study.id}
                id={study.id}
                className="bg-slate-900/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-10 border border-white/[0.08] relative overflow-hidden scroll-mt-28"
              >
                <div className="space-y-8">
                  
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                    <div>
                      <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">
                        {isFr ? `Étude de Cas 0${idx + 1}` : `Case Study 0${idx + 1}`} • {study.location}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-1">
                        {study.client}: {study.title}
                      </h2>
                    </div>

                    <Link
                      to={`/insights?industry=${
                        study.id === 'atlantic-health-informatics' ? 'healthcare' : 
                        study.id === 'fundy-digital-capital' ? 'fintech' : 
                        study.id === 'maritime-equipment-supplier' ? 'retail' : 'logistics'
                      }`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-medium transition-all group"
                    >
                      <Sparkles size={13} />
                      <span>{isFr ? 'Rapports Techniques Associés' : 'Related Sector Intelligence'}</span>
                      <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                  {/* Quantitative Metric Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {study.results.map((res, rIdx) => (
                      <div key={rIdx} className="p-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-center">
                        <span className="text-2xl md:text-3xl font-extrabold font-mono text-white block">
                          {res.metric}
                        </span>
                        <span className="text-xs font-mono text-cyan-400 mt-1 block">
                          {res.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Challenge & Solution Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2 p-5 rounded-xl bg-black/40 border border-white/[0.06]">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                        {isFr ? 'Défi Opérationnel' : 'Operational Challenge'}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="space-y-2 p-5 rounded-xl bg-black/40 border border-white/[0.06]">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                        {isFr ? 'Architecture Déployée Clé en Main' : 'Turnkey Applied Solution'}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <div className="p-6 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-3">
                    <p className="text-sm md:text-base text-gray-200 italic font-normal leading-relaxed">
                      "{study.testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                      <span className="text-white font-bold">{study.testimonial.author}</span>
                      <span> - </span>
                      <span className="text-cyan-400">{study.testimonial.role}, {study.client}</span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 md:py-24 relative">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-8 md:p-14 border border-white/[0.08] text-center space-y-6 relative overflow-hidden">
            <div className="max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">
                {isFr ? 'Prêt à Libérer les Heures de Votre Équipe ?' : 'Ready to Reclaim Your Staff Hours?'}
              </h2>
              <p className="text-sm md:text-base text-[#8A8F98] max-w-2xl mx-auto">
                {isFr
                  ? 'Réservez dès aujourd’hui une session d’audit de facturation et de processus de 15 minutes avec notre équipe du Canada atlantique.'
                  : 'Book a complimentary 15-minute workflow and invoice audit with our Atlantic Canada engineering team today.'}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('open-lead-drawer'))}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wide shadow-[0_0_25px_rgba(255,255,255,0.25)] flex items-center justify-center gap-2 group transition-all cursor-pointer"
              >
                <span>{isFr ? 'Réserver Votre Audit de 15 Minutes' : 'Book Your Free 15-Minute Workflow Audit'}</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              <DownloadBrochureButton size="lg" variant="outline" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CaseStudies;
