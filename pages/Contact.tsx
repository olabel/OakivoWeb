import React, { useState, useEffect } from 'react';
import { 
  Send, CheckCircle2, Mail, MapPin, 
  HelpCircle, ChevronDown, ChevronUp, Loader2, Sparkles, User, Building2, Phone,
  Zap, Globe, ShieldCheck, Clock, Calendar, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { db } from '../utils/database';
import { useLanguage } from '../context/LanguageContext';
import { SuccessModal } from '../components/SuccessModal';

const getFaqs = (isFr: boolean) => [
  {
    question: isFr
      ? 'Devons-nous remplacer QuickBooks, Xero, Odoo ou Jobber ?'
      : 'Do we have to replace QuickBooks, Xero, Odoo, or Jobber?',
    answer: isFr
      ? 'Jamais. Nous relions votre boîte de réception, vos PDF et vos grilles de prix directement aux logiciels comptables et de gestion que votre équipe utilise déjà. Zéro migration pénible.'
      : 'No. We connect your email inbox, PDFs, and price lists directly to the accounting and job tools your team already uses—no costly software migration required.'
  },
  {
    question: isFr
      ? 'Comment évitez-vous les erreurs dans nos devis et nos factures ?'
      : 'How do you guarantee accuracy on quotes, POs, and vendor bills?',
    answer: isFr
      ? 'Chaque document passe par notre sas de validation en 1 clic : le système prépare les lignes et calculs selon vos règles, puis votre équipe relit et approuve avant tout envoi ou écriture.'
      : 'Every quote, purchase order, and vendor bill stops in your 1-click approval queue. The system prepares the draft using your own rules and price lists, and your staff signs off before anything goes out.'
  },
  {
    question: isFr
      ? 'Comment se déroule l’audit gratuit de 15 minutes ?'
      : 'How does the free 15-minute workflow audit work?',
    answer: isFr
      ? 'Vous nous montrez une soumission, un bon de commande ou une facture que votre équipe retape encore à la main. Nous chiffrons les heures récupérables par semaine et traçons le plan d’un pilote de 14 jours.'
      : 'You walk us through one quote, PO, or invoice workflow your team still types manually. We calculate weekly hours recovered and outline a flat-scope 14-day pilot in plain English.'
  },
  {
    question: isFr
      ? 'Où sont hébergées nos données d’entreprise et nos dossiers clients ?'
      : 'Where are our quotes, invoices, and customer files hosted?',
    answer: isFr
      ? 'Strictement sur le sol canadien (AWS Montréal ca-central-1), conformément à la Loi 25 du Québec et à la LPRPDE. Aucune donnée client n’est utilisée pour entraîner des modèles publics.'
      : 'Strictly on Canadian soil (AWS Montreal ca-central-1), aligned with Quebec Law 25 and PIPEDA. Your business records are never shared or used to train outside models.'
  }
];

const getPillars = (isFr: boolean) => [
  {
    id: 'Fast Quote Drafting (< 2 min)',
    title: isFr ? 'Devis Rapides (< 2 Min)' : 'Fast Quote Drafting (< 2 Min)',
    subtitle: isFr ? 'Lire demandes & PDF, préparer le devis avec vos prix' : 'Read customer emails/PDFs & draft quotes from your price list',
    icon: Zap
  },
  {
    id: 'Zero-Typing PO & Invoice Entry',
    title: isFr ? 'Bons de Commande & Factures' : 'Zero-Typing PO & Invoice Entry',
    subtitle: isFr ? 'Supprimer la ressaisie entre courriels, PDF et comptabilité' : 'Pull line items & vendor bills cleanly without manual re-typing',
    icon: Building2
  },
  {
    id: 'Accounting & ERP Software Sync',
    title: isFr ? 'Synchro Logiciels Actuels' : 'Accounting & Job Tool Sync',
    subtitle: isFr ? 'Connexion QuickBooks, Xero, Odoo, Jobber & Microsoft 365' : 'Connect QuickBooks, Xero, Odoo, Jobber, and Excel cleanly',
    icon: Globe
  },
  {
    id: '1-Click Approval & Canada Hosting',
    title: isFr ? 'Validation 1 Clic & Canada' : '1-Click Sign-Off & Canada Privacy',
    subtitle: isFr ? 'Contrôle humain total, hébergement Montréal (Loi 25 / LPRPDE)' : 'Human approval before posting; Montreal hosting (Law 25 / PIPEDA)',
    icon: ShieldCheck
  }
];

const getTimelines = (isFr: boolean) => [
  { id: 'Immediate (< 2 weeks)', label: isFr ? 'Pilote 14 jours (Immédiat)' : '14-Day Pilot (ASAP)' },
  { id: 'Within 30 Days', label: isFr ? 'D’ici 30 jours' : 'Within 30 Days' },
  { id: '1–3 Months', label: isFr ? '1 à 3 mois' : '1–3 Months' },
  { id: 'Exploratory / Planning', label: isFr ? 'Exploratoire' : 'Exploring Options' }
];

const getTeamSizes = (isFr: boolean) => [
  { id: '1–10 employees', label: isFr ? '1–10 employés' : '1–10 employees' },
  { id: '11–50 employees', label: isFr ? '11–50 employés' : '11–50 employees' },
  { id: '51–200 employees', label: isFr ? '51–200 employés' : '51–200 employees' },
  { id: '200+ employees', label: isFr ? '200+ employés' : '200+ employees' }
];

const getPromptSuggestions = (isFr: boolean) => isFr
  ? [
      'Notre équipe passe trop d’heures à préparer des devis à la main depuis les courriels et PDF.',
      'Nous retapons encore les bons de commande et factures fournisseurs dans QuickBooks / Odoo.',
      'Nous voulons relier nos soumissions approuvées à la facturation avec validation en 1 clic.',
      'Nous avons besoin d’héberger nos flux au Canada (Loi 25 / LPRPDE) sans changer de logiciel.'
    ]
  : [
      'Our team loses hours building customer quotes from emailed specs and PDFs.',
      'We still re-type purchase orders and vendor bills into QuickBooks, Xero, or Odoo.',
      'We want approved quotes to sync straight into jobs and billing with 1-click sign-off.',
      'We need automated billing workflows hosted strictly in Canada (Law 25 / PIPEDA).'
    ];

const Contact: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const faqs = getFaqs(isFr);
  const PILLARS = getPillars(isFr);
  const TIMELINES = getTimelines(isFr);
  const TEAM_SIZES = getTeamSizes(isFr);
  const PROMPT_SUGGESTIONS = getPromptSuggestions(isFr);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: 'Fast Quote Drafting (< 2 min)',
    timeline: 'Within 30 Days',
    teamSize: '11–50 employees',
    message: ''
  });
  
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [validationError, setValidationError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [astTime, setAstTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat(isFr ? 'fr-CA' : 'en-CA', {
          timeZone: 'America/Moncton',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: !isFr
        }).format(now);
        setAstTime(formatted);
      } catch {
        setAstTime(isFr ? 'Heure de l’Atlantique (HNA)' : 'Atlantic Time (AST)');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [isFr]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      setStatus('success');
      return;
    }

    if (!formState.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim()) || !formState.message.trim()) {
      setValidationError(isFr ? 'Veuillez renseigner un nom, un courriel professionnel valide et votre message.' : 'Please enter your name, a valid work email address, and your message.');
      return;
    }

    setValidationError('');
    setStatus('submitting');
    
    try {
      await db.saveEntry(
        'lead',
        {
          ...formState,
          name: formState.name.trim(),
          email: formState.email.trim().toLowerCase(),
          phone: formState.phone.trim() || 'Not provided',
          company: formState.company.trim() || 'Not provided',
          message: formState.message.trim(),
          source: 'Contact Us Interactive Page',
          submittedAt: new Date().toISOString()
        },
        { language }
      );
      setStatus('success');
    } catch (err) {
      console.error('Contact submission error:', err);
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSelectPillar = (pillarId: string) => {
    setFormState(prev => ({ ...prev, inquiryType: pillarId }));
  };

  const handleApplyPrompt = (promptText: string) => {
    setFormState(prev => ({
      ...prev,
      message: prev.message ? `${prev.message}\n\n${promptText}` : promptText
    }));
  };

  const handleModalClose = () => {
    setStatus('idle');
    setValidationError('');
    setFormState({
      name: '',
      email: '',
      phone: '',
      company: '',
      inquiryType: 'Fast Quote Drafting (< 2 min)',
      timeline: 'Within 30 Days',
      teamSize: '11–50 employees',
      message: ''
    });
  };

  return (
    <>
      <SuccessModal 
        isOpen={status === 'success'}
        onClose={handleModalClose}
        title={isFr ? "Demande reçue | Oakivo Solutions" : "Inquiry Received | Oakivo Solutions"}
        message={isFr 
          ? "Merci de nous avoir contactés. Un de nos associés fondateurs étudiera personnellement votre demande et vous répondra dans un délai de 4 heures ouvrables."
          : "Thank you for reaching out. One of our senior founders will personally review your operational inquiry and reply within 4 business hours."}
      />

      <SEO 
        title={isFr
          ? "Contacter Oakivo | Automatisation Devis-Facturation au Canada"
          : "Contact Oakivo | Quote-to-Billing Workflow Automation in Canada"}
        description={isFr
          ? "Échangez avec Oakivo à Dieppe, N.-B. Préparation rapide des devis, saisie automatique des bons et factures et hébergement au Canada."
          : "Connect with Oakivo in Dieppe, NB. Faster quoting, zero-typing PO and invoice sync, and 1-click human approval hosted in Canada."}
        keywords="Contact Oakivo, Quote to Billing Automation Canada, QuickBooks Sync Moncton, Odoo Automation Dieppe, Canadian Law 25 Hosting"
        canonical="/contact"
      />

      {/* Header Section */}
      <section className="relative pt-12 pb-12 md:pt-20 md:pb-16 border-b border-[#1e2d27]/70 overflow-hidden bg-[#000000]">
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#23c694] uppercase tracking-widest">
              <span>{isFr ? 'Siège Social : Dieppe, Nouveau-Brunswick' : 'Headquarters: Dieppe, New Brunswick'}</span>
              <span className="text-[#7c8581]">·</span>
              <span>{isFr ? '100 % Bilingue (FR/EN)' : '100% Bilingual (EN/FR)'}</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-light tracking-[-0.03em] text-white leading-tight">
              {isFr ? 'Parlons de Vos ' : 'Show Us Your '}
              <span className="text-[#23c694] font-normal">{isFr ? 'Devis et Factures' : 'Manual Bottlenecks'}</span>
            </h1>
            
            <p className="text-sm sm:text-base text-[#a8b0ad] font-light leading-relaxed max-w-2xl">
              {isFr
                ? 'Dites-nous combien d’heures votre équipe passe à préparer des soumissions ou à retaper des bons de commande et factures dans votre logiciel comptable.'
                : 'Tell us where your team spends the most hours copying quotes, purchase orders, and vendor bills into your accounting or job tools.'}
            </p>

            {/* Live Operational Status Strip */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-[#a8b0ad]">
              <span className="flex items-center gap-2">
                <Clock size={13} className="text-[#23c694]" />
                <span>{isFr ? 'Heure de Dieppe (HNA) :' : 'Dieppe AST:'} <strong className="text-white">{astTime || (isFr ? 'Chargement...' : 'Loading...')}</strong></span>
              </span>
              <span className="text-[#7c8581] hidden sm:inline">|</span>
              <span className="text-[#23c694]">
                {isFr ? 'Réponse garantie sous 4 heures ouvrables' : 'Guaranteed response within 4 business hours'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Intake Form & Contact Details Grid */}
      <section className="py-12 md:py-20 relative bg-[#000000]">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Interactive Form Column */}
            <div className="lg:col-span-7">
              <div className="nova-card rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl">
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Hidden Honeypot Input for Bot Anti-Spam */}
                  <input
                    type="text"
                    name="b_company_suite"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden absolute opacity-0 pointer-events-none -z-10"
                    aria-hidden="true"
                  />

                  {/* Step 1: Interactive Pillar Selection */}
                  <div className="space-y-3">
                    <label className="text-xs font-mono font-medium text-[#dce3e0] block uppercase tracking-wider">
                      {isFr ? '1. Choisissez Votre Priorité Principale' : '1. Select Your Primary Area of Focus'} <span className="text-[#23c694]">*</span>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PILLARS.map((p) => {
                        const Icon = p.icon;
                        const isSelected = formState.inquiryType === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => handleSelectPillar(p.id)}
                            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                              isSelected
                                ? 'bg-[#0f5e4a]/25 border-[#23c694] text-white shadow-sm shadow-[#23c694]/10'
                                : 'bg-[#040706] border-[#1e2d27] text-[#a8b0ad] hover:border-[#23c694]/40 hover:text-white'
                            }`}
                          >
                            <Icon size={18} className={`shrink-0 mt-0.5 ${isSelected ? 'text-[#23c694]' : 'text-[#7c8581]'}`} />
                            <div className="space-y-0.5">
                              <span className="text-xs font-bold text-white block">{p.title}</span>
                              <span className="text-[11px] text-[#a8b0ad] leading-tight block">{p.subtitle}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Contact Details */}
                  <div className="space-y-4 pt-2">
                    <label className="text-xs font-mono font-medium text-[#dce3e0] block uppercase tracking-wider">
                      {isFr ? '2. Vos Coordonnées' : '2. Your Contact Information'} <span className="text-[#23c694]">*</span>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[11px] font-mono text-[#a8b0ad]">{isFr ? 'Nom complet' : 'Full Name'}</span>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleChange}
                          placeholder={isFr ? 'ex. Marc Leblanc' : 'e.g. Marc Leblanc'}
                          className="w-full bg-[#040706] border border-[#1e2d27] focus:border-[#23c694]/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[#7c8581] focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1">
                        <span className="text-[11px] font-mono text-[#a8b0ad]">{isFr ? 'Courriel professionnel' : 'Work Email'}</span>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleChange}
                          placeholder={isFr ? 'ex. marc@entreprise.ca' : 'e.g. marc@organization.ca'}
                          className="w-full bg-[#040706] border border-[#1e2d27] focus:border-[#23c694]/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[#7c8581] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[11px] font-mono text-[#a8b0ad]">{isFr ? 'Téléphone (Optionnel)' : 'Phone (Optional)'}</span>
                        <input
                          type="tel"
                          name="phone"
                          value={formState.phone}
                          onChange={handleChange}
                          placeholder="+1 (506) 800-2440"
                          className="w-full bg-[#040706] border border-[#1e2d27] focus:border-[#23c694]/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[#7c8581] focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1">
                        <span className="text-[11px] font-mono text-[#a8b0ad]">{isFr ? 'Entreprise / Organisation' : 'Company / Organization'}</span>
                        <input
                          type="text"
                          name="company"
                          value={formState.company}
                          onChange={handleChange}
                          placeholder={isFr ? 'ex. Logistique Atlantique' : 'e.g. Atlantic Seafood & Logistics'}
                          className="w-full bg-[#040706] border border-[#1e2d27] focus:border-[#23c694]/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[#7c8581] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Interactive Parameters (Timeline & Team Size) */}
                  <div className="space-y-3 pt-2">
                    <label className="text-xs font-mono font-medium text-[#dce3e0] block uppercase tracking-wider">
                      {isFr ? '3. Échéancier & Taille de l’Équipe' : '3. Project Timeline & Team Size'}
                    </label>

                    <div className="space-y-2">
                      <span className="text-[11px] font-mono text-[#a8b0ad] block">{isFr ? 'Échéancier visé' : 'Target Timeline'}</span>
                      <div className="flex flex-wrap gap-2">
                        {TIMELINES.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setFormState(prev => ({ ...prev, timeline: t.id }))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                              formState.timeline === t.id
                                ? 'bg-[#23c694] text-[#040706] font-bold'
                                : 'bg-[#040706] border border-[#1e2d27] text-[#a8b0ad] hover:text-white hover:border-[#23c694]/40'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-1">
                      <span className="text-[11px] font-mono text-[#a8b0ad] block">{isFr ? 'Taille de l’organisation' : 'Organization Scale'}</span>
                      <div className="flex flex-wrap gap-2">
                        {TEAM_SIZES.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setFormState(prev => ({ ...prev, teamSize: s.id }))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                              formState.teamSize === s.id
                                ? 'bg-[#23c694] text-[#040706] font-bold'
                                : 'bg-[#040706] border border-[#1e2d27] text-[#a8b0ad] hover:text-white hover:border-[#23c694]/40'
                            }`}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Operational Challenge & Quick Prompts */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono font-medium text-[#dce3e0] block uppercase tracking-wider">
                        {isFr ? '4. Quel Défi Souhaitez-Vous Résoudre ?' : '4. What Challenge Can We Help Solve?'} <span className="text-[#23c694]">*</span>
                      </label>
                      <span className="text-[10px] font-mono text-[#7c8581]">
                        {formState.message.length} / 1000
                      </span>
                    </div>

                    {/* Quick Suggestions */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono text-[#7c8581] block">
                        {isFr ? 'Besoin d’un point de départ rapide ? Cliquez ci-dessous :' : 'Need a quick starting point? Click one:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {PROMPT_SUGGESTIONS.map((prompt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleApplyPrompt(prompt)}
                            className="text-left text-[11px] font-mono px-2.5 py-1 rounded bg-[#040706] hover:bg-[#0e1512] text-[#23c694] hover:text-[#85e1bf] border border-[#1e2d27] transition-colors cursor-pointer"
                          >
                            + {prompt.slice(0, 45)}...
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      name="message"
                      required
                      rows={4}
                      maxLength={1000}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder={isFr
                        ? 'Indiquez vos logiciels actuels (ex. QuickBooks, Xero, Odoo, Jobber) et l’étape la plus manuelle (devis, bons de commande ou factures)...'
                        : 'Mention your current tools (e.g. QuickBooks, Xero, Odoo, Jobber) and which manual quote, PO, or invoice task takes the most hours...'}
                      className="w-full bg-[#040706] border border-[#1e2d27] focus:border-[#23c694]/80 rounded-xl px-3.5 py-3 text-xs sm:text-sm text-white placeholder-[#7c8581] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {validationError && (
                    <p className="text-xs text-amber-400 font-medium bg-amber-400/10 border border-amber-400/20 p-3 rounded-lg">
                      {validationError}
                    </p>
                  )}

                  {status === 'error' && (
                    <p className="text-xs text-rose-400 font-medium bg-rose-400/10 border border-rose-400/20 p-3 rounded-lg">
                      {isFr
                        ? <>Une erreur est survenue lors de l’envoi. Écrivez directement à <a href="mailto:hello@oakivo.com" className="underline font-bold">hello@oakivo.com</a> ou appelez le +1 (506) 800-2440.</>
                        : <>An error occurred while dispatching your request. Please email us directly at <a href="mailto:hello@oakivo.com" className="underline font-bold">hello@oakivo.com</a> or call +1 (506) 800-2440.</>}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="kpmg-primary-btn w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={15} className="animate-spin text-[#040706]" />
                        <span>{isFr ? 'Envoi en cours aux fondateurs...' : 'Sending Request to Founders...'}</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>{isFr ? 'Transmettre aux Associés Seniors' : 'Submit Inquiry to Senior Partners'}</span>
                      </>
                    )}
                  </button>
                  
                  <p className="text-center text-[11px] text-[#7c8581] font-mono">
                    {isFr
                      ? 'Protégé par chiffrement TLS 1.3. Données hébergées strictement au Canada. Garantie sans pourriel.'
                      : 'Protected by TLS 1.3 encryption. Data stored strictly in Canadian cloud regions. Zero spam guarantee.'}
                  </p>
                </form>

              </div>
            </div>

            {/* Sidebar Column: Presence, Direct Booking & FAQs */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Direct Booking Alternative Box */}
              <div className="bg-gradient-to-br from-[#0f5e4a]/20 to-[#070a09] border border-[#23c694]/30 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#23c694] uppercase tracking-wider">
                  <Calendar size={15} />
                  <span>{isFr ? 'Vous préférez un appel vidéo direct ?' : 'Prefer an Instant Video Call?'}</span>
                </div>

                <h3 className="text-lg font-display font-medium text-white leading-snug">
                  {isFr ? 'Réserver un Audit Gratuit (15 Min)' : 'Book a Free 15-Minute Workflow Audit'}
                </h3>

                <p className="text-xs text-[#dce3e0] font-light leading-relaxed">
                  {isFr
                    ? 'Montrez-nous une soumission ou une facture retapée à la main. Choisissez directement un créneau avec nos fondateurs en vidéo ou par téléphone.'
                    : 'Show us one manual quote or invoice workflow. Pick an open slot directly on our founders\' calendar for a focused Google Meet or phone walkthrough.'}
                </p>

                <Link
                  to="/booking"
                  className="kpmg-primary-btn inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  <span>{isFr ? 'Choisir une Date et Heure' : 'Select Date & Time on Calendar'}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              {/* Direct Contact Details */}
              <div className="nova-card rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                  {isFr ? 'Coordonnées Régionales Directes' : 'Direct Regional Coordinates'}
                </h3>
                
                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-[#23c694] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block">{isFr ? 'Dieppe, Nouveau-Brunswick' : 'Dieppe, New Brunswick'}</span>
                      <span className="text-[#a8b0ad] block">{isFr ? 'Au service des entreprises du N.-B., N.-É., Î.-P.-É. et T.-N.-L.' : 'Serving NB, NS, PEI, and NL enterprises'}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone size={16} className="text-[#23c694] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block">{isFr ? 'Ligne Directe' : 'Direct Line'}</span>
                      <a href="tel:+15068002440" className="text-[#dce3e0] hover:text-[#23c694] transition-colors">
                        +1 (506) 800-2440
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail size={16} className="text-[#23c694] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block">{isFr ? 'Courriel Direction' : 'Executive Email'}</span>
                      <a href="mailto:hello@oakivo.com" className="text-[#dce3e0] hover:text-[#23c694] transition-colors">
                        hello@oakivo.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQs Accordion */}
              <div className="nova-card rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#a8b0ad] uppercase tracking-wider mb-2">
                  <HelpCircle size={15} className="text-[#23c694]" />
                  <span>{isFr ? 'Questions Fréquentes' : 'Frequently Asked Questions'}</span>
                </div>

                <div className="space-y-2.5">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="border-b border-[#1e2d27]/70 pb-2.5 last:border-b-0 last:pb-0">
                      <button
                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                        className="w-full text-left flex items-center justify-between gap-2 py-1 text-xs font-medium text-white hover:text-[#85e1bf] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        {openFaq === idx ? <ChevronUp size={14} className="shrink-0 text-[#23c694]" /> : <ChevronDown size={14} className="shrink-0 text-[#7c8581]" />}
                      </button>
                      {openFaq === idx && (
                        <p className="text-[11px] text-[#a8b0ad] mt-1.5 leading-relaxed">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
