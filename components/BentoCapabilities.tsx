import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Server, Database, Lock, Clock, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import bentoConsoleImg from '../src/assets/images/oakivo_ops_console_1795916107060.jpg';
import NovaCard from './NovaCard';

interface BentoCapabilitiesProps {
  onSchedule: (stream: string) => void;
}

export const BentoCapabilities: React.FC<BentoCapabilitiesProps> = ({ onSchedule }) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const [activeTab, setActiveTab] = useState<'quoting' | 'billing' | 'approval'>('quoting');

  const disciplines = [
    {
      id: 'quoting' as const,
      number: '01',
      streamId: 'Fast Quote & Order Intake',
      tabLabel: isFr ? '01 · Préparation Rapide des Devis' : '01 · Fast Quote & Order Intake',
      badge: isFr ? 'Devis prêt en < 2 min' : 'Draft Ready in < 2 Min',
      headline: isFr
        ? 'Préparez Vos Soumissions en Moins de 2 Minutes Depuis Vos Courriels & PDF'
        : 'Turn Incoming Emails & PDF Specs into Accurate Draft Quotes in Under 2 Minutes',
      description: isFr
        ? 'Cessez de faire attendre vos clients trois jours pendant que votre équipe recopie des listes de pièces dans Excel. Le système lit la demande, applique votre grille tarifaire et prépare un devis propre prêt à valider.'
        : 'Stop making buyers wait days while estimators copy parts and specs into spreadsheets. Incoming requests are read, priced against your current rate sheet, and staged as clean draft quotes.',
      metrics: [
        { val: '< 2 min', label: isFr ? 'Temps pour un brouillon' : 'Time to draft quote' },
        { val: '0', label: isFr ? 'Recopie de courriels/PDF' : 'Manual RFQ re-typing' },
        { val: '100%', label: isFr ? 'Selon vos prix actuels' : 'Matched to your price sheet' }
      ],
      points: isFr ? [
        'Lecture automatique des courriels, plans et listes de pièces PDF',
        'Calcul des marges et remises selon votre catalogue interne',
        'Envoi possible uniquement après votre validation en 1 clic'
      ] : [
        'Reads incoming quote emails, PDF spec sheets, and parts lists automatically',
        'Applies your customer pricing tiers, markups, and tax rules accurately',
        'Stages the quote for your 1-click sign-off before anything reaches the buyer'
      ],
      buttonText: isFr ? 'Auditer Mon Flux de Devis' : 'Audit My Quoting Workflow',
      highlightTag: isFr ? 'Prise de Devis Automatisée' : 'Automated Quote Intake'
    },
    {
      id: 'billing' as const,
      number: '02',
      streamId: 'PO, Invoice & Accounting Sync',
      tabLabel: isFr ? '02 · Saisie Auto Commandes & Factures' : '02 · PO, Invoice & Accounting Sync',
      badge: isFr ? '10–15h libérées / semaine' : '10–15 Hours Saved Weekly',
      headline: isFr
        ? 'Zéro Double Saisie Entre Vos Bons de Commande, Livraisons et Factures'
        : 'Eliminate Manual Re-Typing Across Purchase Orders, Jobs, and Invoices',
      description: isFr
        ? 'Reliez vos outils existants sans tout remplacer. Les bons de commande clients et factures fournisseurs sont extraits, vérifiés contre les devis, puis synchronisés directement dans QuickBooks, Xero, Odoo ou Jobber.'
        : 'Keep the tools your team already knows. Customer purchase orders and vendor bills are extracted, checked against approved quotes, and synced directly into QuickBooks, Xero, Odoo, or Jobber.',
      metrics: [
        { val: '10–15h', label: isFr ? 'Économisées / semaine / équipe' : 'Saved weekly per team' },
        { val: '90%', label: isFr ? 'Moins d’erreurs de facturation' : 'Fewer billing errors' },
        { val: '14 j', label: isFr ? 'Premier flux en direct' : 'First workflow live' }
      ],
      points: isFr ? [
        'Connexion directe à QuickBooks, Xero, Odoo, Jobber et Microsoft 365',
        'Rapprochement automatique entre soumission, bon de commande et facture',
        'Aucune migration forcée : vos employés gardent leurs logiciels actuels'
      ] : [
        'Direct sync with QuickBooks, Xero, Odoo, Jobber, and Microsoft 365',
        'Automatic line-item matching across quote, PO, delivery slip, and invoice',
        'Zero forced migration: staff keep working inside software they know'
      ],
      buttonText: isFr ? 'Auditer Mon Flux Facturation' : 'Audit My Billing Workflow',
      highlightTag: isFr ? 'Synchro Comptable & ERP' : 'Accounting & ERP Bridge'
    },
    {
      id: 'approval' as const,
      number: '03',
      streamId: '1-Click Approval & Canadian Privacy',
      tabLabel: isFr ? '03 · Validation 1-Clic & Hébergement Canada' : '03 · 1-Click Approval & Canada Hosting',
      badge: isFr ? '100 % Données au Canada' : '100% Hosted in Canada',
      headline: isFr
        ? 'Contrôle Humain Total en 1 Clic & Données Strictement Hébergées au Canada'
        : 'Mandatory 1-Click Human Approval with 100% Canadian Data Privacy',
      description: isFr
        ? 'Aucune facture n’est comptabilisée ni aucun prix envoyé automatiquement à l’aveugle. Votre responsable approuve en un clic sur mobile ou ordinateur, et toutes vos données restent chiffrées à Montréal (conforme LPRPDE et Loi 25).'
        : 'Nothing posts to your books or emails a customer automatically. A manager taps Approve in seconds on phone or desktop, while all records stay encrypted in Montreal under PIPEDA and Quebec Law 25.',
      metrics: [
        { val: '1-Clic', label: isFr ? 'Validation avant chaque envoi' : 'Sign-off before every post' },
        { val: '100%', label: isFr ? 'Données au Canada (Montréal)' : 'Canadian cloud residency' },
        { val: '30 j', label: isFr ? 'Garantie pilote sans risque' : 'Risk-free pilot guarantee' }
      ],
      points: isFr ? [
        'Règle stricte : le logiciel prépare, votre équipe approuve en un clic',
        'Hébergement exclusif au Canada (AWS Montréal) conforme LPRPDE et Loi 25',
        'Journal complet de qui a approuvé chaque devis, commande et facture'
      ] : [
        'Strict safeguard: software prepares, your team approves in 1 click',
        'Hosted strictly in AWS Montreal for full PIPEDA and Quebec Law 25 compliance',
        'Complete approval audit trail for every quote, PO, and invoice'
      ],
      buttonText: isFr ? 'Vérifier Nos Contrôles' : 'Review Safety & Privacy Controls',
      highlightTag: isFr ? 'Contrôle 1-Clic & Loi 25' : '1-Click Sign-Off & Law 25'
    }
  ];

  const current = disciplines.find(d => d.id === activeTab) || disciplines[0];

  return (
    <section 
      id="core-disciplines" 
      aria-label={isFr ? "Fonctionnement Devis-à-Facturation" : "Quote-to-Billing Capabilities"}
      className="py-20 md:py-28 px-6 sm:px-8 lg:px-12 bg-[#040706] border-t border-[#1e2d27]"
    >
      <div className="container mx-auto max-w-6xl space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-[#1e2d27]">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-medium tracking-widest text-[#23c694] uppercase select-none">
              <span>{isFr ? 'LE FLUX UNIFIÉ' : 'ONE CONNECTED SYSTEM'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight">
              {isFr 
                ? 'Trois Étapes Reliées. Zéro Jargon Technique.' 
                : 'Three Connected Stages. Zero Software Replacement.'}
            </h2>

            <p className="text-[#a8b0ad] text-sm font-light leading-relaxed">
              {isFr
                ? 'Chaque étape relie automatiquement la précédente : du courriel de demande jusqu’à la facture approuvée dans votre comptabilité canadienne.'
                : 'Each step feeds directly into the next—from incoming customer request to approved invoice inside your existing accounting software.'}
            </p>
          </div>

          {/* Quick Stat Line */}
          <div className="text-xs font-mono text-[#23c694] shrink-0">
            {isFr ? 'Premier flux en ligne en 14 jours' : 'First workflow live in 14 days'}
          </div>
        </div>

        {/* Minimalist Interactive Tab Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {disciplines.map((d) => {
            const isSelected = activeTab === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveTab(d.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer border flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-[#070a09] border-[#23c694]/50 shadow-lg shadow-[#23c694]/10'
                    : 'bg-[#000000]/70 border-[#1e2d27] hover:border-[#23c694]/30 text-[#a8b0ad] hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-mono font-bold ${isSelected ? 'text-[#23c694]' : 'text-[#7c8581]'}`}>
                    {d.number}
                  </span>
                  <span className={`text-[11px] font-mono ${isSelected ? 'text-[#85e1bf] font-semibold' : 'text-[#7c8581]'}`}>
                    {d.badge}
                  </span>
                </div>
                <div className={`text-sm font-display font-bold tracking-tight ${isSelected ? 'text-white' : 'text-[#dce3e0]'}`}>
                  {d.tabLabel.split(' · ')[1]}
                </div>
              </button>
            );
          })}
        </div>

        {/* The Focused Discipline Showcase Card */}
        <NovaCard className="rounded-3xl shadow-2xl p-8 sm:p-12" hoverLift={-2}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Scope, Value Proposition & Key Metrics */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#0f5e4a]/25 text-[#85e1bf] border border-[#23c694]/30">
                  {current.highlightTag}
                </span>
                <span className="text-xs font-mono text-[#a8b0ad]">
                  {current.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight leading-snug">
                {current.headline}
              </h3>

              <p className="text-[#dce3e0] text-sm sm:text-base font-light leading-relaxed">
                {current.description}
              </p>

              {/* Concrete Points */}
              <div className="space-y-2.5 pt-2 text-xs sm:text-sm font-mono text-[#a8b0ad]">
                {current.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="text-[#23c694] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Quantified Metrics Row */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1e2d27]">
                {current.metrics.map((m, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-2xl sm:text-3xl font-mono font-bold text-white">{m.val}</div>
                    <div className="text-[11px] text-[#7c8581] font-light">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSchedule(current.streamId)}
                  className="kpmg-primary-btn inline-flex items-center gap-2.5 px-7 py-3.5 cursor-pointer"
                >
                  <span>{current.buttonText}</span>
                  <ArrowRight size={13} />
                </button>

                <span className="text-xs font-mono text-[#7c8581]">
                  {isFr ? '15 min directement avec nos associés · Sans engagement' : '15-min call directly with partners · Non-binding'}
                </span>
              </div>

            </div>

            {/* Right Column: Visual Operations Graphic */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#1e2d27] bg-[#000000] shadow-xl relative group">
                <img 
                  src={bentoConsoleImg} 
                  alt={isFr ? "Écran d'approbation devis et facturation" : "Quote and Invoice 1-Click Approval Console"}
                  className="w-full aspect-[4/3] object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a09] via-transparent to-transparent pointer-events-none" />
                
                {/* Clean System Indicator */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-[#85e1bf] bg-[#070a09]/90 px-3.5 py-2 rounded-xl border border-[#1e2d27] backdrop-blur-md">
                  <span>{current.highlightTag}</span>
                  <span className="text-[#23c694] font-semibold">{current.badge}</span>
                </div>
              </div>
            </div>

          </div>
        </NovaCard>

      </div>
    </section>
  );
};

export default BentoCapabilities;
