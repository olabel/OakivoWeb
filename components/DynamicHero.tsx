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

  // Operational Workflow Cycler (3D Stacked Deck Card)
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);

  const operationalTasks = [
    {
      badge: isFr ? '1 · GAGNEZ EN 2 MINUTES' : '1 · WIN QUOTES IN 2 MINUTES',
      task: isFr
        ? 'Transformez courriels et PDF en soumissions prêtes selon vos tarifs'
        : 'Turn emailed requests & PDFs into itemized quotes from your price list',
      metric: isFr ? 'Répondez avant vos concurrents' : 'Reply first and win more jobs'
    },
    {
      badge: isFr ? '2 · GAGNEZ 10 À 15 H / SEM.' : '2 · SAVE 10–15 HOURS / WEEK',
      task: isFr
        ? 'Synchronisez bons de commande et factures vers QuickBooks, Xero ou Odoo'
        : 'Sync POs & vendor bills straight into QuickBooks, Xero, or Odoo',
      metric: isFr ? 'Fini la double saisie manuelle' : 'End manual copy-paste for good'
    },
    {
      badge: isFr ? '3 · VALIDATION EN 1 CLIC' : '3 · 1-CLICK HUMAN APPROVAL',
      task: isFr
        ? 'Rien ne part au client ni en comptabilité sans votre confirmation'
        : 'Nothing sends or posts to accounting until your team taps Approve',
      metric: isFr ? 'Contrôle total à 100 %' : '100% owner & staff oversight'
    },
    {
      badge: isFr ? '4 · PRÊT EN 14 JOURS' : '4 · LIVE IN 14 DAYS',
      task: isFr
        ? 'Gardez vos outils actuels · Données hébergées au Canada (Loi 25)'
        : 'Keep your existing software · All records stay hosted in Canada',
      metric: isFr ? 'Aucun changement de logiciel' : 'Zero software replacement'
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
      
      <section 
        id="hero" 
        aria-label={isFr ? "Accueil Oakivo Solutions" : "Oakivo Solutions Overview"}
        className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-[#141f1a] bg-[#000000]"
      >
        
        {/* ================= BACKGROUND: CELESTIAL SPHERE AURA + ORBITAL WIREFRAMES ================= */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
          
          {/* Subtle Orthogonal Coordinate Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:120px_120px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_30%,transparent_100%)] pointer-events-none" />

          {/* Centered Planetary Sphere Halo: Emerald Core + Radiant Sand Amber Halo */}
          <div className="absolute top-[42%] left-[58%] -translate-x-1/2 -translate-y-1/2 w-[720px] sm:w-[960px] h-[520px] sm:h-[680px] pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_44%_46%,rgba(15,94,74,0.48)_0%,rgba(35,198,148,0.22)_32%,transparent_70%)] blur-[105px]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_52%,rgba(212,163,115,0.36)_0%,rgba(195,145,70,0.18)_35%,transparent_68%)] blur-[90px]" />
          </div>

          {/* Top Edge Ambient Fade */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[300px] bg-gradient-to-b from-[#0f5e4a]/16 via-transparent to-transparent blur-[120px]" />

          {/* Concentric Geometric Astrolabe / Orbital Wireframes */}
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

            <ellipse cx="500" cy="500" rx="470" ry="240" transform="rotate(-18 500 500)" stroke="url(#orbit-grad-emerald)" strokeWidth="1" />
            <ellipse cx="500" cy="500" rx="440" ry="215" transform="rotate(14 500 500)" stroke="url(#orbit-grad-soft)" strokeWidth="0.8" strokeDasharray="3 5" />
            <ellipse cx="500" cy="500" rx="365" ry="185" transform="rotate(-8 500 500)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <ellipse cx="500" cy="500" rx="330" ry="165" transform="rotate(22 500 500)" stroke="rgba(212, 163, 115, 0.28)" strokeWidth="0.8" />
            <ellipse cx="500" cy="500" rx="260" ry="130" transform="rotate(-4 500 500)" stroke="rgba(35, 198, 148, 0.35)" strokeWidth="1.2" />
            <ellipse cx="500" cy="500" rx="190" ry="95" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.8" strokeDasharray="4 6" />
            <circle cx="500" cy="500" r="110" stroke="rgba(255, 255, 255, 0.09)" strokeWidth="0.8" />
            <line x1="500" y1="120" x2="500" y2="880" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.8" strokeDasharray="2 4" />
            <line x1="120" y1="500" x2="880" y2="500" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.8" strokeDasharray="2 4" />
            <circle cx="500" cy="260" r="2.5" fill="#23c694" />
            <circle cx="735" cy="500" r="2.5" fill="#d4a373" />
            <circle cx="265" cy="500" r="2.5" fill="#23c694" />
            <circle cx="500" cy="740" r="2" fill="#ffffff" opacity="0.6" />
          </svg>

          {/* Micro Geometric Dot Texture */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_20%,transparent_100%)] pointer-events-none" />
        </div>

        {/* ================= HERO CONTENT WRAPPER ================= */}
        <div className="relative z-10 container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
          
          {/* Main 2-Column Hero Grid: Left Content + Upper-Right Status Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-16 md:mb-20">
            
            {/* ================= LEFT COLUMN: ONE CLEAR B2B PROMISE ================= */}
            <div className="lg:col-span-8 space-y-8">
              
              <div className="nova-eyebrow text-[#23c694]">
                {isFr 
                  ? 'ÉCONOMISEZ 10 À 15 HEURES PAR SEMAINE · VOTRE TEMPS EST PRÉCIEUX' 
                  : 'SAVE 10–15 HOURS EVERY WEEK · TIME IS YOUR MOST VALUABLE ASSET'}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-[52px] lg:text-[54px] xl:text-[62px] font-display font-light text-[#f7faf9] tracking-[-0.035em] leading-[1.08]">
                {isFr ? (
                  <>
                    <span className="block">Gagnez Vos Devis en 2 Minutes.</span>
                    <span className="block text-[#a0aba6] font-normal">Récupérez Votre Semaine.</span>
                  </>
                ) : (
                  <>
                    <span className="block">Win Quotes in 2 Minutes.</span>
                    <span className="block text-[#a0aba6] font-normal">Buy Back Your Team’s Time.</span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-[#b3bdb9] font-light leading-relaxed max-w-2xl">
                {isFr
                  ? "Le temps est l’actif le plus précieux de votre entreprise. Oakivo transforme vos courriels et PDF en devis chiffrés en moins de 2 minutes et élimine la ressaisie des commandes et factures dans QuickBooks, Xero ou Odoo — avec votre validation en 1 clic."
                  : "Time is your company’s most valuable asset. Oakivo turns customer emails and PDFs into accurate quotes in 2 minutes and stops manual order and invoice re-typing across QuickBooks, Xero, Odoo, and Jobber—with 1-click staff sign-off."
                }
              </p>

              {/* Single Clear Primary CTA + Secondary Action */}
              <div className="flex flex-wrap items-center gap-5 pt-3">
                <button 
                  type="button"
                  onClick={handleContactClick}
                  className="rounded-full border border-[#23c694] text-[#f7faf9] bg-transparent hover:bg-[#23c694]/12 transition-all duration-200 py-3.5 px-8 text-sm font-medium tracking-wide flex items-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(35,198,148,0.18)] hover:shadow-[0_0_35px_rgba(35,198,148,0.3)]"
                >
                  <span>{isFr ? 'Audit Gratuit de Vos Flux (15 Min)' : 'Book a Free 15-Min Workflow Audit'}</span>
                  <ArrowRight size={15} className="text-[#23c694]" />
                </button>

                <button 
                  type="button"
                  onClick={handleBlueprintsClick}
                  className="inline-flex items-center gap-2 text-sm font-mono text-[#a8b3af] hover:text-[#85e1bf] transition-colors cursor-pointer py-2 px-3"
                >
                  <span>{isFr ? 'Voir des Exemples Concrets' : 'See How It Works'}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>

            </div>

            {/* ================= RIGHT COLUMN: INTERACTIVE WORKFLOW CARD ================= */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end pt-4 lg:pt-10">
              <button
                type="button"
                onClick={handleAuditClick}
                aria-label={isFr ? 'Lancer un audit express de 60 secondes' : 'Run a 60-second workflow readiness audit'}
                className="group relative cursor-pointer text-left transition-transform duration-200 hover:scale-[1.02] w-full max-w-md lg:max-w-none"
              >
                <div 
                  className="absolute inset-0 translate-y-3.5 scale-[0.93] rounded-2xl bg-[#050706] border border-white/[0.03] opacity-40 pointer-events-none" 
                  aria-hidden="true" 
                />
                <div 
                  className="absolute inset-0 translate-y-2 scale-[0.96] rounded-2xl bg-[#090d0b] border border-white/[0.06] opacity-70 pointer-events-none" 
                  aria-hidden="true" 
                />
                <div 
                  className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-[#23c694]/25 via-[#d4a373]/20 to-[#0f5e4a]/25 blur-lg opacity-40 group-hover:opacity-100 transition-opacity" 
                  aria-hidden="true" 
                />

                <div className="relative flex items-center gap-3.5 px-5 py-4 rounded-2xl bg-[#090f0c]/95 border border-[#23c694]/45 backdrop-blur-2xl shadow-[0_16px_40px_rgba(0,0,0,0.9)]">
                  <div className="w-8 h-8 rounded-xl bg-[#0f5e4a]/30 border border-[#23c694]/40 flex items-center justify-center shrink-0 text-[#23c694]">
                    <Activity size={16} />
                  </div>

                  <div className="flex flex-col gap-0.5 text-xs font-mono min-w-0 flex-1 overflow-hidden">
                    <span className="text-[#23c694] font-semibold tracking-wider uppercase text-[10px] truncate">
                      {currentTask.badge}
                    </span>
                    <span className="text-[#e2e8e5] font-normal truncate block">
                      {currentTask.task}
                    </span>
                    <span className="text-[#8f9995] text-[11px] truncate block">
                      {currentTask.metric}
                    </span>
                  </div>

                  <ChevronRight size={15} className="text-[#7c8581] group-hover:text-[#85e1bf] group-hover:translate-x-1 transition-all shrink-0 ml-auto" />
                </div>
              </button>
            </div>

          </div>

          {/* ================= BOTTOM: WHO THIS IS BUILT FOR & WHERE DATA LIVES ================= */}
          <div className="pt-8 border-t border-[#141f1a]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              <div className="lg:col-span-8 space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#78827e]">
                  {isFr ? 'Conçu pour les équipes d’exploitation B2B (10 à 250 employés) :' : 'Built for B2B operations teams (10–250 staff) in'}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    { en: 'Wholesale & Distribution', fr: 'Distribution & Gros' },
                    { en: 'Manufacturing & Shops', fr: 'Fabrication & Usinage' },
                    { en: 'Trades & Contractors', fr: 'Entrepreneurs & Métiers' },
                    { en: 'Multi-Site Clinics', fr: 'Cliniques Multi-Sites' },
                    { en: 'Accounting & Advisory', fr: 'Cabinets Comptables' }
                  ].map((sector) => (
                    <span 
                      key={sector.en}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-[#c4ceca] bg-[#070b09] border border-[#1a2620] tracking-wide"
                    >
                      {isFr ? sector.fr : sector.en}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 lg:text-right border-t lg:border-t-0 lg:border-l border-[#141f1a] pt-4 lg:pt-0 lg:pl-8">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#78827e] mb-1.5">
                  {isFr ? 'Données 100 % au Canada' : 'Data Hosted Strictly in Canada'}
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#23c694]">
                  <Server size={14} />
                  <span className="font-semibold text-white">{isFr ? 'Serveurs à Montréal' : 'Montreal Servers'}</span>
                  <span className="text-[#49544f]">·</span>
                  <span className="text-[#a8b0ad]">{isFr ? 'Loi 25 & LPRPDE' : 'PIPEDA & Law 25'}</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </section>

      {/* 
        METRICS SECTION (Clear Business Impact)
      */}
      <section className="py-20 bg-[#000000] border-b border-[#141f1a] relative z-10" aria-label={isFr ? 'Résultats opérationnels mesurés' : 'Measured operational impact'}>
        <div className="container mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <article className="p-8 rounded-2xl bg-[#050807] border border-[#1a2620] hover:border-[#23c694]/40 transition-all duration-200 group">
              <span className="nova-eyebrow text-[#23c694] mb-3">
                {isFr ? 'Gagnez Vos Soumissions' : 'Win Quotes First'}
              </span>
              <strong className="text-6xl font-light font-display text-white tracking-tight block my-2 group-hover:text-[#23c694] transition-colors">
                2 min
              </strong>
              <p className="text-sm text-[#9ea8a4] font-light leading-relaxed mt-2">
                {isFr 
                  ? 'Préparez et envoyez des devis précis pendant que votre client est encore à son bureau — avant vos concurrents.' 
                  : 'Send accurate, itemized quotes while the buyer is still at their desk—long before slow competitors reply.'}
              </p>
            </article>

            <article className="p-8 rounded-2xl bg-[#050807] border border-[#1a2620] hover:border-[#23c694]/40 transition-all duration-200 group">
              <span className="nova-eyebrow text-[#23c694] mb-3">
                {isFr ? 'Temps Sauvé Chaque Semaine' : 'Time Saved Every Week'}
              </span>
              <strong className="text-6xl font-light font-display text-white tracking-tight block my-2 group-hover:text-[#23c694] transition-colors">
                10–15h
              </strong>
              <p className="text-sm text-[#9ea8a4] font-light leading-relaxed mt-2">
                {isFr 
                  ? 'Rendez des journées complètes à votre équipe en supprimant la saisie manuelle des commandes et factures.' 
                  : 'Give staff back full days every week by eliminating manual re-typing across orders, POs, and vendor bills.'}
              </p>
            </article>

            <article className="p-8 rounded-2xl bg-[#050807] border border-[#1a2620] hover:border-[#23c694]/40 transition-all duration-200 group">
              <span className="nova-eyebrow text-[#23c694] mb-3">
                {isFr ? 'Mise en Service Rapide' : 'Time to Launch'}
              </span>
              <strong className="text-6xl font-light font-display text-white tracking-tight block my-2 group-hover:text-[#23c694] transition-colors">
                {isFr ? '14 Jours' : '14 Days'}
              </strong>
              <p className="text-sm text-[#9ea8a4] font-light leading-relaxed mt-2">
                {isFr 
                  ? 'Connecté à vos outils de devis et comptabilité actuels, avec une garantie pilote de 30 jours sans risque.' 
                  : 'Connected directly to the quoting and accounting tools you already use, backed by a 30-day pilot guarantee.'}
              </p>
            </article>

          </div>

        </div>
      </section>

    </div>
  );
};

export default DynamicHero;
