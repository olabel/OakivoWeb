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
import NovaCard from '../components/NovaCard';
import { analytics } from '../utils/analytics';

const Services: React.FC = () => {
  const { t, language } = useLanguage();
  const isFr = language === 'fr';
  const navigate = useNavigate();

  const corePillars = [
    {
      id: 'faster-quoting',
      title: isFr ? '01 · Préparation Rapide des Devis & Soumissions' : '01 · Fast Quote & Estimate Drafting',
      tagline: isFr ? 'Brouillons prêts en < 2 minutes · Sans réapprendre d’outil' : 'Draft Quotes Ready in < 2 Min · Uses Your Price Sheet',
      icon: <Sparkles size={28} className="text-emerald-400" />,
      headline: isFr ? 'Répondez aux demandes de soumission en minutes plutôt qu’en jours.' : 'Prepare complex customer quotes in minutes instead of waiting days.',
      problem: isFr
        ? 'Les demandes de prix arrivent par courriel ou PDF et attendent des jours parce que les responsables doivent recopier les fiches techniques dans des feuilles de calcul.'
        : 'Quote inquiries pile up in inboxes because estimators have to manually copy part lists, specs, and customer pricing tiers into spreadsheets.',
      capabilities: isFr ? [
        'Lecture automatique des courriels entrants et plans ou listes PDF',
        'Calcul immédiat selon votre grille tarifaire, marges et taxes canadiennes',
        'Relances automatiques en attente de réponse après 3, 7 et 14 jours',
        'Validation en 1 clic sur mobile ou ordinateur avant tout envoi client'
      ] : [
        'Extracts items automatically from incoming quote emails and PDF spec sheets',
        'Calculates accurate pricing using your catalog, markups, and regional tax rules',
        'Stages clean customer follow-up drafts at 3, 7, and 14 days for stalled quotes',
        'Requires your 1-click sign-off before any quote leaves your inbox'
      ],
      outcomeMetric: isFr ? '< 2 min / Devis' : '< 2 Min Drafts',
      outcomeDesc: isFr
        ? 'Préparation quasi instantanée des devis avec 100 % de contrôle sur les prix finaux.'
        : 'Consistent under-2-minute quote preparation while owners keep full pricing control.'
    },
    {
      id: 'po-invoice-entry',
      title: isFr ? '02 · Saisie Automatique Bons de Commande & Factures' : '02 · Zero-Typing PO & Supplier Bill Entry',
      tagline: isFr ? 'Fini la double saisie comptable & les erreurs de ligne' : 'No Manual Re-Typing Across PDFs & Ledgers',
      icon: <Zap size={28} className="text-[#d4a373]" />,
      headline: isFr ? 'Supprimez 10 à 15 heures par semaine de saisie manuelle.' : 'Cut 10 to 15 hours of weekly copy-paste across orders and bills.',
      problem: isFr
        ? 'Votre personnel recopie manuellement les mêmes bons de commande clients et factures fournisseurs de la boîte courriel vers la comptabilité.'
        : 'Office staff spend hours each morning re-typing customer purchase orders, packing slips, and supplier bills from PDFs into accounting.',
      capabilities: isFr ? [
        'Extraction ligne par ligne des bons de commande et factures PDF',
        'Vérification automatique des écarts de quantité ou de tarif vs le devis',
        'Génération des bons de livraison et factures clients en un seul clic',
        'Rapprochement simplifié des paiements EFT, Helcim et Stripe canadiens'
      ] : [
        'Reads line items from PDF customer POs, work orders, and supplier bills',
        'Flags quantity or price mismatches against the approved quote automatically',
        'Prepares warehouse packing slips and final customer invoices ready to approve',
        'Supports Canadian EFT reconciliations, Helcim, and Stripe billing flows'
      ],
      outcomeMetric: isFr ? '10–15h / sem' : '10–15h Saved / Wk',
      outcomeDesc: isFr
        ? 'Heures administratives libérées chaque semaine dès le premier mois en production.'
        : 'Weekly administrative hours reclaimed per department within the first 30 days.'
    },
    {
      id: 'software-bridge',
      title: isFr ? '03 · Connexion Directe à Vos Logiciels Actuels' : '03 · Direct Sync With Software You Already Use',
      tagline: isFr ? 'QuickBooks · Xero · Odoo · Jobber · Microsoft 365' : 'QuickBooks · Xero · Odoo · Jobber · Microsoft 365',
      icon: <Database size={28} className="text-[#23c694]" />,
      headline: isFr ? 'Reliez vos outils existants sans tout remplacer.' : 'Connect your email, field tools, and accounting without ripping them out.',
      problem: isFr
        ? 'Vos ventes, votre entrepôt ou vos techniciens travaillent dans des outils différents qui ne communiquent pas avec votre comptabilité.'
        : 'Sales spreadsheets, warehouse inventory, field service apps, and accounting sit in separate silos—forcing staff to act as human copy-paste bridges.',
      capabilities: isFr ? [
        'Ponts directs entre courriels, QuickBooks, Xero, Odoo et Jobber',
        'Synchronisation des stocks entre entrepôts et facturation en temps réel',
        'Mise en place d’un socle Odoo ERP léger uniquement là où vos tableurs bloquent',
        'Test complet sur une copie sécurisée (bac à sable) en 14 jours sans arrêt de travail'
      ] : [
        'Two-way bridges linking email, QuickBooks, Xero, Odoo, and Jobber',
        'Keeps warehouse inventory counts and billed orders automatically aligned',
        'Targeted Odoo ERP rollouts only where fragmented spreadsheets break down',
        'Tested in a safe sandbox copy in 14 days with zero daily work disruption'
      ],
      outcomeMetric: isFr ? '0 Migration Forcée' : 'Zero Forced Rip-Out',
      outcomeDesc: isFr
        ? 'Vos équipes gardent leurs logiciels quotidiens; seule la saisie répétitive disparaît.'
        : 'Your staff keep familiar daily software while the copy-paste busywork disappears.'
    },
    {
      id: 'canadian-privacy-approval',
      title: isFr ? '04 · Validation Humaine 1-Clic & Données au Canada' : '04 · 1-Click Approval & Canadian Data Privacy',
      tagline: isFr ? 'AWS Montréal · Conforme LPRPDE, Loi 25 & SOC 2' : 'Montreal Cloud Hosting · PIPEDA, Law 25 & SOC 2',
      icon: <ShieldCheck size={28} className="text-[#23c694]" />,
      headline: isFr ? 'Rien n’est envoyé ni comptabilisé sans votre clic. Tout reste au Canada.' : 'Nothing posts or sends unchecked, and every client record stays in Canada.',
      problem: isFr
        ? 'Les dirigeants craignent les erreurs d’automatisation, les fuites vers des serveurs étrangers ou les échecs d’audit Loi 25 et LPRPDE.'
        : 'Owners worry that automation might send wrong prices, leak customer records across the border, or fail Quebec Law 25 and PIPEDA vendor reviews.',
      capabilities: isFr ? [
        'Règle stricte : le logiciel prépare, votre responsable approuve en 1 clic',
        'Hébergement exclusif au Canada (AWS ca-central-1 à Montréal)',
        'Journal complet d’approbation montrant qui a validé chaque document',
        'Garanties pratiques conformes à la LPRPDE, Loi 25 (Québec) et SOC 2'
      ] : [
        'Strict rule: software drafts the record, your team approves in 1 click',
        'Hosted strictly in Canadian data centers (AWS Montreal ca-central-1)',
        'Timestamped approval log showing who verified every quote and bill',
        'Clear privacy safeguards aligned with PIPEDA, Quebec Law 25, and SOC 2'
      ],
      outcomeMetric: isFr ? '100 % au Canada' : '100% Canadian Cloud',
      outcomeDesc: isFr
        ? 'Conformité complète à la vie privée canadienne sans bureaucratie superflue.'
        : 'Canadian data residency and clear audit trails built into every connected workflow.'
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
          ? 'Automatisation Devis-à-Facturation & Synchro Logicielle | Oakivo Solutions'
          : 'Automated Quote-to-Billing & Accounting Sync | Oakivo Solutions'}
        description={isFr
          ? 'Connectez vos courriels, devis, bons de commande et logiciels comptables (QuickBooks, Xero, Odoo, Jobber) avec validation en 1 clic et hébergement 100 % canadien.'
          : 'Connect quote drafting, purchase orders, and invoicing to QuickBooks, Xero, Odoo, or Jobber—with 1-click human approval and 100% Canadian data hosting.'}
        keywords="Quote to Billing Automation Canada, QuickBooks Xero Odoo Sync, Purchase Order OCR Canada, Workflow Automation Atlantic Canada, Law 25 PIPEDA Automation"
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
      <section id="core-pillars" className="py-16 md:py-24 relative border-b border-[#1e2d27]/70 bg-[#000000]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="nova-eyebrow text-[#23c694]">
              {t('arsenal.badge')}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-light tracking-[-0.03em] text-white">
              {t('arsenal.title_main')} <span className="text-[#23c694]">{t('arsenal.title_accent')}</span>
            </h2>
            <p className="text-sm md:text-base text-[#a8b0ad] font-light">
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
                <NovaCard
                  id={pillar.id}
                  className="rounded-2xl md:rounded-3xl p-6 md:p-10 relative overflow-hidden shadow-xl"
                  hoverLift={-2}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694] group-hover:scale-105 transition-transform duration-300">
                        {pillar.icon}
                      </div>
                      <div>
                        <span className="text-xs font-mono text-[#7c8581] uppercase tracking-wider block">
                          {pillar.tagline}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-display font-medium tracking-tight text-white mt-1">
                          {pillar.title}
                        </h3>
                        <p className="text-xs md:text-sm font-semibold text-[#23c694] mt-2">
                          {pillar.headline}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-[#040706] border border-[#1e2d27] space-y-1.5">
                        <span className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-wider block">
                          {isFr ? 'Risque Opérationnel Fréquent' : 'Common Operational Risk'}
                        </span>
                        <p className="text-xs md:text-sm text-[#dce3e0] leading-relaxed font-light">
                          {pillar.problem}
                        </p>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-7 space-y-6 lg:pl-6 lg:border-l lg:border-[#1e2d27]/70">
                      <div>
                        <h4 className="text-xs font-mono font-medium uppercase tracking-wider text-[#7c8581] mb-4">
                          {isFr ? 'Ce que les Ingénieurs Oakivo Déploient' : 'What Oakivo Engineers Implement'}
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {pillar.capabilities.map((cap, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-[#dce3e0] font-light">
                              <CheckCircle2 size={16} className="text-[#23c694] shrink-0 mt-0.5" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-5 rounded-xl bg-[#0f5e4a]/20 border border-[#23c694]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <span className="text-[10px] font-mono text-[#23c694] font-bold uppercase tracking-wider block">
                            {isFr ? 'Résultat Mesurable' : 'Real Business Result'}
                          </span>
                          <p className="text-xs md:text-sm text-[#dce3e0] mt-0.5 font-light">
                            {pillar.outcomeDesc}
                          </p>
                        </div>
                        <div className="shrink-0 bg-[#040706] px-4 py-2 rounded-lg border border-[#1e2d27] text-center">
                          <span className="text-base font-bold text-[#85e1bf] font-mono block">
                            {pillar.outcomeMetric}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                </NovaCard>
              </IntersectionAnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive ROI & Automation Savings Calculator */}
      <section id="roi-calculator" className="py-20 md:py-28 px-4 md:px-6 bg-[#000000] border-b border-[#1e2d27]/70 relative">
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
      <section className="py-16 md:py-24 relative border-b border-[#1e2d27]/70 bg-[#040706]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="nova-eyebrow text-[#23c694]">
              {t('steps.badge')}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-light tracking-[-0.03em] text-white">
              {t('steps.title_main')}{t('steps.title_accent')}
            </h2>
            <p className="text-sm md:text-base text-[#a8b0ad] font-light">
              {t('steps.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {processSteps.map((proc, idx) => (
              <NovaCard
                key={idx}
                className="rounded-2xl p-8 relative group flex flex-col justify-between space-y-4"
                hoverLift={-3}
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-[#23c694] text-[#040706] font-extrabold font-mono text-sm flex items-center justify-center">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-medium text-white">
                      {proc.title}
                    </h3>
                    <p className="text-xs font-mono text-[#23c694] mt-0.5">
                      {proc.subtitle}
                    </p>
                  </div>
                  <p className="text-sm text-[#a8b0ad] font-light leading-relaxed">
                    {proc.description}
                  </p>
                </div>
              </NovaCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 md:py-24 relative bg-[#000000]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="nova-card rounded-2xl md:rounded-3xl p-8 md:p-14 text-center space-y-6 relative overflow-hidden">
            <div className="max-w-3xl mx-auto space-y-4">
              <span className="nova-eyebrow text-[#23c694] block">
                {t('drawer.tag')}
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-light tracking-[-0.03em] text-white">
                {t('drawer.title')}
              </h2>
              <p className="text-sm md:text-base text-[#a8b0ad] font-light max-w-2xl mx-auto">
                {t('drawer.desc')}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => window.dispatchEvent(new CustomEvent("open-lead-drawer"))}
                className="kpmg-primary-btn w-full sm:w-auto px-8 py-4 rounded-full text-xs tracking-wide flex items-center justify-center gap-2 group transition-all cursor-pointer"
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
