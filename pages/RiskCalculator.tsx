import { toast } from 'sonner';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, ChevronRight, AlertTriangle, CheckCircle, ShieldAlert, ArrowRight, Activity, Server, Lock, Loader2, Mail, User, Building } from 'lucide-react';
import SEO from '../components/SEO';
import { db } from '../utils/database';
import { analytics } from '../utils/analytics';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage, translations } from '../context/LanguageContext';

const QUESTION_ICONS = [
  <Server key="srv" size={24} className="text-cyan-400" />,
  <Lock key="lck" size={24} className="text-cyan-400" />,
  <Activity key="act" size={24} className="text-cyan-400" />,
  <Shield key="shd" size={24} className="text-cyan-400" />,
  <ShieldAlert key="sha" size={24} className="text-cyan-400" />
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

  // Lead form state
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });
  const [honeypot, setHoneypot] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSelectOption = (score: number) => {
    const next = { ...answers, [currentStep]: score };
    setAnswers(next);

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 350);
    } else {
      setTimeout(() => calculateResults(next), 350);
    }
  };

  const calculateResults = (finalAnswers?: Record<number, number>) => {
    setIsAnalyzing(true);
    const ans = finalAnswers || answers;
    const rawTotal = Object.values(ans).reduce((a, b) => a + b, 0);
    const maxPossible = Math.max(10, questions.length * 10);
    const finalPct = Math.round((rawTotal / maxPossible) * 100);
    analytics.trackEvent('diagnostic_completed', {
      tool: 'risk_calculator',
      score: finalPct
    });
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 1800);
  };

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const maxScore = Math.max(10, questions.length * 10);
  const percentage = Math.round((totalScore / maxScore) * 100);

  let maturityLevel = isFr ? 'Risque Critique' : 'Critical Risk';
  let colorClass = 'text-red-500';
  let bgClass = 'bg-red-500/10';
  let borderClass = 'border-red-500/30';

  if (percentage >= 80) {
    maturityLevel = isFr ? 'Élite (Zéro Confiance)' : 'Elite (Zero-Trust)';
    colorClass = 'text-cyan-400';
    bgClass = 'bg-cyan-400/10';
    borderClass = 'border-cyan-400/30';
  } else if (percentage >= 50) {
    maturityLevel = isFr ? 'Avancé' : 'Advanced';
    colorClass = 'text-emerald-400';
    bgClass = 'bg-emerald-400/10';
    borderClass = 'border-emerald-400/30';
  } else if (percentage >= 30) {
    maturityLevel = isFr ? 'En Développement' : 'Developing';
    colorClass = 'text-amber-400';
    bgClass = 'bg-amber-400/10';
    borderClass = 'border-amber-400/30';
  }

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
      <section className="pt-32 pb-24 px-6 min-h-screen bg-slate-950 relative flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto max-w-4xl relative z-10 w-full">

          {!isAnalyzing && !showResults && (
            <div className="mb-12 text-center">
              <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
                {isFr ? (
                  <>Évaluation de Maturité <span className="text-cyan-400">Sécurité Cloud</span></>
                ) : (
                  <>Cloud Security <span className="text-cyan-400">Maturity Assessment</span></>
                )}
              </h1>
              <p className="text-slate-300 font-normal max-w-2xl mx-auto">
                {rcData.subtitle}
              </p>
            </div>
          )}

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden backdrop-blur-xl min-h-[400px] flex flex-col justify-center">

            {/* Analyzing State */}
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 relative mb-8">
                  <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-cyan-500 rounded-full border-t-transparent animate-spin"></div>
                  <Shield className="absolute inset-0 m-auto text-cyan-400 animate-pulse" size={24} />
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">
                  {isFr ? 'Analyse de l’architecture en cours...' : 'Analyzing Architecture...'}
                </h3>
                <p className="text-slate-400 font-mono text-sm">
                  {isFr ? 'Compilation de la matrice de menaces et des indicateurs de résilience.' : 'Compiling threat matrix and resilience metrics.'}
                </p>
              </motion.div>
            )}

            {/* Questions State */}
            {!isAnalyzing && !showResults && activeQuestion && (
              <div className="relative w-full">
                {/* Progress Bar */}
                <div className="w-full h-1 bg-slate-800 rounded-full mb-10 overflow-hidden">
                  <div
                    className="h-full bg-cyan-500 transition-all duration-500 ease-out"
                    style={{ width: `${(currentStep / questions.length) * 100}%` }}
                  ></div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center border border-slate-700/50 shrink-0">
                        {activeQuestion.icon}
                      </div>
                      <div>
                        <div className="text-xs font-mono text-cyan-500 font-bold uppercase tracking-widest mb-1">
                          {isFr
                            ? `Étape ${currentStep + 1} sur ${questions.length} • ${activeQuestion.category}`
                            : `Step ${currentStep + 1} of ${questions.length} • ${activeQuestion.category}`}
                        </div>
                        <h2 className="text-xl md:text-2xl font-display font-bold text-white">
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
                          className="w-full text-left p-5 rounded-xl border border-slate-700/50 bg-slate-800/20 hover:bg-slate-800/60 hover:border-cyan-500/50 transition-all group flex items-start gap-4 focus:outline-none focus:ring-2 focus:ring-cyan-500/80 cursor-pointer"
                        >
                          <div className="w-6 h-6 rounded-full border-2 border-slate-600 group-hover:border-cyan-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          </div>
                          <div>
                            <div className="text-white font-medium mb-1 group-hover:text-cyan-400 transition-colors">{option.label}</div>
                            {option.desc && <div className="text-sm text-slate-300 font-normal">{option.desc}</div>}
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
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              >
                {/* Score Column */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="text-xs font-mono text-slate-400 font-bold uppercase tracking-widest mb-4">
                    {isFr ? 'Évaluation Terminée' : 'Assessment Complete'}
                  </div>

                  <div className="relative mb-6">
                    <svg className="w-48 h-48 transform -rotate-90">
                      <circle cx="96" cy="96" r="88" className="stroke-slate-800" strokeWidth="12" fill="none" />
                      <circle
                        cx="96" cy="96" r="88"
                        className={`${colorClass} transition-all duration-1000 ease-out`}
                        strokeWidth="12" fill="none"
                        strokeDasharray={2 * Math.PI * 88}
                        strokeDashoffset={2 * Math.PI * 88 * (1 - percentage / 100)}
                        strokeLinecap="round"
                        stroke="currentColor"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-display font-bold text-white">{percentage}</span>
                      <span className="text-sm text-slate-400 font-mono">/ 100</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white mb-2">
                    {isFr ? 'Maturité :' : 'Maturity:'} <span className={colorClass}>{maturityLevel}</span>
                  </h3>

                  <p className="text-slate-300 font-normal mb-6 max-w-sm">
                    {percentage < 50
                      ? (isFr
                        ? 'Votre infrastructure présente des vulnérabilités importantes face aux menaces modernes. Une remédiation architecturale rapide est recommandée.'
                        : 'Your infrastructure exhibits significant vulnerabilities to modern attack vectors. Immediate architectural remediation is recommended.')
                      : (isFr
                        ? 'Vous disposez d’une base solide, mais des écarts subsistent en matière d’automatisation et de vérification Zéro Confiance.'
                        : 'You have established a strong baseline, but critical gaps in automation and zero-trust verification remain.')}
                  </p>

                  <Link
                    to={`/booking?focus=sovereign_cloud_security&source=risk-calculator&score=${percentage}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 font-mono text-xs font-bold transition-colors"
                  >
                    <span>{isFr ? 'Planifier un Appel de Remédiation (30 min)' : 'Schedule 30-Min Remediation Call'}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Lead Form Column */}
                <div className={`p-8 rounded-2xl border ${borderClass} ${bgClass}`}>
                  {!isSubmitted ? (
                    <>
                      <div className="flex items-center gap-3 mb-6">
                        <AlertTriangle className={colorClass} size={24} />
                        <h4 className="text-xl font-display font-bold text-white">
                          {isFr ? 'Obtenir Votre Rapport de Remédiation' : 'Get Your Full Remediation Report'}
                        </h4>
                      </div>
                      <p className="text-sm text-slate-300 font-light mb-6">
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
                          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                          <label htmlFor="fullName" className="sr-only">{isFr ? 'Nom complet' : 'Full Name'}</label>
                          <input
                            id="fullName"
                            required
                            type="text"
                            placeholder={isFr ? 'Nom complet' : 'Full Name'}
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-slate-900/80 border border-slate-700 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors text-sm"
                          />
                        </div>
                        <div className="relative">
                          <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                          <label htmlFor="workEmail" className="sr-only">{isFr ? 'Courriel professionnel' : 'Work Email'}</label>
                          <input
                            id="workEmail"
                            required
                            type="email"
                            placeholder={isFr ? 'Courriel professionnel' : 'Work Email'}
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-slate-900/80 border border-slate-700 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors text-sm"
                          />
                        </div>
                        <div className="relative">
                          <Building size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                          <label htmlFor="companyName" className="sr-only">{isFr ? 'Nom de l’entreprise' : 'Company Name'}</label>
                          <input
                            id="companyName"
                            required
                            type="text"
                            placeholder={isFr ? 'Nom de l’entreprise' : 'Company Name'}
                            value={formData.company}
                            onChange={e => setFormData({ ...formData, company: e.target.value })}
                            className="w-full bg-slate-900/80 border border-slate-700 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors text-sm"
                          />
                        </div>

                        {formError && (
                          <p className="text-xs text-rose-400 font-mono">{formError}</p>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-white text-slate-950 font-bold font-mono text-sm py-4 rounded-lg hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-950 transition-colors flex items-center justify-center gap-2 mt-2 cursor-pointer"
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
                      <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="text-emerald-400" size={32} />
                      </div>
                      <h4 className="text-2xl font-display font-bold text-white mb-2">
                        {isFr ? 'Rapport Transmis' : 'Report Dispatched'}
                      </h4>
                      <p className="text-slate-300 font-light text-sm mb-8">
                        {isFr
                          ? `Votre feuille de route DevSecOps personnalisée a été transmise pour ${formData.email}. Un ingénieur Oakivo vous contactera sous peu.`
                          : `Your custom DevSecOps roadmap has been generated and sent to ${formData.email}. An Oakivo engineer will be in touch shortly.`}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('/services')}
                        className="text-cyan-400 hover:text-cyan-300 font-mono text-sm font-bold tracking-wider flex items-center justify-center gap-2 mx-auto cursor-pointer"
                      >
                        {isFr ? 'EXPLORER NOS SOLUTIONS' : 'EXPLORE OUR SOLUTIONS'} <ArrowRight size={14} />
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

          </div>
        </div>
      </section>
    </>
  );
};

export default RiskCalculator;
