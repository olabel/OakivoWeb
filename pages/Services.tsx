import React from 'react';
import { 
  ArrowRight, ShieldCheck, Zap, Layers, CheckCircle2, 
  Sparkles, RefreshCw, Clock, ArrowUpRight, GitBranch, Database, Activity, Terminal, Shield, Server, Lock, Palette
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { NavRoute } from '../types';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import DownloadBrochureButton from '../components/DownloadBrochureButton';
import RoiCalculator from '../components/RoiCalculator';
import IntersectionAnimatedCard from '../components/IntersectionAnimatedCard';
import { analytics } from '../utils/analytics';

const Services: React.FC = () => {
  const { t, language } = useLanguage();
  const isFr = language === 'fr';
  const navigate = useNavigate();

  const corePillars = [
    {
      id: 'ai-sales-cost-automation',
      title: isFr ? 'Micro-Systèmes de Croissance & Réduction des Coûts' : 'Commercial Growth & Cost-Reduction Micro-Systems',
      tagline: isFr ? 'Réponse en < 90s & 15h récupérées par semaine' : 'Under 90s Speed-to-Lead & 15h Reclaimed Weekly',
      icon: <Sparkles size={28} className="text-emerald-400" />,
      headline: isFr ? 'Multipliez vos ventes entrantes et éliminez la double saisie.' : 'Multiply Inbound Sales & Slash Repetitive Busywork.',
      problem: isFr
        ? 'Prospects perdus pendant les heures occupées, devis oubliés et 15+ heures hebdomadaires gaspillées à ressaisir factures et reçus.'
        : 'Inbound leads lost during busy job hours, un-followed cold quotes, and 15+ hours lost to manual receipt typing.',
      capabilities: isFr ? [
        'Qualification automatisée et prise de rendez-vous en moins de 90 secondes',
        'Campagnes automatisées de relance des soumissions en attente à 3, 7 et 14 jours',
        'Extraction de factures et reçus directement vers QuickBooks, Xero ou Odoo',
        'Garantie « L’automatisation prépare, l’humain valide » : validation en 1 clic'
      ] : [
        'Under-90-second speed-to-lead automated qualification and calendar booking',
        'Automated quote resurrection campaigns that revive stalled estimates after 3, 7, and 14 days',
        'Zero-typing invoice & receipt extraction directly into QuickBooks, Xero, or Odoo',
        'The "Automation Prepares, Humans Approve" guarantee: 100% owner control with 1-click approvals'
      ],
      outcomeMetric: isFr ? '+42 k$ de Devis Récupérés' : '+$42k Revived Quotes',
      outcomeDesc: isFr
        ? 'Valeur moyenne des mandats récupérés et 14+ heures économisées par semaine en cycle fixe de 14 jours.'
        : 'Average resurrected deal value and 14+ hours saved weekly with a fixed 14-day deployment cycle.'
    },
    {
      id: 'modern-erp-transformation',
      title: isFr ? 'ERP Moderne & Modernisation Opérationnelle' : 'Modern ERP & Operations Modernization',
      tagline: isFr ? 'Source unique de vérité & fluidité opérationnelle' : 'Single Source of Truth & Operational Flow',
      icon: <Database size={28} className="text-cyan-400" />,
      headline: isFr ? 'Remplacez les silos par un moteur d’entreprise unifié.' : 'Replace Disjointed Systems with One Unified Business Engine.',
      problem: isFr
        ? 'Des tableurs déconnectés et logiciels obsolètes qui provoquent des erreurs de livraison, de stock et de facturation.'
        : 'Disconnected spreadsheets, outdated software, and manual silos bleed administrative hours and cause shipping and billing errors.',
      capabilities: isFr ? [
        'Déploiement Odoo / ERP moderne clé en main, personnalisation et migration propre',
        'CRM, ventes, inventaire, comptabilité, facturation et expédition unifiés',
        'Connecteurs bancaires canadiens, passerelles de paiement et transporteurs',
        'Direction directe par les fondateurs, formation pratique et zéro arrêt de service'
      ] : [
        'Turnkey modern ERP implementation, module customization & data migration',
        'Integrated CRM, Sales, Inventory, Accounting, Invoicing & Dispatch',
        'Canadian banking, payment gateway & carrier API integrations',
        'Direct founder leadership, hands-on team training & zero operational downtime'
      ],
      outcomeMetric: isFr ? '-60 % Charge Administrative' : '60% Less Admin Overhead',
      outcomeDesc: isFr
        ? 'Opérations unifiées de bout en bout éliminant la double saisie entre tous les services.'
        : 'Unified end-to-end business operations, eliminating double-entry and synchronizing all departments.'
    },
    {
      id: 'workflow-revenue-automation',
      title: isFr ? 'Automatisation des Flux & Trésorerie' : 'Workflow & Revenue Automation',
      tagline: isFr ? 'Encaissements accélérés & pipelines fiables' : 'Accelerated Cash Flow & Automated Pipelines',
      icon: <Zap size={28} className="text-amber-400" />,
      headline: isFr ? 'Transformez vos relances manuelles en revenus réguliers.' : 'Turn Manual Hand-Offs into Reliable Revenue.',
      problem: isFr
        ? 'Délais entre commande et facturation, inventaires désynchronisés et suivi bancaire manuel.'
        : 'Manual quote-to-cash handoffs, delayed invoicing, and disconnected inventory lead to missed sales, slow collections, and cash flow strain.',
      capabilities: isFr ? [
        'Pipelines automatisés devis-facturation et rapprochement bancaire instantané',
        'Synchronisation en temps réel des stocks entre entrepôts et canaux de vente',
        'Journalisation des tournées de livraison et notifications clients automatiques',
        'Validation déterministe des données éliminant les erreurs humaines'
      ] : [
        'Automated quote-to-cash and instant invoice reconciliation pipelines',
        'Real-time inventory synchronization across warehouse hubs and sales channels',
        'Automated route dispatch logging and customer status alerts',
        'Deterministic data validation pipelines that prevent manual entry errors'
      ],
      outcomeMetric: isFr ? 'Trésorerie Accélérée' : 'Accelerated Cash Flow',
      outcomeDesc: isFr
        ? 'Suppression des goulots de facturation et accélération du cycle commande-encaissement.'
        : 'Eliminated invoicing bottlenecks and manual double-entry, accelerating order-to-cash cycles.'
    },
    {
      id: 'cloud-architecture-devops',
      title: isFr ? 'Architecture Cloud & DevOps Souverain' : 'Cloud Architecture & DevOps Modernization',
      tagline: isFr ? 'Multi-cloud résilient & livraisons sécurisées' : 'Resilient Multi-Cloud & Fast Software Delivery',
      icon: <Server size={28} className="text-emerald-400" />,
      headline: isFr ? 'Une infrastructure infonuagique bâtie pour la croissance.' : 'Resilient Cloud Infrastructure Built for Scale.',
      problem: isFr
        ? 'Serveurs fragiles, coûts cloud non maîtrisés et cycles de mise en production lents.'
        : 'Fragile server environments, unmonitored cloud spending, and slow deployment cycles drag down business velocity.',
      capabilities: isFr ? [
        'Architecture et migration vers un cloud souverain canadien (AWS ca-central-1, Azure)',
        'Pipelines CI/CD automatisés (GitHub Actions, GitLab) sans temps d’arrêt',
        'Infrastructure-as-Code déclarative (Terraform / OpenTofu) anti-dérive',
        'Haute disponibilité avec SLA de 99,99 % en exploitation continue'
      ] : [
        'Canadian sovereign cloud architecture design and migration (AWS, Azure)',
        'Automated CI/CD pipelines (GitHub Actions, GitLab) for zero-downtime releases',
        'Declarative Infrastructure-as-Code (Terraform / OpenTofu) with drift detection',
        'High-availability cloud clustering with 99.99% operational uptime'
      ],
      outcomeMetric: isFr ? '99,99 % Disponibilité Cloud' : '99.99% Cloud Uptime',
      outcomeDesc: isFr
        ? 'Environnements fiables avec vélocité doublée et résidence souveraine au Canada.'
        : 'Reliable, scalable cloud environments with 2x faster release velocity and Canadian data sovereignty.'
    },
    {
      id: 'creative-web-design',
      title: isFr ? 'Expériences Numériques & Visibilité de Marque' : 'Digital Experiences & Brand Exposure',
      tagline: isFr ? 'Expériences sur mesure · Autorité de marque · Conversion' : 'Custom Experiences · Brand Exposure · High Conversion',
      icon: <Palette size={28} className="text-cyan-400" />,
      headline: isFr ? 'Une expérience numérique qui confère une autorité immédiate.' : 'Digital Experiences That Give Your Enterprise Undeniable Presence.',
      problem: isFr
        ? 'Des plateformes génériques lentes à charger, mal référencées sur Google et qui laissent filer vos prospects.'
        : 'Outdated digital properties that look like template clones, take 6 seconds to load, fail to rank on search engines, and leak potential clients.',
      capabilities: isFr ? [
        'Direction artistique sur mesure alignée à votre marque et inspirant confiance',
        'Temps de chargement inférieurs à la seconde sur mobile et ordinateur',
        'SEO technique, données structurées Schema.org et visibilité Google locale',
        'Capture directe des demandes connectée à votre CRM et vos agendas'
      ] : [
        'Bespoke, brand-aligned digital experience design that commands immediate authority',
        'Blazing-fast mobile and desktop load speeds built on modern engineering stacks',
        'On-page technical SEO, rich schema metadata, and Google search readiness',
        'Direct inquiry pipelines connecting customer journeys to your CRM or inbox'
      ],
      outcomeMetric: isFr ? 'Présence Numérique d’Élite' : 'High-Impact Brand Presence',
      outcomeDesc: isFr
        ? 'Des expériences numériques conçues pour convertir le trafic organique en appels, soumissions et mandats.'
        : 'Custom-crafted digital experiences that turn cold search visitors into qualified phone calls, quote requests, and client bookings.'
    },
    {
      id: 'compliance-security-assurance',
      title: isFr ? 'Cybersécurité & Conformité Continue' : 'Enterprise Cybersecurity & Practical Compliance',
      tagline: isFr ? 'Protection Zéro Confiance & preuves automatisées' : 'Continuous Zero Trust Protection & Automated Proof',
      icon: <ShieldCheck size={28} className="text-cyan-400" />,
      headline: isFr ? 'Sérénité corporative sans bureaucratie superflue.' : 'Enterprise-Grade Peace of Mind Without the Bureaucracy.',
      problem: isFr
        ? 'Failles non surveillées, risques de rançongiciel ou blocage commercial face aux questionnaires SOC 2, LPRPDE et Loi 25.'
        : 'Unmonitored security gaps, ransomware exposure, or delayed enterprise deals due to unresolved SOC 2, PIPEDA, and Law 25 audits.',
      capabilities: isFr ? [
        'Gestion continue de posture cloud (CSPM) avec collecte de preuves 24/7',
        'Garanties strictes de résidence des données au Canada (AWS ca-central-1, Azure Canada)',
        'Gouvernance d’identité Zéro Confiance et rotation automatique des accès',
        'Plans de remédiation clairs satisfaisant audits corporatifs et cyberassureurs'
      ] : [
        'Automated Cloud Security Posture Management (CSPM) with 24/7 continuous evidence',
        'Canadian sovereign data residency guarantees (AWS ca-central-1, Azure Canada)',
        'Granular Zero Trust identity governance and automated credential rotation',
        'Plain-English remediation blueprints that satisfy enterprise vendor audits & cyber insurance'
      ],
      outcomeMetric: isFr ? 'Preuves Continues 24/7' : 'Continuous 24/7 Proof',
      outcomeDesc: isFr
        ? 'Génération automatisée des preuves d’audit remplaçant les collectes manuelles en urgence.'
        : 'Continuous automated compliance evidence generation replacing chaotic manual spreadsheet gathering.'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: t('steps.step1_title'),
      subtitle: t('steps.step1_time'),
      description: t('steps.step1_desc')
    },
    {
      step: '02',
      title: t('steps.step2_title'),
      subtitle: t('steps.step2_time'),
      description: t('steps.step2_desc')
    },
    {
      step: '03',
      title: t('steps.step3_title'),
      subtitle: t('steps.step3_time'),
      description: t('steps.step3_desc')
    }
  ];

  return (
    <>
      <SEO 
        title={isFr
          ? 'ERP Moderne, Automatisation & Expériences Numériques | Oakivo Solutions'
          : 'Modern ERP, Workflow Automation & Digital Experiences | Oakivo Solutions'}
        description={isFr
          ? 'Modernisez vos opérations avec nos déploiements ERP, l’automatisation devis-facturation, des expériences numériques sur mesure et le cloud souverain canadien.'
          : 'Modernize operations with clean ERP implementations, automated quote-to-cash workflows, high-impact digital experiences, and sovereign cloud security for Canadian businesses.'}
        keywords="Modern ERP Atlantic Canada, Business Workflow Automation, Digital Experiences Moncton, High Converting Digital Experiences Halifax, Cloud Architecture Dieppe, SOC 2 compliance Canada"
        canonical="/services"
      />

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 border-b border-[#1e2d27]/70 bg-[#000000] overflow-hidden">
        {/* Soft Ambient Depth */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-[#0f5e4a]/20 via-transparent to-transparent blur-[120px]" />
        </div>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10 max-w-7xl">
          <div className="max-w-4xl space-y-6">
            <span className="nova-eyebrow text-[#23c694]">
              {t('hero.badge')}
            </span>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-light text-white tracking-[-0.035em] leading-[1.06]">
              {t('hero.headline_main')}{' '}
              <span className="text-[#23c694] font-normal">{t('hero.headline_accent')}</span>
            </h1>

            <p className="text-base md:text-lg text-[#a8b0ad] font-light leading-relaxed max-w-3xl">
              {t('hero.subtitle')}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent("open-lead-drawer"))}
                className="nova-outline-btn cursor-pointer py-3.5 px-6"
              >
                <span>{t('common.cta_book_audit')}</span>
                <ArrowRight size={14} className="text-[#23c694]" />
              </button>
              
              <DownloadBrochureButton size="lg" variant="outline" />
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section id="core-pillars" className="py-16 md:py-24 relative border-b border-white/[0.08]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-cyan-400">
              {t('arsenal.badge')}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">
              {t('arsenal.title_main')} {t('arsenal.title_accent')}
            </h2>
            <p className="text-sm md:text-base text-[#8A8F98]">
              {t('arsenal.subtitle')}
            </p>
          </div>

          <div className="space-y-12">
            {corePillars.map((pillar, index) => (
              <IntersectionAnimatedCard
                key={pillar.id}
                delayMs={index * 100}
                className="group"
              >
                <div 
                  id={pillar.id}
                  className="bg-slate-900/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-10 border border-white/[0.08] hover:border-cyan-500/30 transition-all duration-300 relative overflow-hidden shadow-xl"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform duration-300">
                        {pillar.icon}
                      </div>
                      <div>
                        <span className="text-xs font-mono text-gray-400 uppercase tracking-wider block">
                          {pillar.tagline}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-1">
                          {pillar.title}
                        </h3>
                        <p className="text-xs md:text-sm font-semibold text-cyan-400 mt-2">
                          {pillar.headline}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-1.5">
                        <span className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-wider block">
                          {isFr ? 'Risque Opérationnel Fréquent' : 'Common Operational Risk'}
                        </span>
                        <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                          {pillar.problem}
                        </p>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-7 space-y-6 lg:pl-6 lg:border-l lg:border-white/[0.08]">
                      <div>
                        <h4 className="text-xs font-mono font-medium uppercase tracking-wider text-[#8A8F98] mb-4">
                          {isFr ? 'Ce que les Ingénieurs Oakivo Déploient' : 'What Oakivo Engineers Implement'}
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {pillar.capabilities.map((cap, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-gray-200">
                              <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                            {isFr ? 'Résultat Mesurable' : 'Real Business Result'}
                          </span>
                          <p className="text-xs md:text-sm text-gray-200 mt-0.5">
                            {pillar.outcomeDesc}
                          </p>
                        </div>
                        <div className="shrink-0 bg-white/10 px-4 py-2 rounded-lg border border-white/10 text-center">
                          <span className="text-base font-bold text-white font-mono block">
                            {pillar.outcomeMetric}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </IntersectionAnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive ROI & Automation Savings Calculator */}
      <section id="roi-calculator" className="py-20 md:py-28 px-4 md:px-6 bg-[#070A0F] border-b border-white/[0.08] relative">
        <div className="container mx-auto max-w-7xl">
          <RoiCalculator
            onCtaClick={(savingsData) => {
              analytics.trackEvent('diagnostic_completed', {
                tool: 'roi_calculator',
                savings: savingsData.annualSavings,
                hours: savingsData.hoursSaved
              });
              navigate(
                `/booking?focus=modern_erp_operations&source=roi-calculator&savings=${savingsData.annualSavings}&hours=${savingsData.hoursSaved}`
              );
            }}
          />
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="py-16 md:py-24 relative border-b border-white/[0.08]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-cyan-400">
              {t('steps.badge')}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">
              {t('steps.title_main')}{t('steps.title_accent')}
            </h2>
            <p className="text-sm md:text-base text-[#8A8F98]">
              {t('steps.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {processSteps.map((proc, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-8 border border-white/[0.08] relative group flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-white text-black font-extrabold text-sm flex items-center justify-center">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {proc.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 mt-0.5">
                      {proc.subtitle}
                    </p>
                  </div>
                  <p className="text-sm text-[#8A8F98] leading-relaxed">
                    {proc.description}
                  </p>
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
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#0f5e4a]/25 border border-[#23c694]/35 text-[#23c694] text-xs font-mono uppercase font-bold">
                {t('drawer.tag')}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">
                {t('drawer.title')}
              </h2>
              <p className="text-sm md:text-base text-[#8A8F98] max-w-2xl mx-auto">
                {t('drawer.desc')}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => window.dispatchEvent(new CustomEvent("open-lead-drawer"))}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wide shadow-[0_0_25px_rgba(255,255,255,0.25)] flex items-center justify-center gap-2 group transition-all cursor-pointer"
              >
                <span>{t('common.cta_book_audit')}</span>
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

export default Services;
