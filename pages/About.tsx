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

const About: React.FC = () => {
  const { t, language } = useLanguage();
  const isFr = language === 'fr';

  const operatingPrinciples = [
    {
      number: '01',
      title: isFr ? 'Proximité & Accès Direct aux Fondateurs' : 'Personal Touch & Direct Founder Access',
      icon: <Users size={24} className="text-cyan-400" />,
      description: isFr
        ? 'Aucun intermédiaire junior ni file d’attente anonyme. Vous collaborez directement avec les fondateurs et ingénieurs seniors qui assument l’entière responsabilité de vos résultats.'
        : 'No junior hand-offs or multi-tier ticket escalation. You work directly with experienced founders and senior engineers who take personal ownership of your outcomes.'
    },
    {
      number: '02',
      title: isFr ? 'ERP Moderne & Automatisation Pragmatique' : 'Pragmatic Modern ERP & Automation',
      icon: <Zap size={24} className="text-cyan-400" />,
      description: isFr
        ? 'Nous remplaçons les tableurs dispersés et la double saisie par des systèmes ERP modernes et des pipelines automatisés rentables dès les premières semaines.'
        : 'We replace messy spreadsheets and double-entry busywork with clean modern ERP systems, automated billing workflows, and back-office pipelines that pay for themselves.'
    },
    {
      number: '03',
      title: isFr ? 'Expériences Numériques & Présence de Marque' : 'Digital Experiences & Brand Presence',
      icon: <Palette size={24} className="text-cyan-400" />,
      description: isFr
        ? 'Nous concevons des expériences numériques sur mesure à forte conversion qui renforcent votre crédibilité sur le marché canadien et génèrent de nouveaux mandats.'
        : 'We design high-converting, bespoke digital experiences that give Canadian enterprises undeniable market authority, rank strongly on Google, and win new clients.'
    },
    {
      number: '04',
      title: isFr ? 'Sécurité Intégrée & Souveraineté Canadienne' : 'Built-in Security & Canadian Sovereignty',
      icon: <ShieldCheck size={24} className="text-amber-400" />,
      description: isFr
        ? 'Chaque environnement logiciel et base de données est hébergé au Canada (AWS/Azure) avec conformité automatisée (SOC 2, LPRPDE, Loi 25) dès le premier jour.'
        : 'Every software environment and database is fortified with sovereign Canadian hosting (AWS/Azure) and automated compliance (SOC 2, PIPEDA, Law 25) from day one.'
    }
  ];

  const trustMetrics = [
    {
      value: isFr ? '100 % Bilingue' : '100% Bilingual',
      label: isFr ? 'Ingénierie Français & Anglais' : 'English & French Engineering',
      subtext: isFr ? 'Équipe directe à Dieppe, N.-B.' : 'Direct Dieppe, NB team'
    },
    {
      value: '< 15 Mins',
      label: isFr ? 'SLA de Réponse Locale' : 'Local Response SLA',
      subtext: isFr ? 'Heure de l’Atlantique (HNA)' : 'Atlantic Standard Time'
    },
    {
      value: isFr ? 'Semaines, pas Années' : 'Weeks, Not Years',
      label: isFr ? 'Déploiement Rapide ERP & Numérique' : 'Rapid ERP & Experience Delivery',
      subtext: isFr ? 'Livraison agile itérative' : 'Agile delivery model'
    },
    {
      value: '24/7/365',
      label: isFr ? 'Conformité Automatisée Continue' : 'Continuous Automated Compliance',
      subtext: isFr ? 'Prêt pour SOC 2 & LPRPDE' : 'SOC 2 & PIPEDA ready'
    }
  ];

  const boutiqueComparison = [
    {
      parameter: isFr ? 'Modèle d’Équipe' : 'Team & Leadership',
      bigConsulting: isFr ? 'Consultants juniors après la vente, bureaucratie lourde' : 'Junior staff post-pitch, heavy layers of bureaucracy',
      commodityMSP: isFr ? 'Techniciens de soutien généralistes (niveau 1)' : 'Tier-1 helpdesk & break-fix technicians',
      oakivo: isFr ? 'Accès direct aux fondateurs & ingénieurs seniors' : 'Direct senior founders & engineers on every project'
    },
    {
      parameter: isFr ? 'ERP Moderne & Opérations' : 'Modern ERP & Operations',
      bigConsulting: isFr ? 'Projets lourds à plusieurs millions de dollars et 12 mois de slides' : 'Multi-million dollar custom builds or SAP only',
      commodityMSP: isFr ? 'Aucune compétence en programmation ou ERP' : 'Zero ERP or business software capabilities',
      oakivo: isFr ? 'Déploiement ERP pragmatique et sur mesure en quelques semaines' : 'Pragmatic, tailored modern ERP delivering ROI in weeks'
    },
    {
      parameter: isFr ? 'Automatisation des Flux' : 'Workflow Automation',
      bigConsulting: isFr ? 'Intergiciels complexes et hors de prix' : 'Expensive custom middleware retainers',
      commodityMSP: isFr ? 'Bricolages manuels ou scripts fragiles' : 'Basic script / fragile manual fixes',
      oakivo: isFr ? 'Pipelines automatisés déterministes et auto-cicatrisants' : 'End-to-end resilient automated pipelines'
    },
    {
      parameter: isFr ? 'Expériences Numériques' : 'Digital Experiences',
      bigConsulting: isFr ? 'Sous-traité à des agences de branding tierces' : 'Outsourced to expensive third-party agencies',
      commodityMSP: isFr ? 'Modèles génériques lents et peu attrayants' : 'Slow cookie-cutter templates that fail to convert',
      oakivo: isFr ? 'Expériences numériques ultra-rapides, optimisées SEO et axées conversion' : 'Custom, blazing-fast digital experiences engineered to convert'
    },
    {
      parameter: isFr ? 'Délai de Rentabilité' : 'Speed to Value',
      bigConsulting: isFr ? '6 à 12 mois de présentations PowerPoint' : '6–12 months of slide decks & discovery',
      commodityMSP: isFr ? 'Réactif au coup par coup' : 'Ad-hoc / reactive break-fix tickets',
      oakivo: isFr ? 'Prototypes fonctionnels et gains mesurables en semaines' : 'Working prototypes & ROI in weeks'
    },
    {
      parameter: isFr ? 'Proximité & Culture' : 'Local Touch & Culture',
      bigConsulting: isFr ? 'Équipes éloignées à Toronto ou à l’étranger' : 'Remote Toronto / offshore call centers',
      commodityMSP: isFr ? 'Local mais portée technique très restreinte' : 'Local, but limited technical scope',
      oakivo: isFr ? '100 % Bilingue (FR/EN) • Heure de l’Atlantique (HNA)' : '100% Bilingual (EN/FR) in Atlantic Standard Time'
    },
    {
      parameter: isFr ? 'Sécurité & Conformité' : 'Security & Compliance',
      bigConsulting: isFr ? 'Classeurs théoriques de 300 pages' : '300-page theoretical binders',
      commodityMSP: isFr ? 'Simple antivirus de base' : 'Basic antivirus installation only',
      oakivo: isFr ? 'Garde-fous automatisés continus (SOC 2, LPRPDE, Loi 25)' : 'Automated, continuous compliance guardrails'
    }
  ];

  return (
    <>
      <SEO 
        title={isFr
          ? 'À Propos d’Oakivo | Logiciels Modernes, Automatisation & Expériences Numériques'
          : 'About Oakivo | Modern Software, Automation & Digital Experiences Studio'}
        description={isFr
          ? 'Basée à Dieppe, Nouveau-Brunswick, Oakivo déploie des ERP modernes, l’automatisation des flux, des expériences numériques performantes et la sécurité cloud souveraine au Canada.'
          : 'Founded in Dieppe, New Brunswick, Oakivo delivers tailored modern ERP implementations, workflow automation, high-impact digital experiences, and built-in cloud compliance with direct senior founder access.'}
        keywords="About Oakivo, Modern ERP Atlantic Canada, Digital Experiences Moncton, Workflow Automation New Brunswick, Cloud Engineers Dieppe NB, SOC 2 Canada"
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
              {isFr ? 'Dieppe, Nouveau-Brunswick · Siège Social Canada Atlantique' : 'Dieppe, New Brunswick · Atlantic Canada Headquarters'}
            </span>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-light text-white tracking-[-0.035em] leading-[1.06]">
              {isFr ? 'L\'Approche Boutique : ' : 'The Boutique Practice: '}<span className="text-[#23c694] font-normal">{isFr ? 'Rigueur & Vélocité.' : 'Senior Engineering & Velocity.'}</span>
            </h1>

            {/* Brand Mission Statement */}
            <div className="p-6 md:p-8 rounded-2xl bg-slate-900/40 backdrop-blur-md border border-slate-800 space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 block">
                {isFr ? 'Notre Positionnement & Notre Raison d\'Être' : 'Our Positioning & Mission'}
              </span>
              <p className="text-base md:text-lg text-gray-200 font-normal leading-relaxed tracking-linear-normal">
                {isFr
                  ? 'Oakivo Solutions Inc. est implantée à Dieppe, au Nouveau-Brunswick. Nous concevons des implémentations Odoo ERP sur mesure, des automatisations de processus d\'affaires et des architectures infonuagiques résilientes pour les entreprises en croissance à travers le Canada atlantique.'
                  : 'Oakivo Solutions Inc. is headquartered in Dieppe, New Brunswick. We provide tailored Odoo ERP implementations, workflow automations, and resilient cloud engineering for growing businesses across Atlantic Canada.'
                }
              </p>
              <p className="text-xs text-gray-400 pt-1 leading-relaxed">
                {isFr
                  ? 'Contrairement aux méga-consultants distants qui délèguent vos projets à des juniors ou aux dépanneurs informatiques limités au matériel, notre équipe bilingue intervient directement avec les fondateurs dans votre fuseau horaire pour libérer votre temps et sécuriser vos systèmes.'
                  : 'Unlike national consulting monoliths that delegate work to junior staff after the pitch or commodity IT shops with zero software capabilities, our bilingual senior team works directly with founders in Atlantic Standard Time to eliminate operational toil and accelerate revenue.'
                }
              </p>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button onClick={() => window.dispatchEvent(new CustomEvent("open-lead-drawer"))}
                className="px-7 py-4 rounded-full bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wide transition-all shadow-[0_0_25px_rgba(255,255,255,0.25)] flex items-center gap-2 group cursor-pointer"
              >
                <span>{t('common.cta_book_audit')}</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="py-16 md:py-24 relative border-b border-white/[0.08]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {trustMetrics.map((metric, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/[0.08] p-6 text-center space-y-2"
              >
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
                  {metric.value}
                </div>
                <div className="text-xs font-semibold text-gray-200">
                  {metric.label}
                </div>
                <div className="text-[10px] font-mono text-cyan-400 font-medium">
                  {metric.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Operating Principles */}
      <section className="py-16 md:py-24 relative border-b border-white/[0.08]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-cyan-400">
              {isFr ? 'Nos Principes Directeurs' : 'Our Principles'}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-linear-tight text-slate-100">
              {isFr ? 'Une Rigueur d’Ingénierie avant Tout' : 'Engineering-First Values'}
            </h2>
            <p className="text-sm md:text-base text-[#8A8F98]">
              {isFr
                ? 'Comment nous modernisons et protégeons les entreprises au Nouveau-Brunswick, en Nouvelle-Écosse, à l’Île-du-Prince-Édouard et à Terre-Neuve.'
                : 'How we defend critical infrastructure across New Brunswick, Nova Scotia, Prince Edward Island, and Newfoundland.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {operatingPrinciples.map((principle) => (
              <div 
                key={principle.number}
                className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/[0.08] space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
                    {principle.icon}
                  </div>
                  <span className="text-xl font-mono font-bold text-gray-500">
                    {principle.number}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">
                    {principle.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#8A8F98] leading-relaxed mt-2">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Senior DevSecOps Architects (Dieppe, NB) */}
      <MeetOurExperts />

      {/* Comparison Matrix */}
      <section className="py-16 md:py-24 relative border-b border-white/[0.08]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-cyan-400">
              {isFr ? 'L’Avantage Oakivo' : 'The Oakivo Boutique Advantage'}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-linear-tight text-slate-100">
              {isFr ? 'Comment nous nous démarquons' : 'How We Compare in Atlantic Canada'}
            </h2>
            <p className="text-sm md:text-base text-[#8A8F98]">
              {isFr 
                ? 'Ni cabinet de conseil lourd aux honoraires astronomiques, ni simple dépanneur informatique. Une équipe agile de haut niveau à vos côtés.'
                : 'Neither an overpriced global consultancy selling slideware, nor a commodity IT shop stuck resetting passwords. A high-touch, senior engineering partner.'
              }
            </p>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/[0.08] overflow-x-auto">
            <table className="w-full text-left text-xs md:text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="p-4 md:p-5 font-mono text-gray-400 font-medium uppercase">
                    {isFr ? 'Critère' : 'Dimension'}
                  </th>
                  <th className="p-4 md:p-5 font-mono text-white font-bold uppercase bg-cyan-500/10 border-x border-cyan-500/20">
                    {isFr ? 'Oakivo Solutions (Cabinet Agile)' : 'Oakivo Solutions (Agile Boutique)'}
                  </th>
                  <th className="p-4 md:p-5 font-mono text-gray-400 font-medium uppercase">
                    {isFr ? 'Grands Cabinets (Big 4)' : 'Legacy Consultancies (Big 4)'}
                  </th>
                  <th className="p-4 md:p-5 font-mono text-gray-400 font-medium uppercase">
                    {isFr ? 'Fournisseurs TI Standard' : 'Commodity MSPs & IT Shops'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-gray-300">
                {boutiqueComparison.map((row) => (
                  <tr key={row.parameter}>
                    <td className="p-4 md:p-5 font-semibold text-white">{row.parameter}</td>
                    <td className="p-4 md:p-5 text-white font-bold bg-cyan-500/5 border-x border-cyan-500/20">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
                        <span>{row.oakivo}</span>
                      </div>
                    </td>
                    <td className="p-4 md:p-5 text-gray-400">{row.bigConsulting}</td>
                    <td className="p-4 md:p-5 text-gray-400">{row.commodityMSP}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 md:py-24 relative">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="bg-slate-900/40 backdrop-blur-md rounded-sm border border-slate-800 rounded-2xl md:rounded-3xl p-8 md:p-14 border border-white/[0.08] text-center space-y-6 relative overflow-hidden">
            <div className="max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-linear-tight text-slate-100">
                {t('drawer.title')}
              </h2>
              <p className="text-sm md:text-base text-[#8A8F98] max-w-2xl mx-auto">
                {t('drawer.desc')}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => window.dispatchEvent(new CustomEvent("open-lead-drawer"))}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wide shadow-[0_0_25px_rgba(255,255,255,0.25)] flex items-center justify-center gap-2 group transition-all"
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
