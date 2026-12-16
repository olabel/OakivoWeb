import React, { useState, useEffect } from 'react';
import { 
  X, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, 
  Clock, Zap, TrendingUp, AlertTriangle, Send, Loader2, 
  Calendar, Check, RefreshCw 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../utils/database';

export const SmallBizAiAuditModal: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<number>(1);
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Form responses
  const [answers, setAnswers] = useState({
    responseTime: '',
    followUpStyle: '',
    adminHours: '',
    techStack: '',
    name: '',
    company: '',
    email: '',
    phone: ''
  });

  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setStep(1);
      setCompleted(false);
      setError('');
    };
    window.addEventListener('open-ai-audit-modal', handleOpen);
    return () => window.removeEventListener('open-ai-audit-modal', handleOpen);
  }, []);

  const handleSelectOption = (field: 'responseTime' | 'followUpStyle' | 'adminHours' | 'techStack', value: string) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
    setStep(prev => prev + 1);
  };

  const calculateScore = () => {
    let score = 50;
    if (answers.responseTime.includes('Under 15') || answers.responseTime.includes('Moins de 15')) score += 15;
    else if (answers.responseTime.includes('1–2') || answers.responseTime.includes('Week')) score -= 20;

    if (answers.followUpStyle.includes('Auto') || answers.followUpStyle.includes('Automatique')) score += 15;
    else if (answers.followUpStyle.includes('typed') || answers.followUpStyle.includes('Retapé')) score -= 25;

    if (answers.adminHours.includes('30+')) score -= 20;
    else if (answers.adminHours.includes('5–15')) score -= 5;

    return Math.max(32, Math.min(94, score));
  };

  const handleSubmitAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      setCompleted(true);
      return;
    }

    const emailTrimmed = answers.email.trim().toLowerCase();
    if (!answers.name.trim() || !answers.company.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setError(isFr ? 'Veuillez saisir votre nom, votre entreprise et un courriel valide.' : 'Please provide your name, company, and a valid work email.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const score = calculateScore();
      await db.saveEntry('lead', {
        name: answers.name.trim(),
        email: emailTrimmed,
        company: answers.company.trim(),
        phone: answers.phone.trim(),
        focusArea: 'Interactive Operational Readiness Audit',
        bottleneck: `Audit Score: ${score}/100 | Response Time: ${answers.responseTime} | FollowUp: ${answers.followUpStyle} | Weekly Admin: ${answers.adminHours} | Tech: ${answers.techStack}`,
        source: 'Interactive 60-Sec Operational Audit Modal'
      }, { language });

      setSubmitting(false);
      setCompleted(true);
    } catch (err) {
      console.error('Audit submission error:', err);
      setSubmitting(false);
      setError(isFr ? 'Impossible d’enregistrer votre diagnostic. Veuillez réessayer ou écrire à hello@oakivo.com.' : 'Could not save your assessment. Please try again or email hello@oakivo.com.');
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStep(1);
      setCompleted(false);
      setError('');
    }, 300);
  };

  const openBookingDirectly = () => {
    handleClose();
    window.dispatchEvent(new CustomEvent('open-lead-drawer', {
      detail: {
        focus: `Audit Review Session (${answers.company || 'Enterprise'})`,
        topic: `Audit Roadmap Review: Score ${calculateScore()}/100`
      }
    }));
  };

  if (!isOpen) return null;

  const score = calculateScore();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div 
        className="relative w-full max-w-xl rounded-3xl bg-[#070a09] border border-[#23c694]/40 p-6 sm:p-8 shadow-2xl text-left overflow-hidden text-[#f7faf9]"
        role="dialog"
        aria-modal="true"
      >
        {/* Ambient Top Light */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#0f5e4a]/25 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-6 right-6 p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[#7c8581] hover:text-white transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {!completed ? (
          <div>
            {/* Modal Header */}
            <div className="mb-6 space-y-1">
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-[#23c694] uppercase tracking-widest">
                <Sparkles size={12} className="text-[#23c694]" />
                <span>{isFr ? 'BILAN EXPRESS DEVIS-FACTURATION' : '60-SECOND QUOTE-TO-BILLING AUDIT'}</span>
                <span className="text-[#36423d]">·</span>
                <span className="text-[#a8b0ad]">{isFr ? `Étape ${step} sur 5` : `Step ${step} of 5`}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-light text-white tracking-tight">
                {step === 1 && (isFr ? 'Combien de temps faut-il pour transformer une demande en devis ?' : 'How long does it take to turn a customer request into a quote?')}
                {step === 2 && (isFr ? 'Comment les bons de commande et factures entrent-ils en comptabilité ?' : 'How do purchase orders and vendor bills enter your accounting tool?')}
                {step === 3 && (isFr ? 'Combien d’heures par semaine partent en ressaisie manuelle ?' : 'How many hours weekly go into re-typing quotes, POs, and invoices?')}
                {step === 4 && (isFr ? 'Quels logiciels utilisez-vous aujourd’hui ?' : 'What primary software does your business run on today?')}
                {step === 5 && (isFr ? 'Où devons-nous transmettre votre bilan ?' : 'Where should we send your Workflow Audit Report?')}
              </h3>
            </div>

            {/* Step 1: Quote Turnaround */}
            {step === 1 && (
              <div className="space-y-2.5">
                {[
                  { label: isFr ? 'Moins de 15 minutes (déjà automatisé)' : 'Under 15 minutes (mostly automated)', val: 'Under 15 mins' },
                  { label: isFr ? 'Entre 2 et 4 heures' : 'Within 2 to 4 hours', val: '2-4 hours' },
                  { label: isFr ? '1 à 2 jours ouvrables' : '1 to 2 business days', val: '1-2 days' },
                  { label: isFr ? 'Le soir ou en fin de semaine' : 'End of week / whenever we catch up', val: 'Week backlog' }
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => handleSelectOption('responseTime', opt.val)}
                    className="w-full p-4 rounded-xl bg-[#000000]/50 hover:bg-[#0f5e4a]/20 border border-[#1e2d27] hover:border-[#23c694]/50 text-left text-xs sm:text-sm text-[#dce3e0] hover:text-white font-mono transition-all duration-200 cursor-pointer flex items-center justify-between"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight size={14} className="text-[#23c694]" />
                  </button>
                ))}
              </div>
            )}

            {/* Step 2: PO & Invoice Entry */}
            {step === 2 && (
              <div className="space-y-2.5">
                {[
                  { label: isFr ? 'Synchronisation automatique (sans frappe)' : 'Automatic sync into accounting', val: 'Automatic sync' },
                  { label: isFr ? 'Copier-coller depuis les courriels et PDF' : 'Copied from customer emails and PDFs by hand', val: 'Re-typed from PDF/email' },
                  { label: isFr ? 'Retapé dans Excel puis dans le logiciel comptable' : 'Typed into Excel first, then accounting', val: 'Re-typed twice' },
                  { label: isFr ? 'Mélange de papier, courriels et appels' : 'Mixed paper folders and manual follow-up', val: 'Manual mix' }
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => handleSelectOption('followUpStyle', opt.val)}
                    className="w-full p-4 rounded-xl bg-[#000000]/50 hover:bg-[#0f5e4a]/20 border border-[#1e2d27] hover:border-[#23c694]/50 text-left text-xs sm:text-sm text-[#dce3e0] hover:text-white font-mono transition-all duration-200 cursor-pointer flex items-center justify-between"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight size={14} className="text-[#23c694]" />
                  </button>
                ))}
              </div>
            )}

            {/* Step 3: Admin Hours */}
            {step === 3 && (
              <div className="space-y-2.5">
                {[
                  { label: isFr ? 'Moins de 5 heures par semaine' : 'Under 5 hours per week', val: '< 5 hrs' },
                  { label: isFr ? '5 à 15 heures par semaine' : '5 to 15 hours per week', val: '5–15 hrs' },
                  { label: isFr ? '15 à 30 heures par semaine' : '15 to 30 hours per week', val: '15–30 hrs' },
                  { label: isFr ? '30+ heures par semaine' : '30+ hours per week', val: '30+ hrs' }
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => handleSelectOption('adminHours', opt.val)}
                    className="w-full p-4 rounded-xl bg-[#000000]/50 hover:bg-[#0f5e4a]/20 border border-[#1e2d27] hover:border-[#23c694]/50 text-left text-xs sm:text-sm text-[#dce3e0] hover:text-white font-mono transition-all duration-200 cursor-pointer flex items-center justify-between"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight size={14} className="text-[#23c694]" />
                  </button>
                ))}
              </div>
            )}

            {/* Step 4: Tech Stack */}
            {step === 4 && (
              <div className="space-y-2.5">
                {[
                  { label: 'QuickBooks / Xero + Microsoft 365 / Gmail', val: 'QB/Xero + Email' },
                  { label: 'Jobber / ServiceTitan / Procore', val: 'Jobber/ServiceTitan' },
                  { label: 'Odoo / Sage / NetSuite', val: 'Odoo/Sage/NetSuite' },
                  { label: isFr ? 'Principalement papier, PDF et Excel' : 'Primarily paper, PDFs & Excel spreadsheets', val: 'Paper & Excel' }
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => handleSelectOption('techStack', opt.val)}
                    className="w-full p-4 rounded-xl bg-[#000000]/50 hover:bg-[#0f5e4a]/20 border border-[#1e2d27] hover:border-[#23c694]/50 text-left text-xs sm:text-sm text-[#dce3e0] hover:text-white font-mono transition-all duration-200 cursor-pointer flex items-center justify-between"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight size={14} className="text-[#23c694]" />
                  </button>
                ))}
              </div>
            )}

            {/* Step 5: Contact Info */}
            {step === 5 && (
              <form onSubmit={handleSubmitAudit} className="space-y-3.5">
                {/* Honeypot */}
                <input
                  type="text"
                  name="audit_honeypot_code"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono text-[#a8b0ad] mb-1">
                      {isFr ? 'Votre Nom *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={answers.name}
                      onChange={(e) => setAnswers(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Marc Tremblay"
                      className="w-full px-4 py-3 rounded-xl bg-[#000000]/60 border border-[#1e2d27] focus:border-[#23c694] text-white text-xs font-mono focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#a8b0ad] mb-1">
                      {isFr ? 'Entreprise *' : 'Company Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={answers.company}
                      onChange={(e) => setAnswers(prev => ({ ...prev, company: e.target.value }))}
                      placeholder="Atlantic Dynamics Inc."
                      className="w-full px-4 py-3 rounded-xl bg-[#000000]/60 border border-[#1e2d27] focus:border-[#23c694] text-white text-xs font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#a8b0ad] mb-1">
                    {isFr ? 'Courriel Professionnel *' : 'Work Email *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={answers.email}
                    onChange={(e) => setAnswers(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="marc@company.ca"
                    className="w-full px-4 py-3 rounded-xl bg-[#000000]/60 border border-[#1e2d27] focus:border-[#23c694] text-white text-xs font-mono focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#a8b0ad] mb-1">
                    {isFr ? 'Numéro de Téléphone (optionnel)' : 'Direct Phone (optional)'}
                  </label>
                  <input
                    type="tel"
                    value={answers.phone}
                    onChange={(e) => setAnswers(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="(506) 555-0192"
                    className="w-full px-4 py-3 rounded-xl bg-[#000000]/60 border border-[#1e2d27] focus:border-[#23c694] text-white text-xs font-mono focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs text-rose-400 font-mono">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-full bg-white hover:bg-[#23c694] disabled:opacity-50 text-black font-semibold font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer mt-3 shadow-lg"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin text-black" />
                      <span>{isFr ? 'Calcul en cours...' : 'Calculating Yield Score...'}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={15} />
                      <span>{isFr ? 'Générer Mon Score et Ma Feuille de Route' : 'Generate My Operational Score'}</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {step > 1 && step <= 4 && (
              <div className="mt-4 pt-4 border-t border-[#1e2d27] flex justify-between items-center text-xs font-mono text-[#7c8581]">
                <button
                  type="button"
                  onClick={() => setStep(prev => prev - 1)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  ← {isFr ? 'Retour' : 'Back'}
                </button>
                <span>{Math.round((step / 5) * 100)}% {isFr ? 'complété' : 'completed'}</span>
              </div>
            )}
          </div>
        ) : (
          /* Completed Result Screen */
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <span className="nova-eyebrow text-[#23c694]">
                {isFr ? 'RÉSULTATS DU DIAGNOSTIC OAKIVO' : 'OAKIVO OPERATIONAL YIELD ASSESSMENT'}
              </span>
              <div className="text-5xl font-mono font-light text-white tracking-tight">
                {score} <span className="text-sm font-sans font-light text-[#7c8581]">/ 100</span>
              </div>
              <div className="inline-block px-3 py-1 rounded-full bg-[#0f5e4a]/25 border border-[#23c694]/40 text-[#23c694] text-xs font-mono font-medium">
                {score < 60 
                  ? (isFr ? 'Fuite Opérationnelle & Potentiel d’Accélération Élevé' : 'High Operational Leakage Detected')
                  : (isFr ? 'Gains Concrets Détectés dès le Premier Mois' : 'Immediate Acceleration Potential')}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#000000]/60 border border-[#1e2d27] space-y-3 text-xs font-mono">
              <div className="text-white font-medium uppercase tracking-wider text-[11px] flex items-center gap-2">
                <CheckCircle2 size={13} className="text-[#23c694]" />
                <span>{isFr ? 'Vos 3 Gains Devis-Facturation :' : 'Your Top 3 Quote-to-Billing Wins:'}</span>
              </div>
              <ul className="space-y-2 text-[#a8b0ad] font-sans">
                <li className="flex items-start gap-2">
                  <span className="text-[#23c694] font-mono font-bold">1.</span>
                  <span>
                    {isFr
                      ? <><strong>Devis Préparés en &lt; 2 Min :</strong> Bâtis automatiquement depuis vos grilles de prix dès qu’une demande arrive.</>
                      : <><strong>Fast Quote Drafting (&lt; 2 Min):</strong> Prepared from incoming customer specs using your own price list.</>}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#23c694] font-mono font-bold">2.</span>
                  <span>
                    {isFr
                      ? <><strong>Bons de Commande & Factures Sans Frappe :</strong> Récupération automatique de 10 à 15 h/semaine vers QuickBooks, Xero, Odoo ou Jobber.</>
                      : <><strong>Zero-Typing PO &amp; Bill Entry:</strong> Sync purchase orders and invoices into QuickBooks, Xero, Odoo, or Jobber.</>}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#23c694] font-mono font-bold">3.</span>
                  <span>
                    {isFr
                      ? <><strong>Validation en 1 Clic au Canada :</strong> Rien n’est envoyé ou comptabilisé sans votre accord. Hébergé à Montréal (Loi 25).</>
                      : <><strong>1-Click Approval &amp; Canada Hosting:</strong> Nothing posts without staff sign-off; hosted strictly in Montreal (Law 25).</>}
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={openBookingDirectly}
                className="w-full nova-outline-btn justify-center cursor-pointer py-3.5"
              >
                <Calendar size={14} className="text-[#23c694]" />
                <span>{isFr ? 'Réserver un Audit Gratuit (15 Min)' : 'Book Free 15-Min Workflow Audit'}</span>
              </button>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-2 text-center text-xs font-mono text-[#7c8581] hover:text-white transition-colors cursor-pointer"
              >
                {isFr ? 'Fermer cette fenêtre' : 'Close and return to site'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default SmallBizAiAuditModal;
