import React, { useState, useMemo } from 'react';
import { 
  Calculator, ArrowRight, TrendingUp, CheckCircle2, Wrench, Stethoscope, 
  Briefcase, Truck, FileDown, Loader2
} from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '../context/LanguageContext';
import { exportExecutiveBriefPdf } from '../utils/pdfExport';

interface SmallBizRoiCalculatorProps {
  className?: string;
  onOpenBooking?: (data: { industry: string; annualValue: number; hoursReclaimed: number }) => void;
}

interface IndustryPreset {
  id: string;
  nameEn: string;
  nameFr: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  defaultLeads: number;
  defaultAvgValue: number;
  defaultHours: number;
}

export const SmallBizRoiCalculator: React.FC<SmallBizRoiCalculatorProps> = ({ 
  className = '', 
  onOpenBooking 
}) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const presets: IndustryPreset[] = [
    {
      id: 'trades',
      nameEn: 'Trades & Contractors (HVAC, Electrical, Roofing)',
      nameFr: 'Métiers & Entrepreneurs (CVC, Toiture, Électricité)',
      icon: Wrench,
      defaultLeads: 45,
      defaultAvgValue: 2400,
      defaultHours: 18
    },
    {
      id: 'clinic',
      nameEn: 'Medical, Dental & Allied Health',
      nameFr: 'Cliniques Médicales, Dentaires & Soins',
      icon: Stethoscope,
      defaultLeads: 80,
      defaultAvgValue: 350,
      defaultHours: 15
    },
    {
      id: 'services',
      nameEn: 'Boutique Professional Services (Legal, Accounting)',
      nameFr: 'Services Professionnels & Cabinets',
      icon: Briefcase,
      defaultLeads: 25,
      defaultAvgValue: 3500,
      defaultHours: 14
    },
    {
      id: 'distribution',
      nameEn: 'Wholesale, Supply & Commercial Distribution',
      nameFr: 'Distribution & Grossistes Locaux',
      icon: Truck,
      defaultLeads: 60,
      defaultAvgValue: 1800,
      defaultHours: 22
    }
  ];

  const [selectedPreset, setSelectedPreset] = useState<string>('trades');
  const [monthlyLeads, setMonthlyLeads] = useState<number>(45);
  const [avgCustomerValue, setAvgCustomerValue] = useState<number>(2400);
  const [weeklyAdminHours, setWeeklyAdminHours] = useState<number>(18);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const handleSelectPreset = (preset: IndustryPreset) => {
    setSelectedPreset(preset.id);
    setMonthlyLeads(preset.defaultLeads);
    setAvgCustomerValue(preset.defaultAvgValue);
    setWeeklyAdminHours(preset.defaultHours);
  };

  const calculations = useMemo(() => {
    const recoveredDealsPerMonth = Math.max(1, Math.round(monthlyLeads * 0.06));
    const monthlyRecoveredRevenue = recoveredDealsPerMonth * avgCustomerValue;
    const weeklyHoursSaved = Math.min(12, Math.max(4, Math.round(weeklyAdminHours * 0.50)));
    const monthlyAdminLaborSavings = weeklyHoursSaved * 4.33 * 40;
    const totalMonthlyValue = monthlyRecoveredRevenue + monthlyAdminLaborSavings;
    const annualNetValue = totalMonthlyValue * 12;

    return {
      recoveredDealsPerMonth,
      monthlyRecoveredRevenue,
      weeklyHoursSaved,
      monthlyAdminLaborSavings,
      annualNetValue
    };
  }, [monthlyLeads, avgCustomerValue, weeklyAdminHours]);

  const handleClaimBlueprint = () => {
    const currentPreset = presets.find(p => p.id === selectedPreset);
    const industryName = currentPreset ? (isFr ? currentPreset.nameFr : currentPreset.nameEn) : 'Small Business';

    if (onOpenBooking) {
      onOpenBooking({
        industry: industryName,
        annualValue: calculations.annualNetValue,
        hoursReclaimed: calculations.weeklyHoursSaved
      });
    } else {
      window.dispatchEvent(new CustomEvent('open-lead-drawer', {
        detail: {
          focus: `Realistic Blueprint: ${industryName} (~$${Math.round(calculations.annualNetValue).toLocaleString()}/yr impact)`,
          topic: `ROI Calculator: ${industryName} ($${Math.round(calculations.monthlyRecoveredRevenue).toLocaleString()}/mo revenue recovery, ${calculations.weeklyHoursSaved}h/wk saved)`
        }
      }));
    }
  };

  const handleExportPdf = async () => {
    setIsExportingPdf(true);
    try {
      const currentPreset = presets.find(p => p.id === selectedPreset);
      const industryName = currentPreset ? (isFr ? currentPreset.nameFr : currentPreset.nameEn) : 'Small Business';
      const roundedAnnual = Math.round(calculations.annualNetValue);

      await exportExecutiveBriefPdf({
        filename: `Oakivo-12-Month-Projection-${roundedAnnual}-CAD.pdf`,
        badge: isFr ? 'Projection PME sur 12 Mois' : 'Small Business 12-Month Projection',
        title: industryName,
        subtitle: isFr ? 'Modèle conservateur Oakivo (réponse < 90s + automatisation facturation)' : 'Conservative Oakivo benchmark (< 90s response + billing automation)',
        scoreLabel: isFr ? 'Gain Net Annuel Estimé' : 'Projected 12-Month Net Gain',
        scoreValue: `$${roundedAnnual.toLocaleString()} CAD`,
        statusLabel: isFr
          ? `${calculations.weeklyHoursSaved} h/semaine libérées · Fenêtre de déploiement : 14 jours`
          : `${calculations.weeklyHoursSaved} hrs/week reclaimed · 14-day implementation window`,
        metrics: [
          { label: isFr ? 'Revenus Récupérés / Mois' : 'Recovered Rev / Mo', value: `+$${Math.round(calculations.monthlyRecoveredRevenue).toLocaleString()}` },
          { label: isFr ? 'Contrats Récupérés / Mois' : 'Recovered Deals / Mo', value: `${calculations.recoveredDealsPerMonth}` },
          { label: isFr ? 'Heures / Semaine' : 'Hours Slashed / Wk', value: `${calculations.weeklyHoursSaved} hrs` }
        ],
        sections: [
          {
            heading: isFr ? 'Paramètres Modélisés' : 'Input Assumptions',
            items: [
              `${isFr ? 'Demandes entrantes / mois' : 'Inbound leads / month'}: ${monthlyLeads}`,
              `${isFr ? 'Valeur moyenne client' : 'Average customer / job value'}: $${avgCustomerValue.toLocaleString()} CAD`,
              `${isFr ? 'Heures admin / semaine' : 'Weekly admin hours'}: ${weeklyAdminHours} hrs`
            ]
          }
        ],
        isFr
      });
      toast.success(isFr ? 'Projection PDF téléchargée' : '12-Month Projection PDF downloaded');
    } catch (err) {
      console.error('SmallBiz PDF export failed:', err);
      toast.error(isFr ? 'Erreur lors de la génération PDF' : 'Could not export PDF');
    } finally {
      setIsExportingPdf(false);
    }
  };

  return (
    <section id="ai-calculator" className={`py-24 bg-[#000000] border-t border-[#1e2d27] relative overflow-hidden ${className}`}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#23c694]/[0.06] blur-[150px] pointer-events-none rounded-full" />

      <div className="container mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Title & Kicker */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f5e4a]/25 border border-[#23c694]/30 text-xs font-mono font-medium tracking-widest text-[#23c694] uppercase mb-4">
            <Calculator size={14} />
            <span>{isFr ? 'SIMULATEUR RÉALISTE POUR PME' : 'CONSERVATIVE SMALL BUSINESS CALCULATOR'}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#f7faf9] tracking-tight mb-4">
            {isFr 
              ? 'Calculez Vos Gains Réalistes. Sans Chiffres Gonflés.'
              : 'Calculate Your Realistic Gains. No Inflated Math.'
            }
          </h2>

          <p className="text-[#a8b0ad] text-sm sm:text-base leading-relaxed">
            {isFr
              ? 'Nous modélisons un gain conservateur (seulement 1 à 2 contrats supplémentaires par mois et 6 à 10 h de corvées évitées). Constatez ce que cela représente sur 12 mois.'
              : 'Based on conservative assumptions: recovering just 1 to 2 lost jobs per month and eliminating 6 to 10 hours of paperwork. See what quiet automation delivers to your annual bottom line.'
            }
          </p>
        </div>

        {/* Industry Presets Selector */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {presets.map((preset) => {
            const Icon = preset.icon;
            const isSelected = selectedPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#070a09] border-[#23c694] shadow-lg shadow-[#23c694]/10'
                    : 'bg-[#040706] border-[#1e2d27] hover:border-[#23c694]/40 hover:bg-[#070a09]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-[#23c694]/20 text-[#23c694]' : 'bg-[#0a0e0c] text-[#7c8581]'}`}>
                    <Icon size={18} />
                  </div>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-[#23c694]" />
                  )}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#f7faf9] leading-tight">
                  {isFr ? preset.nameFr : preset.nameEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Calculator Main Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch p-6 sm:p-10 rounded-3xl bg-[#070a09] border border-[#1e2d27] shadow-2xl">
          
          {/* Sliders Column */}
          <div className="lg:col-span-7 space-y-8 pr-0 lg:pr-6">
            
            {/* Slider 1 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#a8b0ad] uppercase tracking-wider font-semibold">
                  {isFr ? '1. Demandes & Devis Entrants par Mois' : '1. Inbound Leads / Inquiries per Month'}
                </span>
                <span className="text-[#23c694] font-bold text-base">
                  {monthlyLeads} <span className="text-xs text-[#7c8581]">{isFr ? 'demandes' : 'inquiries'}</span>
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="300"
                step="5"
                value={monthlyLeads}
                onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                className="w-full accent-[#23c694] cursor-pointer h-2 bg-[#1e2d27] rounded-lg"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#7c8581]">
                <span>5 / mo</span>
                <span>150 / mo</span>
                <span>300+ / mo</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#a8b0ad] uppercase tracking-wider font-semibold">
                  {isFr ? '2. Valeur Moyenne d’un Client ou Contrat' : '2. Average Customer / Job Value'}
                </span>
                <span className="text-[#23c694] font-bold text-base">
                  ${avgCustomerValue.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="12000"
                step="100"
                value={avgCustomerValue}
                onChange={(e) => setAvgCustomerValue(Number(e.target.value))}
                className="w-full accent-[#23c694] cursor-pointer h-2 bg-[#1e2d27] rounded-lg"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#7c8581]">
                <span>$100</span>
                <span>$6,000</span>
                <span>$12,000+</span>
              </div>
            </div>

            {/* Slider 3 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#a8b0ad] uppercase tracking-wider font-semibold">
                  {isFr ? '3. Heures Hebdomadaires en Facturation & Relances' : '3. Weekly Hours on Paperwork & Quoting'}
                </span>
                <span className="text-[#85e1bf] font-bold text-base">
                  {weeklyAdminHours} <span className="text-xs text-[#7c8581]">{isFr ? 'heures/sem' : 'hrs/week'}</span>
                </span>
              </div>
              <input
                type="range"
                min="3"
                max="40"
                step="1"
                value={weeklyAdminHours}
                onChange={(e) => setWeeklyAdminHours(Number(e.target.value))}
                className="w-full accent-[#85e1bf] cursor-pointer h-2 bg-[#1e2d27] rounded-lg"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#7c8581]">
                <span>3 hrs</span>
                <span>20 hrs</span>
                <span>40 hrs</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#040706] border border-[#1e2d27] text-xs font-mono text-[#a8b0ad] space-y-1">
              <div className="text-[#f7faf9] font-semibold flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[#23c694]" />
                <span>{isFr ? 'Calculé selon des hypothèses conservatrices :' : 'Calculated using conservative empirical benchmarks:'}</span>
              </div>
              <p className="text-[11px] text-[#7c8581] leading-relaxed">
                {isFr 
                  ? '+14% de conversion via réponse en 90 secondes + 72% de réduction des saisies de reçus/factures.'
                  : '+14% lead win-rate improvement via < 90-sec response + 72% reduction in manual data entry.'
                }
              </p>
            </div>

          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#040706] border border-[#23c694]/35 flex flex-col justify-between shadow-2xl">
            
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-[#23c694] uppercase tracking-wider font-bold block">
                  {isFr ? 'VALEUR ANNUELLE ESTIMÉE DÉBLOQUÉE' : 'PROJECTED 12-MONTH NET GAIN'}
                </span>
                <div className="text-4xl sm:text-5xl font-mono font-bold text-[#f7faf9] tracking-tight">
                  ${Math.round(calculations.annualNetValue).toLocaleString()}
                  <span className="text-sm font-sans text-[#7c8581] font-light"> / {isFr ? 'an' : 'yr'}</span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#1e2d27]">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-[#a8b0ad]">{isFr ? 'Revenus récupérés / mois :' : 'Resurrected Revenue / Month:'}</span>
                  <span className="text-[#23c694] font-bold text-sm">
                    +${Math.round(calculations.monthlyRecoveredRevenue).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-[#a8b0ad]">{isFr ? 'Heures économisées / semaine :' : 'Admin Hours Slashed / Week:'}</span>
                  <span className="text-[#85e1bf] font-bold text-sm">
                    {calculations.weeklyHoursSaved} {isFr ? 'heures' : 'hours'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-[#a8b0ad]">{isFr ? 'Temps de déploiement garanti :' : 'Guaranteed Cutover Window:'}</span>
                  <span className="text-[#f7faf9] font-bold text-sm">
                    14 {isFr ? 'jours' : 'days'}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0f5e4a]/20 border border-[#23c694]/30 text-xs text-[#a8b0ad] font-mono space-y-1">
                <div className="font-bold text-[#23c694] flex items-center gap-1.5">
                  <TrendingUp size={13} />
                  <span>{isFr ? 'Garantie ROI Oakivo 30 Jours :' : 'The Oakivo 30-Day ROI Guarantee:'}</span>
                </div>
                <p className="text-[11px] text-[#a8b0ad] font-sans leading-relaxed">
                  {isFr
                    ? "Si le système ne vous fait pas gagner au moins 10h/semaine ou ne débloque pas de nouveau revenu en 30 jours, nous travaillons gratuitement jusqu'à ce que l'objectif soit atteint."
                    : "If your system doesn't save at least 10 hours a week or close at least one new deal in the first month, we work for free until it does."
                  }
                </p>
              </div>
            </div>

            <div className="pt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleExportPdf}
                disabled={isExportingPdf}
                className="w-full nova-outline-btn py-3 px-6 text-xs font-mono disabled:opacity-60"
              >
                {isExportingPdf ? <Loader2 size={14} className="animate-spin text-[#23c694]" /> : <FileDown size={14} className="text-[#23c694]" />}
                <span>{isFr ? 'Exporter la Projection 12 Mois (PDF)' : 'Export 12-Month Projection (PDF)'}</span>
              </button>

              <button
                type="button"
                onClick={handleClaimBlueprint}
                className="w-full kpmg-primary-btn py-4 px-6 text-xs"
              >
                <span>{isFr ? 'Obtenir Mon Plan d’Action Personnalisé' : 'Get Your Custom Action Blueprint'}</span>
                <ArrowRight size={14} />
              </button>
              <div className="text-center text-[10px] font-mono text-[#7c8581] mt-2">
                {isFr ? 'Sans engagement · Audit gratuit de 15 min avec les fondateurs' : 'No obligation · Free 15-min workflow audit with Oakivo founders'}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default SmallBizRoiCalculator;
