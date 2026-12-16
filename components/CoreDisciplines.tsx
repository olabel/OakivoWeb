import React from 'react';
import { ArrowRight, TrendingUp, DollarSign, Code2, ShieldCheck, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CoreDisciplinesProps {
  onSelectTopic?: (topic: string) => void;
}

export const CoreDisciplines: React.FC<CoreDisciplinesProps> = ({ onSelectTopic }) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const disciplines = [
    {
      num: '01',
      title: isFr ? 'Devis Rédigés en Moins de 2 Minutes' : 'Fast, Accurate Quote Drafting',
      subtitle: isFr ? 'Répondez aux demandes avant vos concurrents' : 'Send itemized quotes before competitors finish checking email',
      icon: TrendingUp,
      description: isFr
        ? 'Lorsqu’une demande de soumission arrive par courriel ou formulaire web, notre système lit les quantités, applique votre grille tarifaire et prépare un devis complet en quelques instants. Vous vérifiez et cliquez pour envoyer.'
        : 'When an RFQ arrives by email or web form, our system reads requested line items, pulls your current pricing and stock rules, and drafts a clean quote in minutes. You review once and send.',
      benchmarks: isFr
        ? ['Délai de réponse réduit de 2 jours à < 2 minutes', 'Relances courtoises automatiques sur les devis sans réponse', 'Aucun envoi sans validation humaine']
        : ['Quote turnaround cut from 2 days to < 2 minutes', 'Polite follow-up reminders on stalled estimates', 'Nothing sends without 1-click staff approval'],
      ctaLabel: isFr ? 'Voir cette étape' : 'Discuss quote drafting'
    },
    {
      num: '02',
      title: isFr ? 'Lecture Automatique des Bons de Commande & Factures' : 'Zero-Typing Order & Invoice Entry',
      subtitle: isFr ? 'Supprimez la ressaisie manuelle chaque matin' : 'End hours of copying PDFs into accounting',
      icon: DollarSign,
      description: isFr
        ? 'Finie la copie manuelle des bons de commande clients, factures fournisseurs et reçus. Notre lecteur extrait chaque ligne, vérifie les totaux et prépare l’écriture pour votre équipe comptable.'
        : 'Stop spending mornings re-typing customer purchase orders, supplier PDFs, and delivery receipts. Our extractor reads incoming documents, checks totals, and stages clean entries for your bookkeeper.',
      benchmarks: isFr
        ? ['10 à 15 heures de bureau sauvées par semaine', '90 % moins d’erreurs de quantité ou de prix', 'Rapprochement bancaire et facturation sans friction']
        : ['10 to 15 weekly office hours saved per team', '90% fewer quantity and pricing entry errors', 'Faster invoicing so payments clear sooner'],
      ctaLabel: isFr ? 'Voir cette étape' : 'Discuss invoice sync'
    },
    {
      num: '03',
      title: isFr ? 'Relié à QuickBooks, Xero, Jobber ou Odoo' : 'Connected to Your Current Software',
      subtitle: isFr ? 'Aucun changement forcé pour votre personnel' : 'Works with QuickBooks, Xero, Odoo, and Excel',
      icon: Code2,
      description: isFr
        ? 'Nous ne vous demandons jamais de jeter vos outils existants. Nous connectons vos boîtes courriel, agendas, inventaires et logiciels comptables — ou consolidons vos tableurs dans un ERP propre lorsque vous êtes prêt.'
        : 'You never have to throw out software your staff already knows. We build clean, reliable bridges between your email, spreadsheets, quoting tools, and accounting ledger—or set up a unified ERP when needed.',
      benchmarks: isFr
        ? ['Intégration directe avec vos outils actuels', 'Déployé sans stopper vos ventes quotidiennes', 'Portails clients simples si votre équipe en a besoin']
        : ['Connects QuickBooks, Xero, Jobber, Odoo, & Microsoft 365', 'Launched with zero disruption to daily operations', 'Optional client order portals built in plain English'],
      ctaLabel: isFr ? 'Voir les intégrations' : 'Discuss integrations'
    },
    {
      num: '04',
      title: isFr ? 'Validation en 1 Clic & Données au Canada' : '1-Click Approval & Canadian Privacy',
      subtitle: isFr ? 'Conforme LPRPDE et Loi 25, hébergé à Montréal' : 'PIPEDA & Law 25 compliant, hosted strictly in Canada',
      icon: ShieldCheck,
      description: isFr
        ? 'Chaque devis et chaque écriture comptable passe par un écran de validation simple de 3 secondes sur téléphone ou ordinateur. Toutes les données clients et factures restent chiffrées au Canada (AWS ca-central-1).'
        : 'Every draft quote and invoice stops at a 3-second review screen before it goes live. All customer records, financial documents, and encrypted backups stay inside Canadian data centres (AWS Montreal ca-central-1).',
      benchmarks: isFr
        ? ['Validation humaine obligatoire avant tout envoi', '100 % des données hébergées au Canada', 'Conforme LPRPDE, Loi 25 et audits clients']
        : ['Mandatory human sign-off on every transaction', '100% Canadian data hosting (ca-central-1)', 'Meets PIPEDA, Quebec Law 25, & client security checks'],
      ctaLabel: isFr ? 'Voir la sécurité' : 'Discuss Canadian privacy'
    }
  ];

  const handleAction = (topic: string) => {
    if (onSelectTopic) {
      onSelectTopic(topic);
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="disciplines" className="py-24 bg-[#000000] text-[#f7faf9] border-b border-[#1e2d27]/60 relative">
      <div className="container mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="nova-eyebrow text-[#23c694] mb-3">
            {isFr ? 'COMMENT ÇA FONCTIONNE' : 'HOW IT WORKS'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-light tracking-[-0.035em] text-[#f7faf9] mb-4">
            {isFr 
              ? 'Un seul flux propre, du devis jusqu’à l’encaissement.'
              : 'One connected workflow from quote request to paid invoice.'
            }
          </h2>
          <p className="text-[#a8b0ad] text-sm sm:text-base leading-relaxed font-light">
            {isFr
              ? 'Au lieu de jongler entre des courriels, des tableurs et votre comptabilité, tout circule automatiquement entre vos logiciels avec votre équipe aux commandes.'
              : 'Instead of copying numbers between emails, spreadsheets, and accounting software all day, every step connects cleanly with your staff firmly in control.'
            }
          </p>
        </div>

        {/* 4-Step Cohesive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {disciplines.map((d) => {
            const Icon = d.icon;
            return (
              <div 
                key={d.num}
                className="p-8 sm:p-10 rounded-2xl bg-[#070a09] border border-[#1e2d27] hover:border-[#23c694]/40 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-[#23c694] font-semibold tracking-widest">
                      {d.num}
                    </span>
                    <div className="p-2.5 rounded-xl bg-[#0f5e4a]/20 border border-[#23c694]/30 text-[#23c694]">
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-medium text-white tracking-tight mb-2 group-hover:text-[#23c694] transition-colors">
                    {d.title}
                  </h3>
                  
                  <div className="text-xs font-mono text-[#7c8581] mb-4">
                    {d.subtitle}
                  </div>

                  <p className="text-sm text-[#a8b0ad] font-light leading-relaxed mb-6">
                    {d.description}
                  </p>
                </div>

                <div>
                  <div className="pt-6 border-t border-[#1e2d27] mb-6 space-y-2.5">
                    {d.benchmarks.map((bm, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-xs font-mono text-[#dce3e0]">
                        <Check size={13} className="text-[#23c694] shrink-0" />
                        <span>{bm}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAction(d.title)}
                    className="inline-flex items-center gap-2 text-xs font-mono text-[#c2ccc7] group-hover:text-[#85e1bf] transition-colors cursor-pointer"
                  >
                    <span>{d.ctaLabel}</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-[#23c694]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CoreDisciplines;
