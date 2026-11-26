import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, ShieldCheck, Activity, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { analytics } from '../utils/analytics';

export const DiagnosticStrip: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const openQuickAudit = () => {
    analytics.trackEvent('diagnostic_started', { tool: '60s_operational_audit', origin: 'home_diagnostic_strip' });
    window.dispatchEvent(new CustomEvent('open-ai-audit-modal'));
  };

  const trackToolClick = (tool: string) => {
    analytics.trackEvent('diagnostic_started', { tool, origin: 'home_diagnostic_strip' });
  };

  return (
    <section
      aria-label={isFr ? 'Diagnostics interactifs et calculateurs' : 'Interactive operational diagnostics'}
      className="py-20 px-6 sm:px-8 lg:px-12 bg-[#030504] border-t border-[#1e2d27]/70"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="nova-eyebrow text-[#23c694]">
              {isFr ? 'DIAGNOSTICS INTERACTIFS GRATUITS' : 'SELF-SERVE EXECUTIVE DIAGNOSTICS'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-light text-white tracking-[-0.03em] leading-tight">
              {isFr
                ? 'Mesurez votre RCI et votre conformité en moins de 2 minutes.'
                : 'Quantify your operational ROI & compliance gaps in under 2 minutes.'}
            </h2>
          </div>
          <p className="text-sm text-[#a8b0ad] font-light max-w-md leading-relaxed">
            {isFr
              ? 'Obtenez des chiffres vérifiables sur vos économies ERP, votre exposition à la Loi 25 ou votre posture SOC 2 avant même de réserver un appel.'
              : 'Benchmark real Canadian labour savings, Quebec Law 25 / PIPEDA residency compliance, and SOC 2 readiness before scheduling a call.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: 60s Operational Audit Modal */}
          <button
            type="button"
            onClick={openQuickAudit}
            className="text-left group p-6 rounded-2xl bg-[#070a09] border border-[#1e2d27] hover:border-[#23c694]/60 transition-all flex flex-col justify-between space-y-6 cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694]">
                <Sparkles size={18} />
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#23c694] block">
                  {isFr ? '60 Secondes • Gratuit' : '60 Seconds • Instant'}
                </span>
                <h3 className="text-lg font-display font-medium text-white group-hover:text-[#85e1bf] transition-colors">
                  {isFr ? 'Audit de Maturité Opérationnelle' : '60-Sec Operational Readiness Audit'}
                </h3>
                <p className="text-xs text-[#8f9995] font-light leading-relaxed">
                  {isFr
                    ? 'Identifiez vos goulots d’étranglement entre ventes, facturation et logiciels.'
                    : 'Pinpoint your highest-return automation and software integration bottlenecks.'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#23c694] group-hover:translate-x-1 transition-transform">
              <span>{isFr ? 'Lancer l’audit' : 'Launch 60s audit'}</span>
              <ArrowRight size={13} />
            </span>
          </button>

          {/* Card 2: Automation ROI Calculator */}
          <Link
            to="/services#roi-calculator"
            onClick={() => trackToolClick('roi_calculator')}
            className="group p-6 rounded-2xl bg-[#070a09] border border-[#1e2d27] hover:border-[#23c694]/60 transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694]">
                <Calculator size={18} />
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#23c694] block">
                  {isFr ? 'Calculateur CAD' : 'CAD Savings Modeler'}
                </span>
                <h3 className="text-lg font-display font-medium text-white group-hover:text-[#85e1bf] transition-colors">
                  {isFr ? 'Calculateur de RCI & Heures Libérées' : 'Automation & ERP ROI Calculator'}
                </h3>
                <p className="text-xs text-[#8f9995] font-light leading-relaxed">
                  {isFr
                    ? 'Calculez vos économies annuelles en $ CAD selon la taille de votre équipe.'
                    : 'Model annual CAD payroll recovery, DSO cash acceleration, and 3-year compounding ROI.'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#23c694] group-hover:translate-x-1 transition-transform">
              <span>{isFr ? 'Calculer mes gains' : 'Calculate ROI'}</span>
              <ArrowRight size={13} />
            </span>
          </Link>

          {/* Card 3: Compliance & Law 25 Grader */}
          <Link
            to="/compliance-grader"
            onClick={() => trackToolClick('compliance_grader')}
            className="group p-6 rounded-2xl bg-[#070a09] border border-[#1e2d27] hover:border-[#23c694]/60 transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694]">
                <ShieldCheck size={18} />
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#23c694] block">
                  {isFr ? 'Loi 25 • LPRPDE • SOC 2' : 'Law 25 • PIPEDA • SOC 2'}
                </span>
                <h3 className="text-lg font-display font-medium text-white group-hover:text-[#85e1bf] transition-colors">
                  {isFr ? 'Évaluateur de Conformité Canadienne' : 'Canadian Sovereignty & Law 25 Grader'}
                </h3>
                <p className="text-xs text-[#8f9995] font-light leading-relaxed">
                  {isFr
                    ? 'Obtenez une note de A à C sur la résidence au Canada, le MFA et vos preuves d’audit.'
                    : 'Receive an instant Grade A–C score on Canadian data residency, IAM, and audit proof.'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#23c694] group-hover:translate-x-1 transition-transform">
              <span>{isFr ? 'Évaluer mon score' : 'Check readiness grade'}</span>
              <ArrowRight size={13} />
            </span>
          </Link>

          {/* Card 4: Cloud Breach Risk Calculator */}
          <Link
            to="/risk-calculator"
            onClick={() => trackToolClick('risk_calculator')}
            className="group p-6 rounded-2xl bg-[#070a09] border border-[#1e2d27] hover:border-[#23c694]/60 transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694]">
                <Activity size={18} />
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#23c694] block">
                  {isFr ? '5 Étapes • DevSecOps' : '5-Step Assessment'}
                </span>
                <h3 className="text-lg font-display font-medium text-white group-hover:text-[#85e1bf] transition-colors">
                  {isFr ? 'Calculateur de Risque Infonuagique' : 'Cloud Security Maturity Assessment'}
                </h3>
                <p className="text-xs text-[#8f9995] font-light leading-relaxed">
                  {isFr
                    ? 'Évaluez votre exposition au rançongiciel, Projet de loi C-26 et dérive Terraform.'
                    : 'Measure exposure across Bill C-26 critical systems, Zero Trust IAM, and CI/CD gates.'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#23c694] group-hover:translate-x-1 transition-transform">
              <span>{isFr ? 'Démarrer le test' : 'Start risk assessment'}</span>
              <ArrowRight size={13} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DiagnosticStrip;
