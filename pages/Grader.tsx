import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldAlert, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDiagnostic } from '../context/DiagnosticContext';
import { evaluateComplianceAsync } from '../utils/diagnosticWorkerClient';
import type { ComplianceAnswers, ComplianceEvaluationResult } from '../src/workers/sharedEngine';
import SEO from '../components/SEO';

interface GraderProps {
  defaultTab?: 'security' | 'roi';
}

const Grader: React.FC<GraderProps> = ({ defaultTab = 'security' }) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const navigate = useNavigate();
  const { setSnapshot } = useDiagnostic();

  const [activeTab, setActiveTab] = useState<'security' | 'roi'>(defaultTab);

  // Security & Sovereignty Posture State (matches ComplianceAnswers 0..25 per domain)
  const [answers, setAnswers] = useState<ComplianceAnswers>({
    residency: 10,
    iam: 15,
    encryption: 10,
    evidence: 0
  });
  const [shadowAiExposed, setShadowAiExposed] = useState<boolean>(true);
  const [humanSignOffEnforced, setHumanSignOffEnforced] = useState<boolean>(false);
  const [evalResult, setEvalResult] = useState<ComplianceEvaluationResult | null>(null);

  // ROI Calculator Inputs
  const [staffCount, setStaffCount] = useState<number>(6);
  const [hoursPerPersonWeek, setHoursPerPersonWeek] = useState<number>(4);
  const [hourlyRateCad, setHourlyRateCad] = useState<number>(42);
  const [reworkReductionPct, setReworkReductionPct] = useState<number>(75);

  useEffect(() => {
    const controller = new AbortController();
    evaluateComplianceAsync(answers, controller.signal)
      .then((res) => setEvalResult(res))
      .catch(() => {});
    return () => controller.abort();
  }, [answers]);

  // Adjust overall AI Security Score cleanly for Shadow AI & Approval Gate toggles
  const adjustedScore = useMemo(() => {
    const base = evalResult?.totalScore ?? 35;
    let delta = 0;
    if (shadowAiExposed) delta -= 12;
    if (humanSignOffEnforced) delta += 8;
    return Math.max(5, Math.min(100, base + delta));
  }, [evalResult, shadowAiExposed, humanSignOffEnforced]);

  const adjustedGrade: 'A' | 'B' | 'C' = adjustedScore >= 85 ? 'A' : adjustedScore >= 60 ? 'B' : 'C';

  // ROI Calculations
  const roiMetrics = useMemo(() => {
    const rawWeeklyHours = staffCount * hoursPerPersonWeek;
    const weeklyHoursSaved = Math.round(rawWeeklyHours * (reworkReductionPct / 100) * 10) / 10;
    const annualHoursSaved = Math.round(weeklyHoursSaved * 50);
    const annualSavingsCad = Math.round(annualHoursSaved * hourlyRateCad);
    const estimatedPilotInvestmentCad = 9500;
    const paybackWeeks = Math.max(
      2,
      Math.ceil((estimatedPilotInvestmentCad / Math.max(1, annualSavingsCad)) * 50)
    );
    return {
      weeklyHoursSaved,
      annualHoursSaved,
      annualSavingsCad,
      paybackWeeks
    };
  }, [staffCount, hoursPerPersonWeek, hourlyRateCad, reworkReductionPct]);

  const handleAttachToRoadmap = () => {
    const flaggedGaps = (evalResult?.frameworks || [])
      .filter((f) => f.status !== 'compliant')
      .map((f) => `${f.name} (${f.readinessPct}%)`);
    if (shadowAiExposed) {
      flaggedGaps.unshift(isFr ? 'Exposition Shadow AI publique' : 'Unmonitored Shadow AI usage');
    }

    setSnapshot({
      securityScore: adjustedScore,
      securityGrade: adjustedGrade,
      complianceGaps: flaggedGaps,
      weeklyHoursSaved: roiMetrics.weeklyHoursSaved,
      annualSavingsCad: roiMetrics.annualSavingsCad,
      paybackWeeks: roiMetrics.paybackWeeks,
      capturedAt: new Date().toISOString()
    });
    navigate('/roadmap');
  };

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: isFr ? 'Évaluateur Sécurité IA & ROI ($ CAD) — Oakivo' : 'Oakivo AI Security Grader & CAD ROI Calculator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CAD'
    },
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
            ? 'Évaluateur Loi 25, Sécurité IA & ROI CAD | Oakivo'
            : 'AI Security Score & CAD ROI Calculator | Oakivo'
        }
        description={
          isFr
            ? 'Évaluez votre conformité LPRPDE, Loi 25 et exposition Shadow AI, et calculez vos économies annuelles en $ CAD en moins de 90 secondes.'
            : "Score your company's PIPEDA, Law 25 & Shadow AI data exposure and calculate annual CAD payroll savings from business AI in under 90 seconds."
        }
        keywords="AI security grader Canada, Law 25 compliance readiness calculator, PIPEDA Shadow AI risk score, business AI ROI calculator CAD"
        canonical="/grader"
        schema={webAppSchema}
      />

      {/* Header Band */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
                {isFr ? 'DIAGNOSTIC EXÉCUTIF · 90 SECONDES' : '90-SECOND EXECUTIVE BENCHMARK'}
              </div>
              <h1 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-[-0.03em] leading-[1.08]">
                {isFr ? (
                  <>
                    Mesurez votre exposition aux fuites{' '}
                    <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">&amp; vos gains en $ CAD.</span>
                  </>
                ) : (
                  <>
                    Quantify contract leak exposure{' '}
                    <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">&amp; CAD payroll recovery.</span>
                  </>
                )}
              </h1>
            </div>

            <div className="inline-flex border border-[#CBD5E1] bg-[#FFFFFF]">
              <button
                type="button"
                onClick={() => setActiveTab('security')}
                className={`px-5 py-3 text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                  activeTab === 'security' ? 'bg-[#0B192C] text-[#F8F7F4]' : 'text-[#475569] hover:text-[#0B192C]'
                }`}
              >
                {isFr ? '01. Score Protection IA' : '01. Data Safety Score'}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('roi')}
                className={`px-5 py-3 text-xs sm:text-sm font-semibold border-l border-[#CBD5E1] cursor-pointer transition-colors ${
                  activeTab === 'roi' ? 'bg-[#0B192C] text-[#F8F7F4]' : 'text-[#475569] hover:text-[#0B192C]'
                }`}
              >
                {isFr ? '02. Économies ($ CAD)' : '02. Payroll Savings ($ CAD)'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Workspace */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#CBD5E1]">
            {/* Left 7 Cols: Interactive Controls */}
            <div className="lg:col-span-7 p-6 sm:p-10 bg-[#FFFFFF] border-b lg:border-b-0 lg:border-r border-[#CBD5E1]">
              {activeTab === 'security' ? (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-lg font-bold text-[#0B192C]">
                      {isFr ? 'Où vont vos fichiers d’entreprise aujourd’hui ?' : 'Where do your company files go when staff use AI?'}
                    </h2>
                    <p className="text-sm text-[#475569] mt-1">
                      {isFr
                        ? 'Choisissez les pratiques qui reflètent votre fonctionnement actuel.'
                        : 'Select the practices that match how your office operates today.'}
                    </p>
                  </div>

                  {/* Q1: Residency */}
                  <div className="space-y-2.5">
                    <label className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#0B192C] block">
                      {isFr ? '1. Pays d’hébergement de vos fichiers et requêtes' : '1. Where company files and AI prompts are stored'}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { val: 0, labelEn: 'Free or US consumer tools', labelFr: 'Outils publics / serveurs US' },
                        { val: 10, labelEn: 'Canadian cloud accounts', labelFr: 'Infonuagique canadien standard' },
                        { val: 25, labelEn: 'Strictly locked in Montreal', labelFr: 'Verrouillé à Montréal (Canada)' }
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, residency: opt.val }))}
                          className={`p-3 border text-left text-xs font-semibold cursor-pointer transition-colors ${
                            answers.residency === opt.val
                              ? 'bg-[#0B192C] border-[#0B192C] text-[#F8F7F4]'
                              : 'bg-[#F8F7F4] border-[#CBD5E1] text-[#0B192C] hover:border-[#0B192C]'
                          }`}
                        >
                          {isFr ? opt.labelFr : opt.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q2: Access isolation */}
                  <div className="space-y-2.5">
                    <label className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#0B192C] block">
                      {isFr ? '2. Cloisons d’accès entre services (paie, ventes, terrain)' : '2. Who inside your company can open sensitive folders'}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { val: 0, labelEn: 'Shared team passwords', labelFr: 'Accès partagés' },
                        { val: 15, labelEn: 'Standard M365 / Google', labelFr: 'Connexions M365 / Google' },
                        { val: 25, labelEn: 'Department-locked + 2-step login', labelFr: 'Cloisonné par service + 2FA' }
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, iam: opt.val }))}
                          className={`p-3 border text-left text-xs font-semibold cursor-pointer transition-colors ${
                            answers.iam === opt.val
                              ? 'bg-[#0B192C] border-[#0B192C] text-[#F8F7F4]'
                              : 'bg-[#F8F7F4] border-[#CBD5E1] text-[#0B192C] hover:border-[#0B192C]'
                          }`}
                        >
                          {isFr ? opt.labelFr : opt.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q3: Sensitive details */}
                  <div className="space-y-2.5">
                    <label className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#0B192C] block">
                      {isFr ? '3. Protection des NAS, salaires et données bancaires' : '3. Client IDs, salaries, and banking numbers'}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { val: 0, labelEn: 'Pasted in as plain text', labelFr: 'Copiés en texte clair' },
                        { val: 10, labelEn: 'Standard encryption', labelFr: 'Chiffrement standard' },
                        { val: 25, labelEn: 'Auto-scrubbed + private keys', labelFr: 'Masqués + clés dédiées' }
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, encryption: opt.val }))}
                          className={`p-3 border text-left text-xs font-semibold cursor-pointer transition-colors ${
                            answers.encryption === opt.val
                              ? 'bg-[#0B192C] border-[#0B192C] text-[#F8F7F4]'
                              : 'bg-[#F8F7F4] border-[#CBD5E1] text-[#0B192C] hover:border-[#0B192C]'
                          }`}
                        >
                          {isFr ? opt.labelFr : opt.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q4: Client Audit Trail */}
                  <div className="space-y-2.5">
                    <label className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#0B192C] block">
                      {isFr ? '4. Preuves prêtes pour clients & audits Loi 25 / LPRPDE' : '4. Approval history for enterprise clients & regulators'}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { val: 0, labelEn: 'No central history kept', labelFr: 'Aucun historique central' },
                        { val: 10, labelEn: 'Manual spreadsheets / exports', labelFr: 'Exports manuels' },
                        { val: 25, labelEn: 'Full timestamped proof log', labelFr: 'Journal signé en continu' }
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, evidence: opt.val }))}
                          className={`p-3 border text-left text-xs font-semibold cursor-pointer transition-colors ${
                            answers.evidence === opt.val
                              ? 'bg-[#0B192C] border-[#0B192C] text-[#F8F7F4]'
                              : 'bg-[#F8F7F4] border-[#CBD5E1] text-[#0B192C] hover:border-[#0B192C]'
                          }`}
                        >
                          {isFr ? opt.labelFr : opt.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Operational Guardrail Toggles */}
                  <div className="pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="p-4 border border-[#CBD5E1] bg-[#F8F7F4] flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={shadowAiExposed}
                        onChange={(e) => setShadowAiExposed(e.target.checked)}
                        className="mt-1 accent-[#0B192C]"
                      />
                      <div>
                        <div className="text-xs font-bold text-[#0B192C]">
                          {isFr ? 'Employés utilisant ChatGPT gratuit au travail' : 'Staff paste quotes or emails into free AI tools'}
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-0.5">
                          {isFr ? '-12 pts : exposition directe de vos marges et clients' : '-12 pts: silent leak risk on pricing & client files'}
                        </div>
                      </div>
                    </label>

                    <label className="p-4 border border-[#CBD5E1] bg-[#F8F7F4] flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={humanSignOffEnforced}
                        onChange={(e) => setHumanSignOffEnforced(e.target.checked)}
                        className="mt-1 accent-[#0B192C]"
                      />
                      <div>
                        <div className="text-xs font-bold text-[#0B192C]">
                          {isFr ? 'Validation humaine en 1 clic avant tout envoi' : 'Staff approve every draft in 1 click before it sends'}
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-0.5">
                          {isFr ? '+8 pts : zéro erreur envoyée aux clients' : '+8 pts: zero unapproved emails or accounting entries'}
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-lg font-bold text-[#0B192C]">
                      {isFr ? 'Chiffrez le temps de bureau racheté en $ CAD' : 'See what manual paperwork is costing you in CAD'}
                    </h2>
                    <p className="text-sm text-[#475569] mt-1">
                      {isFr
                        ? 'Ajustez les curseurs selon votre équipe d’estimation, de répartition ou comptable.'
                        : 'Tune these inputs for your quoting, billing, or dispatch staff.'}
                    </p>
                  </div>

                  {/* Slider 1 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{isFr ? 'Employés qui préparent devis, bons ou factures' : 'Staff handling quotes, POs & invoices'}</span>
                      <span className="font-mono-tech text-[#1D4ED8]">{staffCount}</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={35}
                      value={staffCount}
                      onChange={(e) => setStaffCount(Number(e.target.value))}
                      className="w-full accent-[#0B192C]"
                    />
                  </div>

                  {/* Slider 2 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{isFr ? 'Heures de ressaisie / personne / semaine' : 'Manual re-typing hours per person / week'}</span>
                      <span className="font-mono-tech text-[#1D4ED8]">{hoursPerPersonWeek} h</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={hoursPerPersonWeek}
                      onChange={(e) => setHoursPerPersonWeek(Number(e.target.value))}
                      className="w-full accent-[#0B192C]"
                    />
                  </div>

                  {/* Slider 3 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{isFr ? 'Coût horaire chargé moyen ($ CAD)' : 'Loaded hourly staff cost ($ CAD)'}</span>
                      <span className="font-mono-tech text-[#1D4ED8]">${hourlyRateCad} CAD</span>
                    </div>
                    <input
                      type="range"
                      min={24}
                      max={95}
                      step={2}
                      value={hourlyRateCad}
                      onChange={(e) => setHourlyRateCad(Number(e.target.value))}
                      className="w-full accent-[#0B192C]"
                    />
                  </div>

                  {/* Slider 4 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{isFr ? 'Part du travail manuel automatisée' : 'Share of manual entry eliminated'}</span>
                      <span className="font-mono-tech text-[#1D4ED8]">{reworkReductionPct}%</span>
                    </div>
                    <input
                      type="range"
                      min={40}
                      max={90}
                      step={5}
                      value={reworkReductionPct}
                      onChange={(e) => setReworkReductionPct(Number(e.target.value))}
                      className="w-full accent-[#0B192C]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right 5 Cols: Deep Navy Live Output Scorecard */}
            <div className="lg:col-span-5 bg-[#0B192C] text-[#F8F7F4] p-6 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#93C5FD]">
                    {isFr ? 'VOTRE BILAN CHIFFRÉ' : 'YOUR COMPANY SCOREBOARD'}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#CBD5E1] flex items-center gap-1.5">
                    <ShieldCheck size={12} />
                    {isFr ? 'ESTIMATION EN DIRECT' : 'LIVE ESTIMATE'}
                  </span>
                </div>

                {/* Combined Dual KPI Header */}
                <div className="grid grid-cols-2 border border-white/15 divide-x divide-white/15">
                  <div className="p-4">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      {isFr ? 'PROTECTION DES DONNÉES' : 'DATA SAFETY GRADE'}
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-mono-tech text-3xl font-bold">{adjustedScore}/100</span>
                      <span className="font-mono-tech text-sm text-[#93C5FD]">({adjustedGrade})</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      {isFr ? 'ÉCONOMIES / AN' : 'ANNUAL PAYROLL SAVED'}
                    </div>
                    <div className="mt-1 font-mono-tech text-3xl font-bold text-[#93C5FD]">
                      ${roiMetrics.annualSavingsCad.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Secondary Tabular Breakdown */}
                <div className="grid grid-cols-2 gap-4 text-xs border-b border-white/15 pb-5">
                  <div>
                    <div className="text-[#94A3B8] font-mono-tech uppercase text-[10px]">
                      {isFr ? 'Heures libérées / sem.' : 'Weekly Hours Reclaimed'}
                    </div>
                    <div className="mt-1 font-mono-tech text-lg font-semibold">
                      {roiMetrics.weeklyHoursSaved} hrs / wk
                    </div>
                  </div>
                  <div>
                    <div className="text-[#94A3B8] font-mono-tech uppercase text-[10px]">
                      {isFr ? 'Rentabilité du pilote' : 'Pilot Payback Period'}
                    </div>
                    <div className="mt-1 font-mono-tech text-lg font-semibold">
                      {roiMetrics.paybackWeeks} {isFr ? 'semaines' : 'weeks'}
                    </div>
                  </div>
                </div>

                {/* Canadian Framework Readiness Bars */}
                <div className="space-y-2.5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    {isFr ? 'PRÉPARATION AUX AUDITS CANADIENS' : 'CANADIAN PRIVACY & AUDIT READINESS'}
                  </div>
                  {(evalResult?.frameworks || []).slice(0, 4).map((fw) => (
                    <div key={fw.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#E2E8F0]">{fw.name}</span>
                        <span className="font-mono-tech text-[#93C5FD]">{fw.readinessPct}%</span>
                      </div>
                      <div className="h-1 bg-white/10 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            fw.status === 'compliant'
                              ? 'bg-[#34D399]'
                              : fw.status === 'partial'
                              ? 'bg-[#93C5FD]'
                              : 'bg-amber-400'
                          }`}
                          style={{ width: `${fw.readinessPct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  {shadowAiExposed && (
                    <div className="mt-3 p-3 border border-amber-400/40 bg-amber-500/10 text-xs text-amber-200 flex items-start gap-2">
                      <ShieldAlert size={14} className="shrink-0 mt-0.5" />
                      <span>
                        {isFr
                          ? 'À corriger : des employés copient des données clients dans des IA publiques hors Canada.'
                          : 'Action needed: Staff pasting company bids into free AI exposes client agreements.'}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/15">
                <button
                  type="button"
                  onClick={handleAttachToRoadmap}
                  className="arch-btn-light w-full justify-center"
                >
                  <span>
                    {isFr
                      ? 'Joindre ce diagnostic à ma feuille de route 48 h'
                      : 'Attach Results to My 48-Hr Roadmap'}
                  </span>
                  <ArrowRight size={15} />
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] font-mono-tech text-[#94A3B8]">
                  <CheckCircle2 size={12} className="text-[#93C5FD]" />
                  <span>
                    {isFr
                      ? 'Score et économies transférés automatiquement au formulaire'
                      : 'Score & CAD savings pre-fill automatically into your roadmap intake'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Grader;
