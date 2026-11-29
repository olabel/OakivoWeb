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
    durationEn: 'Weeks 1–2',
    durationFr: 'Semaines 1–2',
    shortLabelEn: 'Discovery & Blueprint',
    shortLabelFr: 'Découverte & Plan',
    titleEn: 'Discovery & Systems Architecture Blueprint',
    titleFr: 'Découverte & Architecture des Systèmes',
    summaryEn:
      'We shadow key workflows, map data flows across existing software, and audit your cloud and security posture before writing production code.',
    summaryFr:
      'Nous observons vos opérations réelles, cartographions vos logiciels existants et évaluons votre posture infonuagique avant toute mise en production.',
    icon: Compass,
    deliverablesEn: [
      'Current-state workflow and bottleneck map across sales, ops, and finance',
      'Fixed-price implementation scope, milestones, and ROI timeline',
      'Cloud architecture blueprint pinned to Canadian regions (ca-central-1)',
      'SOC 2, PIPEDA, and Quebec Law 25 gap checklist'
    ],
    deliverablesFr: [
      'Cartographie des flux et des goulots entre ventes, opérations et finances',
      'Portée à prix fixe, jalons datés et estimation réaliste des gains',
      'Schéma d’architecture Cloud hébergé au Canada (ca-central-1)',
      'Liste des écarts de conformité SOC 2, LPRPDE et Loi 25'
    ],
    clientRoleEn: 'Two 45-minute working sessions with operations and IT leads; read-only access to sample records.',
    clientRoleFr: 'Deux ateliers de 45 minutes avec les responsables opérationnels et TI; accès en lecture seule aux flux types.',
    exitGateEn: 'Signed architecture blueprint and fixed milestone schedule approved by your leadership team.',
    exitGateFr: 'Validation formelle du schéma d’architecture et du calendrier de livraison par votre direction.'
  },
  {
    id: 'build',
    step: '02',
    durationEn: 'Weeks 3–6',
    durationFr: 'Semaines 3–6',
    shortLabelEn: 'Sandbox Build & IaC',
    shortLabelFr: 'Bac à Sable & IaC',
    titleEn: 'Sandbox Build & Infrastructure as Code',
    titleFr: 'Construction en Bac à Sable & Code d’Infrastructure',
    summaryEn:
      'Our senior engineers build every ERP workflow, API bridge, custom digital portal, and Terraform stack inside an isolated staging environment.',
    summaryFr:
      'Nos ingénieurs seniors assemblent chaque flux ERP, passerelle API, portail numérique sur mesure et pile Terraform dans un environnement isolé.',
    icon: Server,
    deliverablesEn: [
      'Declarative Terraform modules provisioned strictly in Canadian cloud zones',
      'Integrated ERP, billing, and quote-to-cash automation pipelines',
      'Custom digital experience staging URL for hands-on stakeholder testing',
      'Policy-as-Code CI/CD checks blocking exposed keys or misconfigurations'
    ],
    deliverablesFr: [
      'Modules Terraform déclaratifs déployés strictement dans les zones canadiennes',
      'Pipelines intégrés pour ERP, facturation et automatisation devis-encaissement',
      'Environnement de prévisualisation pour tester vos expériences numériques',
      'Contrôles automatisés CI/CD bloquant les clés exposées et dérives réseau'
    ],
    clientRoleEn: 'Weekly 20-minute sandbox demo reviews using real test invoices, quotes, and customer journeys.',
    clientRoleFr: 'Revue hebdomadaire de 20 minutes sur vos cas réels : devis, factures et parcours clients.',
    exitGateEn: 'All core workflows pass end-to-end staging tests with your team using real sample data.',
    exitGateFr: 'Tous les flux critiques réussissent les tests en bac à sable avec vos données représentatives.'
  },
  {
    id: 'verification',
    step: '03',
    durationEn: 'Weeks 7–10',
    durationFr: 'Semaines 7–10',
    shortLabelEn: 'Parallel Testing',
    shortLabelFr: 'Tests Parallèles',
    titleEn: 'Parallel Runs & Security Verification',
    titleFr: 'Exécution Parallèle & Vérification de Sécurité',
    summaryEn:
      'We run the new platform alongside legacy tools without interrupting daily operations, verifying every reconciliation and security boundary.',
    summaryFr:
      'Nous faisons tourner la nouvelle architecture en parallèle de vos anciens outils sans aucune coupure, en validant chaque chiffre et barrière de sécurité.',
    icon: ShieldCheck,
    deliverablesEn: [
      'Non-disruptive parallel data runs verifying accounting and inventory totals',
      'Load testing, failover drills, and Zero-Trust IAM access verification',
      'Cryptographic audit log capture and encrypted backup restore test',
      'Plain-language operator playbooks in English and French'
    ],
    deliverablesFr: [
      'Exécutions parallèles vérifiant l’exactitude comptable et des stocks au cent près',
      'Tests de charge, bascule de secours et contrôle d’accès Zéro Confiance',
      'Vérification des journaux d’audit et test complet de restauration de sauvegarde',
      'Guides opérateurs clairs en français et en anglais pour vos équipes'
    ],
    clientRoleEn: 'Department leads confirm parallel ledger reconciliation matches historical tools; staff complete 30-min training.',
    clientRoleFr: 'Les chefs d’équipe confirment la concordance comptable; le personnel suit une formation pratique de 30 minutes.',
    exitGateEn: 'Zero reconciliation variance across parallel runs and verified security sign-off.',
    exitGateFr: 'Zéro écart de réconciliation en parallèle et approbation complète des tests de sécurité.'
  },
  {
    id: 'cutover',
    step: '04',
    durationEn: 'Weeks 11–12',
    durationFr: 'Semaines 11–12',
    shortLabelEn: 'Cutover & Support',
    shortLabelFr: 'Bascule & Soutien',
    titleEn: 'Controlled Cutover & Senior Support',
    titleFr: 'Bascule Contrôlée & Soutien Senior',
    summaryEn:
      'We execute production switchover over a planned off-peak window with instant rollback readiness, followed by direct bilingual Atlantic Time support.',
    summaryFr:
      'Nous basculons en production lors d’une fenêtre planifiée avec retour arrière immédiat possible, suivi d’un soutien bilingue direct à l’heure de l’Atlantique.',
    icon: Rocket,
    deliverablesEn: [
      'Zero-downtime production cutover with tested rollback checkpoint',
      'Live monitoring dashboards tracking response time, uptime, and audit logs',
      'Hyper-care floor support with founding engineers during launch week',
      'Ongoing bilingual SLA oversight and quarterly optimization reviews'
    ],
    deliverablesFr: [
      'Mise en production sans interruption avec point de retour arrière vérifié',
      'Tableaux de bord de surveillance en direct : disponibilité, temps de réponse et audits',
      'Accompagnement rapproché avec nos ingénieurs fondateurs durant la semaine de lancement',
      'Soutien continu bilingue sous SLA garanti et revues trimestrielles d’optimisation'
    ],
    clientRoleEn: 'Final go/no-go approval prior to cutover window; normal day-to-day operations from Monday morning.',
    clientRoleFr: 'Feu vert final avant la fenêtre de bascule; reprise des activités courantes dès le lundi matin.',
    exitGateEn: 'Live production metrics verified at 99.99% stability and team operating independently.',
    exitGateFr: 'Métriques de production stables à 99,99 % et équipe autonome sur les nouveaux outils.'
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
          focus: 'Executive Advisory & Applied Systems Deployment',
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
              <span>{isFr ? 'Cycle complet :' : 'Full Cycle:'}</span>
              <span className="text-[#23c694] font-semibold tabular-nums">
                {isFr ? '12 Semaines' : '12 Weeks'}
              </span>
              <span className="text-[#1e2d27]" aria-hidden="true">/</span>
              <span>{isFr ? 'Tarif Fixe' : 'Fixed Scope'}</span>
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
