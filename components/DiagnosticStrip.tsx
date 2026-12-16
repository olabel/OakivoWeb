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
              {isFr ? 'OUTILS GRATUITS DE CALCUL' : 'FREE WORKFLOW & PRIVACY CALCULATORS'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-light text-white tracking-[-0.03em] leading-tight">
              {isFr
                ? 'Calculez vos heures libérées et vérifiez votre conformité en 2 minutes.'
                : 'Calculate your saved hours and Canadian data compliance in 2 minutes.'}
            </h2>
          </div>
          <p className="text-sm text-[#a8b0ad] font-light max-w-md leading-relaxed">
            {isFr
              ? 'Estimez vos économies de main-d’œuvre en $ CAD et vérifiez vos obligations Loi 25 / LPRPDE avant même de réserver votre audit.'
              : 'Estimate real annual payroll savings in CAD and verify your PIPEDA / Quebec Law 25 readiness before booking an audit call.'}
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
                  {isFr ? 'Diagnostic Devis & Facturation' : '60-Sec Quote-to-Billing Audit'}
                </h3>
                <p className="text-xs text-[#8f9995] font-light leading-relaxed">
                  {isFr
                    ? 'Repérez où votre équipe perd le plus d’heures entre soumissions, bons de commande et comptabilité.'
                    : 'Pinpoint where your office loses the most hours between quotes, purchase orders, and billing.'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#23c694] group-hover:translate-x-1 transition-transform">
              <span>{isFr ? 'Lancer le test' : 'Launch 60s audit'}</span>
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
                  {isFr ? 'Calculateur $ CAD' : 'CAD Savings Modeler'}
                </span>
                <h3 className="text-lg font-display font-medium text-white group-hover:text-[#85e1bf] transition-colors">
                  {isFr ? 'Calculateur d’Économies & Heures' : 'Back-Office Time & ROI Calculator'}
                </h3>
                <p className="text-xs text-[#8f9995] font-light leading-relaxed">
                  {isFr
                    ? 'Calculez vos économies annuelles en $ CAD selon les heures passées à recopier devis et factures.'
                    : 'Model annual CAD payroll savings from eliminating manual quote, PO, and invoice re-typing.'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#23c694] group-hover:translate-x-1 transition-transform">
              <span>{isFr ? 'Calculer mes gains' : 'Calculate savings'}</span>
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
                  {isFr ? 'Vérificateur Confidentialité Canada' : 'Canadian Data Privacy Grader'}
                </h3>
                <p className="text-xs text-[#8f9995] font-light leading-relaxed">
                  {isFr
                    ? 'Vérifiez si vos factures et dossiers clients respectent la Loi 25, la LPRPDE et les règles d’hébergement.'
                    : 'Check if your client records, quotes, and cloud storage meet PIPEDA, Quebec Law 25, and audit rules.'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#23c694] group-hover:translate-x-1 transition-transform">
              <span>{isFr ? 'Vérifier ma note' : 'Check readiness grade'}</span>
              <ArrowRight size={13} />
            </span>
          </Link>

          {/* Card 4: IT & Cyber Risk Calculator */}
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
                  {isFr ? '5 Étapes • Sécurité PME' : '5-Step Assessment'}
                </span>
                <h3 className="text-lg font-display font-medium text-white group-hover:text-[#85e1bf] transition-colors">
                  {isFr ? 'Évaluateur de Risque Opérationnel' : 'IT & Data Exposure Assessment'}
                </h3>
                <p className="text-xs text-[#8f9995] font-light leading-relaxed">
                  {isFr
                    ? 'Mesurez vos risques de fuite de données, accès non contrôlés et exigences d’assurance.'
                    : 'Assess exposure to ransomware, shared passwords, and cyber-insurance requirements.'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#23c694] group-hover:translate-x-1 transition-transform">
              <span>{isFr ? 'Démarrer le test' : 'Start risk check'}</span>
              <ArrowRight size={13} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DiagnosticStrip;
