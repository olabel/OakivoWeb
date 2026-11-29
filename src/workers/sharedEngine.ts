export interface ComplianceAnswers {
  residency?: number;
  iam?: number;
  encryption?: number;
  evidence?: number;
}

export interface FrameworkScore {
  id: 'pipeda' | 'law25' | 'soc2' | 'billc26' | 'osfib13';
  name: string;
  readinessPct: number;
  status: 'compliant' | 'partial' | 'critical';
  gapSummaryEn: string;
  gapSummaryFr: string;
}

export interface RemediationTask {
  priority: 'P0' | 'P1' | 'P2';
  domain: string;
  actionEn: string;
  actionFr: string;
  effortDays: number;
  impactPct: number;
}

export interface ComplianceEvaluationResult {
  totalScore: number;
  grade: 'A' | 'B' | 'C';
  statusEn: string;
  statusFr: string;
  colorClass: string;
  peerPercentile: number;
  estimatedAuditPrepDays: number;
  p50AnnualExposureCad: number;
  p90AnnualExposureCad: number;
  frameworks: FrameworkScore[];
  remediationQueue: RemediationTask[];
  computeTimeMs: number;
  executedOffThread: boolean;
}

export interface RiskQuestionMeta {
  category: string;
  title: string;
}

export interface DomainBreakdownItem {
  category: string;
  title: string;
  score: number;
  maxScore: number;
  pct: number;
  baselineDeltaPct: number;
  riskWeight: number;
}

export interface RiskEvaluationResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  maturityLevelEn: string;
  maturityLevelFr: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  peerPercentile: number;
  annualizedExposureCad: number;
  postSprintResidualCad: number;
  riskReductionPct: number;
  domainBreakdown: DomainBreakdownItem[];
  remediationActionsEn: string[];
  remediationActionsFr: string[];
  computeTimeMs: number;
  executedOffThread: boolean;
}

// Fast deterministic PRNG so Monte Carlo iterations are reproducible for any answer profile
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function runExposureMonteCarlo(
  seed: number,
  vulnerabilityRatio: number,
  baseIncidentSeverityCad: number,
  iterations = 5000
): { p50: number; p90: number } {
  const rand = mulberry32(seed);
  const samples = new Float64Array(iterations);
  const clampedVuln = Math.min(1, Math.max(0.05, vulnerabilityRatio));

  for (let i = 0; i < iterations; i++) {
    // Log-normal-like right-skewed loss distribution driven by posture gaps
    const u1 = Math.max(1e-6, rand());
    const u2 = rand();
    const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
    const freqFactor = rand() < 0.25 + clampedVuln * 0.65 ? 1 : 0.18;
    const severityMultiplier = Math.exp(0.45 * z) * (0.35 + clampedVuln * 1.45);
    samples[i] = baseIncidentSeverityCad * freqFactor * severityMultiplier;
  }

  samples.sort();
  const p50 = Math.round(samples[Math.floor(iterations * 0.5)] / 500) * 500;
  const p90 = Math.round(samples[Math.floor(iterations * 0.9)] / 500) * 500;
  return { p50, p90 };
}

export function evaluateComplianceMatrix(
  answers: ComplianceAnswers,
  executedOffThread = false
): ComplianceEvaluationResult {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();

  const residency = answers.residency ?? 0;
  const iam = answers.iam ?? 0;
  const encryption = answers.encryption ?? 0;
  const evidence = answers.evidence ?? 0;
  const totalScore = residency + iam + encryption + evidence;

  const grade: 'A' | 'B' | 'C' = totalScore >= 85 ? 'A' : totalScore >= 60 ? 'B' : 'C';
  const statusEn =
    grade === 'A'
      ? 'Enterprise Ready & Sovereign Compliant'
      : grade === 'B'
        ? 'Moderate Risk: Gaps in Audit Automation'
        : 'Critical Exposure: Canadian Sovereignty & Access Gaps';
  const statusFr =
    grade === 'A'
      ? 'Conforme et Prêt pour l’Entreprise'
      : grade === 'B'
        ? 'Risque Modéré: Lacunes d’Automatisation'
        : 'Exposition Critique: Vulnérabilités Majeures';
  const colorClass =
    grade === 'A' ? 'text-[#23c694]' : grade === 'B' ? 'text-[#85e1bf]' : 'text-amber-400';

  const rPct = residency / 25;
  const iPct = iam / 25;
  const ePct = encryption / 25;
  const aPct = evidence / 25;

  const weighted = (wR: number, wI: number, wE: number, wA: number) =>
    Math.round((rPct * wR + iPct * wI + ePct * wE + aPct * wA) * 100);

  const buildStatus = (pct: number): FrameworkScore['status'] =>
    pct >= 82 ? 'compliant' : pct >= 55 ? 'partial' : 'critical';

  const pipedaPct = weighted(0.35, 0.25, 0.25, 0.15);
  const law25Pct = weighted(0.35, 0.2, 0.2, 0.25);
  const soc2Pct = weighted(0.1, 0.3, 0.25, 0.35);
  const billC26Pct = weighted(0.25, 0.25, 0.25, 0.25);
  const osfiPct = weighted(0.2, 0.25, 0.25, 0.3);

  const frameworks: FrameworkScore[] = [
    {
      id: 'pipeda',
      name: 'PIPEDA (Federal)',
      readinessPct: pipedaPct,
      status: buildStatus(pipedaPct),
      gapSummaryEn:
        residency < 25
          ? 'Cross-border sub-processor routing increases Federal Privacy accountability risk.'
          : 'Domestic custody aligned with Federal Principle 4.7 safeguards.',
      gapSummaryFr:
        residency < 25
          ? 'Le transit transfrontalier augmente l’exposition aux exigences fédérales LPRPDE.'
          : 'Garde nationale conforme aux mesures de protection LPRPDE.'
    },
    {
      id: 'law25',
      name: 'Quebec Law 25 / Loi 25',
      readinessPct: law25Pct,
      status: buildStatus(law25Pct),
      gapSummaryEn:
        law25Pct < 80
          ? 'Requires EFVP Privacy Impact residency pinning & immutable access logs.'
          : 'Meets Quebec CAI transfer assessment & encryption expectations.',
      gapSummaryFr:
        law25Pct < 80
          ? 'Requiert le verrouillage EFVP au Canada et des journaux d’accès immuables.'
          : 'Conforme aux attentes d’évaluation EFVP de la CAI.'
    },
    {
      id: 'soc2',
      name: 'SOC 2 Type II',
      readinessPct: soc2Pct,
      status: buildStatus(soc2Pct),
      gapSummaryEn:
        evidence < 25
          ? 'Manual evidence gathering delays enterprise vendor security questionnaires.'
          : 'Continuous control monitoring satisfies Trust Services Criteria.',
      gapSummaryFr:
        evidence < 25
          ? 'La collecte manuelle ralentit les vérifications de sécurité corporatives.'
          : 'Télémétrie continue alignée avec les critères SOC 2 Type II.'
    },
    {
      id: 'billc26',
      name: 'Bill C-26 (CCSA)',
      readinessPct: billC26Pct,
      status: buildStatus(billC26Pct),
      gapSummaryEn:
        iam < 25 || encryption < 25
          ? 'Supply-chain credential & telemetry hardening needed for critical systems.'
          : 'Strong Zero-Trust boundary and incident auditability posture.',
      gapSummaryFr:
        iam < 25 || encryption < 25
          ? 'Durcissement IAM et rotation KMS requis pour systèmes critiques.'
          : 'Périmètre Zéro Confiance solide et traçabilité immédiate.'
    },
    {
      id: 'osfib13',
      name: 'OSFI B-13',
      readinessPct: osfiPct,
      status: buildStatus(osfiPct),
      gapSummaryEn:
        osfiPct < 80
          ? 'Expand automated disaster recovery proof & key management custody.'
          : 'Cyber resilience & technology risk controls verified.',
      gapSummaryFr:
        osfiPct < 80
          ? 'Renforcer la preuve continue de reprise et la gestion des clés KMS.'
          : 'Contrôles de cyber-résilience et gouvernance vérifiés.'
    }
  ];

  const remediationQueue: RemediationTask[] = [];
  if (residency < 25) {
    remediationQueue.push({
      priority: 'P0',
      domain: 'ca-central-1',
      actionEn: 'Isolate production databases, snapshots, and inference logs strictly within AWS ca-central-1 (Montreal) or Azure Canada Central.',
      actionFr: 'Isoler les bases de production et sauvegardes exclusivement dans AWS ca-central-1 (Montréal) ou Azure Canada Central.',
      effortDays: 4,
      impactPct: 25
    });
  }
  if (iam < 25) {
    remediationQueue.push({
      priority: iam === 0 ? 'P0' : 'P1',
      domain: 'Zero-Trust IAM',
      actionEn: 'Enforce FIDO2/hardware MFA and short-lived least-privilege IAM roles across all cloud and ERP administrative accounts.',
      actionFr: 'Activer le MFA matériel et les rôles à moindre privilège éphémères sur tous les comptes cloud et ERP.',
      effortDays: 3,
      impactPct: 24
    });
  }
  if (encryption < 25) {
    remediationQueue.push({
      priority: encryption === 0 ? 'P0' : 'P1',
      domain: 'KMS & TLS 1.3',
      actionEn: 'Deploy Customer Managed Keys (AES-256) with automated 90-day rotation and strict mTLS 1.3 transport enforcement.',
      actionFr: 'Déployer des clés gérées par le client (AES-256) avec rotation à 90 jours et mTLS 1.3 obligatoire.',
      effortDays: 3,
      impactPct: 22
    });
  }
  if (evidence < 25) {
    remediationQueue.push({
      priority: 'P1',
      domain: 'Policy-as-Code',
      actionEn: 'Wire automated compliance telemetry collectors for 48-hour PIPEDA, Law 25, and SOC 2 evidence package generation.',
      actionFr: 'Connecter les collecteurs continus de preuves pour générer vos dossiers LPRPDE, Loi 25 et SOC 2 en moins de 48 h.',
      effortDays: 4,
      impactPct: 25
    });
  }
  if (remediationQueue.length === 0) {
    remediationQueue.push({
      priority: 'P2',
      domain: 'Continuous Drift Watch',
      actionEn: 'Maintain automated quarterly Policy-as-Code verification and KMS key rotation attestations across ca-central-1.',
      actionFr: 'Maintenir les attestations trimestrielles Policy-as-Code et la rotation automatique des clés KMS dans ca-central-1.',
      effortDays: 2,
      impactPct: 10
    });
  }

  const seed = 4100 + residency * 31 + iam * 17 + encryption * 13 + evidence * 7;
  const vulnRatio = 1 - totalScore / 100;
  const { p50, p90 } = runExposureMonteCarlo(seed, vulnRatio, 185000, 5000);
  const estimatedAuditPrepDays = evidence >= 25 ? 2 : evidence >= 10 ? 14 : 38;
  const peerPercentile = Math.min(99, Math.max(8, Math.round(12 + totalScore * 0.86)));

  const end = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    totalScore,
    grade,
    statusEn,
    statusFr,
    colorClass,
    peerPercentile,
    estimatedAuditPrepDays,
    p50AnnualExposureCad: p50,
    p90AnnualExposureCad: p90,
    frameworks,
    remediationQueue,
    computeTimeMs: Number(Math.max(0.1, end - start).toFixed(2)),
    executedOffThread
  };
}

const DOMAIN_RISK_WEIGHTS = [1.25, 1.3, 1.15, 1.1, 1.2];
const CANADIAN_PEER_BASELINES = [68, 72, 64, 60, 58];

export function evaluateRiskPosture(
  answers: Record<number, number>,
  domains: RiskQuestionMeta[],
  executedOffThread = false
): RiskEvaluationResult {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();

  let weightedSum = 0;
  let weightedMax = 0;
  let rawTotal = 0;
  const maxRaw = Math.max(10, domains.length * 10);

  const domainBreakdown: DomainBreakdownItem[] = domains.map((d, idx) => {
    const score = answers[idx] ?? 0;
    const weight = DOMAIN_RISK_WEIGHTS[idx] ?? 1;
    const pct = Math.round((score / 10) * 100);
    const baseline = CANADIAN_PEER_BASELINES[idx] ?? 65;

    rawTotal += score;
    weightedSum += score * weight;
    weightedMax += 10 * weight;

    return {
      category: d.category,
      title: d.title,
      score,
      maxScore: 10,
      pct,
      baselineDeltaPct: pct - baseline,
      riskWeight: weight
    };
  });

  const percentage = Math.round(((weightedMax > 0 ? weightedSum / weightedMax : 0) * 0.35 + (rawTotal / maxRaw) * 0.65) * 100);

  let maturityLevelEn = 'Critical Risk';
  let maturityLevelFr = 'Risque Critique';
  let colorClass = 'text-rose-400';
  let bgClass = 'bg-rose-500/10';
  let borderClass = 'border-rose-500/30';

  if (percentage >= 80) {
    maturityLevelEn = 'Elite (Zero-Trust)';
    maturityLevelFr = 'Élite (Zéro Confiance)';
    colorClass = 'text-[#23c694]';
    bgClass = 'bg-[#0f5e4a]/20';
    borderClass = 'border-[#23c694]/40';
  } else if (percentage >= 50) {
    maturityLevelEn = 'Advanced';
    maturityLevelFr = 'Avancé';
    colorClass = 'text-[#85e1bf]';
    bgClass = 'bg-[#0f5e4a]/15';
    borderClass = 'border-[#23c694]/30';
  } else if (percentage >= 30) {
    maturityLevelEn = 'Developing';
    maturityLevelFr = 'En Développement';
    colorClass = 'text-amber-400';
    bgClass = 'bg-amber-500/10';
    borderClass = 'border-amber-500/30';
  }

  const seed = domainBreakdown.reduce((acc, item, i) => acc + item.score * (i + 11) * 19, 8900);
  const vulnRatio = 1 - percentage / 100;
  const { p50 } = runExposureMonteCarlo(seed, vulnRatio, 260000, 5000);
  const postSprintPct = Math.min(96, Math.max(percentage + 14, 86));
  const { p50: residualP50 } = runExposureMonteCarlo(seed + 99, 1 - postSprintPct / 100, 260000, 2500);
  const riskReductionPct = Math.max(12, Math.min(89, Math.round(((p50 - residualP50) / Math.max(1, p50)) * 100)));

  // Sort weakest domains first for concrete remediation queue
  const weakest = [...domainBreakdown].sort((a, b) => a.pct - b.pct);
  const remediationActionsEn: string[] = [];
  const remediationActionsFr: string[] = [];

  if (percentage >= 80) {
    remediationActionsEn.push(
      'Maintain OPA Gatekeeper admission controls and Cosign container verification in CI/CD.',
      'Schedule quarterly Policy-as-Code verification for continuous SOC 2 Type II and Law 25 alignment.'
    );
    remediationActionsFr.push(
      'Maintenir les contrôles OPA Gatekeeper et la vérification cryptographique Cosign sur tous les déploiements.',
      'Automatiser l’export continu de preuves SOC 2 Type II et Loi 25.'
    );
  } else {
    weakest.slice(0, 3).forEach((w) => {
      remediationActionsEn.push(
        `[${w.category} · ${w.pct}%] Enforce Zero-Trust isolation, automated Policy-as-Code controls, and Canadian ca-central-1 residency verification.`
      );
      remediationActionsFr.push(
        `[${w.category} · ${w.pct}%] Déployer l’isolation Zéro Confiance, les contrôles Policy-as-Code et le verrouillage souverain ca-central-1.`
      );
    });
  }

  const peerPercentile = Math.min(99, Math.max(6, Math.round(8 + percentage * 0.9)));
  const end = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    totalScore: rawTotal,
    maxScore: maxRaw,
    percentage,
    maturityLevelEn,
    maturityLevelFr,
    colorClass,
    bgClass,
    borderClass,
    peerPercentile,
    annualizedExposureCad: p50,
    postSprintResidualCad: Math.min(p50, residualP50),
    riskReductionPct,
    domainBreakdown,
    remediationActionsEn,
    remediationActionsFr,
    computeTimeMs: Number(Math.max(0.1, end - start).toFixed(2)),
    executedOffThread
  };
}
