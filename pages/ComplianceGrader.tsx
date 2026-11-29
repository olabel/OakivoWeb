import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, RotateCcw, FileDown, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import { analytics } from '../utils/analytics';
import { exportExecutiveBriefPdf } from '../utils/pdfExport';

export const ComplianceGrader: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [trackedCompletion, setTrackedCompletion] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const questions = [
    {
      id: 'residency',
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
      id: 'iam',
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
      id: 'encryption',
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
      id: 'evidence',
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

  const totalScore = Object.values(answers).reduce((acc, curr) => acc + curr, 0);

  const getTier = (score: number) => {
    if (score >= 85) return { grade: 'A', statusEn: 'Enterprise Ready & Sovereign Compliant', statusFr: 'Conforme et Prêt pour l’Entreprise', color: 'text-[#23c694]' };
    if (score >= 60) return { grade: 'B', statusEn: 'Moderate Risk: Gaps in Audit Automation', statusFr: 'Risque Modéré: Lacunes d’Automatisation', color: 'text-[#85e1bf]' };
    return { grade: 'C', statusEn: 'Critical Exposure: Canadian Sovereignty & Access Gaps', statusFr: 'Exposition Critique: Vulnérabilités Majeures', color: 'text-amber-400' };
  };

  const handleSelect = (qId: string, pts: number) => {
    const nextAnswers = { ...answers, [qId]: pts };
    setAnswers(nextAnswers);
    if (!trackedCompletion && Object.keys(nextAnswers).length === questions.length) {
      const score = Object.values(nextAnswers).reduce((acc, curr) => acc + curr, 0);
      const resultTier = getTier(score);
      setTrackedCompletion(true);
      analytics.trackEvent('diagnostic_completed', {
        tool: 'compliance_grader',
        score,
        grade: resultTier.grade
      });
    }
  };

  const tier = getTier(totalScore);

  const handleExportPdf = async () => {
    setIsExporting(true);
    try {
      const selectedDetails = questions.map((q) => {
        const pts = answers[q.id] ?? 0;
        const picked = q.options.find((o) => o.points === pts) || q.options[0];
        return `${isFr ? q.titleFr : q.titleEn}: ${isFr ? picked.labelFr : picked.labelEn} (${pts}/25)`;
      });

      const nextSteps = totalScore >= 85
        ? (isFr
            ? [
                'Maintenir les journaux d’audit immuables et la rotation automatique des clés KMS dans ca-central-1.',
                'Valider trimestriellement la conformité continue SOC 2 Type II et Loi 25 sans intervention manuelle.'
              ]
            : [
                'Maintain immutable audit trails and automated KMS key rotation in Canadian ca-central-1 regions.',
                'Run quarterly automated Policy-as-Code verification for continuous SOC 2 Type II & Law 25 alignment.'
              ])
        : (isFr
            ? [
                'Isoler l’ensemble des charges de données clients dans AWS ca-central-1 (Montréal) ou Azure Canada Central.',
                'Activer le MFA matériel et le principe du moindre privilège sur tous les comptes d’infrastructure.',
                'Déployer des collecteurs automatisés de preuves pour LPRPDE, Loi 25 et SOC 2 en moins de 48 h.'
              ]
            : [
                'Pin customer workloads and encrypted backups strictly to AWS ca-central-1 or Azure Canada Central.',
                'Enforce hardware MFA and least-privilege IAM boundaries across all cloud & CI/CD accounts.',
                'Deploy continuous Policy-as-Code evidence collectors for PIPEDA, Quebec Law 25, and SOC 2 readiness.'
              ]);

      await exportExecutiveBriefPdf({
        filename: `Oakivo-Compliance-Brief-Grade-${tier.grade}.pdf`,
        badge: isFr ? 'Synthèse Exécutive de Conformité' : 'Executive Compliance Brief',
        title: isFr ? 'Évaluation Souveraineté Cloud & Réglementaire' : 'Canadian Cloud Sovereignty & Compliance Assessment',
        subtitle: isFr ? 'LPRPDE · Loi 25 Québec · SOC 2 Type II · Projet de loi C-26' : 'PIPEDA · Quebec Law 25 · SOC 2 Type II · Bill C-26',
        scoreLabel: isFr ? 'Score Global de Conformité' : 'Diagnostic Compliance Score',
        scoreValue: `${totalScore} / 100 (Grade ${tier.grade})`,
        statusLabel: isFr ? tier.statusFr : tier.statusEn,
        metrics: [
          { label: isFr ? 'Résidence' : 'Residency', value: `${answers.residency ?? 0} / 25` },
          { label: 'IAM Zero-Trust', value: `${answers.iam ?? 0} / 25` },
          { label: isFr ? 'Chiffrement' : 'Encryption', value: `${answers.encryption ?? 0} / 25` },
          { label: isFr ? 'Preuves d’Audit' : 'Audit Evidence', value: `${answers.evidence ?? 0} / 25` }
        ],
        sections: [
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
            {questions.map((q, idx) => (
              <div key={q.id} className="nova-card p-7 sm:p-8 space-y-5">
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
                        className={`w-full p-4 rounded-xl text-left text-xs sm:text-sm font-mono transition-all border flex items-center justify-between cursor-pointer ${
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
            ))}
          </div>

          {/* Results Card */}
          {Object.keys(answers).length === questions.length && (
            <div className="p-8 sm:p-10 rounded-3xl bg-[#070a09] border border-[#23c694]/45 shadow-2xl text-center space-y-6">
              <div className="space-y-2">
                <span className="nova-eyebrow text-[#7c8581]">
                  {isFr ? 'SCORE GLOBAL DE CONFORMITÉ' : 'DIAGNOSTIC COMPLIANCE SCORE'}
                </span>
                <div className="text-5xl sm:text-6xl font-mono font-bold text-[#f7faf9] tracking-tight">
                  {totalScore} <span className="text-2xl text-[#7c8581]">/ 100</span>
                </div>
                <div className={`text-base sm:text-lg font-mono font-bold ${tier.color}`}>
                  Grade {tier.grade} · {isFr ? tier.statusFr : tier.statusEn}
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
                <Link
                  to={`/booking?focus=sovereign_cloud_security&source=compliance-grader&score=${totalScore}&grade=${tier.grade}`}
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
                  onClick={() => { setAnswers({}); setTrackedCompletion(false); }}
                  className="px-5 py-3.5 rounded-full bg-[#0a0e0c] border border-[#1e2d27] text-[#a8b0ad] hover:text-[#f7faf9] font-mono text-xs transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>{isFr ? 'Réinitialiser le Test' : 'Reset Diagnostic'}</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default ComplianceGrader;
