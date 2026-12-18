import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Loader2, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDiagnostic } from '../context/DiagnosticContext';
import { db } from '../utils/database';
import SEO from '../components/SEO';

const PROVINCES = [
  { code: 'NB', en: 'New Brunswick (Moncton / Dieppe / Saint John / Fredericton)', fr: 'Nouveau-Brunswick (Moncton / Dieppe / Saint John / Fredericton)' },
  { code: 'NS', en: 'Nova Scotia (Halifax / Dartmouth / Cape Breton)', fr: 'Nouvelle-Écosse (Halifax / Dartmouth / Cap-Breton)' },
  { code: 'PE', en: 'Prince Edward Island (Charlottetown / Summerside)', fr: 'Île-du-Prince-Édouard (Charlottetown / Summerside)' },
  { code: 'NL', en: "Newfoundland & Labrador (St. John's / Corner Brook)", fr: "Terre-Neuve-et-Labrador (St. John's / Corner Brook)" },
  { code: 'QC_OTHER', en: 'Quebec / Rest of Canada', fr: 'Québec / Reste du Canada' }
];

const STACK_OPTIONS = [
  'QuickBooks Online / Desktop',
  'Xero',
  'Odoo ERP',
  'Jobber',
  'Microsoft 365 / Outlook',
  'Google Workspace',
  'Sage / Custom Excel'
];

const BOTTLENECK_OPTIONS = [
  { id: 'quotes', en: 'Drafting customer quotes & RFPs faster', fr: 'Rédiger devis et soumissions plus vite' },
  { id: 'invoices', en: 'Eliminating PO & supplier bill re-typing', fr: 'Supprimer la ressaisie de commandes et factures' },
  { id: 'shadow-ai', en: 'Stopping employee Shadow AI leaks & PIPEDA/Law 25 risk', fr: 'Bloquer les fuites Shadow AI (LPRPDE / Loi 25)' },
  { id: 'knowledge', en: 'Private bilingual SOP & contract search', fr: 'Recherche privée bilingue dans nos documents' }
];

const Roadmap: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const { snapshot, setSnapshot } = useDiagnostic();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [province, setProvince] = useState('NB');
  const [selectedTools, setSelectedTools] = useState<string[]>(['QuickBooks Online / Desktop', 'Microsoft 365 / Outlook']);
  const [bottleneck, setBottleneck] = useState('quotes');
  const [notes, setNotes] = useState('');
  const [walkthroughDate, setWalkthroughDate] = useState(() => {
    const d = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
    return d.toISOString().split('T')[0];
  });
  const [walkthroughTime, setWalkthroughTime] = useState('10:15 AM');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ code: string; email: string } | null>(null);

  const toggleTool = (tool: string) => {
    setSelectedTools((prev) =>
      prev.includes(tool) ? prev.filter((t) => t !== tool) : [...prev, tool]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanCompany = company.trim();

    if (!cleanName || !cleanCompany || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg(
        isFr
          ? 'Veuillez saisir votre nom, votre entreprise et une adresse courriel professionnelle valide.'
          : 'Please enter your full name, company name, and a valid work email address.'
      );
      return;
    }

    setSubmitting(true);
    const confirmationCode = `OAK-48H-${Math.floor(1000 + Math.random() * 9000)}`;
    const bottleneckLabel =
      BOTTLENECK_OPTIONS.find((b) => b.id === bottleneck)?.[isFr ? 'fr' : 'en'] || bottleneck;

    try {
      const payloadData = {
        name: cleanName,
        email: cleanEmail,
        company: cleanCompany,
        province,
        selectedTools,
        primaryBottleneck: bottleneckLabel,
        notes: notes.trim(),
        graderSnapshot: snapshot || undefined,
        walkthroughDate,
        walkthroughTime,
        timezone: province === 'NL' ? 'NST' : 'AST',
        source: '48-Hour AI Transformation Roadmap Intake',
        confirmationCode,
        language
      };

      // Save entry safely (skipAutoNotify so /api/book-audit handles dedicated team alert + .ics calendar confirmation)
      await db.saveEntry('lead', payloadData, { skipAutoNotify: true, language });

      const bookRes = await fetch('/api/book-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany,
          selectedDate: walkthroughDate,
          isoDate: walkthroughDate,
          selectedTime: walkthroughTime,
          timezone: province === 'NL' ? 'NST' : 'AST',
          consultationFocus: `48-Hr AI & Security Roadmap (${bottleneckLabel})`,
          meetingFormat: 'Google Meet / Executive Walkthrough',
          confirmationCode,
          language,
          clientNotes: [
            `Province: ${province}`,
            `Tools: ${selectedTools.join(', ')}`,
            snapshot?.securityScore !== undefined
              ? `Attached Security Score: ${snapshot.securityScore}/100 | Annual ROI Est: $${snapshot.annualSavingsCad?.toLocaleString()} CAD`
              : '',
            notes.trim() ? `Notes: ${notes.trim()}` : ''
          ]
            .filter(Boolean)
            .join(' | ')
        })
      });

      if (!bookRes.ok) {
        const errJson = await bookRes.json().catch(() => ({}));
        throw new Error(errJson.error || 'Submission failed');
      }

      setConfirmation({ code: confirmationCode, email: cleanEmail });
    } catch (err: any) {
      setErrorMsg(
        err?.message ||
          (isFr
            ? 'Erreur lors de l’envoi. Écrivez-nous directement à hello@oakivo.com.'
            : 'Unable to submit right now. You can also email hello@oakivo.com directly.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: isFr
      ? 'Diagnostic opérationnel IA & Plan de protection des données sous 48 h'
      : '48-Hour Operating Bottleneck & Canadian Data Protection Roadmap',
    provider: {
      '@type': 'Organization',
      name: 'Oakivo Solutions Inc.',
      url: 'https://www.oakivo.com'
    }
  };

  return (
    <div className="bg-[#F8F7F4] text-[#0B192C]">
      <SEO
        title={
          isFr
            ? 'Feuille de Route IA & Sécurité 48 h | Oakivo'
            : '48-Hour AI & Security Roadmap | Oakivo Atlantic'
        }
        description={
          isFr
            ? 'Demandez votre audit technique IA et sécurité en 48 h. Nos ingénieurs chiffrent vos gains en $ CAD et planifient la conformité Loi 25 / LPRPDE.'
            : 'Request a 48-hour technical AI & security audit. Our engineers quantify CAD payroll savings and map Law 25 / PIPEDA data residency across your tools.'
        }
        keywords="48-hour AI transformation roadmap Atlantic Canada, business AI workflow audit Dieppe Moncton, PIPEDA Law 25 implementation plan"
        canonical="/roadmap"
        schema={serviceSchema}
      />

      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#CBD5E1]">
            {/* Left 5 Cols: What Arrives in 48 Hours + Attached Grader Snapshot */}
            <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 bg-[#0B192C] text-[#F8F7F4] flex flex-col justify-between gap-8">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#93C5FD]">
                  {isFr ? 'MISSION D’INGÉNIERIE · 48 H' : '48-HOUR ENGINEERING ASSESSMENT'}
                </div>
                <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08]">
                  {isFr ? (
                    <>
                      Votre feuille de route{' '}
                      <span className="font-serif-editorial italic font-normal text-[#93C5FD]">
                        sur mesure.
                      </span>
                    </>
                  ) : (
                    <>
                      Your tailored{' '}
                      <span className="font-serif-editorial italic font-normal text-[#93C5FD]">
                        48-hour roadmap.
                      </span>
                    </>
                  )}
                </h1>
                <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed">
                  {isFr
                    ? 'Aucun discours de vente générique. En 48 heures ouvrables, nos ingénieurs principaux à Dieppe auditent vos flux, identifient où l’IA réduit vos coûts dans vos logiciels actuels et chiffrent votre retour net en $ CAD.'
                    : 'No generic sales pitch. Within 48 business hours, our senior engineers in Dieppe audit your current stack, architect where AI fits inside your existing tools to cut hours, quantify CAD bottom-line impact, and scope a fixed-fee 14-day pilot.'}
                </p>

                <div className="mt-8 divide-y divide-white/15 border-y border-white/15 text-sm">
                  <div className="py-3.5 flex gap-3">
                    <span className="font-mono-tech text-xs text-[#93C5FD]">01</span>
                    <span>
                      {isFr
                        ? 'Audit des 3 goulots manuels les plus coûteux et gains en $ CAD'
                        : 'Top 3 quoting & AP bottlenecks quantified in CAD bottom-line impact'}
                    </span>
                  </div>
                  <div className="py-3.5 flex gap-3">
                    <span className="font-mono-tech text-xs text-[#93C5FD]">02</span>
                    <span>
                      {isFr
                        ? 'Architecture privée à Montréal sous contrôle exclusif de votre firme'
                        : 'Client-owned Montreal AI blueprint to close Shadow AI & Law 25 gaps'}
                    </span>
                  </div>
                  <div className="py-3.5 flex gap-3">
                    <span className="font-mono-tech text-xs text-[#93C5FD]">03</span>
                    <span>
                      {isFr
                        ? 'Enveloppe d’implantation fixe en $ CAD et échéancier de 14 jours'
                        : 'Fixed-fee CAD engineering quote and 14-day implementation schedule'}
                    </span>
                  </div>
                </div>
              </div>

              {snapshot ? (
                <div className="p-4 border border-[#93C5FD]/40 bg-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-[#93C5FD] uppercase">
                      {isFr ? 'BILAN JOINT AU DOSSIER' : 'ATTACHED SCOREBOARD'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSnapshot(null)}
                      className="text-[11px] text-[#CBD5E1] hover:text-white underline cursor-pointer"
                    >
                      {isFr ? 'Retirer' : 'Clear'}
                    </button>
                  </div>
                  <div className="font-mono-tech text-xs grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="text-[#94A3B8] block text-[10px]">{isFr ? 'SCORE PROTECTION' : 'SAFETY GRADE'}</span>
                      <span className="font-bold">{snapshot.securityScore}/100 ({snapshot.securityGrade})</span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[10px]">{isFr ? 'ÉCONOMIES / AN' : 'EST. ANNUAL CAD SAVED'}</span>
                      <span className="font-bold">${snapshot.annualSavingsCad?.toLocaleString()} CAD</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs text-[#CBD5E1]">
                  <span>{isFr ? 'Vous voulez chiffrer vos gains avant ?' : 'Want your CAD savings first?'}</span>
                  <Link to="/grader" className="text-[#93C5FD] hover:underline font-semibold inline-flex items-center gap-1">
                    <span>{isFr ? 'Ouvrir l’évaluateur' : 'Open Grader'}</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              )}
            </div>

            {/* Right 7 Cols: Clean Validated Form or Confirmed Screen */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 bg-[#FFFFFF]">
              {confirmation ? (
                <div className="py-10 space-y-6">
                  <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold text-[#0F766E] uppercase tracking-wider">
                    <Check size={16} />
                    <span>{isFr ? 'DEMANDE ENREGISTRÉE' : 'ROADMAP REQUEST CONFIRMED'}</span>
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight">
                    {isFr ? 'Votre dossier exécutif de 48 heures est en cours de préparation.' : 'Your 48-hour operating & security roadmap is underway.'}
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed max-w-xl">
                    {isFr
                      ? `Un courriel de confirmation accompagné de l’invitation calendrier (.ics) pour votre échange de 15 minutes a été envoyé à ${confirmation.email}. Référence : ${confirmation.code}.`
                      : `Confirmation and your walkthrough calendar invite (.ics) have been sent to ${confirmation.email}. Reference ID: ${confirmation.code}.`}
                  </p>
                  <div className="p-5 bg-[#F8F7F4] border border-[#CBD5E1] text-xs font-mono-tech space-y-1.5 text-[#0B192C]">
                    <div>{isFr ? 'ASSIGNÉ À : Équipe Oakivo à Dieppe / Moncton' : 'ASSIGNED TO: Dieppe / Moncton Advisory Team'}</div>
                    <div>{isFr ? 'DÉLAI GARANTI : Feuille de route livrée sous 48 heures ouvrables' : 'TURNAROUND: Delivered within 48 business hours'}</div>
                    <div>{isFr ? 'CONFIDENTIALITÉ : Évaluation traitée strictement au Canada' : 'PRIVACY: Evaluated inside Canada under strict confidentiality'}</div>
                  </div>
                  <Link to="/" className="arch-btn-primary">
                    <span>{isFr ? 'Retour à l’accueil' : 'Return to Home'}</span>
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#475569] mb-1.5">
                        {isFr ? 'Nom complet *' : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isFr ? 'Jean-Marc Leblanc' : 'Sarah Cormier'}
                        className="w-full bg-[#F8F7F4] border border-[#CBD5E1] focus:border-[#0B192C] px-3.5 py-2.5 text-sm text-[#0B192C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#475569] mb-1.5">
                        {isFr ? 'Courriel professionnel *' : 'Work Email *'}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.ca"
                        className="w-full bg-[#F8F7F4] border border-[#CBD5E1] focus:border-[#0B192C] px-3.5 py-2.5 text-sm text-[#0B192C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#475569] mb-1.5">
                        {isFr ? 'Entreprise *' : 'Company Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={isFr ? 'Distribution Atlantique Inc.' : 'Maritime Industrial Ltd.'}
                        className="w-full bg-[#F8F7F4] border border-[#CBD5E1] focus:border-[#0B192C] px-3.5 py-2.5 text-sm text-[#0B192C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#475569] mb-1.5">
                        {isFr ? 'Province / Région' : 'Province / Region'}
                      </label>
                      <select
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                        className="w-full bg-[#F8F7F4] border border-[#CBD5E1] focus:border-[#0B192C] px-3.5 py-2.5 text-sm text-[#0B192C] focus:outline-none"
                      >
                        {PROVINCES.map((p) => (
                          <option key={p.code} value={p.code}>
                            {isFr ? p.fr : p.en}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Existing Tools */}
                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#475569] mb-2">
                      {isFr ? 'Logiciels utilisés au quotidien par votre équipe' : 'Software your team relies on today'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {STACK_OPTIONS.map((tool) => {
                        const checked = selectedTools.includes(tool);
                        return (
                          <button
                            key={tool}
                            type="button"
                            onClick={() => toggleTool(tool)}
                            className={`px-3 py-1.5 text-xs font-medium border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#0B192C] border-[#0B192C] text-[#F8F7F4]'
                                : 'bg-[#F8F7F4] border-[#CBD5E1] text-[#0B192C] hover:border-[#0B192C]'
                            }`}
                          >
                            {tool}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Primary Focus */}
                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#475569] mb-1.5">
                      {isFr ? 'Quel goulot ralentit le plus votre bureau ?' : 'What slows your office down most today?'}
                    </label>
                    <select
                      value={bottleneck}
                      onChange={(e) => setBottleneck(e.target.value)}
                      className="w-full bg-[#F8F7F4] border border-[#CBD5E1] focus:border-[#0B192C] px-3.5 py-2.5 text-sm text-[#0B192C] focus:outline-none"
                    >
                      {BOTTLENECK_OPTIONS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {isFr ? b.fr : b.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Walkthrough Window */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#475569] mb-1.5">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={12} />
                          {isFr ? 'Date souhaitée pour l’échange (15 min)' : 'Preferred 15-min review date'}
                        </span>
                      </label>
                      <input
                        type="date"
                        value={walkthroughDate}
                        onChange={(e) => setWalkthroughDate(e.target.value)}
                        className="w-full bg-[#F8F7F4] border border-[#CBD5E1] focus:border-[#0B192C] px-3.5 py-2.5 text-sm text-[#0B192C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#475569] mb-1.5">
                        {isFr ? 'Plage horaire (Atlantique)' : 'Preferred time window'}
                      </label>
                      <select
                        value={walkthroughTime}
                        onChange={(e) => setWalkthroughTime(e.target.value)}
                        className="w-full bg-[#F8F7F4] border border-[#CBD5E1] focus:border-[#0B192C] px-3.5 py-2.5 text-sm text-[#0B192C] focus:outline-none"
                      >
                        <option value="09:30 AM">09:30 AM AST</option>
                        <option value="10:15 AM">10:15 AM AST</option>
                        <option value="01:30 PM">01:30 PM AST</option>
                        <option value="03:00 PM">03:00 PM AST</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#475569] mb-1.5">
                      {isFr ? 'Précisions sur vos devis, factures ou audits (optionnel)' : 'Anything specific you want us to scope? (optional)'}
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isFr
                          ? 'Ex. : 45 devis/semaine par courriel, conformité Loi 25 requise...'
                          : 'e.g., 40 quote PDFs/week in shared inbox, need QuickBooks sync and Law 25 protection...'
                      }
                      className="w-full bg-[#F8F7F4] border border-[#CBD5E1] focus:border-[#0B192C] px-3.5 py-2.5 text-sm text-[#0B192C] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3 border border-rose-700 bg-rose-50 text-xs text-rose-800 font-medium">
                      {errorMsg}
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="arch-btn-primary"
                    >
                      {submitting && <Loader2 size={15} className="animate-spin" />}
                      <span>
                        {submitting
                          ? isFr ? 'Envoi en cours...' : 'Submitting request...'
                          : isFr ? 'Recevoir ma feuille de route 48 h' : 'Request Your 48-Hr Roadmap'}
                      </span>
                    </button>
                    <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                      <ShieldCheck size={14} className="text-[#0F766E]" />
                      <span>{isFr ? 'Hébergé au Canada · Sans engagement' : 'Hosted in Canada · No obligation'}</span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Roadmap;
