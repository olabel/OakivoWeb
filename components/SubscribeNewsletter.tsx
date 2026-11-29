import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../utils/database';

interface SubscribeNewsletterProps {
  className?: string;
  source?: string;
}

export const SubscribeNewsletter: React.FC<SubscribeNewsletterProps> = ({
  className = '',
  source = 'insights_footer'
}) => {
  const { language } = useLanguage();
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const validateEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (honeypot) {
      setStatus('success');
      return;
    }

    if (!email || !validateEmail(email)) {
      setErrorMessage(
        language === 'fr' 
          ? 'Veuillez saisir une adresse courriel valide.' 
          : 'Please provide a valid corporate email address.'
      );
      return;
    }

    try {
      setStatus('loading');
      await db.subscribeToNewsletter(email, source, language);
      setStatus('success');
      setEmail('');
      toast.success(
        language === 'fr' ? 'Abonnement confirmé !' : 'Subscribed to Security Insights',
        {
          description: language === 'fr'
            ? 'Vous recevrez nos prochaines publications d’ingénierie et de conformité.'
            : 'You are subscribed to receive our bi-weekly architectural briefings.'
        }
      );
    } catch (err: any) {
      console.error('Newsletter subscription error:', err);
      setStatus('error');
      setErrorMessage(
        language === 'fr'
          ? 'Une erreur est survenue lors de l\'enregistrement. Veuillez réessayer.'
          : 'Failed to record subscription. Please try again or contact us directly.'
      );
    }
  };

  return (
    <div className={`w-full relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#070a09] via-[#040706] to-[#070a09] border border-[#1e2d27] shadow-2xl ${className}`}>
      {/* Ambient background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#23c694]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#0f5e4a]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-16">
        {/* Text Header */}
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f5e4a]/20 border border-[#23c694]/25 text-[#23c694] text-xs font-mono font-semibold tracking-wider uppercase">
            <ShieldCheck size={14} />
            <span>{language === 'fr' ? 'Veille Technique & Réglementaire' : 'Security Intelligence Briefing'}</span>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-white tracking-tight leading-tight">
            {language === 'fr' ? (
              <>Abonnez-vous aux <span className="text-[#23c694]">Analyses de Sécurité</span></>
            ) : (
              <>Subscribe to <span className="text-[#23c694]">Security Insights</span></>
            )}
          </h2>

          <p className="text-[#a8b0ad] text-sm md:text-base font-light leading-relaxed">
            {language === 'fr'
              ? 'Recevez nos analyses bimensuelles sur la souveraineté des données canadiennes (Loi 25, Bill C-26, PIPEDA), le Zero-Trust et l\'automatisation DevSecOps directement dans votre boîte de réception. Zéro spam, contenu strictement technique.'
              : 'Receive bi-weekly executive briefings on Canadian data sovereignty (Bill C-26, PIPEDA, Law 25), zero-trust architecture, and DevSecOps engineering directly in your inbox. Strictly technical, zero marketing fluff.'}
          </p>
        </div>

        {/* Form Container */}
        <div className="w-full lg:max-w-md flex-shrink-0">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success-box"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#0f5e4a]/20 border border-[#23c694]/35 rounded-2xl p-6 text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-[#0f5e4a]/30 border border-[#23c694]/40 text-[#23c694] flex items-center justify-center mx-auto">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-lg font-display font-bold text-white">
                  {language === 'fr' ? 'Abonnement Confirmé' : 'Subscription Confirmed'}
                </h3>
                <p className="text-xs md:text-sm text-[#dce3e0] font-light">
                  {language === 'fr'
                    ? 'Merci de votre intérêt. Votre adresse a été enregistrée avec succès dans notre base de données sécurisée.'
                    : 'Thank you for subscribing! You will receive our latest engineering whitepapers and threat briefings.'}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-xs font-mono text-[#23c694] hover:text-[#85e1bf] underline cursor-pointer"
                >
                  {language === 'fr' ? 'Abonner une autre adresse' : 'Subscribe another address'}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form-box"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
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
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c8581] pointer-events-none" size={18} />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={language === 'fr' ? 'nom@entreprise.ca' : 'security.lead@enterprise.ca'}
                      aria-label="Corporate email address"
                      disabled={status === 'loading'}
                      className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#7c8581] focus:outline-none focus:border-[#23c694] focus:ring-1 focus:ring-[#23c694] transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="kpmg-primary-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs uppercase tracking-wider disabled:opacity-60 flex-shrink-0 cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>{language === 'fr' ? 'Envoi...' : 'Subscribing...'}</span>
                      </>
                    ) : (
                      <>
                        <span>{language === 'fr' ? 'S’abonner' : 'Subscribe'}</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </div>

                {errorMessage && (
                  <p className="text-xs text-rose-400 font-mono">{errorMessage}</p>
                )}

                <div className="flex items-center gap-2 text-[11px] font-mono text-[#7c8581]">
                  <ShieldCheck size={12} className="text-[#23c694] flex-shrink-0" />
                  <span>
                    {language === 'fr'
                      ? 'Stockage sécurisé au Canada. Désabonnement à tout moment en un clic.'
                      : 'Data persisted securely in Canada. Unsubscribe at any time with zero hassle.'}
                  </span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SubscribeNewsletter;
