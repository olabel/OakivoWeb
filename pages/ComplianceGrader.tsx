import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, ArrowRight, RotateCcw, FileDown, Loader2, ShieldCheck, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import SEO from '../components/SEO';
import NovaCard from '../components/NovaCard';
import { useLanguage } from '../context/LanguageContext';
import { analytics } from '../utils/analytics';
import { exportExecutiveBriefPdf } from '../utils/pdfExport';
import { evaluateComplianceAsync } from '../utils/diagnosticWorkerClient';
import { evaluateComplianceMatrix, type ComplianceEvaluationResult } from '../src/workers/sharedEngine';

const QUESTIONS = [
  {
    id: 'residency' as const,
    titleEn: 'Data Residency & Sovereign Jurisdiction',
    titleFr: 'Résidence des Données & Souveraineté',
    descEn: 'Are corporate, customer, and backup records stored strictly within Canadian sovereign zones (AWS/Azure ca-central)?',
    descFr: 'Les données clients et sauvegardes sont-elles hébergées exclusivement au Canada (ca-central)?',
    options: [
      { labelEn: '100% strictly in Canadian ca-central regions', labelFr: '100% strictement dans les régions canadiennes', points: 25 },
      { labelEn: 'Mixed or uncertain multi-region US/Canada hosting', labelFr: 'Hébergement mixte ou incertain É.-U. / Canada', points: 10 },
      { labelEn: 'Hosted primarily in US without Canadian isolation', labelFr: 'Hébergé principalement aux É.-U.', points: 0 }
    ]
  },
  {
    id: 'iam' as const,
    titleEn: 'Zero Trust Identity & Access Management (IAM)',
    titleFr: 'Zéro Confiance & Gestion des Accès (IAM)',
    descEn: 'Do all staff and cloud infrastructure accounts enforce MFA and least-privilege role boundaries?',
    descFr: 'Tous les comptes et accès cloud appliquent-ils le MFA et le principe du moindre privilège?',
    options: [
      { labelEn: 'Mandatory hardware MFA and automated least-privilege policies', labelFr: 'MFA matériel obligatoire et politiques de moindre privilège', points: 25 },
      { labelEn: 'Basic MFA on key accounts, but manual admin privileges', labelFr: 'MFA basique sur certains comptes, privilèges manuels', points: 12 },
      { labelEn: 'Shared credentials or no centralized MFA enforcement', labelFr: 'Identifiants partagés ou pas de MFA centralisé', points: 0 }
    ]
  },
  {
    id: 'encryption' as const,
    titleEn: 'Encryption at Rest & in Transit',
    titleFr: 'Chiffrement au Repos et en Transit',
    descEn: 'Is all data encrypted using customer-managed keys (AES-256) and TLS 1.3 across all communication buses?',
    descFr: 'Les données sont-elles chiffrées en AES-256 avec clés gérées et TLS 1.3 en transit?',
    options: [
      { labelEn: 'AES-256 with rotation and enforced TLS 1.3 mTLS', labelFr: 'AES-256 avec rotation et TLS 1.3 mTLS obligatoire', points: 25 },
      { labelEn: 'Standard provider-managed encryption without custom audits', labelFr: 'Chiffrement standard sans audit des clés', points: 15 },
      { labelEn: 'Unencrypted stores or legacy TLS 1.0/1.1 protocols', labelFr: 'Stockages non chiffrés ou protocoles obsolètes', points: 0 }
    ]
  },
  {
    id: 'evidence' as const,
    titleEn: 'Automated Audit Evidence & Logging',
    titleFr: 'Preuves d’Audit Automatisées & Télémétrie',
    descEn: 'Can you produce automated audit evidence for PIPEDA, Quebec Law 25, or SOC 2 in under 48 hours?',
    descFr: 'Pouvez-vous fournir des preuves d’audit pour LPRPDE ou Loi 25 en moins de 48 heures?',
    options: [
      { labelEn: 'Automated continuous evidence collectors with immutable logs', labelFr: 'Collecteurs automatisés continus et journaux immuables', points: 25 },
      { labelEn: 'Manual compilation taking 1–2 weeks of engineering time', labelFr: 'Compilation manuelle nécessitant 1 à 2 semaines d’ingénieurs', points: 10 },
      { labelEn: 'No structured evidence collection currently implemented', labelFr: 'Aucune collecte structurée de preuves', points: 0 }
    ]
  }
];

export const ComplianceGrader: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [trackedCompletion, setTrackedCompletion] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isComputing, setIsComputing] = useState(false);
  const [evaluation, setEvaluation] = useState<ComplianceEvaluationResult | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const isComplete = Object.keys(answers).length === QUESTIONS.length;

  useEffect(() => {
    if (!isComplete) {
      setEvaluation(null);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setIsComputing(true);

    evaluateComplianceAsync(
      {
        residency: answers.residency ?? 0,
        iam: answers.iam ?? 0,
        encryption: answers.encryption ?? 0,
        evidence: answers.evidence ?? 0
      },
      controller.signal
    )
      .then((res) => {
        if (controller.signal.aborted) return;
        setEvaluation(res);
        setIsComputing(false);

        if (!trackedCompletion) {
          setTrackedCompletion(true);
          analytics.trackEvent('diagnostic_completed', {
            tool: 'compliance_grader',
            score: res.totalScore,
            grade: res.grade
          });
        }
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        const fallback = evaluateComplianceMatrix(
          {
            residency: answers.residency ?? 0,
            iam: answers.iam ?? 0,
            encryption: answers.encryption ?? 0,
            evidence: answers.evidence ?? 0
          },
          false
        );
        setEvaluation(fallback);
        setIsComputing(false);
      });

    return () => controller.abort();
  }, [answers, isComplete, trackedCompletion]);

  const handleSelect = (qId: string, pts: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: pts }));
  };

  const handleExportPdf = async () => {
    const result =
      evaluation ||
      evaluateComplianceMatrix(
        {
          residency: answers.residency ?? 0,
          iam: answers.iam ?? 0,
          encryption: answers.encryption ?? 0,
          evidence: answers.evidence ?? 0
        },
        false
      );

    setIsExporting(true);
    try {
      const selectedDetails = QUESTIONS.map((q) => {
        const pts = answers[q.id] ?? 0;
        const picked = q.options.find((o) => o.points === pts) || q.options[0];
        return `${isFr ? q.titleFr : q.titleEn}: ${isFr ? picked.labelFr : picked.labelEn} (${pts}/25)`;
      });

      const frameworkSummary = result.frameworks.map(
        (fw) => `${fw.name}: ${fw.readinessPct}% — ${isFr ? fw.gapSummaryFr : fw.gapSummaryEn}`
      );

      const nextSteps = result.remediationQueue.map(
        (t) => `[${t.priority} · ${t.domain} · ${t.effortDays}d] ${isFr ? t.actionFr : t.actionEn}`
      );

      await exportExecutiveBriefPdf({
        filename: `Oakivo-Compliance-Brief-Grade-${result.grade}.pdf`,
        badge: isFr ? 'Synthèse Exécutive de Conformité' : 'Executive Compliance Brief',
        title: isFr ? 'Évaluation Souveraineté Cloud & Réglementaire' : 'Canadian Cloud Sovereignty & Compliance Assessment',
        subtitle: isFr ? 'LPRPDE · Loi 25 Québec · SOC 2 Type II · Projet de loi C-26 · OSFI B-13' : 'PIPEDA · Quebec Law 25 · SOC 2 Type II · Bill C-26 · OSFI B-13',
        scoreLabel: isFr ? 'Score Global de Conformité' : 'Diagnostic Compliance Score',
        scoreValue: `${result.totalScore} / 100 (Grade ${result.grade})`,
        statusLabel: isFr ? result.statusFr : result.statusEn,
        metrics: [
          { label: isFr ? 'Résidence' : 'Residency', value: `${answers.residency ?? 0} / 25` },
          { label: 'IAM Zero-Trust', value: `${answers.iam ?? 0} / 25` },
          { label: isFr ? 'Chiffrement' : 'Encryption', value: `${answers.encryption ?? 0} / 25` },
          { label: isFr ? 'Exposition P50' : 'P50 Exposure', value: `$${result.p50AnnualExposureCad.toLocaleString()} CAD` }
        ],
        sections: [
          {
            heading: isFr ? 'Matrice Réglementaire Canadienne' : 'Canadian Regulatory Framework Readiness',
            items: frameworkSummary
          },
          {
            heading: isFr ? 'Réponses Enregistrées' : 'Assessment Selections',
            items: selectedDetails
          },
          {
            heading: isFr ? 'Actions Prioritaires (14 Jours)' : 'Priority Remediation Actions (14-Day Sprint)',
            items: nextSteps
          }
        ],
        isFr
      });
      toast.success(isFr ? 'Synthèse PDF téléchargée' : 'Executive Brief PDF downloaded');
    } catch (err) {
      console.error('PDF export error:', err);
      toast.error(isFr ? 'Impossible de générer le PDF' : 'Could not export PDF');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <SEO
        title={isFr ? "Évaluateur de Conformité & Risque Infonuagique | Oakivo" : "Canadian Compliance Readiness Grader | Oakivo"}
        description={isFr ? "Évaluez votre posture de souveraineté infonuagique et votre conformité LPRPDE, Loi 25 et SOC 2." : "Assess your cloud sovereignty and security posture against PIPEDA, Quebec Law 25, and SOC 2 criteria."}
        canonical="/compliance-grader"
      />

      <div className="bg-[#000000] min-h-screen pt-32 pb-24 px-6 sm:px-8">
        <div className="container mx-auto max-w-4xl space-y-12">

          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <span className="nova-eyebrow text-[#23c694]">
              {isFr ? 'OUTIL D’ÉVALUATION EN LIGNE' : 'INSTITUTIONAL DIAGNOSTIC TOOL'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#f7faf9] tracking-tight">
              {isFr ? 'Évaluateur de Maturité Réglementaire' : 'Canadian Compliance & Sovereignty Grader'}
            </h1>
            <p className="text-[#a8b0ad] text-sm font-light leading-relaxed">
              {isFr
                ? 'Évaluez en 2 minutes votre exposition aux exigences fédérales (LPRPDE), québécoises (Loi 25) et aux audits SOC 2 Type II de vos clients corporatifs.'
                : 'Benchmark your cloud security, Canadian data residency, and audit posture in 2 minutes against federal PIPEDA, Law 25, and enterprise SOC 2 standards.'}
            </p>
            <div className="pt-1 flex flex-wrap justify-center gap-3 text-[11px] font-mono">
              <Link to="/compliance/law-25" className="text-[#23c694] hover:text-[#85e1bf] underline">
                {isFr ? 'Guide Architecture Loi 25 Québec →' : 'Quebec Law 25 Architecture Guide →'}
              </Link>
              <span className="text-[#7c8581]">•</span>
              <Link to="/compliance/bill-c26" className="text-[#a8b0ad] hover:text-[#f7faf9] underline">
                {isFr ? 'Projet de loi C-26 →' : 'Bill C-26 Blueprint →'}
              </Link>
            </div>
          </div>

          <div className="space-y-8">
            {QUESTIONS.map((q, idx) => (
              <NovaCard key={q.id} className="p-7 sm:p-8" hoverLift={-2}>
                <div className="space-y-5">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-[#23c694] font-bold">0{idx + 1}</div>
                    <h3 className="text-lg sm:text-xl font-display font-bold text-[#f7faf9]">{isFr ? q.titleFr : q.titleEn}</h3>
                    <p className="text-[#a8b0ad] text-xs sm:text-sm font-light">{isFr ? q.descFr : q.descEn}</p>
                  </div>

                  <div className="space-y-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = answers[q.id] === opt.points;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleSelect(q.id, opt.points)}
                          className={`w-full p-4 rounded-xl text-left text-xs sm:text-sm font-mono transition-colors duration-150 border flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-[#0f5e4a]/25 border-[#23c694] text-[#f7faf9] font-semibold shadow-lg shadow-[#23c694]/10'
                              : 'bg-[#040706] border-[#1e2d27] text-[#a8b0ad] hover:border-[#23c694]/40 hover:text-[#f7faf9]'
                          }`}
                        >
                          <span>{isFr ? opt.labelFr : opt.labelEn}</span>
                          {isSelected && <CheckCircle2 size={16} className="text-[#23c694] shrink-0 ml-3" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </NovaCard>
            ))}
          </div>

          {/* Results Card computed off-thread */}
          {isComplete && (
            <NovaCard className="rounded-3xl border-[#23c694]/45 shadow-2xl p-8 sm:p-10 space-y-8" hoverLift={-2}>
              {isComputing || !evaluation ? (
                <div className="py-10 flex flex-col items-center justify-center gap-3 text-center">
                  <Loader2 size={24} className="animate-spin text-[#23c694]" />
                  <p className="text-xs font-mono text-[#a8b0ad]">
                    {isFr
                      ? 'Évaluation multicritères LPRPDE · Loi 25 · SOC 2 en cours...'
                      : 'Running multi-framework Monte Carlo compliance evaluation...'}
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-center space-y-2">
                    <span className="nova-eyebrow text-[#7c8581]">
                      {isFr ? 'SCORE GLOBAL DE CONFORMITÉ' : 'DIAGNOSTIC COMPLIANCE SCORE'}
                    </span>
                    <div className="text-5xl sm:text-6xl font-mono font-bold text-[#f7faf9] tracking-tight tabular-nums">
                      {evaluation.totalScore} <span className="text-2xl text-[#7c8581]">/ 100</span>
                    </div>
                    <div className={`text-base sm:text-lg font-mono font-bold ${evaluation.colorClass}`}>
                      Grade {evaluation.grade} · {isFr ? evaluation.statusFr : evaluation.statusEn}
                    </div>
                  </div>

                  {/* Quantitative Exposure & Readiness Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#1e2d27]">
                    <div className="p-4 rounded-xl bg-[#040706] border border-[#1e2d27] space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#7c8581] block">
                        {isFr ? 'Centile Pairs Canadiens' : 'Canadian Peer Percentile'}
                      </span>
                      <span className="text-2xl font-mono font-bold text-white tabular-nums">
                        Top {100 - evaluation.peerPercentile}%
                      </span>
                    </div>
                    <div className="p-4 rounded-xl bg-[#040706] border border-[#1e2d27] space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#7c8581] block">
                        {isFr ? 'Exposition Annuelle (P50)' : 'Modeled Exposure (P50)'}
                      </span>
                      <span className="text-2xl font-mono font-bold text-[#d4a373] tabular-nums">
                        ${evaluation.p50AnnualExposureCad.toLocaleString()} CAD
                      </span>
                    </div>
                    <div className="p-4 rounded-xl bg-[#040706] border border-[#1e2d27] space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#7c8581] block">
                        {isFr ? 'Délai Préparation Audit' : 'Est. Audit Prep Window'}
                      </span>
                      <span className="text-2xl font-mono font-bold text-[#23c694] tabular-nums">
                        {evaluation.estimatedAuditPrepDays} {isFr ? 'Jours' : 'Days'}
                      </span>
                    </div>
                  </div>

                  {/* 5-Framework Regulatory Matrix */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between text-xs font-mono text-[#7c8581]">
                      <span className="uppercase tracking-wider text-[#23c694] font-semibold flex items-center gap-1.5">
                        <ShieldCheck size={14} />
                        {isFr ? 'Matrice Réglementaire Multi-Cadres' : 'Multi-Framework Regulatory Readiness'}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-[#7c8581] tabular-nums">
                        <Cpu size={11} className="text-[#23c694]" />
                        {evaluation.executedOffThread
                          ? isFr
                            ? `Calculé hors-thread (${evaluation.computeTimeMs} ms)`
                            : `Off-thread Worker (${evaluation.computeTimeMs} ms)`
                          : `${evaluation.computeTimeMs} ms`}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {evaluation.frameworks.map((fw) => (
                        <div key={fw.id} className="p-3.5 rounded-xl bg-[#040706] border border-[#1e2d27] space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="text-white font-semibold">{fw.name}</span>
                            <span
                              className={`tabular-nums font-bold ${
                                fw.status === 'compliant'
                                  ? 'text-[#23c694]'
                                  : fw.status === 'partial'
                                    ? 'text-[#d4a373]'
                                    : 'text-rose-400'
                              }`}
                            >
                              {fw.readinessPct}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-[#0c120f] overflow-hidden">
                            <div
                              className={`h-full transition-all duration-300 ${
                                fw.status === 'compliant'
                                  ? 'bg-[#23c694]'
                                  : fw.status === 'partial'
                                    ? 'bg-[#d4a373]'
                                    : 'bg-rose-400'
                              }`}
                              style={{ width: `${fw.readinessPct}%` }}
                            />
                          </div>
                          <p className="text-[11px] text-[#a8b0ad] font-light">
                            {isFr ? fw.gapSummaryFr : fw.gapSummaryEn}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Prioritized 14-Day Remediation Sequence */}
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#23c694] font-semibold block">
                      {isFr ? 'Séquence de Remédiation Prioritaire (Sprint 14 Jours)' : 'Prioritized Remediation Sequence (14-Day Sprint)'}
                    </span>
                    <div className="space-y-2">
                      {evaluation.remediationQueue.map((task, tIdx) => (
                        <div
                          key={tIdx}
                          className="p-3.5 rounded-xl bg-[#040706] border border-[#1e2d27] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                        >
                          <div className="space-y-0.5">
                            <div className="font-mono text-[11px] text-[#23c694] font-semibold">
                              {task.priority} · {task.domain}
                            </div>
                            <p className="text-[#dce3e0] font-light leading-relaxed">
                              {isFr ? task.actionFr : task.actionEn}
                            </p>
                          </div>
                          <div className="shrink-0 font-mono text-[11px] text-[#7c8581] tabular-nums sm:text-right">
                            <div>{task.effortDays}d {isFr ? 'effort' : 'sprint'}</div>
                            <div className="text-[#85e1bf]">+{task.impactPct}% {isFr ? 'score' : 'lift'}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
                    <Link
                      to={`/booking?focus=sovereign_cloud_security&source=compliance-grader&score=${evaluation.totalScore}&grade=${evaluation.grade}`}
                      className="kpmg-primary-btn px-7 py-3.5 text-xs flex items-center gap-2"
                    >
                      <span>{isFr ? 'Planifier une Remise à Niveau' : 'Schedule Hardening Architecture Review'}</span>
                      <ArrowRight size={14} />
                    </Link>
                    <button
                      type="button"
                      onClick={handleExportPdf}
                      disabled={isExporting}
                      className="nova-outline-btn px-6 py-3.5 text-xs font-mono disabled:opacity-60"
                    >
                      {isExporting ? <Loader2 size={14} className="animate-spin text-[#23c694]" /> : <FileDown size={14} className="text-[#23c694]" />}
                      <span>{isFr ? 'Exporter la Synthèse (PDF)' : 'Export Executive Brief (PDF)'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAnswers({});
                        setTrackedCompletion(false);
                        setEvaluation(null);
                      }}
                      className="px-5 py-3.5 rounded-full bg-[#0a0e0c] border border-[#1e2d27] text-[#a8b0ad] hover:text-[#f7faf9] font-mono text-xs transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <RotateCcw size={13} />
                      <span>{isFr ? 'Réinitialiser le Test' : 'Reset Diagnostic'}</span>
                    </button>
                  </div>
                </>
              )}
            </NovaCard>
          )}

        </div>
      </div>
    </>
  );
};

export default ComplianceGrader;
