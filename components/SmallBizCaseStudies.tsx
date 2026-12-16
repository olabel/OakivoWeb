import React, { useState } from 'react';
import { 
  Building2, TrendingUp, Clock, CheckCircle2, 
  ArrowRight, Sparkles, ShieldCheck, DollarSign, Wrench, 
  Stethoscope, Truck, Code2, AlertCircle, FileCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import OptimizedImage from './OptimizedImage';

export const SmallBizCaseStudies: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [activeStudy, setActiveStudy] = useState<number>(0);

  const blueprints = [
    {
      sector: isFr ? 'Fabrication & Métiers Spécialisés' : 'Precision Manufacturing & Field Contracting',
      subSector: isFr ? 'Usinage, Robotique, CVC & Électricité (Ateliers de 5 à 40 personnes)' : 'CNC Machining, Industrial Parts, HVAC & Electrical',
      image: '/assets/images/precision_manufacturing.jpg',
      imageAlt: isFr ? 'Atelier de fabrication de précision et robotique à Montréal' : 'Precision robotics and machining facility in Canada',
      icon: Wrench,
      targetGoal: isFr 
        ? 'Rédiger des devis en 2 min et éliminer 8 à 12 h de saisie chaque semaine' 
        : 'Draft accurate quotes in under 2 minutes and cut 8–12h of weekly paperwork',
      problem: isFr
        ? 'Les demandes de prix reçues par courriel ou PDF attendent plusieurs jours avant d’être chiffrées. Les listes de pièces sont recopiées à la main dans les feuilles de calcul, puis retapées une deuxième fois lors de la facturation.'
        : 'Quote requests arrive by email and PDF while estimators are on the floor. Parts lists get re-typed into spreadsheets to build a quote, then re-typed again into accounting once approved.',
      solution: isFr
        ? 'Lecture automatique des courriels et plans, calcul du devis selon votre grille tarifaire, validation mobile en 1 clic par le responsable et transfert direct vers votre logiciel de facturation.'
        : 'Reads incoming quote emails and spec sheets, calculates pricing from your price list, sends you a 1-tap approval on phone or desktop, and pushes approved jobs straight to billing.',
      realisticExpectations: [
        { val: '< 2 min', label: isFr ? 'Brouillon de devis prêt (au lieu de 3 jours)' : 'Draft quote ready (was 2–3 days)' },
        { val: isFr ? '8 à 12h' : '8 to 12h', label: isFr ? 'Saisie manuelle économisée / sem.' : 'Weekly office admin hours saved' },
        { val: isFr ? '2 à 4' : '2 to 4', label: isFr ? 'Soumissions rentables gagnées / mois' : 'Additional jobs won / month' }
      ],
      stackArchitecture: isFr
        ? 'Lecture Courriels & PDF + Grille Tarifaire + Synchro QuickBooks / Odoo + Validation 1-Clic'
        : 'Email & PDF Quote Reader + Price Sheet Lookup + QuickBooks / Odoo Sync + 1-Tap Mobile Approval',
      milestonePromise: isFr
        ? 'Premier flux testé en bac à sable en 14 jours avant toute connexion à vos dossiers réels.'
        : 'First workflow tested in 14 days in a safe sandbox before touching live accounting records.'
    },
    {
      sector: isFr ? 'Distribution B2B & Entrepôts' : 'B2B Wholesale & Distribution',
      subSector: isFr ? 'Matériaux, Pièces Industrielles & Équipements' : 'Building Supplies, Industrial Parts & Equipment',
      image: '/assets/images/logistics_warehouse.jpg',
      imageAlt: isFr ? 'Entrepôt logistique canadien organisé et moderne' : 'Modern distribution warehouse in Canada',
      icon: Truck,
      targetGoal: isFr 
        ? 'Zéro double saisie des bons de commande et factures fournisseurs' 
        : 'Zero manual re-typing of customer purchase orders and supplier bills',
      problem: isFr
        ? 'Les bons de commande arrivent en PDF, par courriel ou télécopie. Le bureau passe 2 à 4 heures chaque matin à recopier chaque ligne dans la comptabilité, provoquant des écarts de prix et des retards de livraison.'
        : 'Customer POs and vendor invoices arrive as mixed PDFs and emails. Office staff spend 2 to 4 hours every morning copying line items into accounting, causing pricing errors and shipping delays.',
      solution: isFr
        ? 'Extraction automatique des lignes de commande et factures PDF, vérification rapide à l’écran en un clic, puis mise à jour directe des stocks, bons de livraison et factures.'
        : 'Reads incoming POs and vendor bills automatically, flags mismatches in a 1-click review screen, and posts approved orders directly to accounting and warehouse packing slips.',
      realisticExpectations: [
        { val: '20 min', label: isFr ? 'Traitement matinal (au lieu de 3h)' : 'Morning order review (was 3+ hours)' },
        { val: '90%', label: isFr ? 'Moins d’erreurs de quantité ou de prix' : 'Fewer order typing & pricing errors' },
        { val: isFr ? '10 à 15h' : '10 to 15h', label: isFr ? 'Heures de bureau libérées / sem.' : 'Weekly office hours reclaimed' }
      ],
      stackArchitecture: isFr
        ? 'Lecture Bons de Commande PDF + Écran de Validation + Synchro QuickBooks / Xero / Odoo + Bordereaux'
        : 'PO & Invoice PDF Reader + 1-Click Review Screen + QuickBooks / Xero / Odoo Sync + Packing Slips',
      milestonePromise: isFr
        ? 'Zéro risque comptable : aucune facture ni commande n’est enregistrée sans votre clic de confirmation.'
        : 'Accounting-safe rule: zero POs or invoices are posted to your ledger without 1-click staff approval.'
    },
    {
      sector: isFr ? 'Services Terrain, Cliniques & Cabinets' : 'Field Contractors, Clinics & Advisory Firms',
      subSector: isFr ? 'CVC, Électricité, Cliniques & Cabinets Comptables' : 'HVAC, Electrical, Multi-Site Clinics & Accounting Firms',
      image: '/assets/images/health_clinic.jpg',
      imageAlt: isFr ? 'Accueil professionnel d’une entreprise de services canadienne' : 'Modern Canadian clinic and professional service office',
      icon: Stethoscope,
      targetGoal: isFr 
        ? 'Collecte client simplifiée, facturation immédiate et données hébergées au Canada' 
        : 'Paperless intake, same-day job billing, and Canadian-hosted client records',
      problem: isFr
        ? 'Les bons de travail, formulaires papier et heures facturables s’accumulent entre les techniciens, la réception et la comptabilité, retardant les factures de plusieurs jours ou semaines.'
        : 'Work orders, paper intake sheets, and billable hours get stuck between field teams, reception, and accounting—delaying customer invoices by days or weeks.',
      solution: isFr
        ? 'Capture automatique des demandes clients et fiches d’intervention, préparation immédiate de la facture après approbation, et stockage chiffré exclusivement au Canada (Montréal).'
        : 'Captures client requests and completed job sheets automatically, prepares clean invoices ready for 1-click sign-off, and keeps all client files hosted strictly in Canada (Montreal).',
      realisticExpectations: [
        { val: 'Même jour', label: isFr ? 'Facturation prête dès la fin des travaux' : 'Invoices ready same-day on job completion' },
        { val: isFr ? '10 à 14h' : '10 to 14h', label: isFr ? 'Heures administratives économisées / sem.' : 'Weekly admin & follow-up hours saved' },
        { val: '100%', label: isFr ? 'Hébergement au Canada (LPRPDE / Loi 25)' : 'Hosted in Canada (PIPEDA / Law 25)' }
      ],
      stackArchitecture: isFr
        ? 'Capture Demandes & Bons + Préparation Factures + Synchro Jobber / QuickBooks + Stockage Montréal'
        : 'Intake & Job Capture + Invoice Drafting + Jobber / QuickBooks Sync + Canadian Cloud Storage',
      milestonePromise: isFr
        ? 'Conformité complète à la LPRPDE et à la Loi 25 : aucune donnée client ne quitte le Canada.'
        : 'Full PIPEDA and Quebec Law 25 residency: client and billing records never leave Canada.'
    }
  ];

  const current = blueprints[activeStudy];
  const Icon = current.icon;

  return (
    <section id="blueprints" className="py-24 bg-[#000000] border-t border-[#1e2d27]/70 relative text-[#f7faf9]">
      <div className="container mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="nova-eyebrow text-[#23c694] mb-3">
            {isFr ? 'EXEMPLES DE DÉPLOIEMENT PAR SECTEUR' : 'REAL WORKFLOWS BY SECTOR'}
          </span>

          <h2 className="text-3xl sm:text-5xl font-display font-light text-white tracking-[-0.035em] mb-4">
            {isFr 
              ? 'Comment nous supprimons la double saisie dans votre secteur.'
              : 'How teams cut manual quoting and billing across sectors.'
            }
          </h2>

          <p className="text-[#a8b0ad] text-sm sm:text-base leading-relaxed font-light">
            {isFr
              ? 'Pas de promesses gonflées : voici exactement comment nous relions vos courriels, soumissions, bons de commande et factures dans des opérations canadiennes réelles.'
              : 'No inflated claims—here is exactly how we connect incoming requests, quoting, purchase orders, and invoicing inside real Canadian businesses.'
            }
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-[#7c8581]">
            <span className="text-[#23c694] font-medium">{isFr ? 'Premier flux en 14 jours' : 'First Workflow in 14 Days'}</span>
            <span className="text-[#1e2d27]" aria-hidden="true">·</span>
            <span>{isFr ? 'Garantie pilote de 30 jours' : '30-Day Pilot Guarantee'}</span>
            <span className="text-[#1e2d27]" aria-hidden="true">·</span>
            <span>{isFr ? 'Testé d’abord sur copie sécurisée' : 'Tested on Safe Copy First'}</span>
          </div>
        </div>

        {/* Blueprint Selector Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {blueprints.map((bp, idx) => {
            const BpIcon = bp.icon;
            const isSelected = activeStudy === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveStudy(idx)}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#0f5e4a]/20 border-[#23c694] shadow-xl shadow-[#23c694]/10'
                    : 'bg-[#070a09] border-[#1e2d27] hover:border-[#23c694]/40 hover:bg-[#0a0d0c]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-[#23c694]/20 text-[#23c694]' : 'bg-[#1e2d27]/40 text-[#7c8581]'}`}>
                    <BpIcon size={18} />
                  </div>
                  <span className="text-[10px] font-mono text-[#23c694] uppercase tracking-wider font-semibold">
                    {isFr ? `Schéma 0${idx + 1}` : `Blueprint 0${idx + 1}`}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white mb-1">
                    {bp.sector}
                  </div>
                  <div className="text-xs text-[#7c8581] font-mono line-clamp-1">
                    {bp.subSector}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Blueprint Spotlight with High-Fidelity Photography */}
        <div className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-[#070a09] border border-[#1e2d27] shadow-2xl backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left 7 Columns: Editorial Photo + Problem / Solution */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Sector Header Badge */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#23c694] uppercase tracking-wider font-semibold">
                  <Icon size={15} />
                  <span>{current.sector}</span>
                  <span className="text-[#1e2d27]">·</span>
                  <span className="text-[#a8b0ad]">{current.subSector}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight">
                  {current.targetGoal}
                </h3>
              </div>

              {/* High-Quality Sector Editorial Image */}
              <div className="relative rounded-2xl overflow-hidden border border-[#1e2d27] group">
                <OptimizedImage
                  src={current.image}
                  alt={current.imageAlt}
                  className="w-full h-56 sm:h-72 object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a09] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#e1e7e4]">
                  <span className="bg-[#000000]/80 px-3 py-1 rounded-md border border-white/10 backdrop-blur-md">
                    {isFr ? 'Hébergé au Canada' : 'Hosted in Canada'}
                  </span>
                  <span className="bg-[#000000]/80 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-md text-[#a8b0ad]">
                    AWS Montreal
                  </span>
                </div>
              </div>

              {/* Problem / Solution Grid */}
              <div className="space-y-4 text-xs sm:text-sm font-light leading-relaxed">
                <div className="p-5 rounded-2xl bg-[#0a0e0c] border border-[#1e2d27]">
                  <span className="text-[11px] font-mono text-rose-400 uppercase tracking-wider block mb-1 font-semibold">
                    {isFr ? 'Ce qui bloque aujourd’hui :' : 'Where Time Gets Lost Today:'}
                  </span>
                  <p className="text-[#a8b0ad]">
                    {current.problem}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0f5e4a]/15 border border-[#23c694]/40">
                  <span className="text-[11px] font-mono text-[#23c694] uppercase tracking-wider block mb-1 font-semibold">
                    {isFr ? 'Ce que nous connectons en 14 jours :' : 'What We Connect in 14 Days:'}
                  </span>
                  <p className="text-[#dce3e0]">
                    {current.solution}
                  </p>
                </div>
              </div>

              {/* Technical Stack Architecture */}
              <div className="p-4 rounded-xl bg-[#000000]/50 border border-[#1e2d27] space-y-1">
                <div className="text-[11px] font-mono text-[#7c8581] uppercase tracking-wider flex items-center gap-1.5">
                  <Code2 size={13} className="text-[#23c694]" />
                  <span>{isFr ? 'Chaîne reliée :' : 'Connected Workflow Steps:'}</span>
                </div>
                <p className="text-xs font-mono text-[#dce3e0]">
                  {current.stackArchitecture}
                </p>
              </div>

            </div>

            {/* Right 5 Columns: Metrics Pillar & 1-Click Action */}
            <div className="lg:col-span-5 p-7 sm:p-8 rounded-2xl bg-[#0a0f0d] border border-[#23c694]/40 flex flex-col justify-between space-y-6 shadow-2xl">
              <div>
                <span className="nova-eyebrow text-[#23c694] mb-1">
                  {isFr ? 'OBJECTIFS CHIFFRÉS RÉALISTES' : 'REALISTIC TARGET BENCHMARKS'}
                </span>
                <span className="text-xs text-[#7c8581] font-mono block mt-1">
                  {isFr ? 'Gains concrets mesurables dès le premier mois' : 'Target outcomes measurable within Month 1'}
                </span>
              </div>

              <div className="space-y-5">
                {current.realisticExpectations.map((metric, idx) => (
                  <div key={idx} className="space-y-1 border-b border-[#1e2d27] pb-4 last:border-0 last:pb-0">
                    <div className="text-3xl sm:text-4xl font-mono font-light text-white tracking-tight">
                      {metric.val}
                    </div>
                    <div className="text-xs font-mono text-[#a8b0ad]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#070a09] border border-[#1e2d27] text-xs font-mono text-[#c2ccc7] leading-relaxed">
                <span className="font-semibold text-white block mb-0.5 text-[11px] uppercase tracking-wider text-[#23c694]">
                  {isFr ? 'Garantie de Réalisation :' : 'Delivery Safeguard:'}
                </span>
                {current.milestonePromise}
              </div>

              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-ai-audit-modal'));
                }}
                className="w-full nova-outline-btn justify-center cursor-pointer"
              >
                <span>{isFr ? 'Explorer ce Schéma pour Mon Entreprise' : 'Discuss This Blueprint for My Team'}</span>
                <ArrowRight size={14} className="text-[#23c694]" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default SmallBizCaseStudies;
