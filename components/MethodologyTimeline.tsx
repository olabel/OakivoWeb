import React, { useState } from 'react';
import {
  Compass,
  Server,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Users,
  FileCheck2,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface RoadmapStage {
  id: string;
  step: string;
  durationEn: string;
  durationFr: string;
  titleEn: string;
  titleFr: string;
  shortLabelEn: string;
  shortLabelFr: string;
  summaryEn: string;
  summaryFr: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  deliverablesEn: string[];
  deliverablesFr: string[];
  clientRoleEn: string;
  clientRoleFr: string;
  exitGateEn: string;
  exitGateFr: string;
}

const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'discovery',
    step: '01',
    durationEn: 'Days 1–3',
    durationFr: 'Jours 1–3',
    shortLabelEn: 'Workflow Mapping',
    shortLabelFr: 'Cartographie des Flux',
    titleEn: 'Workflow & Software Mapping',
    titleFr: 'Cartographie des Devis, Commandes & Logiciels',
    summaryEn:
      'We trace how quotes, purchase orders, and bills currently move between email, PDFs, spreadsheets, and accounting—and pick the biggest 10-hour weekly time sink to fix first.',
    summaryFr:
      'Nous observons comment circulent vos soumissions, bons de commande et factures entre courriels, PDF et comptabilité—et ciblons la tâche la plus chronophage à automatiser en premier.',
    icon: Compass,
    deliverablesEn: [
      'Step-by-step map of how requests, quotes, POs, and invoices flow today',
      'Fixed-price pilot scope and clear weekly hours-saved target',
      'Direct connection plan for QuickBooks, Xero, Odoo, Jobber, or spreadsheets',
      'Canadian data privacy checklist (PIPEDA, Quebec Law 25, and Montreal hosting)'
    ],
    deliverablesFr: [
      'Schéma clair de vos flux actuels entre demandes clients, devis et factures',
      'Portée à prix fixe et objectif précis d’heures libérées par semaine',
      'Plan de connexion directe à QuickBooks, Xero, Odoo, Jobber ou Excel',
      'Vérification LPRPDE / Loi 25 et hébergement strict au Canada'
    ],
    clientRoleEn: 'One 30-minute walkthrough with your office manager or estimator plus 5 sample quotes or POs.',
    clientRoleFr: 'Une revue de 30 minutes avec votre responsable administratif plus 5 exemples de devis ou bons de commande.',
    exitGateEn: 'Signed 1-page workflow map and fixed 14-day rollout schedule approved by your team.',
    exitGateFr: 'Validation du plan d’une page et du calendrier de livraison de 14 jours.'
  },
  {
    id: 'build',
    step: '02',
    durationEn: 'Days 4–9',
    durationFr: 'Jours 4–9',
    shortLabelEn: 'Sandbox Build',
    shortLabelFr: 'Montage Bac à Sable',
    titleEn: 'Isolated Sandbox Build Connected to Your Price Sheet',
    titleFr: 'Montage en Environnement Test Connecté à Vos Tarifs',
    summaryEn:
      'We connect incoming emails and PDFs to your catalog and accounting copy inside an isolated Canadian sandbox—never touching live customer invoices while building.',
    summaryFr:
      'Nous relions vos courriels et PDF à votre liste de prix et à une copie sécurisée de votre comptabilité au Canada—sans jamais toucher vos dossiers réels pendant les tests.',
    icon: Server,
    deliverablesEn: [
      'Automated reader for customer RFQs, PDF purchase orders, and vendor bills',
      'Price sheet and tax rules lookup matching how your estimators quote',
      'Clean 1-click mobile & desktop approval screen before anything posts or sends',
      'Hosted strictly in Montreal (AWS ca-central-1) with encrypted backups'
    ],
    deliverablesFr: [
      'Lecture automatique des demandes de prix, bons de commande et factures PDF',
      'Calcul automatique basé sur vos tarifs, rabais et taxes applicables',
      'Écran de validation en 1 clic sur mobile ou ordinateur avant tout envoi',
      'Hébergement exclusif à Montréal (AWS ca-central-1) avec sauvegardes chiffrées'
    ],
    clientRoleEn: 'One 15-minute check-in on Day 7 to review live test quote drafts built from your real templates.',
    clientRoleFr: 'Un point rapide de 15 minutes au jour 7 pour valider les premiers brouillons de devis.',
    exitGateEn: 'End-to-end quote and invoice test runs match your manual formatting and pricing.',
    exitGateFr: 'Les tests complets correspondent exactement à vos prix et à votre présentation.'
  },
  {
    id: 'verification',
    step: '03',
    durationEn: 'Days 10–13',
    durationFr: 'Jours 10–13',
    shortLabelEn: 'Parallel Check',
    shortLabelFr: 'Double Vérification',
    titleEn: 'Side-by-Side Number Verification & Team Walkthrough',
    titleFr: 'Vérification Parallèle des Chiffres & Prise en Main',
    summaryEn:
      'Your team reviews drafted quotes, POs, and ledger entries alongside existing records to verify every penny matches before flipping the live switch.',
    summaryFr:
      'Votre équipe compare les devis et factures préparés avec vos dossiers habituels pour confirmer une exactitude au cent près avant le lancement.',
    icon: ShieldCheck,
    deliverablesEn: [
      'Side-by-side parallel run proving zero tax, quantity, or subtotal variance',
      'Permission verification so only authorized managers can tap Approve',
      'Complete timestamped audit log of every draft and human sign-off',
      '30-minute practical training guide in English and French for office staff'
    ],
    deliverablesFr: [
      'Test parallèle confirmant zéro écart de taxe, quantité ou sous-total comptable',
      'Contrôle des permissions pour que seuls vos responsables puissent approuver',
      'Journal d’audit complet horodaté de chaque validation humaine en 1 clic',
      'Formation pratique de 30 minutes et guide simple en français et en anglais'
    ],
    clientRoleEn: 'Finance or operations lead confirms parallel totals match; staff spend 30 minutes practicing 1-click approvals.',
    clientRoleFr: 'La direction valide la concordance comptable; l’équipe teste la validation en 1 clic pendant 30 minutes.',
    exitGateEn: 'Zero variance across parallel test invoices and confident staff sign-off.',
    exitGateFr: 'Zéro écart comptable et prise en main confirmée par votre équipe.'
  },
  {
    id: 'cutover',
    step: '04',
    durationEn: 'Day 14 & Ongoing',
    durationFr: 'Jour 14 & Suivi',
    shortLabelEn: 'Go-Live & Support',
    shortLabelFr: 'Lancement & Soutien',
    titleEn: 'Smooth Cutover & Direct Bilingual Partner Support',
    titleFr: 'Mise en Ligne Sans Coupure & Soutien Bilingue Direct',
    summaryEn:
      'We connect the verified workflow to your live QuickBooks, Xero, Odoo, or Jobber account with instant rollback protection—backed by our 30-day pilot guarantee.',
    summaryFr:
      'Nous activons le flux vérifié sur votre logiciel réel (QuickBooks, Xero, Odoo ou Jobber) avec retour arrière immédiat possible et garantie pilote de 30 jours.',
    icon: Rocket,
    deliverablesEn: [
      'Zero-downtime live activation with instant off-switch fallback safety',
      '30-day pilot guarantee: we tune free until you save 10+ hours/week',
      'Weekly check-ins during Month 1 to catch edge-case vendor PDF formats',
      'Direct phone and email support in Atlantic Standard Time (EN/FR)'
    ],
    deliverablesFr: [
      'Activation en production sans arrêt d’activité et interrupteur de repli instantané',
      'Garantie pilote de 30 jours : ajustements sans frais jusqu’à 10+ h économisées/sem.',
      'Suivis hebdomadaires le premier mois pour adapter tout nouveau format PDF',
      'Soutien direct par téléphone et courriel à l’heure de l’Atlantique (FR/EN)'
    ],
    clientRoleEn: 'Final go-live approval; your office immediately cuts manual quoting and bill entry.',
    clientRoleFr: 'Feu vert final; votre bureau réduit dès le lendemain la saisie manuelle des devis et factures.',
    exitGateEn: 'Measured 10–15 hours weekly saved and smooth daily operations.',
    exitGateFr: 'Gain mesuré de 10 à 15 heures par semaine et fonctionnement fluide.'
  }
];

interface MethodologyTimelineProps {
  onSelectStage?: (stageTitle: string) => void;
}

export const MethodologyTimeline: React.FC<MethodologyTimelineProps> = ({ onSelectStage }) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStage = ROADMAP_STAGES[activeIndex];
  const ActiveIcon = activeStage.icon;
  const progressFraction = (activeIndex + 1) / ROADMAP_STAGES.length;

  const handleRequestStageAudit = () => {
    const stageTitle = isFr ? activeStage.titleFr : activeStage.titleEn;
    if (onSelectStage) {
      onSelectStage(stageTitle);
      return;
    }
    window.dispatchEvent(
      new CustomEvent('open-lead-drawer', {
        detail: {
          focus: 'Quote-to-Billing Workflow Automation',
          topic: isFr
            ? `Méthodologie — Étape ${activeStage.step} : ${stageTitle}`
            : `Methodology — Stage ${activeStage.step}: ${stageTitle}`
        }
      })
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="roadmap"
        aria-label={isFr ? 'Feuille de route en 4 étapes' : '4-Stage Digital Transformation Roadmap'}
        className="py-20 md:py-28 px-6 bg-[#000000] border-b border-[#1e2d27]/70 text-[#f7faf9]"
      >
        <div className="container mx-auto max-w-6xl space-y-12">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="nova-eyebrow text-[#23c694]">
                {isFr ? 'FEUILLE DE ROUTE EN 4 ÉTAPES' : '4-STAGE DELIVERY ROADMAP'}
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white tracking-[-0.03em] leading-tight">
                {isFr
                  ? 'Chaque étape est visible avant même de signer.'
                  : 'Transparent delivery from first blueprint to go-live.'}
              </h2>
              <p className="text-[#a8b0ad] text-sm md:text-base font-light leading-relaxed">
                {isFr
                  ? 'Sélectionnez une étape ci-dessous pour voir les livrables exacts, le temps demandé à votre équipe et les critères de passage à l’étape suivante.'
                  : 'Select any stage below to inspect exact deliverables, the time required from your team, and the verification gate required to move forward.'}
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-[#a8b0ad] shrink-0">
              <span>{isFr ? 'Premier flux :' : 'First Workflow:'}</span>
              <span className="text-[#23c694] font-semibold tabular-nums">
                {isFr ? '14 Jours' : '14 Days'}
              </span>
              <span className="text-[#1e2d27]" aria-hidden="true">/</span>
              <span>{isFr ? 'Garantie 30 Jours' : '30-Day Guarantee'}</span>
            </div>
          </div>

          {/* Interactive Connected 4-Stage Rail */}
          <div className="space-y-4">
            {/* Progress Track (compositor scaleX animation) */}
            <div className="hidden md:block relative h-1 bg-[#0a120f] rounded-full overflow-hidden border border-[#1e2d27]/80">
              <motion.div
                className="h-full bg-[#23c694] origin-left"
                initial={false}
                animate={{ scaleX: progressFraction }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div
              role="tablist"
              aria-label={isFr ? 'Étapes de livraison' : 'Delivery stages'}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
            >
              {ROADMAP_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;

                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`roadmap-panel-${stage.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative p-5 rounded-2xl border text-left transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#23c694] ${
                      isActive
                        ? 'bg-[#070a09] border-[#23c694]/70 text-white'
                        : isCompleted
                        ? 'bg-[#050807] border-[#1e2d27] text-[#dce3e0] hover:border-[#23c694]/40'
                        : 'bg-[#030504] border-[#1e2d27]/70 text-[#8f9995] hover:border-[#23c694]/40 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`text-xs font-mono font-semibold tabular-nums ${
                          isActive || isCompleted ? 'text-[#23c694]' : 'text-[#6c7571]'
                        }`}
                      >
                        {stage.step} · {isFr ? stage.durationFr : stage.durationEn}
                      </span>
                      <Icon
                        size={16}
                        className={isActive || isCompleted ? 'text-[#23c694]' : 'text-[#6c7571]'}
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="text-sm font-display font-medium leading-snug">
                        {isFr ? stage.shortLabelFr : stage.shortLabelEn}
                      </div>
                    </div>

                    {isActive && (
                      <motion.div
                        layoutId="methodology-active-bar"
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#23c694] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Stage Inspector Card */}
          <div className="rounded-3xl bg-[#070a09] border border-[#1e2d27] p-6 sm:p-10 md:p-12 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                id={`roadmap-panel-${activeStage.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                {/* Stage Top Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#1e2d27]">
                  <div className="flex items-start gap-4 max-w-2xl">
                    <div className="w-12 h-12 rounded-2xl bg-[#0f5e4a]/25 border border-[#23c694]/35 flex items-center justify-center text-[#23c694] shrink-0">
                      <ActiveIcon size={22} />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#23c694]">
                        <span>
                          {isFr ? `ÉTAPE ${activeStage.step}` : `STAGE ${activeStage.step}`}
                        </span>
                        <span className="text-[#36423d]" aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1.5 text-[#a8b0ad]">
                          <Clock size={12} />
                          {isFr ? activeStage.durationFr : activeStage.durationEn}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight">
                        {isFr ? activeStage.titleFr : activeStage.titleEn}
                      </h3>
                      <p className="text-sm text-[#a8b0ad] font-light leading-relaxed pt-1">
                        {isFr ? activeStage.summaryFr : activeStage.summaryEn}
                      </p>
                    </div>
                  </div>

                  {/* Stepper Controls */}
                  <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))}
                      disabled={activeIndex === 0}
                      aria-label={isFr ? 'Étape précédente' : 'Previous stage'}
                      className="px-3.5 py-2.5 rounded-xl bg-[#000000] border border-[#1e2d27] text-[#dce3e0] hover:border-[#23c694]/50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-mono whitespace-nowrap"
                    >
                      <ChevronLeft size={14} />
                      <span>{isFr ? 'Précédent' : 'Previous'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(Math.min(ROADMAP_STAGES.length - 1, activeIndex + 1))}
                      disabled={activeIndex === ROADMAP_STAGES.length - 1}
                      aria-label={isFr ? 'Étape suivante' : 'Next stage'}
                      className="px-3.5 py-2.5 rounded-xl bg-[#000000] border border-[#1e2d27] text-[#dce3e0] hover:border-[#23c694]/50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-mono whitespace-nowrap"
                    >
                      <span>{isFr ? 'Suivant' : 'Next'}</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>

                {/* Stage Details Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Tangible Deliverables */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#23c694] font-semibold">
                      {isFr ? 'Livrables Concrets' : 'Tangible Deliverables'}
                    </div>
                    <ul className="space-y-3">
                      {(isFr ? activeStage.deliverablesFr : activeStage.deliverablesEn).map((item, i) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.22 }}
                          className="flex items-start gap-3 p-4 rounded-xl bg-[#030504] border border-[#1e2d27]/80 text-sm text-[#dce3e0] font-light leading-relaxed"
                        >
                          <CheckCircle2 size={16} className="text-[#23c694] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Client Involvement & Verification Gate */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                    <div className="space-y-5">
                      <div className="p-5 rounded-2xl bg-[#030504] border border-[#1e2d27] space-y-2">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#a8b0ad]">
                          <Users size={14} className="text-[#23c694]" />
                          <span>{isFr ? 'Ce Que Nous Demandons à Votre Équipe' : 'Client Input Needed'}</span>
                        </div>
                        <p className="text-sm text-[#dce3e0] font-light leading-relaxed">
                          {isFr ? activeStage.clientRoleFr : activeStage.clientRoleEn}
                        </p>
                      </div>

                      <div className="p-5 rounded-2xl bg-[#0f5e4a]/15 border border-[#23c694]/35 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#23c694]">
                          <FileCheck2 size={14} />
                          <span>{isFr ? 'Critère de Passage à l’Étape Suivante' : 'Stage Sign-Off Gate'}</span>
                        </div>
                        <p className="text-sm text-[#f7faf9] font-light leading-relaxed">
                          {isFr ? activeStage.exitGateFr : activeStage.exitGateEn}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleRequestStageAudit}
                      className="w-full nova-outline-btn justify-center py-3.5 px-6 cursor-pointer whitespace-nowrap"
                    >
                      <span>
                        {isFr
                          ? `Discuter de l’étape ${activeStage.step} avec un associé`
                          : `Walk Through Stage ${activeStage.step} with a Partner`}
                      </span>
                      <ArrowRight size={14} className="text-[#23c694]" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default MethodologyTimeline;
