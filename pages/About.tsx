import React from 'react';
import { 
  ShieldCheck, ArrowRight, Zap, CheckCircle2, Users, Layers, TrendingUp, Clock,
  Terminal, GitBranch, Database, Activity, Lock, MapPin, Palette
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { NavRoute } from '../types';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import MeetOurExperts from '../components/MeetOurExperts';
import NovaCard from '../components/NovaCard';

const About: React.FC = () => {
  const { t, language } = useLanguage();
  const isFr = language === 'fr';

  const operatingPrinciples = [
    {
      number: '01',
      title: isFr ? 'Accès Direct aux Associés à Dieppe' : 'Direct Partner Access in Dieppe, NB',
      icon: <Users size={24} className="text-[#23c694]" />,
      description: isFr
        ? 'Aucun centre d’appels ni intermédiaire junior. Vous travaillez directement avec les associés qui conçoivent, testent et livrent vos flux devis-facturation.'
        : 'No call centers or junior ticket queues. You work directly with the partners who map, build, and verify your quote-to-billing integrations.'
    },
    {
      number: '02',
      title: isFr ? 'Relie Vos Logiciels Sans Tout Remplacer' : 'Connects Software You Already Know',
      icon: <Zap size={24} className="text-[#23c694]" />,
      description: isFr
        ? 'Au lieu de vous imposer un projet logiciel de six mois, nous connectons vos courriels et PDF directement à QuickBooks, Xero, Odoo, Jobber ou Microsoft 365.'
        : 'Instead of forcing a costly six-month software rip-out, we connect your inbox and PDFs directly into QuickBooks, Xero, Odoo, Jobber, or Microsoft 365.'
    },
    {
      number: '03',
      title: isFr ? 'Le Logiciel Prépare, Votre Équipe Valide' : 'Software Prepares, Humans Approve',
      icon: <CheckCircle2 size={24} className="text-[#85e1bf]" />,
      description: isFr
        ? 'Aucune soumission n’est envoyée et aucune facture n’est comptabilisée sans la validation en 1 clic d’un responsable. Vitesse d’exécution sans risque d’erreur.'
        : 'No quote sends and no bill posts to your ledger unchecked. Every draft pauses for a quick 1-click sign-off on phone or desktop.'
    },
    {
      number: '04',
      title: isFr ? 'Données Strictement Hébergées au Canada' : '100% Canadian Cloud Residency',
      icon: <ShieldCheck size={24} className="text-[#d4a373]" />,
      description: isFr
        ? 'Chaque soumission, bon de commande et dossier client reste chiffré au Canada (AWS Montréal ca-central-1), en conformité totale avec la LPRPDE et la Loi 25.'
        : 'Every customer quote, PO, and invoice stays encrypted inside Canada (AWS Montreal ca-central-1), meeting PIPEDA, Quebec Law 25, and SOC 2 rules.'
    }
  ];

  const trustMetrics = [
    {
      value: isFr ? '100 % Bilingue' : '100% Bilingual',
      label: isFr ? 'Service Français & Anglais' : 'English & French Team',
      subtext: isFr ? 'Équipe directe à Dieppe, N.-B.' : 'Direct Dieppe, NB team'
    },
    {
      value: '< 15 Mins',
      label: isFr ? 'Réponse Directe Locale' : 'Local Partner Response',
      subtext: isFr ? 'Heure de l’Atlantique (HNA)' : 'Atlantic Standard Time'
    },
    {
      value: isFr ? '14 Jours' : '14 Days',
      label: isFr ? 'Premier Flux En Ligne' : 'First Workflow Live',
      subtext: isFr ? 'Garantie pilote de 30 jours' : '30-day pilot guarantee'
    },
    {
      value: '100% Canada',
      label: isFr ? 'Hébergement à Montréal' : 'Montreal Data Residency',
      subtext: isFr ? 'Conforme LPRPDE & Loi 25' : 'PIPEDA & Law 25 Ready'
    }
  ];

  const boutiqueComparison = [
    {
      parameter: isFr ? 'Qui Livre le Travail' : 'Who Does the Work',
      bigConsulting: isFr ? 'Associés vendeurs au début, analystes juniors ensuite' : 'Senior pitch team, junior staff after signing',
      commodityMSP: isFr ? 'Techniciens de soutien généralistes' : 'Break-fix IT helpdesk technicians',
      oakivo: isFr ? 'Directement nos associés bilingues à chaque étape' : 'Direct founding partners on every step'
    },
    {
      parameter: isFr ? 'Vos Logiciels Actuels' : 'Your Existing Software',
      bigConsulting: isFr ? 'Recommandent de tout jeter pour un ERP à 500 k$' : 'Push multi-year $500k software replacements',
      commodityMSP: isFr ? 'Aucune intégration entre devis et comptabilité' : 'Do not connect email, quoting, or accounting tools',
      oakivo: isFr ? 'Relie QuickBooks, Xero, Odoo et Jobber sans tout changer' : 'Connects QuickBooks, Xero, Odoo & Jobber as-is'
    },
    {
      parameter: isFr ? 'Contrôle Anti-Erreur' : 'Accuracy & Control',
      bigConsulting: isFr ? 'Livrables génériques sans contexte terrain' : 'Generic playbooks far from daily operations',
      commodityMSP: isFr ? 'Scripts fragiles ou macros manuelles' : 'Fragile ad-hoc scripts and spreadsheets',
      oakivo: isFr ? 'Validation humaine en 1 clic avant chaque envoi/saisie' : 'Mandatory 1-click human approval before posting'
    },
    {
      parameter: isFr ? 'Délai des Premiers Gains' : 'Time to First Result',
      bigConsulting: isFr ? '6 à 12 mois de réunions et de diapositives' : '6–12 months of workshops and slide decks',
      commodityMSP: isFr ? 'Tickets réactifs sans gain opérationnel' : 'Reactive IT tickets with zero workflow ROI',
      oakivo: isFr ? 'Premier flux automatisé en 14 jours + garantie 30 j' : 'First live workflow in 14 days + 30-day guarantee'
    },
    {
      parameter: isFr ? 'Proximité & Langue' : 'Local Presence',
      bigConsulting: isFr ? 'Équipes éloignées à Toronto ou à l’étranger' : 'Remote Toronto or offshore teams',
      commodityMSP: isFr ? 'Local mais sans expertise de flux d’affaires' : 'Local, but limited to hardware and email support',
      oakivo: isFr ? '100 % Bilingue (FR/EN) • Dieppe, N.-B. (HNA)' : '100% Bilingual (EN/FR) in Atlantic Standard Time'
    },
    {
      parameter: isFr ? 'Données & Vie Privée' : 'Canadian Privacy',
      bigConsulting: isFr ? 'Classeurs théoriques de 300 pages' : '300-page theoretical compliance binders',
      commodityMSP: isFr ? 'Outils dispersés souvent hébergés hors Canada' : 'Disjointed SaaS tools often hosted outside Canada',
      oakivo: isFr ? 'Hébergé au Canada (Montréal) conforme LPRPDE / Loi 25' : 'Hosted strictly in Canada (PIPEDA & Law 25 ready)'
    }
  ];

  return (
    <>
      <SEO 
        title={isFr
          ? 'À Propos d’Oakivo | Automatisation Devis-Facturation au Canada'
          : 'About Oakivo | Quote-to-Billing Automation Partners in Canada'}
        description={isFr
          ? 'Basée à Dieppe, Nouveau-Brunswick, Oakivo aide les PME canadiennes à relier devis, bons de commande et facturation à leurs logiciels actuels avec validation 1-clic et données au Canada.'
          : 'Headquartered in Dieppe, New Brunswick, Oakivo helps Canadian B2B teams automate quote drafting, purchase orders, and invoicing inside existing software—hosted strictly in Canada.'}
        keywords="About Oakivo, Quote to Billing Automation Canada, Dieppe New Brunswick Software Partners, QuickBooks Odoo Integration Canada, Law 25 PIPEDA"
        canonical="/about"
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
              {isFr ? 'Dieppe, Nouveau-Brunswick · Partenaires Bilingues au Canada' : 'Dieppe, New Brunswick · Canadian Operations Partners'}
            </span>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-light text-white tracking-[-0.035em] leading-[1.06]">
              {isFr ? 'Des Associés Directs Qui ' : 'Senior Partners Who Fix '}
              <span className="text-[#23c694] font-normal">{isFr ? 'Suppriment Votre Paperasse.' : 'Quote-to-Billing Bottlenecks.'}</span>
            </h1>

            {/* Brand Mission Statement */}
            <div className="p-6 md:p-8 rounded-2xl nova-card space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#23c694] block">
                {isFr ? 'Notre Mission Pratique' : 'Why We Built Oakivo'}
              </span>
              <p className="text-base md:text-lg text-[#dce3e0] font-normal leading-relaxed tracking-normal">
                {isFr
                  ? 'Établie à Dieppe, au Nouveau-Brunswick, Oakivo Solutions Inc. aide les entreprises canadiennes à arrêter de recopier à la main leurs soumissions, bons de commande et factures entre leurs courriels, fichiers PDF et logiciels comptables.'
                  : 'Headquartered in Dieppe, New Brunswick, Oakivo Solutions Inc. helps Canadian businesses stop re-typing customer quotes, purchase orders, and vendor bills by hand between email, PDFs, and accounting tools.'
                }
              </p>
              <p className="text-xs text-[#a8b0ad] pt-1 leading-relaxed">
                {isFr
                  ? 'Plutôt que de vous vendre un changement complet de logiciel ou des présentations théoriques, nos associés bilingues relient QuickBooks, Xero, Odoo, Jobber et vos feuilles de prix en 14 jours—avec validation humaine en 1 clic et données hébergées strictement au Canada.'
                  : 'Instead of pitching expensive software rip-outs or slide decks, our bilingual partners connect QuickBooks, Xero, Odoo, Jobber, and your price sheets in 14 days—with mandatory 1-click sign-off and Canadian data residency.'
                }
              </p>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button onClick={() => window.dispatchEvent(new CustomEvent("open-lead-drawer"))}
                className="kpmg-primary-btn px-7 py-4 rounded-full font-semibold text-xs tracking-wide transition-all flex items-center gap-2 group cursor-pointer"
              >
                <span>{t('common.cta_book_audit')}</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="py-16 md:py-24 relative border-b border-[#1e2d27]/70 bg-[#040706]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {trustMetrics.map((metric, idx) => (
              <NovaCard
                key={idx}
                className="rounded-2xl p-6 text-center space-y-2"
                hoverLift={-3}
              >
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
                  {metric.value}
                </div>
                <div className="text-xs font-semibold text-[#dce3e0]">
                  {metric.label}
                </div>
                <div className="text-[10px] font-mono text-[#23c694] font-medium">
                  {metric.subtext}
                </div>
              </NovaCard>
            ))}
          </div>
        </div>
      </section>

      {/* Core Operating Principles */}
      <section className="py-16 md:py-24 relative border-b border-[#1e2d27]/70 bg-[#000000]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="nova-eyebrow text-[#23c694]">
              {isFr ? 'Nos 4 Engagements' : 'How We Work'}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-light tracking-[-0.03em] text-white">
              {isFr ? 'Pratique, Rapide et Sans Surprise' : 'Practical Standards, Zero Buzzwords'}
            </h2>
            <p className="text-sm md:text-base text-[#a8b0ad] font-light">
              {isFr
                ? 'Comment nous libérons 10 à 15 heures par semaine pour les entreprises du Canada atlantique, du Québec et de partout au Canada.'
                : 'How we eliminate weekly quote and billing busywork across Atlantic Canada, Quebec, and nationwide.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {operatingPrinciples.map((principle) => (
              <NovaCard
                key={principle.number}
                className="rounded-2xl p-6 md:p-8 space-y-4"
                hoverLift={-3}
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#040706] border border-[#1e2d27] flex items-center justify-center">
                    {principle.icon}
                  </div>
                  <span className="text-xl font-mono font-bold text-[#7c8581]">
                    {principle.number}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-display font-medium text-white">
                    {principle.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#a8b0ad] font-light leading-relaxed mt-2">
                    {principle.description}
                  </p>
                </div>
              </NovaCard>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Partners (Dieppe, NB) */}
      <MeetOurExperts />

      {/* Comparison Matrix */}
      <section className="py-16 md:py-24 relative border-b border-[#1e2d27]/70 bg-[#040706]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="nova-eyebrow text-[#23c694]">
              {isFr ? 'Pourquoi Les PME Nous Choisissent' : 'Why Growing Teams Choose Oakivo'}
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-light tracking-[-0.03em] text-white">
              {isFr ? 'Comment Nous Nous Comparons' : 'How We Compare'}
            </h2>
            <p className="text-sm md:text-base text-[#a8b0ad] font-light">
              {isFr 
                ? 'Ni cabinet lourd aux projets interminables, ni simple dépanneur informatique qui ne touche pas à votre facturation.'
                : 'Neither an expensive national consultancy selling six-month slide decks, nor an IT helpdesk that leaves staff re-typing invoices.'
              }
            </p>
          </div>

          <div className="nova-card rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs md:text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-[#1e2d27] bg-[#040706]">
                  <th className="p-4 md:p-5 font-mono text-[#a8b0ad] font-medium uppercase">
                    {isFr ? 'Critère' : 'Dimension'}
                  </th>
                  <th className="p-4 md:p-5 font-mono text-white font-bold uppercase bg-[#0f5e4a]/25 border-x border-[#23c694]/30">
                    {isFr ? 'Oakivo Solutions (Cabinet Agile)' : 'Oakivo Solutions (Agile Boutique)'}
                  </th>
                  <th className="p-4 md:p-5 font-mono text-[#a8b0ad] font-medium uppercase">
                    {isFr ? 'Grands Cabinets (Big 4)' : 'Legacy Consultancies (Big 4)'}
                  </th>
                  <th className="p-4 md:p-5 font-mono text-[#a8b0ad] font-medium uppercase">
                    {isFr ? 'Fournisseurs TI Standard' : 'Commodity MSPs & IT Shops'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e2d27]/60 text-[#dce3e0]">
                {boutiqueComparison.map((row) => (
                  <tr key={row.parameter}>
                    <td className="p-4 md:p-5 font-semibold text-white">{row.parameter}</td>
                    <td className="p-4 md:p-5 text-white font-bold bg-[#0f5e4a]/15 border-x border-[#23c694]/30">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-[#23c694] shrink-0" />
                        <span>{row.oakivo}</span>
                      </div>
                    </td>
                    <td className="p-4 md:p-5 text-[#a8b0ad]">{row.bigConsulting}</td>
                    <td className="p-4 md:p-5 text-[#a8b0ad]">{row.commodityMSP}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 md:py-24 relative bg-[#000000]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="nova-card rounded-2xl md:rounded-3xl p-8 md:p-14 text-center space-y-6 relative overflow-hidden">
            <div className="max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-5xl font-display font-light tracking-[-0.03em] text-white">
                {t('drawer.title')}
              </h2>
              <p className="text-sm md:text-base text-[#a8b0ad] font-light max-w-2xl mx-auto">
                {t('drawer.desc')}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => window.dispatchEvent(new CustomEvent("open-lead-drawer"))}
                className="kpmg-primary-btn w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-xs tracking-wide flex items-center justify-center gap-2 group transition-all cursor-pointer"
              >
                <span>{t('common.cta_book_audit')}</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
