import { toast } from 'sonner';
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield, AlertTriangle, CheckCircle, ShieldAlert, ArrowRight,
  Activity, Server, Lock, Loader2, Mail, User, Building,
  FileDown, RotateCcw, Cpu
} from 'lucide-react';
import SEO from '../components/SEO';
import NovaCard from '../components/NovaCard';
import { db } from '../utils/database';
import { analytics } from '../utils/analytics';
import { exportExecutiveBriefPdf } from '../utils/pdfExport';
import { evaluateRiskAsync } from '../utils/diagnosticWorkerClient';
import { evaluateRiskPosture, type RiskEvaluationResult } from '../src/workers/sharedEngine';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage, translations } from '../context/LanguageContext';

const QUESTION_ICONS = [
  <Server key="srv" size={24} className="text-[#23c694]" />,
  <Lock key="lck" size={24} className="text-[#23c694]" />,
  <Activity key="act" size={24} className="text-[#23c694]" />,
  <Shield key="shd" size={24} className="text-[#23c694]" />,
  <ShieldAlert key="sha" size={24} className="text-[#23c694]" />
];

const QUESTION_SCORES: number[][] = [
  [0, 3, 7, 10],
  [0, 4, 7, 10],
  [0, 3, 7, 10],
  [0, 4, 7, 10],
  [0, 3, 7, 10]
];

const RiskCalculator: React.FC = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const rcData = translations[language].risk_calculator;
  const questionsData = rcData.questions;

  const questions = questionsData.map((q: any, qIdx: number) => ({
    id: q.id ?? qIdx + 1,
    category: q.category,
    icon: QUESTION_ICONS[qIdx] || QUESTION_ICONS[0],
    title: q.title,
    options: (q.options || []).map((opt: any, oIdx: number) => ({
      id: opt.id || `${qIdx + 1}-${oIdx}`,
      label: opt.label,
      desc: opt.desc || '',
      score: QUESTION_SCORES[qIdx]?.[oIdx] ?? oIdx * 3
    }))
  }));

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [evaluation, setEvaluation] = useState<RiskEvaluationResult | null>(null);
  const workerAbortRef = useRef<AbortController | null>(null);

  const [formData, setFormData] = useState({ name: '', email: '', company: '' });
  const [honeypot, setHoneypot] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  useEffect(() => {
    return () => workerAbortRef.current?.abort();
  }, []);

  const handleSelectOption = (score: number) => {
    const next = { ...answers, [currentStep]: score };
    setAnswers(next);

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 180);
    } else {
      calculateResults(next);
    }
  };

  const calculateResults = async (finalAnswers?: Record<number, number>) => {
    const ans = finalAnswers || answers;
    const domains = questions.map((q) => ({ category: q.category, title: q.title }));

    workerAbortRef.current?.abort();
    const controller = new AbortController();
    workerAbortRef.current = controller;
    setIsAnalyzing(true);

    try {
      const [result] = await Promise.all([
        evaluateRiskAsync(ans, domains, controller.signal),
        new Promise((resolve) => setTimeout(resolve, 220))
      ]);
      if (controller.signal.aborted) return;

      setEvaluation(result);
      analytics.trackEvent('diagnostic_completed', {
        tool: 'risk_calculator',
        score: result.percentage
      });
      setIsAnalyzing(false);
      setShowResults(true);
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      const fallback = evaluateRiskPosture(ans, domains, false);
      setEvaluation(fallback);
      setIsAnalyzing(false);
      setShowResults(true);
    }
  };

  const domains = questions.map((q) => ({ category: q.category, title: q.title }));
  const activeEval = evaluation || evaluateRiskPosture(answers, domains, false);
  const percentage = activeEval.percentage;
  const maturityLevel = isFr ? activeEval.maturityLevelFr : activeEval.maturityLevelEn;
  const colorClass = activeEval.colorClass;
  const bgClass = activeEval.bgClass;
  const borderClass = activeEval.borderClass;

  const handleDownloadBrief = async () => {
    setIsExportingPdf(true);
    try {
      const domainFindings = activeEval.domainBreakdown.map(
        (d) => `${d.category}: ${d.score}/${d.maxScore} (${d.pct}% · ${d.baselineDeltaPct >= 0 ? '+' : ''}${d.baselineDeltaPct}% vs benchmark)`
      );
      const actions = isFr ? activeEval.remediationActionsFr : activeEval.remediationActionsEn;

      await exportExecutiveBriefPdf({
        filename: `Oakivo-Risk-Remediation-Brief-${percentage}.pdf`,
        badge: isFr ? 'Brief de Remédiation Sécurité Cloud' : 'Cloud Security Remediation Brief',
        title: isFr ? 'Évaluation de Maturité DevSecOps & Risque Cloud' : 'Cloud Security & Zero-Trust Maturity Brief',
        subtitle: isFr ? 'Synthèse exécutive générée pour votre infrastructure canadienne' : 'Executive posture summary for Canadian cloud workloads',
        scoreLabel: isFr ? 'Indice de Maturité Global' : 'Overall Security Maturity Score',
        scoreValue: `${percentage} / 100`,
        statusLabel: maturityLevel,
        metrics: [
          { label: isFr ? 'Score Brut' : 'Raw Points', value: `${activeEval.totalScore} / ${activeEval.maxScore}` },
          { label: isFr ? 'Exposition Annuelle' : 'Modeled Exposure', value: `$${activeEval.annualizedExposureCad.toLocaleString()} CAD` },
          { label: isFr ? 'Réduction Cible' : 'Post-Sprint Drop', value: `-${activeEval.riskReductionPct}%` }
        ],
        sections: [
          {
            heading: isFr ? 'Évaluation par Domaine' : 'Domain Breakdown',
            items: domainFindings
          },
          {
            heading: isFr ? 'Recommandations Prioritaires' : 'Priority Remediation Actions',
            items: actions
          }
        ],
        isFr
      });
      toast.success(isFr ? 'Brief PDF téléchargé' : 'Remediation Brief PDF downloaded');
    } catch (err) {
      console.error('PDF export failed:', err);
      toast.error(isFr ? 'Erreur lors de la génération PDF' : 'Could not export PDF brief');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      setIsSubmitted(true);
      return;
    }

    const emailTrimmed = formData.email.trim().toLowerCase();
    if (!formData.name.trim() || !formData.company.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setFormError(
        isFr
          ? 'Veuillez saisir votre nom, votre entreprise et un courriel professionnel valide.'
          : 'Please provide your full name, company name, and a valid work email address.'
      );
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    try {
      await db.saveEntry(
        'lead',
        {
          source: 'Risk Calculator',
          score: percentage,
          maturityLevel,
          name: formData.name.trim(),
          email: emailTrimmed,
          company: formData.company.trim()
        },
        { language }
      );
      setIsSubmitted(true);
      toast.success(
        isFr ? 'Demande d’audit transmise' : 'Audit Request Sent',
        {
          description: isFr
            ? 'Notre équipe sécurité analysera votre profil de risque et vous transmettra le rapport.'
            : 'Our security team will review your risk profile.'
        }
      );
    } catch (err) {
      console.error(err);
      toast.error(
        isFr ? 'Échec de la soumission' : 'Submission Failed',
        { description: isFr ? 'Veuillez réessayer.' : 'Please try again.' }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeQuestion = questions[currentStep] || questions[0];

  return (
    <>
      <SEO
        title={isFr
          ? 'Calculateur de Risque Sécurité Cloud & Conformité Canada | Oakivo'
          : 'Canadian Cloud Security Risk & Compliance Readiness Calculator | Oakivo'}
        description={isFr
          ? 'Évaluation interactive gratuite de votre maturité sécurité cloud au Canada : préparation SOC 2 Type II, conformité Loi 25 / LPRPDE et Projet de loi C-26.'
          : 'Free interactive cloud security risk assessment for Canadian tech leaders. Measure SOC 2 Type II audit readiness, Bill C-26 compliance gaps, and AWS/Kubernetes posture.'}
        keywords="SOC 2 Type II audit readiness checklist Canada, Bill C-26 Critical Cyber Systems compliance roadmap, cloud security risk assessment, DevSecOps Moncton, Cloud Security New Brunswick, Terraform AWS EKS hardening consultant"
        canonical="/risk-calculator"
      />
      <section className="pt-32 pb-24 px-6 min-h-screen bg-[#000000] relative flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-[#23c694]/10 blur-[140px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto max-w-4xl relative z-10 w-full">

          {!isAnalyzing && !showResults && (
            <div className="mb-12 text-center">
              <span className="nova-eyebrow text-[#23c694] mb-3">
                {isFr ? 'DIAGNOSTIC SÉCURITÉ INFONUAGIQUE' : 'CLOUD SECURITY POSTURE DIAGNOSTIC'}
              </span>
              <h1 className="text-3xl md:text-5xl font-display font-bold text-[#f7faf9] mb-4">
                {isFr ? (
                  <>Évaluation de Maturité <span className="text-[#23c694]">Sécurité Cloud</span></>
                ) : (
                  <>Cloud Security <span className="text-[#23c694]">Maturity Assessment</span></>
                )}
              </h1>
              <p className="text-[#a8b0ad] font-normal max-w-2xl mx-auto">
                {rcData.subtitle}
              </p>
            </div>
          )}

          <NovaCard className="p-6 md:p-10 shadow-2xl relative overflow-hidden min-h-[400px] flex flex-col justify-center" hoverLift={-2}>

            {/* Analyzing State */}
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 relative mb-8">
                  <div className="absolute inset-0 border-4 border-[#1e2d27] rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-[#23c694] rounded-full border-t-transparent animate-spin"></div>
                  <Shield className="absolute inset-0 m-auto text-[#23c694]" size={24} />
                </div>
                <h3 className="text-2xl font-display font-bold text-[#f7faf9] mb-2">
                  {isFr ? 'Simulation Web Worker en cours...' : 'Running Off-Thread Risk Simulation...'}
                </h3>
                <p className="text-[#7c8581] font-mono text-sm">
                  {isFr ? 'Modélisation Monte Carlo de l’exposition et pondération Zéro Confiance.' : 'Evaluating weighted Zero-Trust vectors and financial exposure bounds.'}
                </p>
              </motion.div>
            )}

            {/* Questions State */}
            {!isAnalyzing && !showResults && activeQuestion && (
              <div className="relative w-full">
                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-[#040706] border border-[#1e2d27] rounded-full mb-10 overflow-hidden">
                  <div
                    className="h-full bg-[#23c694] transition-all duration-300 ease-out"
                    style={{ width: `${(currentStep / questions.length) * 100}%` }}
                  ></div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#040706] flex items-center justify-center border border-[#1e2d27] shrink-0">
                        {activeQuestion.icon}
                      </div>
                      <div>
                        <div className="text-xs font-mono text-[#23c694] font-bold uppercase tracking-widest mb-1">
                          {isFr
                            ? `Étape ${currentStep + 1} sur ${questions.length} • ${activeQuestion.category}`
                            : `Step ${currentStep + 1} of ${questions.length} • ${activeQuestion.category}`}
                        </div>
                        <h2 className="text-xl md:text-2xl font-display font-bold text-[#f7faf9]">
                          {activeQuestion.title}
                        </h2>
                      </div>
                    </div>

                    <div className="grid gap-4 mt-8">
                      {activeQuestion.options.map((option: any) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectOption(option.score)}
                          className="w-full text-left p-5 rounded-xl border border-[#1e2d27] bg-[#040706] hover:bg-[#0f5e4a]/15 hover:border-[#23c694]/60 transition-colors duration-150 group flex items-start gap-4 focus:outline-none focus:ring-2 focus:ring-[#23c694]/80 cursor-pointer"
                        >
                          <div className="w-6 h-6 rounded-full border-2 border-[#1e2d27] group-hover:border-[#23c694] flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#23c694] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          </div>
                          <div>
                            <div className="text-[#f7faf9] font-medium mb-1 group-hover:text-[#23c694] transition-colors">{option.label}</div>
                            {option.desc && <div className="text-sm text-[#a8b0ad] font-normal">{option.desc}</div>}
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {/* Results State */}
            {!isAnalyzing && showResults && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
              >
                {/* Score & Worker Analytics Column */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
                  <div className="w-full flex items-center justify-between gap-2">
                    <span className="nova-eyebrow text-[#7c8581]">
                      {isFr ? 'Évaluation Terminée' : 'Assessment Complete'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#7c8581] tabular-nums">
                      <Cpu size={11} className="text-[#23c694]" />
                      {activeEval.executedOffThread
                        ? `Worker · ${activeEval.computeTimeMs}ms`
                        : `${activeEval.computeTimeMs}ms`}
                    </span>
                  </div>

                  <div className="relative">
                    <svg className="w-44 h-44 transform -rotate-90">
                      <circle cx="88" cy="88" r="80" className="stroke-[#1e2d27]" strokeWidth="11" fill="none" />
                      <circle
                        cx="88" cy="88" r="80"
                        className={`${colorClass} transition-all duration-700 ease-out`}
                        strokeWidth="11" fill="none"
                        strokeDasharray={2 * Math.PI * 80}
                        strokeDashoffset={2 * Math.PI * 80 * (1 - percentage / 100)}
                        strokeLinecap="round"
                        stroke="currentColor"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-display font-bold text-[#f7faf9] tabular-nums">{percentage}</span>
                      <span className="text-sm text-[#7c8581] font-mono">/ 100</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-display font-bold text-[#f7faf9] mb-1">
                      {isFr ? 'Maturité :' : 'Maturity:'} <span className={colorClass}>{maturityLevel}</span>
                    </h3>
                    <p className="text-xs font-mono text-[#85e1bf] tabular-nums">
                      {isFr
                        ? `Top ${100 - activeEval.peerPercentile}% pairs canadiens · Exposition P50 : $${activeEval.annualizedExposureCad.toLocaleString()} CAD (-${activeEval.riskReductionPct}% post-sprint)`
                        : `Top ${100 - activeEval.peerPercentile}% Canadian peers · Modeled Exposure: $${activeEval.annualizedExposureCad.toLocaleString()} CAD (-${activeEval.riskReductionPct}% after 14-day hardening)`}
                    </p>
                  </div>

                  {/* Per-Domain Resilience Bars */}
                  <div className="w-full space-y-2 pt-2 border-t border-[#1e2d27] text-left">
                    {activeEval.domainBreakdown.map((d) => (
                      <div key={d.category} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-[#dce3e0]">{d.category}</span>
                          <span className="text-[#a8b0ad] tabular-nums">
                            {d.pct}% ({d.baselineDeltaPct >= 0 ? '+' : ''}{d.baselineDeltaPct}% vs baseline)
                          </span>
                        </div>
                        <div className="w-full h-1 rounded-full bg-[#040706] overflow-hidden">
                          <div
                            className={`h-full ${d.pct >= 70 ? 'bg-[#23c694]' : d.pct >= 40 ? 'bg-[#d4a373]' : 'bg-rose-400'}`}
                            style={{ width: `${d.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full lg:w-auto pt-2">
                    <Link
                      to={`/booking?focus=sovereign_cloud_security&source=risk-calculator&score=${percentage}`}
                      className="nova-outline-btn px-5 py-3 text-xs font-mono"
                    >
                      <span>{isFr ? 'Appel de Remédiation (30 min)' : 'Schedule 30-Min Remediation Call'}</span>
                      <ArrowRight size={14} />
                    </Link>

                    <button
                      type="button"
                      onClick={handleDownloadBrief}
                      disabled={isExportingPdf}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#040706] border border-[#1e2d27] hover:border-[#23c694]/60 text-[#f7faf9] font-mono text-xs transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {isExportingPdf ? <Loader2 size={14} className="animate-spin text-[#23c694]" /> : <FileDown size={14} className="text-[#23c694]" />}
                      <span>{isFr ? 'Brief de Remédiation (PDF)' : 'Download Remediation Brief (PDF)'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowResults(false);
                        setCurrentStep(0);
                        setAnswers({});
                        setEvaluation(null);
                        setIsSubmitted(false);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-transparent text-[#7c8581] hover:text-[#f7faf9] font-mono text-xs cursor-pointer"
                    >
                      <RotateCcw size={13} />
                      <span>{isFr ? 'Recommencer' : 'Retake'}</span>
                    </button>
                  </div>
                </div>

                {/* Lead Form Column */}
                <div className={`p-8 rounded-2xl border ${borderClass} ${bgClass}`}>
                  {!isSubmitted ? (
                    <>
                      <div className="flex items-center gap-3 mb-6">
                        <AlertTriangle className={colorClass} size={24} />
                        <h4 className="text-xl font-display font-bold text-[#f7faf9]">
                          {isFr ? 'Obtenir Votre Rapport de Remédiation' : 'Get Your Full Remediation Report'}
                        </h4>
                      </div>
                      <p className="text-sm text-[#a8b0ad] font-light mb-6">
                        {isFr
                          ? 'Saisissez vos coordonnées pour recevoir l’analyse détaillée de vos vulnérabilités ainsi qu’une feuille de route DevSecOps Zéro Confiance.'
                          : 'Enter your details to receive a comprehensive breakdown of your vulnerabilities and a step-by-step DevSecOps roadmap to achieve Zero-Trust.'}
                      </p>

                      <form onSubmit={handleLeadSubmit} className="space-y-4">
                        <input
                          type="text"
                          name="b_company_suite"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                          className="hidden"
                          aria-hidden="true"
                        />

                        <div className="relative">
                          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c8581]" />
                          <label htmlFor="fullName" className="sr-only">{isFr ? 'Nom complet' : 'Full Name'}</label>
                          <input
                            id="fullName"
                            required
                            type="text"
                            placeholder={isFr ? 'Nom complet' : 'Full Name'}
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl py-3 pl-12 pr-4 text-[#f7faf9] focus:outline-none focus:border-[#23c694] focus:ring-1 focus:ring-[#23c694] transition-colors text-sm"
                          />
                        </div>
                        <div className="relative">
                          <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c8581]" />
                          <label htmlFor="workEmail" className="sr-only">{isFr ? 'Courriel professionnel' : 'Work Email'}</label>
                          <input
                            id="workEmail"
                            required
                            type="email"
                            placeholder={isFr ? 'Courriel professionnel' : 'Work Email'}
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl py-3 pl-12 pr-4 text-[#f7faf9] focus:outline-none focus:border-[#23c694] focus:ring-1 focus:ring-[#23c694] transition-colors text-sm"
                          />
                        </div>
                        <div className="relative">
                          <Building size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c8581]" />
                          <label htmlFor="companyName" className="sr-only">{isFr ? 'Nom de l’entreprise' : 'Company Name'}</label>
                          <input
                            id="companyName"
                            required
                            type="text"
                            placeholder={isFr ? 'Nom de l’entreprise' : 'Company Name'}
                            value={formData.company}
                            onChange={e => setFormData({ ...formData, company: e.target.value })}
                            className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl py-3 pl-12 pr-4 text-[#f7faf9] focus:outline-none focus:border-[#23c694] focus:ring-1 focus:ring-[#23c694] transition-colors text-sm"
                          />
                        </div>

                        {formError && (
                          <p className="text-xs text-rose-400 font-mono">{formError}</p>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full kpmg-primary-btn py-4 text-xs flex items-center justify-center gap-2 mt-2"
                        >
                          {isSubmitting ? (
                            <><Loader2 size={16} className="animate-spin" /> {isFr ? 'GÉNÉRATION DU RAPPORT...' : 'GENERATING REPORT...'}</>
                          ) : (
                            <>{isFr ? 'RECEVOIR MON RAPPORT' : 'SEND MY REPORT'} <ArrowRight size={16} /></>
                          )}
                        </button>
                      </form>
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8"
                    >
                      <div className="w-16 h-16 bg-[#23c694]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="text-[#23c694]" size={32} />
                      </div>
                      <h4 className="text-2xl font-display font-bold text-[#f7faf9] mb-2">
                        {isFr ? 'Rapport Transmis' : 'Report Dispatched'}
                      </h4>
                      <p className="text-[#a8b0ad] font-light text-sm mb-8">
                        {isFr
                          ? `Votre feuille de route DevSecOps personnalisée a été transmise pour ${formData.email}. Un ingénieur Oakivo vous contactera sous peu.`
                          : `Your custom DevSecOps roadmap has been generated and sent to ${formData.email}. An Oakivo engineer will be in touch shortly.`}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('/services')}
                        className="text-[#23c694] hover:text-[#85e1bf] font-mono text-sm font-bold tracking-wider flex items-center justify-center gap-2 mx-auto cursor-pointer"
                      >
                        {isFr ? 'EXPLORER NOS SOLUTIONS' : 'EXPLORE OUR SOLUTIONS'} <ArrowRight size={14} />
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

          </NovaCard>
        </div>
      </section>
    </>
  );
};

export default RiskCalculator;
