import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, 
  Server, Lock, Sparkles, Sliders, Calculator, Check, PhoneCall,
  Terminal, Activity, Compass
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface DynamicHeroProps {
  onOpenAudit?: () => void;
  onScrollToContact?: () => void;
  onScrollToBlueprints?: () => void;
}

export const DynamicHero: React.FC<DynamicHeroProps> = ({ 
  onOpenAudit, 
  onScrollToContact,
  onScrollToBlueprints 
}) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  // Executive Operational Task Cycler (3D Stacked Deck Status Pill)
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);

  const operationalTasks = [
    {
      badge: isFr ? 'ACCÉLÉRATION COMMERCIALE' : 'COMMERCIAL ACCELERATION',
      task: isFr 
        ? 'Génération instantanée de devis selon la grille tarifaire (< 45s)' 
        : 'Instant itemized quote drafted from master price sheet (< 45s)',
      metric: isFr ? 'Réponse en 38s (était 3 jours)' : 'Response in 38s (was 3 days)'
    },
    {
      badge: isFr ? 'ZÉRO PAPIER COMPTABLE' : 'PAPERLESS OPERATIONS',
      task: isFr 
        ? 'Extraction de factures PDF et réconciliation directe dans l’ERP' 
        : 'Extracting invoice PDF line items directly into ERP & accounting',
      metric: isFr ? '11h administratives récupérées / sem.' : '11 admin desk hours saved / wk'
    },
    {
      badge: isFr ? 'SAS D’AUTORISATION EXÉCUTIF' : 'EXECUTIVE VALIDATION GATE',
      task: isFr 
        ? 'Sas actif : En attente de validation mobile 1-clic du gestionnaire' 
        : 'Air-gap held: Awaiting manager 1-tap mobile authorization',
      metric: isFr ? '0 dérive ou erreur d’envoi' : 'Zero autonomous deviation'
    },
    {
      badge: isFr ? 'SOUVERAINETÉ CLOUD CANADA' : 'CANADIAN DATA SOVEREIGNTY',
      task: isFr 
        ? 'Conformité LPRPDE & hébergement souverain à Montréal ca-central-1' 
        : 'PIPEDA & Law 25 certified · Montreal AWS ca-central-1 residency',
      metric: isFr ? '100% données résidentes au Canada' : '100% domestic Canadian residency'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTaskIndex((prev) => (prev + 1) % operationalTasks.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [operationalTasks.length]);

  const handleContactClick = () => {
    if (onScrollToContact) {
      onScrollToContact();
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBlueprintsClick = () => {
    if (onScrollToBlueprints) {
      onScrollToBlueprints();
    } else {
      const el = document.getElementById('blueprints');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAuditClick = () => {
    if (onOpenAudit) {
      onOpenAudit();
    } else {
      window.dispatchEvent(new CustomEvent('open-ai-audit-modal'));
    }
  };

  const currentTask = operationalTasks[activeTaskIndex];

  return (
    <div className="relative bg-[#000000] text-[#f7faf9] overflow-hidden selection:bg-[#23c694]/30 selection:text-[#dffff1]">
      
      {/* 
        NOVA INTELLIGENCE REFERENCE COMPOSITION (image_b8ecd009.png)
        - Deep black `#000000` canvas
        - Center/right luminous organic nebula (emerald + warm sand amber)
        - Precision intersecting orbital astrolabe rings
        - Faint lifecycle coordinates placed along the horizontal midline
        - Left-aligned display headline and subhead with green-bordered pill button
        - Upper-right floating 3D status deck card with glowing clover node
        - Bottom proof strip with high-contrast monochrome enterprise badges
      */}
      <section 
        id="hero" 
        aria-label={isFr ? "Accueil Oakivo Solutions" : "Oakivo Solutions Overview"}
        className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-[#141f1a] bg-[#000000]"
      >
        
        {/* ================= BACKGROUND: CELESTIAL SPHERE AURA + ORBITAL WIREFRAMES ================= */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
          
          {/* Subtle Orthogonal Coordinate Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:120px_120px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_30%,transparent_100%)] pointer-events-none" />

          {/* Centered Planetary Sphere Halo: Emerald Core + Radiant Sand Amber Halo (Exact to Nova screenshot) */}
          <div className="absolute top-[42%] left-[58%] -translate-x-1/2 -translate-y-1/2 w-[720px] sm:w-[960px] h-[520px] sm:h-[680px] pointer-events-none">
            {/* Emerald Core Nebula */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_44%_46%,rgba(15,94,74,0.48)_0%,rgba(35,198,148,0.22)_32%,transparent_70%)] blur-[105px]" />
            {/* Warm Golden Sand / Amber Halo */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_52%,rgba(212,163,115,0.36)_0%,rgba(195,145,70,0.18)_35%,transparent_68%)] blur-[90px]" />
          </div>

          {/* Top Edge Ambient Fade */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[300px] bg-gradient-to-b from-[#0f5e4a]/16 via-transparent to-transparent blur-[120px]" />

          {/* Concentric Geometric Astrolabe / Orbital Wireframes (Faithful to Nova screenshot) */}
          <svg 
            className="absolute top-[42%] left-[58%] -translate-x-1/2 -translate-y-1/2 w-[920px] sm:w-[1120px] h-[920px] sm:h-[1120px] max-w-none opacity-40 sm:opacity-55"
            viewBox="0 0 1000 1000" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="orbit-grad-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#23c694" stopOpacity="0.65" />
                <stop offset="45%" stopColor="#ffffff" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#d4a373" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="orbit-grad-soft" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#23c694" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.04" />
              </linearGradient>
            </defs>

            {/* Outermost Tilted Ellipses */}
            <ellipse cx="500" cy="500" rx="470" ry="240" transform="rotate(-18 500 500)" stroke="url(#orbit-grad-emerald)" strokeWidth="1" />
            <ellipse cx="500" cy="500" rx="440" ry="215" transform="rotate(14 500 500)" stroke="url(#orbit-grad-soft)" strokeWidth="0.8" strokeDasharray="3 5" />
            
            {/* Mid Tilted Ellipses */}
            <ellipse cx="500" cy="500" rx="365" ry="185" transform="rotate(-8 500 500)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <ellipse cx="500" cy="500" rx="330" ry="165" transform="rotate(22 500 500)" stroke="rgba(212, 163, 115, 0.28)" strokeWidth="0.8" />
            
            {/* Inner Concentric Rings */}
            <ellipse cx="500" cy="500" rx="260" ry="130" transform="rotate(-4 500 500)" stroke="rgba(35, 198, 148, 0.35)" strokeWidth="1.2" />
            <ellipse cx="500" cy="500" rx="190" ry="95" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.8" strokeDasharray="4 6" />
            <circle cx="500" cy="500" r="110" stroke="rgba(255, 255, 255, 0.09)" strokeWidth="0.8" />
            
            {/* Coordinate Crosshairs */}
            <line x1="500" y1="120" x2="500" y2="880" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.8" strokeDasharray="2 4" />
            <line x1="120" y1="500" x2="880" y2="500" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.8" strokeDasharray="2 4" />
            
            {/* Node Markers */}
            <circle cx="500" cy="260" r="2.5" fill="#23c694" className="animate-pulse" />
            <circle cx="735" cy="500" r="2.5" fill="#d4a373" />
            <circle cx="265" cy="500" r="2.5" fill="#23c694" />
            <circle cx="500" cy="740" r="2" fill="#ffffff" opacity="0.6" />
          </svg>

          {/* Horizontal Midline Lifecycle Labels (Aligned seamlessly behind headline, exactly as Nova) */}
          <div className="absolute top-[48%] left-0 right-0 hidden xl:flex items-center justify-between px-16 text-[10px] font-mono tracking-[0.25em] text-[#6b7571] uppercase select-none pointer-events-none opacity-40">
            <span>DISCOVER</span>
            <span>DESIGN</span>
            <span>BUILD</span>
            <span>DEPLOY</span>
            <span>OPERATE</span>
          </div>

          {/* Micro Geometric Dot Texture */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_20%,transparent_100%)] pointer-events-none" />
        </div>

        {/* ================= HERO CONTENT WRAPPER ================= */}
        <div className="relative z-10 container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
          
          {/* Main 2-Column Hero Grid: Left Content + Upper-Right Floating Status Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-16 md:mb-20">
            
            {/* ================= LEFT COLUMN: HEADLINE, SUBHEAD & CTA CLUSTER ================= */}
            <div className="lg:col-span-8 space-y-8">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070f0c] border border-[#23c694]/30 text-[#85e1bf] text-[11px] font-mono tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#23c694] animate-ping" />
                <span>
                  {isFr 
                    ? 'OAKIVO SOLUTIONS · EXPÉRIENCES NUMÉRIQUES & SYSTÈMES OPÉRATIONNELS' 
                    : 'OAKIVO SOLUTIONS · APPLIED AUTOMATION & DIGITAL EXPERIENCES'}
                </span>
              </div>

              {/* Massive Display Headline (Mirrors Nova Typography 1:1) */}
              <h1 className="text-4xl sm:text-5xl md:text-[52px] lg:text-[54px] xl:text-[64px] font-display font-light text-[#f7faf9] tracking-[-0.04em] leading-[1.06]">
                {isFr ? (
                  <>
                    <span className="block">Le Moteur Opérationnel Appliqué</span>
                    <span className="block text-[#a0aba6] font-normal">pour les Entreprises Canadiennes.</span>
                  </>
                ) : (
                  <>
                    <span className="block">The Applied Operational Engine</span>
                    <span className="block text-[#a0aba6] font-normal">for Enterprise Systems.</span>
                  </>
                )}
              </h1>

              {/* Clean Executive Subhead */}
              <p className="text-base sm:text-lg text-[#9ea8a4] font-light leading-relaxed max-w-2xl">
                {isFr
                  ? "Une pratique d'ingénierie unifiée pour les entreprises canadiennes : nous concevons des expériences numériques d'élite, accélérons vos soumissions en moins de 45 secondes et éradiquons la paperasse manuelle—le tout sous souveraineté des données 100 % canadienne."
                  : "A unified engineering practice for Canadian enterprise: we design high-converting digital experiences, accelerate quote turnaround to under 45 seconds, and eliminate manual paperwork—all with 100% domestic Canadian data sovereignty."
                }
              </p>

              {/* Call to Action Cluster (Nova Signature Green-Border Pill + Text Link) */}
              <div className="flex flex-wrap items-center gap-5 pt-3">
                <button 
                  type="button"
                  onClick={handleAuditClick}
                  className="rounded-full border border-[#23c694] text-[#f7faf9] bg-transparent hover:bg-[#23c694]/12 transition-all duration-300 py-3.5 px-8 text-sm font-medium tracking-wide flex items-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(35,198,148,0.18)] hover:shadow-[0_0_35px_rgba(35,198,148,0.3)]"
                >
                  <span>{isFr ? 'Voir Oakivo en Action' : 'See Oakivo In Action'}</span>
                  <ArrowRight size={15} className="text-[#23c694]" />
                </button>

                <button 
                  type="button"
                  onClick={handleBlueprintsClick}
                  className="inline-flex items-center gap-2 text-sm font-mono text-[#a8b3af] hover:text-[#85e1bf] transition-colors cursor-pointer py-2 px-3"
                >
                  <span>{isFr ? 'Consulter les Schémas Techniques' : 'Explore Technical Blueprints'}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>

            </div>

            {/* ================= RIGHT COLUMN: FLOATING 3D STATUS DECK (Nova Upper-Right Card) ================= */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end pt-4 lg:pt-10">
              <button
                type="button"
                onClick={handleAuditClick}
                aria-label="See Oakivo systems in action — operational diagnostic audit"
                className="group relative cursor-pointer text-left transition-transform duration-300 hover:scale-[1.02] w-full max-w-md lg:max-w-none"
              >
                {/* Layer 3 - Bottom shadow deck */}
                <div 
                  className="absolute inset-0 translate-y-3.5 scale-[0.93] rounded-2xl sm:rounded-full bg-[#050706] border border-white/[0.03] opacity-40 pointer-events-none" 
                  aria-hidden="true" 
                />
                
                {/* Layer 2 - Middle stacked deck */}
                <div 
                  className="absolute inset-0 translate-y-2 scale-[0.96] rounded-2xl sm:rounded-full bg-[#090d0b] border border-white/[0.06] opacity-70 pointer-events-none" 
                  aria-hidden="true" 
                />

                {/* Subtle outer glow on hover */}
                <div 
                  className="absolute -inset-1.5 rounded-2xl sm:rounded-full bg-gradient-to-r from-[#23c694]/30 via-[#d4a373]/25 to-[#0f5e4a]/30 blur-lg opacity-40 group-hover:opacity-100 transition-opacity" 
                  aria-hidden="true" 
                />

                {/* Layer 1 - Active Top Floating Card (Matches Nova card 1:1) */}
                <div className="relative flex items-center gap-3.5 px-4 sm:px-6 py-3 sm:py-3.5 rounded-2xl sm:rounded-full bg-[#090f0c]/90 border border-[#23c694]/50 backdrop-blur-2xl shadow-[0_16px_40px_rgba(0,0,0,0.9)]">
                  
                  {/* Cellular 4-Node Clover Glowing Icon (Signature Nova node) */}
                  <div className="relative w-7 h-7 shrink-0 text-[#23c694] flex items-center justify-center">
                    <svg viewBox="0 0 32 32" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                      <circle cx="11" cy="11" r="4.2" className="animate-pulse fill-[#23c694]" />
                      <circle cx="21" cy="11" r="4.2" className="fill-[#23c694] opacity-90" />
                      <circle cx="11" cy="21" r="4.2" className="fill-[#23c694] opacity-75" />
                      <circle cx="21" cy="21" r="4.2" className="fill-[#23c694] opacity-60" />
                    </svg>
                  </div>

                  {/* Cycling Status Label */}
                  <div className="flex flex-col gap-0.5 text-xs font-mono min-w-0 flex-1 overflow-hidden">
                    <span className="text-[#23c694] font-semibold tracking-wider uppercase text-[10px] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#23c694] animate-ping shrink-0" />
                      <span className="truncate">{currentTask.badge}</span>
                    </span>
                    <span className="text-[#e2e8e5] font-normal truncate block">
                      {currentTask.task}
                    </span>
                  </div>

                  <ChevronRight size={15} className="text-[#7c8581] group-hover:text-[#85e1bf] group-hover:translate-x-1 transition-all shrink-0 ml-auto" />
                </div>
              </button>
            </div>

          </div>

          {/* ================= BOTTOM: PROOF STRIP (Faithful to Nova screenshot) ================= */}
          <div className="pt-8 border-t border-[#141f1a]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Left: Reducing Risk & Accelerating Enterprise Operations */}
              <div className="lg:col-span-8 space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#78827e]">
                  {isFr ? 'Réduction des Risques & Accélération des Opérations pour :' : 'Reducing Risk & Accelerating Enterprise Operations for'}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    { en: 'Wholesale & Distribution', fr: 'Distribution & Vente en Gros' },
                    { en: 'Precision Manufacturing', fr: 'Fabrication de Précision' },
                    { en: 'Health & Medical Clinics', fr: 'Cliniques de Santé & Médical' },
                    { en: 'Supply Chain & Logistics', fr: 'Chaîne Logistique & Flottes' },
                    { en: 'Professional Practices', fr: 'Cabinets Professionnels' }
                  ].map((sector) => (
                    <span 
                      key={sector.en}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-[#c4ceca] bg-[#070b09] border border-[#1a2620] hover:border-[#23c694]/50 transition-colors cursor-default tracking-wide"
                    >
                      {isFr ? sector.fr : sector.en}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Sovereign Canadian Infrastructure */}
              <div className="lg:col-span-4 lg:text-right border-t lg:border-t-0 lg:border-l border-[#141f1a] pt-4 lg:pt-0 lg:pl-8">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#78827e] mb-1.5">
                  {isFr ? 'Hébergement Souverain au Canada' : 'Backed by Canadian Sovereign Cloud'}
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#23c694]">
                  <Server size={14} />
                  <span className="font-semibold text-white">AWS Montreal ca-central-1</span>
                  <span className="text-[#49544f]">·</span>
                  <span className="text-[#a8b0ad]">{isFr ? 'Loi 25 & LPRPDE' : 'PIPEDA & Law 25'}</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </section>

      {/* 
        METRICS SECTION (Key Impact Statistics)
      */}
      <section className="py-20 bg-[#000000] border-b border-[#141f1a] relative z-10" aria-label="Impact statistics">
        <div className="container mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <article className="p-8 rounded-2xl bg-[#050807] border border-[#1a2620] hover:border-[#23c694]/40 transition-all duration-300 group">
              <span className="nova-eyebrow text-[#23c694] mb-3">
                {isFr ? 'Capacité Accrue' : 'Higher Capacity'}
              </span>
              <strong className="text-6xl font-light font-display text-white tracking-tight block my-2 group-hover:text-[#23c694] transition-colors">
                5x
              </strong>
              <p className="text-sm text-[#9ea8a4] font-light leading-relaxed mt-2">
                {isFr 
                  ? 'Vitesse de réponse aux prospects ramenée de 3 jours à moins de 45 secondes avec devis pré-rempli.' 
                  : 'Speed-to-lead response compressed from 3 business days to under 45 seconds with instant quote drafting.'}
              </p>
            </article>

            <article className="p-8 rounded-2xl bg-[#050807] border border-[#1a2620] hover:border-[#23c694]/40 transition-all duration-300 group">
              <span className="nova-eyebrow text-[#23c694] mb-3">
                {isFr ? 'Réduction des Coûts' : 'Lower Overhead'}
              </span>
              <strong className="text-6xl font-light font-display text-white tracking-tight block my-2 group-hover:text-[#23c694] transition-colors">
                50%
              </strong>
              <p className="text-sm text-[#9ea8a4] font-light leading-relaxed mt-2">
                {isFr 
                  ? 'Éradication de la saisie manuelle de factures fournisseurs, reçus et feuilles de temps dans vos logiciels comptables.' 
                  : 'Reduction in repetitive administrative overhead through automated document parsing into QuickBooks and ERPs.'}
              </p>
            </article>

            <article className="p-8 rounded-2xl bg-[#050807] border border-[#1a2620] hover:border-[#23c694]/40 transition-all duration-300 group">
              <span className="nova-eyebrow text-[#23c694] mb-3">
                {isFr ? 'Déploiement Rapide' : 'Rapid Production Sprint'}
              </span>
              <strong className="text-6xl font-light font-display text-white tracking-tight block my-2 group-hover:text-[#23c694] transition-colors">
                {isFr ? '14 Jours' : '14 Days'}
              </strong>
              <p className="text-sm text-[#9ea8a4] font-light leading-relaxed mt-2">
                {isFr 
                  ? 'De l’analyse initiale à la mise en production opérationnelle, avec notre garantie pilote de 30 jours sans risque.' 
                  : 'From architectural design kickoff to verified live deployment, backed by our 30-day risk-free pilot guarantee.'}
              </p>
            </article>

          </div>

        </div>
      </section>

    </div>
  );
};

export default DynamicHero;
