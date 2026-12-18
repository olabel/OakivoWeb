import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ATLANTIC_SECTOR_PLAYBOOKS,
  BUSINESS_WORKFLOWS,
  type SectorPlaybook
} from '../content/atlanticPlaybook';
import SEO from '../components/SEO';
import waterfrontImg from '../src/assets/images/atlantic_coastal_engineering_1797446832121.jpg';

const HOME_FAQS = [
  {
    qEn: 'Is Oakivo a software product we have to buy and learn?',
    qFr: 'Oakivo est-il un logiciel supplémentaire à acheter et apprendre ?',
    aEn: 'No. Oakivo is a technical AI engineering and advisory firm. We design, connect, and secure AI capabilities directly inside the tools your company already runs—QuickBooks, Jobber, Odoo, Microsoft 365, and Google Workspace—to reduce cycle times and improve net profit.',
    aFr: 'Non. Oakivo est une firme technique d’ingénierie et de conseil en IA. Nous concevons et intégrons des capacités d’IA directement dans vos logiciels existants (QuickBooks, Jobber, Odoo, Microsoft 365, Google) pour réduire vos délais et accroître votre rentabilité.'
  },
  {
    qEn: 'How do you stop employees from pasting bids and pricing into free ChatGPT?',
    qFr: 'Comment empêchez-vous le copier-coller de devis et prix dans ChatGPT gratuit ?',
    aEn: 'Blocking AI tools creates workarounds on personal phones. Our engineers configure a private, client-owned AI environment inside Montreal servers—enforcing zero external training, automatic ID redaction, and your existing Microsoft 365 / Google permissions.',
    aFr: 'Interdire l’IA pousse les équipes à contourner sur leurs téléphones personnels. Nos ingénieurs déploient votre propre environnement IA privé au Canada (Montréal), sans entraînement externe, avec masquage des données sensibles et droits Microsoft 365 / Google.'
  },
  {
    qEn: 'Does this satisfy PIPEDA, Quebec Law 25, and prime-contractor security audits?',
    qFr: 'Votre architecture satisfait-elle la LPRPDE, la Loi 25 et les audits de grands donneurs d’ordres ?',
    aEn: 'Yes. We engineer every deployment strictly inside Montreal cloud boundaries (AWS ca-central-1) with AES-256 encryption and timestamped human approval logs—producing audit-ready evidence for healthcare, public-sector, defence, and enterprise procurement questionnaires.',
    aFr: 'Oui. Chaque architecture est bâtie exclusivement à Montréal (AWS ca-central-1) avec chiffrement AES-256 et journaux de validation humaine horodatés prêts pour les questionnaires de sécurité clients, LPRPDE et Loi 25.'
  },
  {
    qEn: 'What does your engineering team deliver in the 48-hour roadmap?',
    qFr: 'Que livre votre équipe technique dans la feuille de route de 48 heures ?',
    aEn: 'Within two business days, our Dieppe technical leads map your highest-cost manual bottlenecks, assess contract data exposure, model exact CAD bottom-line payback, and present a fixed-fee 14-day implementation plan.',
    aFr: 'En deux jours ouvrables, nos ingénieurs principaux à Dieppe identifient vos goulots manuels les plus coûteux, évaluent l’exposition de vos données, chiffrent l’impact en $ CAD et livrent un plan d’implantation à budget fixe sur 14 jours.'
  }
];

const Home: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [selectedSectorId, setSelectedSectorId] = useState<SectorPlaybook['id']>('seafood');
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>('quote-prep');

  const activeSector =
    ATLANTIC_SECTOR_PLAYBOOKS.find((s) => s.id === selectedSectorId) || ATLANTIC_SECTOR_PLAYBOOKS[0];
  const activeWorkflow =
    BUSINESS_WORKFLOWS.find((w) => w.id === selectedWorkflowId) || BUSINESS_WORKFLOWS[0];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: isFr ? item.qFr : item.qEn,
      acceptedAnswer: {
        '@type': 'Answer',
        text: isFr ? item.aFr : item.aEn
      }
    }))
  };

  return (
    <div className="bg-[#F8F7F4] text-[#0B192C]">
      <SEO
        title={
          isFr
            ? 'Automatisation IA & Sécurité — Canada Atlantique | Oakivo'
            : 'AI & Security Consulting Atlantic Canada | Oakivo'
        }
        description={
          isFr
            ? 'Firme d’ingénierie IA et sécurité au Canada atlantique. Nous intégrons l’IA à QuickBooks et M365 pour réduire les délais et protéger vos données.'
            : 'Atlantic Canada AI & security engineering firm. We integrate AI into QuickBooks, Jobber & M365 to cut quoting time to 2 min and keep data in Canada.'
        }
        keywords="AI consulting Atlantic Canada, business AI Moncton Halifax, Canadian data residency AI, QuickBooks AI integration, Law 25 PIPEDA compliance"
        canonical="/"
        schema={faqSchema}
      />

      {/* BAND 1: EDITORIAL BROADSHEET HERO */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#CBD5E1]">
            {/* Left 8 Columns: Outcome-First Headline + Client Proof */}
            <div className="lg:col-span-8 p-6 sm:p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-[#CBD5E1] flex flex-col justify-between">
              <div>
                <p className="font-mono-tech text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#475569] mb-6">
                  ATLANTIC CANADA AI &amp; SECURITY ENGINEERING FIRM · DIEPPE · MONCTON · HALIFAX · SAINT JOHN · CHARLOTTETOWN · ST. JOHN&apos;S
                </p>

                <h1 className="text-[clamp(2.3rem,4.3vw,4rem)] font-bold tracking-[-0.035em] leading-[1.05] text-[#0B192C] max-w-3xl">
                  {isFr ? (
                    <>
                      IA &amp; Sécurité au Canada Atlantique.{' '}
                      <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">
                        Soumissionnez en 2 min. Libérez 15 h/sem.
                      </span>
                    </>
                  ) : (
                    <>
                      AI &amp; Security for Atlantic Businesses.{' '}
                      <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">
                        Quote in 2 Min. Save 15 Hrs Weekly.
                      </span>
                    </>
                  )}
                </h1>

                <p className="mt-6 text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                  {isFr
                    ? 'Oakivo n’est pas un logiciel supplémentaire. Nos ingénieurs intègrent des capacités d’IA éprouvées dans QuickBooks, Jobber et Microsoft 365 pour accélérer vos soumissions, bloquer les écarts de facturation et garder vos données en sécurité au Canada.'
                    : 'Oakivo is not another software subscription. Our engineers build, integrate, and govern custom AI capabilities directly inside QuickBooks, Jobber, and Microsoft 365—helping Atlantic businesses reduce manual cycle times, protect margins, and grow bottom-line profit safely.'}
                </p>
              </div>

              {/* Active Sector Outcome Proof Strip */}
              <div className="mt-10 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-4">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#64748B]">
                    {isFr ? activeSector.cityFr : activeSector.cityEn}
                  </div>
                  <div className="mt-1 text-3xl font-bold tracking-tight font-mono-tech text-[#0B192C]">
                    {activeSector.metricValue}
                  </div>
                  <div className="text-xs font-medium text-[#475569]">
                    {isFr ? activeSector.metricLabelFr : activeSector.metricLabelEn}
                  </div>
                </div>
                <div className="sm:col-span-8 space-y-2">
                  <p className="text-sm text-[#0B192C] leading-relaxed font-medium">
                    &ldquo;{isFr ? activeSector.proofQuoteFr : activeSector.proofQuoteEn}&rdquo;
                  </p>
                  <div className="font-mono-tech text-[11px] text-[#64748B] flex flex-wrap items-center gap-3">
                    <span>{activeSector.proofAttribution}</span>
                    <span>·</span>
                    <span className="text-[#0F766E] font-semibold">{activeSector.residencyTag}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 Columns: Interactive Atlantic Sector Results Index */}
            <div className="lg:col-span-4 bg-[#FFFFFF] flex flex-col justify-between">
              <div>
                <div className="px-6 py-4 border-b border-[#CBD5E1] flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B192C]">
                    {isFr ? 'INDICE SECTORIEL ATLANTIQUE' : 'ATLANTIC OPERATING BENCHMARKS'}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#64748B]">CANADA</span>
                </div>

                <div className="divide-y divide-[#CBD5E1]">
                  {ATLANTIC_SECTOR_PLAYBOOKS.map((sector) => {
                    const isSelected = sector.id === selectedSectorId;
                    return (
                      <button
                        key={sector.id}
                        type="button"
                        onClick={() => setSelectedSectorId(sector.id)}
                        className={`w-full text-left px-6 py-4 transition-colors cursor-pointer grid grid-cols-12 gap-2 items-center ${
                          isSelected
                            ? 'bg-[#0B192C] text-[#F8F7F4]'
                            : 'bg-[#FFFFFF] text-[#0B192C] hover:bg-[#F8F7F4]'
                        }`}
                      >
                        <div className="col-span-6 text-sm font-semibold">
                          {isFr ? sector.labelFr : sector.labelEn}
                        </div>
                        <div
                          className={`col-span-3 font-mono-tech text-xs text-right ${
                            isSelected ? 'text-[#93C5FD]' : 'text-[#0B192C]'
                          }`}
                        >
                          {sector.metricValue}
                        </div>
                        <div
                          className={`col-span-3 font-mono-tech text-[11px] text-right truncate ${
                            isSelected ? 'text-[#CBD5E1]' : 'text-[#64748B]'
                          }`}
                        >
                          {sector.residencyTag}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 border-t border-[#CBD5E1] bg-[#F8F7F4] space-y-3">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#1D4ED8] font-semibold">
                  {isFr ? 'IMPACT OPÉRATIONNEL MESURÉ' : 'MEASURED OPERATING IMPACT'}
                </div>
                <p className="text-xs sm:text-sm text-[#0B192C] leading-relaxed">
                  {isFr ? activeSector.workflowFr : activeSector.workflowEn}
                </p>
                <div className="pt-2 border-t border-[#E2E8F0] flex items-start gap-2 text-xs text-[#0F766E] font-medium">
                  <ShieldCheck size={14} className="shrink-0 mt-0.5" />
                  <span>{isFr ? activeSector.guardrailFr : activeSector.guardrailEn}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: WATERFRONT ENGINEERING + DEEP NAVY ROADMAP MONOLITH */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#CBD5E1]">
            <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#CBD5E1] bg-[#E2E8F0] relative overflow-hidden min-h-[280px] sm:min-h-[380px]">
              <img
                src={waterfrontImg}
                alt={
                  isFr
                    ? 'Installation d’ingénierie et logistique côtière au Canada atlantique'
                    : 'Atlantic Canadian coastal engineering and distribution facility'
                }
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-5 bg-[#0B192C] text-[#F8F7F4] p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#93C5FD]">
                  {isFr ? 'AUDIT & PLAN D’ACTION SOUS 48 H' : '48-HOUR OPERATING DIAGNOSTIC'}
                </div>

                <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-tight">
                  {isFr
                    ? 'Chiffrez vos pertes de marge, retards de devis et risques de fuite en 48 heures.'
                    : 'Quantify quote delays, margin leakage, and contract exposure inside 48 hours.'}
                </h2>

                <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
                  <div className="py-3.5 flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[#93C5FD]">01</span>
                    <div>
                      <div className="text-sm font-semibold">
                        {isFr ? 'Audit temps-mouvements & exposition IA' : 'Time-Motion Audit & Leak Map'}
                      </div>
                      <div className="text-xs text-[#CBD5E1] mt-0.5">
                        {isFr
                          ? 'Mesure des heures perdues en ressaisie et des risques liés aux comptes IA publics.'
                          : 'Locate quote delays, unflagged PO variances, and unmonitored ChatGPT use.'}
                      </div>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[#93C5FD]">02</span>
                    <div>
                      <div className="text-sm font-semibold">
                        {isFr ? 'Architecture de résidence canadienne' : 'Canadian Data Custody Specification'}
                      </div>
                      <div className="text-xs text-[#CBD5E1] mt-0.5">
                        {isFr
                          ? 'Hébergement à Montréal et gouvernance 1 clic conformes LPRPDE, Loi 25 et SOC 2.'
                          : 'Montreal data isolation and 1-click authorization logs satisfying PIPEDA, Law 25, and SOC 2.'}
                      </div>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[#93C5FD]">03</span>
                    <div>
                      <div className="text-sm font-semibold">
                        {isFr ? 'Dossier financier $ CAD & pilote de 14 jours' : 'Fixed-Fee CAD Case & 14-Day Build'}
                      </div>
                      <div className="text-xs text-[#CBD5E1] mt-0.5">
                        {isFr
                          ? 'Calcul du retour sur investissement en $ CAD et budget ferme avant engagement.'
                          : 'Ranked payroll recovery in CAD and a fixed-price two-week initial deployment.'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link to="/roadmap" className="arch-btn-light">
                  <span>{isFr ? 'Demander ma feuille de route' : 'Request 48-Hr Roadmap'}</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/grader"
                  className="text-sm font-semibold text-[#F8F7F4] border-b border-white/50 hover:border-white pb-0.5 transition-colors"
                >
                  {isFr ? 'Calculer votre score' : 'Run Security Grader'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: THREE BUSINESS OUTCOMES */}
      <section className="border-b border-[#CBD5E1] bg-[#FFFFFF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 border-x border-[#CBD5E1] divide-y md:divide-y-0 md:divide-x divide-[#CBD5E1]">
            <div className="p-6 sm:p-8">
              <div className="font-mono-tech text-xs text-[#64748B] mb-3">01 · {isFr ? 'TAUX DE CONCLUSION' : 'BID VELOCITY'}</div>
              <h3 className="text-xl font-bold tracking-tight text-[#0B192C]">
                {isFr ? 'Capturer la prime du premier soumissionnaire' : 'Capture the first-to-quote win-rate advantage'}
              </h3>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                {isFr
                  ? 'Le premier fournisseur à remettre un devis juste remporte 35 à 50 % des marchés B2B urgents. Assemblez prix, marges et TVH en deux minutes sous validation humaine.'
                  : 'First qualified responders capture 35–50% of time-sensitive B2B awards. Convert emailed tender specs into margin-checked QuickBooks or Jobber bids inside two minutes.'}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <div className="font-mono-tech text-xs text-[#64748B] mb-3">02 · {isFr ? 'PROTECTION DES MARGES & CONTRATS' : 'CONTRACT & MARGIN DEFENSE'}</div>
              <h3 className="text-xl font-bold tracking-tight text-[#0B192C]">
                {isFr ? 'Éliminer les fuites vers les IA publiques' : 'Eliminate bid leakage and qualify for prime tenders'}
              </h3>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                {isFr
                  ? 'Interdire ChatGPT pousse les équipes à contourner les règles. Nos ingénieurs déploient un espace canadien privé sous vos droits d’accès, conforme aux questionnaires Loi 25 et SOC 2.'
                  : 'Staff copy-pasting quotes into consumer AI compromises gross margin and prime-contractor confidentiality. Our team configures private, client-owned Montreal infrastructure with auditable logs.'}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <div className="font-mono-tech text-xs text-[#64748B] mb-3">03 · {isFr ? 'CONTRÔLE DES COÛTS UNITAIRES' : 'UNIT ECONOMICS FIRST'}</div>
              <h3 className="text-xl font-bold tracking-tight text-[#0B192C]">
                {isFr ? 'Bloquer la surfacturation avant tout décaissement' : 'Catch 1–3% invoice variance before cash leaves'}
              </h3>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                {isFr
                  ? 'Le rapprochement automatique à trois volets repère hausses non approuvées et manquants avant paiement tout en accélérant votre clôture mensuelle.'
                  : 'Three-way matching across purchase orders, receiving slips, and vendor bills flags creeping freight or unit-price surcharges before accounting posts disbursement.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: WORKFLOW BEFORE / AFTER PROOF */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1]">
            <div className="p-6 sm:p-10 border-b border-[#CBD5E1] flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                  {isFr ? 'BILAN TEMPS & TRÉSORERIE' : 'CYCLE-TIME & MARGIN COMPARISON'}
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0B192C]">
                  {isFr
                    ? 'Comparez votre coût opérationnel actuel et votre structure cible.'
                    : 'Compare manual operating drag today against 14-day deployment.'}
                </h2>
              </div>
              <Link to="/solutions" className="arch-link-secondary">
                <span>{isFr ? 'Voir les spécifications opérationnelles' : 'Examine operating specifications'}</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 divide-y divide-[#CBD5E1] border-b lg:border-b-0 lg:border-r border-[#CBD5E1] bg-[#FFFFFF]">
                {BUSINESS_WORKFLOWS.map((wf) => {
                  const active = wf.id === selectedWorkflowId;
                  return (
                    <button
                      key={wf.id}
                      type="button"
                      onClick={() => setSelectedWorkflowId(wf.id)}
                      className={`w-full text-left p-6 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                        active ? 'bg-[#0B192C] text-[#F8F7F4]' : 'hover:bg-[#F8F7F4] text-[#0B192C]'
                      }`}
                    >
                      <div>
                        <div className={`font-mono-tech text-xs mb-1 ${active ? 'text-[#93C5FD]' : 'text-[#64748B]'}`}>
                          {wf.num} · {isFr ? wf.afterTimeFr : wf.afterTimeEn}
                        </div>
                        <div className="text-base font-bold">{isFr ? wf.titleFr : wf.titleEn}</div>
                      </div>
                      <ArrowRight
                        size={16}
                        className={`shrink-0 mt-1 ${active ? 'text-[#93C5FD]' : 'text-[#94A3B8]'}`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 bg-[#F8F7F4] flex flex-col justify-between gap-8">
                <div>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    {isFr ? activeWorkflow.summaryFr : activeWorkflow.summaryEn}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 border border-[#CBD5E1] bg-[#FFFFFF]">
                    <div className="p-5 border-b sm:border-b-0 sm:border-r border-[#CBD5E1]">
                      <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#64748B]">
                        {isFr ? 'ÉTAT ACTUEL · FRICTION MANUELLE' : 'BASELINE · MANUAL COST'}
                      </div>
                      <div className="mt-1 text-sm font-bold text-[#0B192C]">
                        {isFr ? activeWorkflow.beforeTimeFr : activeWorkflow.beforeTimeEn}
                      </div>
                      <ul className="mt-4 space-y-2.5 text-xs text-[#475569]">
                        {(isFr ? activeWorkflow.beforeStepsFr : activeWorkflow.beforeStepsEn).map((step, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono-tech text-[#94A3B8]">—</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-5 bg-[#FFFFFF]">
                      <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#1D4ED8] font-semibold">
                        {isFr ? 'MODÈLE CIBLE · SOUS CONTRÔLE' : 'TARGET STATE · 1-CLICK SIGN-OFF'}
                      </div>
                      <div className="mt-1 text-sm font-bold text-[#0F766E]">
                        {isFr ? activeWorkflow.afterTimeFr : activeWorkflow.afterTimeEn}
                      </div>
                      <ul className="mt-4 space-y-2.5 text-xs text-[#0B192C]">
                        {(isFr ? activeWorkflow.afterStepsFr : activeWorkflow.afterStepsEn).map((step, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check size={13} className="text-[#0F766E] shrink-0 mt-0.5" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#CBD5E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#0B192C]">
                    <ShieldCheck size={15} className="text-[#1D4ED8] shrink-0" />
                    <span>{isFr ? activeWorkflow.approvalGateFr : activeWorkflow.approvalGateEn}</span>
                  </div>
                  <div className="font-mono-tech text-[11px] text-[#64748B]">
                    {activeWorkflow.tools.join(' · ')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 5: EXECUTIVE DUE DILIGENCE FAQ */}
      <section className="border-b border-[#CBD5E1] bg-[#FFFFFF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1]">
            <div className="p-6 sm:p-10 border-b border-[#CBD5E1]">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                {isFr ? 'QUESTIONS DE DIRECTION' : 'EXECUTIVE DUE DILIGENCE'}
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0B192C]">
                {isFr ? 'Intégration, gouvernance et délais de déploiement' : 'Governance, accounting compatibility, and payback clarity'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border-[#CBD5E1]">
              {HOME_FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className={`p-6 sm:p-8 border-[#CBD5E1] ${
                    idx % 2 === 0 ? 'md:border-r' : ''
                  } ${idx < 2 ? 'md:border-b' : ''}`}
                >
                  <h3 className="text-base font-bold text-[#0B192C]">
                    {isFr ? faq.qFr : faq.qEn}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {isFr ? faq.aFr : faq.aEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 6: BENCHMARK & ATLANTIC AUTHORITY */}
      <section className="border-b border-[#CBD5E1] bg-[#FFFFFF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#CBD5E1]">
            <div className="lg:col-span-6 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#CBD5E1] flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                  {isFr ? 'DIAGNOSTIC EN 90 SECONDES' : '90-SECOND SELF-CHECK'}
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B192C]">
                  {isFr
                    ? 'Calculez le coût annuel de votre ressaisie en $ CAD et mesurez votre exposition.'
                    : 'Quantify manual admin cost in CAD and audit client contract exposure.'}
                </h2>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {isFr
                    ? 'Évaluez l’impact financier de la ressaisie hebdomadaire et vérifiez si vos pratiques actuelles protègent vos contrats sous LPRPDE et Loi 25.'
                    : 'Calculate exact weekly payroll currently absorbed by manual keying—and check whether Shadow AI habits jeopardize PIPEDA or Law 25 buyer audits.'}
                </p>
              </div>
              <div className="mt-6">
                <Link to="/grader" className="arch-link-secondary">
                  <span>{isFr ? 'Ouvrir l’évaluateur ROI & sécurité' : 'Open ROI & Security Grader'}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 bg-[#0B192C] text-[#F8F7F4] flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#93C5FD]">
                  {isFr ? 'NOUVEAU-BRUNSWICK · N.-É. · Î.-P.-É. · T.-N.-L.' : 'ATLANTIC CANADA HEADQUARTERS'}
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">
                  {isFr
                    ? 'Votre partenaire technique en Atlantique — du diagnostic à la mise en production.'
                    : 'Your Dieppe engineering partner—built to lift Atlantic productivity and net margins.'}
                </h2>
                <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed">
                  {isFr
                    ? 'Accès direct aux associés principaux en français et en anglais à Moncton, Halifax, Saint John, Fredericton, Charlottetown et St. John’s — sans intermédiaire ni décalage horaire.'
                    : 'Direct access to senior engineers in English and French across Moncton, Halifax, Saint John, Fredericton, Charlottetown, and St. John’s—same time zone, fixed-scope delivery.'}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link to="/roadmap" className="arch-btn-light">
                  <span>{isFr ? 'Demander ma feuille de route 48 h' : 'Request 48-Hr Roadmap'}</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/atlantic-canada"
                  className="text-sm font-semibold text-[#F8F7F4] border-b border-white/50 hover:border-white pb-0.5"
                >
                  {isFr ? 'Voir nos pôles atlantiques' : 'Explore Atlantic hubs'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
