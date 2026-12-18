import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  MapPin,
  Search,
  ShieldCheck,
  X
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export type StatuteFilter = 'all' | 'law25' | 'pipeda' | 'phipa' | 'soc2' | 'billc26';
export type RegionKey = 'ca-central-1' | 'ca-west-1' | 'canada-central';

interface RegionProfile {
  id: RegionKey;
  provider: string;
  code: string;
  cityEn: string;
  cityFr: string;
  sovereigntyEn: string;
  sovereigntyFr: string;
  kmsScopeEn: string;
  kmsScopeFr: string;
  subProcessorsEn: string;
  subProcessorsFr: string;
}

const REGION_PROFILES: RegionProfile[] = [
  {
    id: 'ca-central-1',
    provider: 'AWS Canada (Montreal)',
    code: 'ca-central-1',
    cityEn: 'Montréal, QC — Primary Sovereign Region',
    cityFr: 'Montréal, QC — Région Principale au Canada',
    sovereigntyEn: 'Zero cross-border routing; processing, vector indexes, and EBS/S3 backups remain in Quebec.',
    sovereigntyFr: 'Aucun routage hors Canada; traitement, index et sauvegardes EBS/S3 restent au Québec.',
    kmsScopeEn: 'Dedicated single-tenant KMS CMK pinned strictly to ca-central-1 HSMs',
    kmsScopeFr: 'Clé KMS dédiée (CMK) verrouillée exclusivement dans les HSM de ca-central-1',
    subProcessorsEn: 'AWS Canada (ca-central-1) · Client Microsoft 365 / Google Tenant',
    subProcessorsFr: 'AWS Canada (ca-central-1) · Locataire Microsoft 365 / Google du client'
  },
  {
    id: 'ca-west-1',
    provider: 'AWS Canada West (Calgary)',
    code: 'ca-west-1',
    cityEn: 'Calgary, AB — Secondary Failover Region',
    cityFr: 'Calgary, AB — Relève Secondaire au Canada',
    sovereigntyEn: 'Cross-region encrypted disaster recovery strictly within Canadian borders (Montreal ↔ Calgary).',
    sovereigntyFr: 'Reprise après sinistre chiffrée inter-régions exclusivement au Canada (Montréal ↔ Calgary).',
    kmsScopeEn: 'Regional KMS key replication constrained exclusively to Canadian AWS regions',
    kmsScopeFr: 'Réplication KMS limitée strictement aux régions AWS canadiennes',
    subProcessorsEn: 'AWS Canada (ca-central-1 + ca-west-1) · Zero US Sub-processors',
    subProcessorsFr: 'AWS Canada (ca-central-1 + ca-west-1) · Zéro sous-traitant américain'
  },
  {
    id: 'canada-central',
    provider: 'Azure Canada Central (Toronto)',
    code: 'canadacentral',
    cityEn: 'Toronto, ON — Microsoft 365 Aligned Region',
    cityFr: 'Toronto, ON — Aligné Microsoft 365 Canada',
    sovereigntyEn: 'Direct Azure Private Link peering with your existing Canadian Microsoft 365 SharePoint & Entra ID tenant.',
    sovereigntyFr: 'Liaison privée directe avec votre locataire canadien Microsoft 365 SharePoint et Entra ID.',
    kmsScopeEn: 'Azure Key Vault Managed HSM provisioned in Canada Central / Canada East',
    kmsScopeFr: 'Azure Key Vault HSM géré approvisionné dans Canada Centre / Canada Est',
    subProcessorsEn: 'Microsoft Azure Canada · Client Entra ID Identity Provider',
    subProcessorsFr: 'Microsoft Azure Canada · Fournisseur d’identité Entra ID du client'
  }
];

interface ComplianceControl {
  id: string;
  domainEn: string;
  domainFr: string;
  titleEn: string;
  titleFr: string;
  statutes: ('law25' | 'pipeda' | 'phipa' | 'soc2' | 'billc26')[];
  statuteLabels: string[];
  mechanismEn: string;
  mechanismFr: string;
  verificationMethodEn: string;
  verificationMethodFr: string;
  auditArtifactEn: string;
  auditArtifactFr: string;
  defaultVerified: boolean;
}

const COMPLIANCE_CONTROLS: ComplianceControl[] = [
  {
    id: 'DR-01',
    domainEn: 'Data Residency',
    domainFr: 'Résidence',
    titleEn: 'Strict Canadian Cloud Boundary & Region Lock',
    titleFr: 'Verrouillage strict de la région cloud au Canada',
    statutes: ['law25', 'pipeda', 'phipa', 'billc26'],
    statuteLabels: ['Law 25 Art. 17', 'PIPEDA', 'PHIPA / PHIA', 'Bill C-26'],
    mechanismEn:
      'Organization Service Control Policies (SCP) and VPC egress rules reject all model inference, embedding, and backup traffic outside Canadian regions.',
    mechanismFr:
      'Les politiques SCP et règles réseau bloquent tout trafic d’inférence, d’indexation et de sauvegarde hors des régions canadiennes.',
    verificationMethodEn:
      'Inspect AWS SCP `DenyOutsideCanada` policy & CloudTrail region audit proving zero cross-border packets.',
    verificationMethodFr:
      'Audit de la politique SCP `DenyOutsideCanada` et journaux CloudTrail prouvant zéro paquet hors Canada.',
    auditArtifactEn: 'EFVP Transfer Assessment Schedule + Region Lock Config Hash',
    auditArtifactFr: 'Annexe EFVP sur les transferts + empreinte de verrouillage régional',
    defaultVerified: true
  },
  {
    id: 'DR-02',
    domainEn: 'Cryptography',
    domainFr: 'Cryptographie',
    titleEn: 'Client-Owned KMS Encryption Keys (TLS 1.3 & AES-256)',
    titleFr: 'Clés KMS détenues par le client (TLS 1.3 & AES-256)',
    statutes: ['law25', 'pipeda', 'soc2', 'billc26'],
    statuteLabels: ['Law 25', 'PIPEDA', 'SOC 2 CC6.7', 'Bill C-26'],
    mechanismEn:
      'Every contract repository, invoice cache, and vector index is encrypted with customer-managed KMS keys revocable directly by client IT leadership.',
    mechanismFr:
      'Chaque dépôt de contrats, cache de factures et index est chiffré par une clé KMS révocable par votre direction TI.',
    verificationMethodEn:
      'Verify KMS Key Policy ownership ARN and quarterly automatic 90-day key rotation telemetry.',
    verificationMethodFr:
      'Vérification de propriété ARN de la clé KMS et preuve de rotation trimestrielle.',
    auditArtifactEn: 'KMS Key Ownership Certificate & TLS 1.3 Cipher Report',
    auditArtifactFr: 'Attestation de propriété KMS et rapport TLS 1.3',
    defaultVerified: true
  },
  {
    id: 'LP-03',
    domainEn: 'Model Privacy',
    domainFr: 'Confidentialité IA',
    titleEn: 'Zero External Model Training & Zero Prompt Retention',
    titleFr: 'Zéro entraînement externe & zéro rétention des requêtes',
    statutes: ['law25', 'pipeda', 'soc2'],
    statuteLabels: ['Law 25', 'PIPEDA Principle 4.5', 'SOC 2 Confidentiality'],
    mechanismEn:
      'Commercial unit margins, bid specs, and supplier pricing execute via private enterprise inference agreements prohibiting external training or logging.',
    mechanismFr:
      'Vos marges commerciales et grilles tarifaires s’exécutent sous entente d’inférence privée sans rétention ni réapprentissage externe.',
    verificationMethodEn:
      'Contractual Data Processing Addendum (DPA) review + endpoint telemetry check confirming opt-out enforcement.',
    verificationMethodFr:
      'Revue de l’annexe DPA de non-rétention et contrôle technique des paramètres d’endpoint.',
    auditArtifactEn: 'Signed Non-Retention Attestation & Inference Log Summary',
    auditArtifactFr: 'Attestation signée de non-rétention et registre d’exécution',
    defaultVerified: true
  },
  {
    id: 'LP-04',
    domainEn: 'PII Masking',
    domainFr: 'Masquage PII',
    titleEn: 'Automated Redaction of SINs, Health Cards & Banking IDs',
    titleFr: 'Masquage automatique des NAS, cartes santé et données bancaires',
    statutes: ['law25', 'pipeda', 'phipa'],
    statuteLabels: ['Law 25 Art. 3.1', 'PIPEDA', 'PHIPA / PHIA'],
    mechanismEn:
      'Deterministic pre-processing strips Canadian Social Insurance Numbers, provincial Medicare IDs, and IBAN/routing numbers before LLM context assembly.',
    mechanismFr:
      'Un pré-traitement déterministe masque NAS canadiens, numéros d’assurance maladie et comptes bancaires avant toute analyse.',
    verificationMethodEn:
      'Run synthetic redaction test harness against 50 sample referral/HR PDFs and confirm 0 unmasked PII tokens.',
    verificationMethodFr:
      'Test sur 50 PDF synthétiques RH/santé confirmant 0 jeton PII non masqué.',
    auditArtifactEn: 'PII Scrubber Pass Report & Token Substitution Matrix',
    auditArtifactFr: 'Rapport de masquage PII et registre de pseudonymisation',
    defaultVerified: true
  },
  {
    id: 'AC-05',
    domainEn: 'Access Governance',
    domainFr: 'Gouvernance Accès',
    titleEn: 'Role Boundaries Synced to Microsoft 365 & Google Groups',
    titleFr: 'Cloisons d’accès calquées sur Microsoft 365 & Google',
    statutes: ['law25', 'pipeda', 'phipa', 'soc2'],
    statuteLabels: ['Law 25', 'PIPEDA', 'PHIPA', 'SOC 2 CC6.1'],
    mechanismEn:
      'Retrieval pipelines validate Entra ID / Google Workspace group claims on every query so estimators cannot read payroll, legal, or executive folders.',
    mechanismFr:
      'Chaque requête valide vos groupes Entra ID / Google : les estimateurs ne consultent jamais la paie ni les dossiers de direction.',
    verificationMethodEn:
      'Execute RBAC boundary penetration check using unprivileged estimator token against restricted payroll corpus.',
    verificationMethodFr:
      'Test de cloisonnement avec un jeton estimateur face au dossier paie restreint.',
    auditArtifactEn: 'RBAC Access Control Matrix & Monthly Entitlement Export',
    auditArtifactFr: 'Matrice RBAC et export mensuel des droits d’accès',
    defaultVerified: true
  },
  {
    id: 'AC-06',
    domainEn: 'Human Gate',
    domainFr: 'Contrôle Humain',
    titleEn: 'Mandatory 1-Click Staff Sign-Off Before External Action',
    titleFr: 'Validation humaine obligatoire en 1 clic avant tout envoi',
    statutes: ['law25', 'soc2', 'billc26'],
    statuteLabels: ['Law 25 Art. 12.1', 'SOC 2 PI1.4', 'Bill C-26'],
    mechanismEn:
      'AI prepares commercial quotes and invoice matches in draft queues; named estimators or controllers hold exclusive authority to commit external sends or QuickBooks posts.',
    mechanismFr:
      'L’IA prépare devis et rapprochements en file d’attente; seul un employé désigné autorise l’envoi externe ou l’écriture QuickBooks.',
    verificationMethodEn:
      'Verify API permission scoping: service principals hold write-draft access only, zero autonomous send/disbursement rights.',
    verificationMethodFr:
      'Contrôle des jetons API : écriture limitée aux brouillons, aucun droit d’envoi ou de paiement autonome.',
    auditArtifactEn: 'Named Staff Approval Ledger (Law 25 Automated Decision Audit)',
    auditArtifactFr: 'Registre nominatif d’approbation (Loi 25 Décision Automatisée)',
    defaultVerified: true
  },
  {
    id: 'EV-07',
    domainEn: 'EFVP / PIA',
    domainFr: 'Registre EFVP',
    titleEn: 'Ready-to-File Law 25 Privacy Impact Assessment (EFVP) Pack',
    titleFr: 'Dossier EFVP prêt à déposer selon la Loi 25 du Québec',
    statutes: ['law25', 'pipeda'],
    statuteLabels: ['Law 25 Art. 3.3 / 17', 'PIPEDA'],
    mechanismEn:
      'Every implementation includes a pre-populated Privacy Impact Assessment documenting data flows, sensitivity tiering, retention TTLs, and bilingual user notices.',
    mechanismFr:
      'Chaque déploiement inclut une EFVP documentant flux de données, sensibilité, durées de conservation et avis bilingues.',
    verificationMethodEn:
      'Privacy Officer (RPRP) signs off on documented data-flow diagram and retention schedule prior to production cutover.',
    verificationMethodFr:
      'Validation par le RPRP du schéma des flux et du calendrier de conservation avant mise en service.',
    auditArtifactEn: 'Signed Quebec Law 25 EFVP Dossier (EN & FR)',
    auditArtifactFr: 'Dossier EFVP Loi 25 signé (FR & EN)',
    defaultVerified: true
  },
  {
    id: 'EV-08',
    domainEn: 'Buyer Audits',
    domainFr: 'Audits Clients',
    titleEn: 'Immutable Audit Trail for Prime Buyers, SOC 2 & Bill C-26',
    titleFr: 'Piste d’audit immuable pour grands donneurs d’ordres & Loi C-26',
    statutes: ['soc2', 'billc26', 'pipeda', 'law25'],
    statuteLabels: ['SOC 2 CC7.2', 'Bill C-26', 'PIPEDA', 'Law 25'],
    mechanismEn:
      'Append-only CloudTrail and application approval logs retain who queried, reviewed, or exported records, enabling 48-hour vendor security questionnaire completion.',
    mechanismFr:
      'Des journaux immuables tracent chaque consultation, approbation ou export, accélérant vos réponses aux questionnaires de sécurité clients.',
    verificationMethodEn:
      'Export CSV/JSON audit slice from WORM log bucket verifying cryptographic log-file integrity validation.',
    verificationMethodFr:
      'Export CSV/JSON depuis le stockage immuable avec validation d’intégrité cryptographique.',
    auditArtifactEn: 'WORM Audit Log Export + Vendor Security Questionnaire Pack',
    auditArtifactFr: 'Export des journaux immuables + trousse questionnaire sécurité client',
    defaultVerified: true
  }
];

const STATUTE_TABS: { id: StatuteFilter; labelEn: string; labelFr: string }[] = [
  { id: 'all', labelEn: 'All Controls (8)', labelFr: 'Tous les contrôles (8)' },
  { id: 'law25', labelEn: 'Quebec Law 25', labelFr: 'Loi 25 (Québec)' },
  { id: 'pipeda', labelEn: 'Federal PIPEDA', labelFr: 'LPRPDE Fédérale' },
  { id: 'phipa', labelEn: 'PHIPA / PHIA Health', labelFr: 'PHIPA / Santé' },
  { id: 'soc2', labelEn: 'SOC 2 Type II', labelFr: 'SOC 2 Type II' },
  { id: 'billc26', labelEn: 'Bill C-26', labelFr: 'Loi C-26' }
];

const ComplianceVerificationMatrix: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [selectedStatute, setSelectedStatute] = useState<StatuteFilter>('all');
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>('ca-central-1');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string>('DR-01');
  const [verifiedMap, setVerifiedMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(COMPLIANCE_CONTROLS.map((c) => [c.id, c.defaultVerified]))
  );
  const [copiedBrief, setCopiedBrief] = useState(false);

  const activeRegion =
    REGION_PROFILES.find((r) => r.id === selectedRegion) || REGION_PROFILES[0];

  const filteredControls = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return COMPLIANCE_CONTROLS.filter((ctrl) => {
      if (selectedStatute !== 'all' && !ctrl.statutes.includes(selectedStatute)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        ctrl.id,
        ctrl.domainEn,
        ctrl.domainFr,
        ctrl.titleEn,
        ctrl.titleFr,
        ctrl.mechanismEn,
        ctrl.mechanismFr,
        ctrl.statuteLabels.join(' '),
        ctrl.auditArtifactEn,
        ctrl.auditArtifactFr
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedStatute, searchTerm]);

  const metrics = useMemo(() => {
    const calcPct = (statute: keyof ComplianceControl['statutes'][number] | 'law25' | 'pipeda' | 'phipa' | 'soc2' | 'billc26') => {
      const relevant = COMPLIANCE_CONTROLS.filter((c) => c.statutes.includes(statute as any));
      const passed = relevant.filter((c) => verifiedMap[c.id]).length;
      return Math.round((passed / Math.max(1, relevant.length)) * 100);
    };

    const totalEnabled = COMPLIANCE_CONTROLS.filter((c) => verifiedMap[c.id]).length;
    const isResidencyLocked = Boolean(verifiedMap['DR-01'] && verifiedMap['LP-03']);

    return {
      totalEnabled,
      totalCount: COMPLIANCE_CONTROLS.length,
      law25Pct: calcPct('law25'),
      pipedaPct: calcPct('pipeda'),
      soc2Pct: calcPct('soc2'),
      isResidencyLocked
    };
  }, [verifiedMap]);

  const toggleControlVerified = (id: string) => {
    setVerifiedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const applyBaselinePreset = (mode: 'oakivo' | 'public_ai') => {
    if (mode === 'oakivo') {
      setVerifiedMap(Object.fromEntries(COMPLIANCE_CONTROLS.map((c) => [c.id, true])));
    } else {
      setVerifiedMap({
        'DR-01': false,
        'DR-02': false,
        'LP-03': false,
        'LP-04': false,
        'AC-05': false,
        'AC-06': false,
        'EV-07': false,
        'EV-08': false
      });
    }
  };

  const handleCopyBrief = async () => {
    const lines = [
      `OAKIVO SOLUTIONS INC. — CANADIAN DATA RESIDENCY & COMPLIANCE VERIFICATION BRIEF`,
      `Region Selected: ${activeRegion.provider} (${activeRegion.code})`,
      `Readiness Summary: Law 25 (${metrics.law25Pct}%) | PIPEDA (${metrics.pipedaPct}%) | SOC 2 Type II (${metrics.soc2Pct}%)`,
      `Controls Enforced: ${metrics.totalEnabled}/${metrics.totalCount}`,
      ``,
      `CONTROL MATRIX:`,
      ...filteredControls.map(
        (c) =>
          `- [${verifiedMap[c.id] ? 'VERIFIED' : 'GAP'}] ${c.id} ${c.titleEn} (${c.statuteLabels.join(', ')}) -> Artifact: ${c.auditArtifactEn}`
      ),
      ``,
      `Prepared via https://www.oakivo.com/security · Dieppe, New Brunswick`
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <section
      id="compliance-verification-matrix"
      aria-labelledby="compliance-matrix-heading"
      className="border-b border-[#CBD5E1] bg-[#F8F7F4]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="border-x border-[#CBD5E1] bg-[#FFFFFF]">
          {/* Section Header */}
          <div className="p-6 sm:p-10 border-b border-[#CBD5E1] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                {isFr
                  ? 'MATRICE INTERACTIVE DE VÉRIFICATION · LOI 25 & LPRPDE'
                  : 'INTERACTIVE VERIFICATION MATRIX · LAW 25 & PIPEDA'}
              </div>
              <h2
                id="compliance-matrix-heading"
                className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0B192C]"
              >
                {isFr
                  ? 'Vérifiez chaque contrôle de résidence canadienne et d’audit avant déploiement'
                  : 'Inspect & verify every Canadian data-residency and compliance control'}
              </h2>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                {isFr
                  ? 'Sélectionnez votre région canadienne d’hébergement, filtrez par cadre réglementaire (Loi 25, LPRPDE, PHIPA, SOC 2, Loi C-26) ou simulez l’écart face aux comptes IA grand public.'
                  : 'Select a Canadian hosting region, filter controls by Law 25, PIPEDA, PHIPA, SOC 2 Type II, or Bill C-26, and compare enforced client-owned infrastructure against unmonitored consumer AI.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => applyBaselinePreset('oakivo')}
                className="px-4 py-2.5 text-xs font-semibold bg-[#0B192C] text-[#F8F7F4] hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
              >
                {isFr ? 'Profil déployé Oakivo (8/8)' : 'Oakivo Enforced Baseline (8/8)'}
              </button>
              <button
                type="button"
                onClick={() => applyBaselinePreset('public_ai')}
                className="px-4 py-2.5 text-xs font-semibold border border-[#CBD5E1] bg-[#F8F7F4] text-[#0B192C] hover:border-[#0B192C] transition-colors cursor-pointer whitespace-nowrap"
              >
                {isFr ? 'Simuler ChatGPT public (0/8)' : 'Compare Public US AI (0/8)'}
              </button>
            </div>
          </div>

          {/* Region Selector + Live Scorecard Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#CBD5E1]">
            <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#CBD5E1] space-y-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#64748B]">
                {isFr ? '1. RÉGION DE RÉSIDENCE CANADIENNE' : '1. CANADIAN DATA RESIDENCY REGION'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {REGION_PROFILES.map((region) => {
                  const active = region.id === selectedRegion;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => setSelectedRegion(region.id)}
                      className={`p-3.5 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B192C] border-[#0B192C] text-[#F8F7F4]'
                          : 'bg-[#F8F7F4] border-[#CBD5E1] text-[#0B192C] hover:border-[#0B192C]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold truncate">{region.provider}</span>
                        <MapPin size={12} className={active ? 'text-[#93C5FD]' : 'text-[#64748B]'} />
                      </div>
                      <div
                        className={`mt-1 font-mono-tech text-[11px] ${
                          active ? 'text-[#93C5FD]' : 'text-[#64748B]'
                        }`}
                      >
                        {region.code}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 text-xs text-[#475569] space-y-1.5">
                <div className="font-semibold text-[#0B192C]">
                  {isFr ? activeRegion.cityFr : activeRegion.cityEn}
                </div>
                <p>{isFr ? activeRegion.sovereigntyFr : activeRegion.sovereigntyEn}</p>
                <div className="font-mono-tech text-[11px] text-[#64748B]">
                  {isFr ? 'CLÉ :' : 'KEY:'} {isFr ? activeRegion.kmsScopeFr : activeRegion.kmsScopeEn} ·{' '}
                  {isFr ? activeRegion.subProcessorsFr : activeRegion.subProcessorsEn}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#0B192C] text-[#F8F7F4] flex flex-col justify-between gap-6">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#93C5FD]">
                  {isFr ? 'ÉTAT DE CONFORMITÉ VÉRIFIÉ' : 'LIVE COMPLIANCE VERIFICATION'}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4 border-y border-white/15 py-4 tabular-nums">
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#CBD5E1]">LAW 25 / LOI 25</div>
                    <div className="mt-1 text-2xl font-bold font-mono-tech">{metrics.law25Pct}%</div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#CBD5E1]">PIPEDA / LPRPDE</div>
                    <div className="mt-1 text-2xl font-bold font-mono-tech">{metrics.pipedaPct}%</div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#CBD5E1]">SOC 2 TYPE II</div>
                    <div className="mt-1 text-2xl font-bold font-mono-tech">{metrics.soc2Pct}%</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs">
                  <span className="text-[#CBD5E1]">
                    {isFr ? 'Transferts hors Canada :' : 'Cross-border exposure:'}{' '}
                  </span>
                  <span className={`font-semibold ${metrics.isResidencyLocked ? 'text-[#93C5FD]' : 'text-rose-300'}`}>
                    {metrics.isResidencyLocked
                      ? isFr
                        ? '0 octet hors Canada'
                        : '0 bytes outside Canada'
                      : isFr
                        ? 'Risque de transfert détecté'
                        : 'Cross-border transfer gap'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#FFFFFF] text-[#0B192C] hover:bg-[#93C5FD] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedBrief ? <Check size={13} /> : <Copy size={13} />}
                  <span>
                    {copiedBrief
                      ? isFr
                        ? 'Attestation copiée'
                        : 'Verification Copied'
                      : isFr
                        ? 'Copier le bilan'
                        : 'Copy Audit Brief'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Filter Tabs + Keyword Filter */}
          <div className="p-4 sm:px-8 border-b border-[#CBD5E1] bg-[#F8F7F4] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={isFr ? 'Filtrer par norme' : 'Filter by compliance standard'}>
              {STATUTE_TABS.map((tab) => {
                const active = selectedStatute === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedStatute(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0B192C] border-[#0B192C] text-[#F8F7F4]'
                        : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#475569] hover:text-[#0B192C] hover:border-[#0B192C]'
                    }`}
                  >
                    {isFr ? tab.labelFr : tab.labelEn}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label={isFr ? 'Rechercher un contrôle ou artefact' : 'Search compliance controls or artifacts'}
                placeholder={isFr ? 'Filtrer (ex. EFVP, KMS, NAS)...' : 'Filter controls (e.g., KMS, EFVP, SIN)...'}
                className="w-full bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#0B192C] pl-9 pr-3 py-2 text-xs text-[#0B192C] focus:outline-none"
              />
            </div>
          </div>

          {/* Interactive Verification Table */}
          <div className="divide-y divide-[#CBD5E1]">
            {filteredControls.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#475569]">
                {isFr
                  ? 'Aucun contrôle ne correspond à votre recherche. Réinitialisez le filtre pour tout afficher.'
                  : 'No compliance controls match your search. Clear the filter to inspect all safeguards.'}
              </div>
            ) : (
              filteredControls.map((ctrl) => {
                const isExpanded = expandedId === ctrl.id;
                const isVerified = Boolean(verifiedMap[ctrl.id]);

                return (
                  <div key={ctrl.id} className="bg-[#FFFFFF]">
                    <div className="grid grid-cols-1 md:grid-cols-12 p-5 sm:px-8 gap-4 items-center">
                      <div className="md:col-span-2 flex items-center gap-3">
                        <span className="font-mono-tech text-xs font-bold text-[#1D4ED8] tabular-nums">
                          {ctrl.id}
                        </span>
                        <span className="text-xs font-medium text-[#64748B]">
                          {isFr ? ctrl.domainFr : ctrl.domainEn}
                        </span>
                      </div>

                      <div className="md:col-span-5">
                        <div className="text-sm sm:text-base font-bold text-[#0B192C]">
                          {isFr ? ctrl.titleFr : ctrl.titleEn}
                        </div>
                        <div className="mt-1 font-mono-tech text-[11px] text-[#64748B]">
                          {ctrl.statuteLabels.join(' · ')}
                        </div>
                      </div>

                      <div className="md:col-span-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleControlVerified(ctrl.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            isVerified
                              ? 'bg-[#0F766E]/10 border-[#0F766E]/30 text-[#0F766E]'
                              : 'bg-rose-50 border-rose-200 text-rose-800'
                          }`}
                        >
                          {isVerified ? <Check size={13} /> : <X size={13} />}
                          <span>
                            {isVerified
                              ? isFr
                                ? 'Contrôle actif'
                                : 'Enforced'
                              : isFr
                                ? 'Écart détecté'
                                : 'Gap Flagged'}
                          </span>
                        </button>
                      </div>

                      <div className="md:col-span-2 flex md:justify-end">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? '' : ctrl.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap"
                        >
                          <span>{isExpanded ? (isFr ? 'Masquer preuve' : 'Hide Proof') : (isFr ? 'Voir vérification' : 'Inspect Proof')}</span>
                          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-5 sm:px-8 pb-6 pt-2 bg-[#F8F7F4] border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
                        <div>
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#64748B] mb-1">
                            {isFr ? 'MÉCANISME TECHNIQUE' : 'ENFORCED MECHANISM'}
                          </div>
                          <p className="text-[#0B192C] leading-relaxed">
                            {isFr ? ctrl.mechanismFr : ctrl.mechanismEn}
                          </p>
                        </div>

                        <div>
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#64748B] mb-1">
                            {isFr ? `VÉRIFICATION (${activeRegion.code})` : `VERIFICATION CHECK (${activeRegion.code})`}
                          </div>
                          <p className="text-[#475569] leading-relaxed">
                            {isFr ? ctrl.verificationMethodFr : ctrl.verificationMethodEn}
                          </p>
                        </div>

                        <div>
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#1D4ED8] font-semibold mb-1">
                            {isFr ? 'PREUVE D’AUDIT REMISE' : 'DELIVERABLE AUDIT ARTIFACT'}
                          </div>
                          <div className="flex items-start gap-2 text-[#0B192C] font-medium">
                            <ShieldCheck size={15} className="text-[#0F766E] shrink-0 mt-0.5" />
                            <span>{isFr ? ctrl.auditArtifactFr : ctrl.auditArtifactEn}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Bottom Action Strip */}
          <div className="p-6 sm:px-8 bg-[#F8F7F4] border-t border-[#CBD5E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#475569]">
              {isFr
                ? `Région sélectionnée : ${activeRegion.provider} (${activeRegion.code}) · ${metrics.totalEnabled}/${metrics.totalCount} contrôles actifs.`
                : `Active region: ${activeRegion.provider} (${activeRegion.code}) · ${metrics.totalEnabled}/${metrics.totalCount} controls verified.`}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/grader" className="arch-link-secondary">
                <span>{isFr ? 'Score complet en 90 s' : 'Run 90-Sec Security Score'}</span>
              </Link>
              <Link to="/roadmap" className="arch-btn-primary">
                <span>{isFr ? 'Planifier la mise en conformité 48 h' : 'Request 48-Hr Compliance Plan'}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceVerificationMatrix;
