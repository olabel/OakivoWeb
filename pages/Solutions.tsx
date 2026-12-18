import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_WORKFLOWS } from '../content/atlanticPlaybook';
import { caseStudiesData, caseStudiesDataFr } from '../content/caseStudies';
import SEO from '../components/SEO';
import opsFloorImg from '../src/assets/images/atlantic_operations_floor_1797446832267.jpg';

const STACK_CONNECTORS = [
  { name: 'QuickBooks Online & Desktop', scopeEn: 'Quotes, invoices, supplier bills & HST codes reconciled automatically', scopeFr: 'Devis, factures fournisseurs et taxes TVH rapprochés' },
  { name: 'Xero & Sage Accounting', scopeEn: 'Three-way PO, receiving slip & vendor invoice exception matching', scopeFr: 'Rapprochement à trois volets des bons, réceptions et factures' },
  { name: 'Odoo ERP', scopeEn: 'Warehouse inventory counts, sales orders & dispatch manifests synced', scopeFr: 'Stocks d’entrepôt, commandes et manifestes synchronisés' },
  { name: 'Jobber Field Service', scopeEn: 'Trade take-off estimates, crew dispatches & job costing linked to billing', scopeFr: 'Soumissions métiers, répartition et coûts reliés à la facturation' },
  { name: 'Microsoft 365 & Outlook', scopeEn: 'Shared inbox tenders, SharePoint manuals & role-based staff access', scopeFr: 'Appels d’offres entrants, manuels SharePoint et accès par rôle' },
  { name: 'Google Workspace', scopeEn: 'Gmail inquiry routing, approved Drive folders & schedule confirmations', scopeFr: 'Tri Gmail, dossiers Drive approuvés et confirmations horaires' }
];

const Solutions: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const [activeId, setActiveId] = useState<string>(BUSINESS_WORKFLOWS[0].id);

  const activeWf = BUSINESS_WORKFLOWS.find((w) => w.id === activeId) || BUSINESS_WORKFLOWS[0];
  const regionalCases = (isFr ? caseStudiesDataFr : caseStudiesData).slice(0, 4);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: isFr
      ? 'Automatisation des devis, bons de commande et factures sous contrôle humain'
      : 'Commercial Quote Drafting & Three-Way PO/Invoice Reconciliation',
    provider: {
      '@type': 'Organization',
      name: 'Oakivo Solutions Inc.',
      url: 'https://www.oakivo.com'
    },
    areaServed: ['NB', 'NS', 'PE', 'NL', 'CA']
  };

  return (
    <div className="bg-[#F8F7F4] text-[#0B192C]">
      <SEO
        title={
          isFr
            ? 'Intégration IA QuickBooks, Jobber & ERP | Oakivo'
            : 'Business AI Integration: QuickBooks & M365 | Oakivo'
        }
        description={
          isFr
            ? 'Intégration IA sur mesure dans QuickBooks, Jobber, Odoo et M365 : devis en 2 min, rapprochement de factures et protection de vos marges nettes.'
            : 'Custom business AI integration inside QuickBooks, Jobber, Odoo & M365. Cut quoting to 2 minutes, catch supplier billing errors, and protect margins.'
        }
        keywords="QuickBooks AI integration Canada, Jobber commercial quoting AI, Odoo ERP invoice matching, Microsoft 365 private business AI Atlantic Canada"
        canonical="/solutions"
        schema={serviceSchema}
      />

      {/* Header Band */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#CBD5E1]">
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-[#CBD5E1]">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
                {isFr ? 'INGÉNIERIE & INTÉGRATION IA' : 'TECHNICAL AI IMPLEMENTATION'}
              </div>
              <h1 className="mt-4 text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold tracking-[-0.03em] leading-[1.06] text-[#0B192C]">
                {isFr ? (
                  <>
                    Nous intégrons l’IA dans vos outils.{' '}
                    <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">
                      Réduisez vos délais. Gagnez en marge.
                    </span>
                  </>
                ) : (
                  <>
                    We engineer AI inside your tools.{' '}
                    <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">
                      Cut cycle times. Lift net margins.
                    </span>
                  </>
                )}
              </h1>
              <p className="mt-5 text-base text-[#475569] leading-relaxed max-w-2xl">
                {isFr
                  ? 'Oakivo est une firme d’ingénierie technique—pas un logiciel de plus. Nos développeurs raccordent directement l’IA à QuickBooks, Jobber et Microsoft 365 pour supprimer la ressaisie de 15 h par semaine et capter vos écarts de facturation.'
                  : 'Oakivo is a technical implementation partner, not an off-the-shelf tool. Our engineers wire AI directly into QuickBooks, Jobber, and Microsoft 365—freeing 20–30% of coordinator capacity and stopping invoice overbilling with zero software migration.'}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link to="/roadmap" className="arch-btn-primary">
                  <span>{isFr ? 'Demander votre feuille de route 48 h' : 'Request 48-Hr Roadmap'}</span>
                  <ArrowRight size={15} />
                </Link>
                <Link to="/grader" className="arch-link-secondary">
                  <span>{isFr ? 'Estimer vos économies en $ CAD' : 'Estimate Your CAD Savings'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#E2E8F0] min-h-[260px]">
              <img
                src={opsFloorImg}
                alt={
                  isFr
                    ? 'Coordinatrice des opérations en Atlantique vérifiant des devis et horaires'
                    : 'Atlantic Canadian operations coordinator reviewing schedules and quotes'
                }
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Before / After Simulator */}
      <section className="border-b border-[#CBD5E1] bg-[#FFFFFF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1]">
            <div className="px-6 sm:px-10 py-6 border-b border-[#CBD5E1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                  {isFr ? 'DÉCOMPOSITION TEMPS & MARGE' : 'UNIT ECONOMICS BREAKDOWN'}
                </div>
                <h2 className="mt-1 text-2xl font-bold tracking-tight">
                  {isFr ? 'Quatre leviers opérationnels en production sous 14 jours' : 'Four operating levers deployed inside 14 days'}
                </h2>
              </div>
              <div className="font-mono-tech text-xs text-[#0F766E]">
                {isFr ? 'AUCUN CHANGEMENT DE LOGICIEL' : 'ZERO ERP MIGRATION'}
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#CBD5E1] divide-x divide-[#CBD5E1]">
              {BUSINESS_WORKFLOWS.map((wf) => {
                const selected = wf.id === activeId;
                return (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => setActiveId(wf.id)}
                    className={`p-5 text-left transition-colors cursor-pointer ${
                      selected ? 'bg-[#0B192C] text-[#F8F7F4]' : 'bg-[#FFFFFF] text-[#0B192C] hover:bg-[#F8F7F4]'
                    }`}
                  >
                    <div className={`font-mono-tech text-xs ${selected ? 'text-[#93C5FD]' : 'text-[#64748B]'}`}>
                      {wf.num}
                    </div>
                    <div className="mt-1 text-sm font-bold leading-snug">
                      {isFr ? wf.titleFr : wf.titleEn}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-10 bg-[#F8F7F4]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-4">
                  <div className="font-mono-tech text-xs text-[#1D4ED8] font-semibold">
                    {activeWf.num} · {isFr ? activeWf.afterTimeFr : activeWf.afterTimeEn}
                  </div>
                  <h3 className="text-2xl font-bold text-[#0B192C]">
                    {isFr ? activeWf.titleFr : activeWf.titleEn}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {isFr ? activeWf.summaryFr : activeWf.summaryEn}
                  </p>
                  <div className="p-4 border border-[#CBD5E1] bg-[#FFFFFF] flex items-start gap-2.5 text-xs text-[#0B192C]">
                    <ShieldCheck size={16} className="text-[#0F766E] shrink-0 mt-0.5" />
                    <span>{isFr ? activeWf.approvalGateFr : activeWf.approvalGateEn}</span>
                  </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border border-[#CBD5E1] bg-[#FFFFFF]">
                  <div className="p-6 border-b sm:border-b-0 sm:border-r border-[#CBD5E1]">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#64748B]">
                      {isFr ? 'ÉTAT ACTUEL · COÛT MANUEL' : 'BASELINE · MANUAL COST'}
                    </div>
                    <div className="mt-1 text-base font-bold text-[#0B192C]">
                      {isFr ? activeWf.beforeTimeFr : activeWf.beforeTimeEn}
                    </div>
                    <ul className="mt-5 space-y-3 text-sm text-[#475569]">
                      {(isFr ? activeWf.beforeStepsFr : activeWf.beforeStepsEn).map((s, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-mono-tech text-[#94A3B8]">0{idx + 1}</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#1D4ED8] font-semibold">
                      {isFr ? 'MODÈLE CIBLE · SOUS 14 JOURS' : 'TARGET STATE · DAY 14'}
                    </div>
                    <div className="mt-1 text-base font-bold text-[#0F766E]">
                      {isFr ? activeWf.afterTimeFr : activeWf.afterTimeEn}
                    </div>
                    <ul className="mt-5 space-y-3 text-sm text-[#0B192C]">
                      {(isFr ? activeWf.afterStepsFr : activeWf.afterStepsEn).map((s, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check size={15} className="text-[#0F766E] shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connector Matrix */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1]">
            <div className="p-6 sm:p-10 border-b border-[#CBD5E1]">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                {isFr ? 'INTÉGRATIONS DIRECTES' : 'DIRECT SYSTEM INTEGRATIONS'}
              </div>
              <h2 className="mt-1 text-2xl font-bold">
                {isFr ? 'Zéro migration forcée. Connexion directe à vos logiciels de gestion.' : 'No software replacement. Direct API integration across your ledger and field stack.'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 border-b border-[#CBD5E1] bg-[#FFFFFF]">
              {STACK_CONNECTORS.map((item, idx) => (
                <div
                  key={item.name}
                  className={`p-6 border-[#CBD5E1] ${
                    idx % 3 !== 2 ? 'lg:border-r' : ''
                  } ${idx < 3 ? 'lg:border-b' : ''} ${idx % 2 === 0 ? 'sm:border-r lg:border-r' : ''} sm:border-b lg:border-b-0`}
                >
                  <div className="text-base font-bold text-[#0B192C]">{item.name}</div>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569]">
                    {isFr ? item.scopeFr : item.scopeEn}
                  </p>
                </div>
              ))}
            </div>

            {/* Verified Regional Outcomes */}
            <div className="p-6 sm:p-10 bg-[#F8F7F4]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                    {isFr ? 'RÉSULTATS EN ATLANTIQUE' : 'PROVEN ACROSS THE MARITIMES'}
                  </div>
                  <h2 className="mt-1 text-2xl font-bold">
                    {isFr ? 'Capacité libérée et gains de productivité vérifiés' : 'Measured coordinator capacity and margin protection'}
                  </h2>
                </div>
                <Link to="/roadmap" className="arch-btn-primary">
                  <span>{isFr ? 'Demander votre feuille de route 48 h' : 'Request Your 48-Hr Roadmap'}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border border-[#CBD5E1] bg-[#FFFFFF] divide-y md:divide-y-0 md:divide-x divide-[#CBD5E1]">
                {regionalCases.slice(0, 2).map((cs) => (
                  <div key={cs.id} className="p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="font-mono-tech text-[11px] text-[#1D4ED8] uppercase tracking-wider">
                        {cs.location} · {cs.industry}
                      </div>
                      <h3 className="mt-2 text-lg font-bold text-[#0B192C]">{cs.client}</h3>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">{cs.testimonial.quote}</p>
                    </div>
                    <div className="pt-4 border-t border-[#E2E8F0] grid grid-cols-3 gap-3">
                      {cs.results.map((r, i) => (
                        <div key={i}>
                          <div className="font-mono-tech text-base font-bold text-[#0B192C]">{r.metric}</div>
                          <div className="text-[11px] text-[#64748B] leading-tight">{r.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
