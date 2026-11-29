import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, CheckCircle2, ArrowRight, Gauge, ShieldCheck, Layers } from 'lucide-react';

interface PipelineStage {
  step: string;
  actor: string;
  duration: string;
}

interface ComparisonBar {
  labelEn: string;
  labelFr: string;
  beforeValue: string;
  afterValue: string;
  beforePct: number;
  afterPct: number;
}

interface StudyArchitectureSpec {
  beforeTitleEn: string;
  beforeTitleFr: string;
  afterTitleEn: string;
  afterTitleFr: string;
  beforeStagesEn: PipelineStage[];
  beforeStagesFr: PipelineStage[];
  afterStagesEn: PipelineStage[];
  afterStagesFr: PipelineStage[];
  bars: ComparisonBar[];
}

const ARCHITECTURE_SPECS: Record<string, StudyArchitectureSpec> = {
  'atlantic-health-informatics': {
    beforeTitleEn: 'Legacy Clinic SFTP & Manual Redaction Queue',
    beforeTitleFr: 'Transfert SFTP Manuel & Pseudonymisation Lente',
    afterTitleEn: 'Sovereign AWS ca-central-1 Zero-Trust Enclave',
    afterTitleFr: 'Enclave Zero-Trust Souveraine AWS ca-central-1',
    beforeStagesEn: [
      { step: 'CSV / DICOM Export', actor: 'Clinic Workstation', duration: 'Manual trigger' },
      { step: 'Spreadsheet Masking', actor: 'Compliance Clerk', duration: '18–36 hrs delay' },
      { step: 'Cross-Region Storage', actor: 'Unmanaged Bucket', duration: 'Law 25 exposure' },
    ],
    beforeStagesFr: [
      { step: 'Export CSV / DICOM', actor: 'Poste Clinique', duration: 'Déclenchement manuel' },
      { step: 'Masquage sur Tableur', actor: 'Commis Conformité', duration: 'Délai 18–36 h' },
      { step: 'Stockage Multi-Région', actor: 'Compartiment Non Isolé', duration: 'Risque Loi 25' },
    ],
    afterStagesEn: [
      { step: 'mTLS Stream Ingest', actor: 'Clinic Edge Gateway', duration: '< 120 ms' },
      { step: 'KMS Envelope Redaction', actor: 'Montreal ca-central-1', duration: 'Deterministic' },
      { step: 'Signed EHR Audit Ledger', actor: 'Immutable Vault', duration: '0 violations' },
    ],
    afterStagesFr: [
      { step: 'Ingestion mTLS Continue', actor: 'Passerelle Clinique', duration: '< 120 ms' },
      { step: 'Rédaction par Enveloppe KMS', actor: 'Montréal ca-central-1', duration: 'Déterministe' },
      { step: 'Registre DSE Signé', actor: 'Coffre Immuable', duration: '0 écart' },
    ],
    bars: [
      {
        labelEn: 'Diagnostic Availability Latency',
        labelFr: 'Délai de Disponibilité Diagnostique',
        beforeValue: '48 hrs',
        afterValue: '< 1.2 sec',
        beforePct: 92,
        afterPct: 6,
      },
      {
        labelEn: 'Sovereign Audit Readiness',
        labelFr: 'Couverture d’Audit Loi 25 / LPRPDE',
        beforeValue: '42%',
        afterValue: '100%',
        beforePct: 42,
        afterPct: 100,
      },
    ],
  },
  'fundy-digital-capital': {
    beforeTitleEn: 'Manual Screenshot Evidence & Unverified Container Deploys',
    beforeTitleFr: 'Collecte Manuelle de Preuves & Déploiements Non Signés',
    afterTitleEn: 'OPA Gatekeeper + Cosign Continuous SOC 2 Pipeline',
    afterTitleFr: 'Pipeline Continu SOC 2 via OPA Gatekeeper & Cosign',
    beforeStagesEn: [
      { step: 'Ad-hoc PR Merge', actor: '3-Person DevOps', duration: 'Manual checks' },
      { step: 'Quarterly Screenshot Hunt', actor: 'Spreadsheet Tracker', duration: '3 weeks / audit' },
      { step: 'Unverified Registry Pull', actor: 'EKS Production', duration: 'Drift risk' },
    ],
    beforeStagesFr: [
      { step: 'Fusion PR Ad Hoc', actor: 'Équipe DevOps (3)', duration: 'Revue manuelle' },
      { step: 'Captures Trimestrielles', actor: 'Chiffrier d’Audit', duration: '3 sem. / audit' },
      { step: 'Images Non Vérifiées', actor: 'Production EKS', duration: 'Risque de dérive' },
    ],
    afterStagesEn: [
      { step: 'Cosign Image Attestation', actor: 'CI/CD Build Stage', duration: 'Cryptographic' },
      { step: 'OPA Admission Gate', actor: 'Kubernetes Webhook', duration: 'Real-time block' },
      { step: 'SOC 2 Evidence API Sync', actor: 'Compliance Registry', duration: 'Continuous' },
    ],
    afterStagesFr: [
      { step: 'Signature Cosign', actor: 'Pipeline CI/CD', duration: 'Cryptographique' },
      { step: 'Contrôle d’Admission OPA', actor: 'Webhook Kubernetes', duration: 'Blocage temps réel' },
      { step: 'Registre Preuves SOC 2', actor: 'Collecteur Continu', duration: 'Automatisé 24/7' },
    ],
    bars: [
      {
        labelEn: 'Audit Preparation Engineering Hours',
        labelFr: 'Charge d’Ingénierie de Préparation d’Audit',
        beforeValue: '160 hrs/qtr',
        afterValue: '24 hrs/qtr',
        beforePct: 88,
        afterPct: 15,
      },
      {
        labelEn: 'Cryptographic Workload Verification',
        labelFr: 'Vérification Cryptographique des Charges',
        beforeValue: '18%',
        afterValue: '100%',
        beforePct: 18,
        afterPct: 100,
      },
    ],
  },
  'atlantic-seafood-logistics': {
    beforeTitleEn: 'Morning Triple-Entry Order Re-Keying',
    beforeTitleFr: 'Triple Ressaisie Matinale des Commandes',
    afterTitleEn: 'Automated Intake Bridge to QuickBooks & Cold Storage',
    afterTitleFr: 'Passerelle Automatisée Commandes, QuickBooks & Entrepôt',
    beforeStagesEn: [
      { step: 'Fax / Email / Phone Orders', actor: 'Front Desk Inbox', duration: 'Scattered queue' },
      { step: 'Manual QuickBooks Re-Entry', actor: 'Office Staff', duration: '3 hrs / morning' },
      { step: 'Paper Cold-Room Manifests', actor: 'Warehouse Floor', duration: 'Frequent typos' },
    ],
    beforeStagesFr: [
      { step: 'Fax / Courriel / Téléphone', actor: 'Boîte de Réception', duration: 'File dispersée' },
      { step: 'Ressaisie dans QuickBooks', actor: 'Équipe Administrative', duration: '3 h / matin' },
      { step: 'Bons Papier Frigorifiques', actor: 'Quai d’Expédition', duration: 'Erreurs fréquentes' },
    ],
    afterStagesEn: [
      { step: 'Structured Order Parser', actor: 'Intake Webhook', duration: 'Instant validation' },
      { step: 'QuickBooks Invoice Sync', actor: 'Accounting API', duration: '< 2 sec' },
      { step: 'Digital Bill of Lading', actor: 'Cold-Chain Tags', duration: '0 typo errors' },
    ],
    afterStagesFr: [
      { step: 'Extraction Structurée', actor: 'Connecteur Entrant', duration: 'Validation immédiate' },
      { step: 'Facture QuickBooks Directe', actor: 'API Comptable', duration: '< 2 sec' },
      { step: 'Connaissement Numérique', actor: 'Étiquettes Entrepôt', duration: '0 erreur de saisie' },
    ],
    bars: [
      {
        labelEn: 'Daily Manual Order Entry',
        labelFr: 'Temps Quotidien de Saisie Manuelle',
        beforeValue: '180 min/day',
        afterValue: '8 min review',
        beforePct: 90,
        afterPct: 8,
      },
      {
        labelEn: 'Invoice & Shipping Accuracy',
        labelFr: 'Exactitude Factures & Expéditions',
        beforeValue: '91%',
        afterValue: '100%',
        beforePct: 91,
        afterPct: 100,
      },
    ],
  },
  'maritime-equipment-supplier': {
    beforeTitleEn: 'Three-Portal Stock Lookup & Manual Quotes',
    beforeTitleFr: 'Vérification Manuelle sur Trois Portails Fournisseurs',
    afterTitleEn: 'Real-Time Multi-Supplier Inventory & ERP Sync',
    afterTitleFr: 'Synchronisation Temps Réel Stocks Fournisseurs & ERP',
    beforeStagesEn: [
      { step: 'Client Wholesale Request', actor: 'Email / Phone', duration: 'Wait queue' },
      { step: 'Manual 3-Portal Lookup', actor: 'Customer Agent', duration: '12–20 min/quote' },
      { step: 'Delayed Accounting Log', actor: 'Back-Office ERP', duration: '12 hrs/wk toil' },
    ],
    beforeStagesFr: [
      { step: 'Demande de Gros Client', actor: 'Courriel / Appel', duration: 'File d’attente' },
      { step: 'Consultation 3 Portails', actor: 'Agent Commercial', duration: '12–20 min/devis' },
      { step: 'Mise à Jour ERP Tardive', actor: 'Administration', duration: '12 h/sem perdues' },
    ],
    afterStagesEn: [
      { step: 'Unified Supplier Feed Poll', actor: 'Background Worker', duration: 'Real-time SKU cache' },
      { step: 'Instant Portal Stock Check', actor: 'Client B2B Portal', duration: 'Self-serve' },
      { step: 'Automated ERP Commit', actor: 'Direct Ledger Sync', duration: '+25% capacity' },
    ],
    afterStagesFr: [
      { step: 'Agrégation Flux Fournisseurs', actor: 'Service Arrière-Plan', duration: 'Cache temps réel' },
      { step: 'Disponibilité sur Portail', actor: 'Portail Client B2B', duration: 'Instantanée' },
      { step: 'Enregistrement ERP Direct', actor: 'Synchronisation API', duration: '+25 % capacité' },
    ],
    bars: [
      {
        labelEn: 'Weekly Agent Lookup Overhead',
        labelFr: 'Heures Hebdomadaires de Vérification',
        beforeValue: '12 hrs/wk',
        afterValue: '0 hrs',
        beforePct: 82,
        afterPct: 4,
      },
      {
        labelEn: 'Daily Order Processing Capacity',
        labelFr: 'Capacité Quotidienne de Commandes',
        beforeValue: 'Baseline',
        afterValue: '+25% Volume',
        beforePct: 75,
        afterPct: 100,
      },
    ],
  },
  'pei-potato-distribution': {
    beforeTitleEn: 'Friday Paper Trip-Ticket Reconciliation Marathon',
    beforeTitleFr: 'Compilation Papier du Vendredi pour Paie & Facturation',
    afterTitleEn: 'Mobile Field Dispatch to QuickBooks Payroll Sync',
    afterTitleFr: 'Saisie Mobile Chauffeur vers QuickBooks & Paie Automatisée',
    beforeStagesEn: [
      { step: 'Handwritten Cab Tickets', actor: 'Fleet Drivers', duration: 'Missing legible slips' },
      { step: 'Friday Spreadsheet Collation', actor: 'Finance Lead', duration: '6 hrs every Friday' },
      { step: 'Manual Client Billing', actor: 'Delayed Monday', duration: '+24 hr billing lag' },
    ],
    beforeStagesFr: [
      { step: 'Billets Manuscrits en Cabine', actor: 'Chauffeurs', duration: 'Billets égarés' },
      { step: 'Compilation Vendredi', actor: 'Responsable Finances', duration: '6 h chaque vendredi' },
      { step: 'Facturation Décalée', actor: 'Lundi Suivant', duration: 'Délai +24 h' },
    ],
    afterStagesEn: [
      { step: '20-Sec Mobile Load Form', actor: 'Driver Smartphone', duration: 'At drop-off' },
      { step: 'Instant QuickBooks Mapping', actor: 'Payroll & Billing Engine', duration: 'Automated totals' },
      { step: '5-Min Friday Sign-Off', actor: 'Finance Lead', duration: '6 hrs reclaimed' },
    ],
    afterStagesFr: [
      { step: 'Formulaire Mobile (20 s)', actor: 'Téléphone Chauffeur', duration: 'À la livraison' },
      { step: 'Ventilation QuickBooks', actor: 'Moteur Paie & Factures', duration: 'Totaux directs' },
      { step: 'Validation en 5 Minutes', actor: 'Responsable Finances', duration: '6 h récupérées' },
    ],
    bars: [
      {
        labelEn: 'Friday Payroll Preparation Time',
        labelFr: 'Temps de Préparation Paie du Vendredi',
        beforeValue: '360 min',
        afterValue: '5 min',
        beforePct: 95,
        afterPct: 5,
      },
      {
        labelEn: 'Paperless Dispatch Coverage',
        labelFr: 'Couverture Zéro Papier',
        beforeValue: '0%',
        afterValue: '100%',
        beforePct: 5,
        afterPct: 100,
      },
    ],
  },
};

export interface CaseStudyBeforeAfterProps {
  studyId: string;
  isFr: boolean;
}

export const CaseStudyBeforeAfter: React.FC<CaseStudyBeforeAfterProps> = ({ studyId, isFr }) => {
  const [mode, setMode] = useState<'after' | 'before'>('after');
  const spec = ARCHITECTURE_SPECS[studyId];
  if (!spec) return null;

  const isAfter = mode === 'after';
  const stages = isAfter
    ? isFr
      ? spec.afterStagesFr
      : spec.afterStagesEn
    : isFr
    ? spec.beforeStagesFr
    : spec.beforeStagesEn;

  return (
    <div className="rounded-2xl bg-[#040706] border border-[#1e2d27] p-5 md:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers size={15} className="text-[#23c694]" />
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#f7faf9]">
            {isFr ? 'Comparatif Architecture & Flux' : 'Interactive Architecture & Metric Comparison'}
          </span>
        </div>

        <div className="inline-flex rounded-xl bg-[#070a09] border border-[#1e2d27] p-1 gap-1">
          <button
            type="button"
            onClick={() => setMode('before')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition-all cursor-pointer ${
              !isAfter
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                : 'text-[#7c8581] hover:text-[#dce3e0] border border-transparent'
            }`}
          >
            {isFr ? 'Avant (Manuel)' : 'Before (Legacy)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('after')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition-all cursor-pointer ${
              isAfter
                ? 'bg-[#0f5e4a] text-[#dffff1] border border-[#23c694]/60'
                : 'text-[#7c8581] hover:text-[#dce3e0] border border-transparent'
            }`}
          >
            {isFr ? 'Après (Oakivo)' : 'After (Oakivo)'}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 text-xs font-mono">
            {isAfter ? (
              <ShieldCheck size={15} className="text-[#23c694] shrink-0" />
            ) : (
              <AlertTriangle size={15} className="text-amber-400 shrink-0" />
            )}
            <span className={isAfter ? 'text-[#23c694] font-semibold' : 'text-amber-300 font-semibold'}>
              {isAfter
                ? isFr
                  ? spec.afterTitleFr
                  : spec.afterTitleEn
                : isFr
                ? spec.beforeTitleFr
                : spec.beforeTitleEn}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {stages.map((stage, i) => (
              <div
                key={i}
                className={`relative p-4 rounded-xl border ${
                  isAfter
                    ? 'bg-[#070a09] border-[#23c694]/30'
                    : 'bg-[#0a0907] border-amber-500/25'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                  <span className={isAfter ? 'text-[#23c694] font-bold' : 'text-amber-400 font-bold'}>
                    0{i + 1} · {stage.actor}
                  </span>
                  {i < stages.length - 1 && (
                    <ArrowRight size={12} className="hidden md:block text-[#7c8581]" />
                  )}
                </div>
                <div className="text-xs font-semibold text-[#f7faf9]">{stage.step}</div>
                <div
                  className={`text-[11px] font-mono mt-1.5 inline-flex items-center gap-1 ${
                    isAfter ? 'text-[#85e1bf]' : 'text-amber-300/90'
                  }`}
                >
                  {isAfter ? <CheckCircle2 size={11} /> : <AlertTriangle size={11} />}
                  <span>{stage.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Side-by-side Performance Comparison Bars */}
      <div className="pt-3 border-t border-[#1e2d27]/80 grid grid-cols-1 md:grid-cols-2 gap-4">
        {spec.bars.map((bar, bIdx) => (
          <div key={bIdx} className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#a8b0ad] flex items-center gap-1.5">
                <Gauge size={12} className="text-[#23c694]" />
                {isFr ? bar.labelFr : bar.labelEn}
              </span>
              <span className="font-bold text-[#f7faf9]">
                <span className="text-amber-300/80 line-through mr-2">{bar.beforeValue}</span>
                <span className="text-[#23c694]">{bar.afterValue}</span>
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#070a09] border border-[#1e2d27] overflow-hidden relative">
              <motion.div
                className={`h-full rounded-full ${isAfter ? 'bg-[#23c694]' : 'bg-amber-500/75'}`}
                initial={false}
                animate={{ width: `${isAfter ? bar.afterPct : bar.beforePct}%` }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudyBeforeAfter;
