import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck, Sparkles, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const SmallBizFaq: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: isFr
        ? "Le système risque-t-il d'envoyer un mauvais prix ou de fausser ma comptabilité ?"
        : "Will the software ever send a wrong quote or post bad numbers into accounting?",
      a: isFr
        ? "Jamais. C'est précisément pour cela que nous appliquons notre règle d'or : « Le logiciel prépare, votre équipe valide ». Le système lit le courriel ou le PDF, prépare le brouillon du devis ou la saisie comptable selon vos tarifs, et attend votre validation en 1 clic sur votre téléphone ou ordinateur. Vous gardez 100 % du contrôle."
        : "Never. That is why every workflow follows our Golden Rule: 'Software Prepares, Your Team Approves.' The system reads incoming emails or PDFs, drafts the quote or invoice using your pricing rules, and waits for your 1-click approval before anything is sent to a customer or posted to QuickBooks, Xero, or Odoo."
    },
    {
      q: isFr
        ? "Devons-nous remplacer nos logiciels actuels comme QuickBooks, Xero, Odoo ou Jobber ?"
        : "Do we need to replace our current software like QuickBooks, Xero, Odoo, or Jobber?",
      a: isFr
        ? "Non. Nous ne vous demandons jamais de changer vos outils comptables ou de terrain. Nous relions directement votre boîte courriel, vos PDF et vos feuilles de prix à QuickBooks, Xero, Odoo, Jobber ou Microsoft 365. Vos employés continuent d'utiliser les logiciels qu'ils connaissent déjà."
        : "No. You never have to rip out accounting or field software your staff already know. We connect your email inbox, PDFs, and price sheets directly into QuickBooks, Xero, Odoo, Jobber, or Microsoft 365 so your daily tools stay familiar while the manual re-typing disappears."
    },
    {
      q: isFr
        ? "Combien de temps faudra-t-il à mon équipe pour apprendre à l'utiliser ?"
        : "How long does it take our office and field staff to learn?",
      a: isFr
        ? "Moins de 30 minutes. Il n'y a aucun nouveau progiciel complexe à maîtriser : si votre équipe sait lire un courriel et cliquer sur « Approuver » à l'écran ou sur mobile, elle est prête dès le premier jour."
        : "Under 30 minutes. There is no complicated new dashboard for staff to learn. If your team can review a drafted quote or bill on screen and tap 'Approve', they are ready on day one."
    },
    {
      q: isFr
        ? "À quelle vitesse allons-nous voir des résultats concrets ?"
        : "How fast will we see measurable time and cost savings?",
      a: isFr
        ? "Votre premier flux automatisé (devis, bons de commande ou facturation) est testé et fonctionnel en 14 jours. La majorité des équipes récupèrent 10 à 15 heures de travail administratif par semaine dès le premier mois, tout en préparant leurs devis en moins de 2 minutes."
        : "Your first live workflow is tested and connected within 14 days. Most operations teams save 10 to 15 hours of weekly admin re-typing within the first month and draft customer quotes in under 2 minutes instead of days."
    },
    {
      q: isFr
        ? "Quelle est votre garantie si le système ne nous fait pas gagner de temps ?"
        : "What happens if the system does not save us the promised hours?",
      a: isFr
        ? "Nous offrons une garantie pilote de 30 jours : si votre premier flux ne réduit pas vos saisies manuelles ou ne libère pas au moins 10 heures par semaine au cours du premier mois, nous poursuivons l'ajustement sans frais supplémentaires jusqu'à l'atteinte de l'objectif."
        : "We back every rollout with a 30-day pilot guarantee: if your first workflow does not save at least 10 hours a week or cut manual quoting and billing work in your first 30 days, we continue tuning and fixing it at zero extra cost until it does."
    },
    {
      q: isFr
        ? "Pourquoi choisir Oakivo plutôt qu'un logiciel générique ou un développeur à temps plein ?"
        : "Why work with Oakivo instead of buying another SaaS tool or hiring an internal developer?",
      a: isFr
        ? "Un nouvel abonnement logiciel rajoute souvent plus de saisies manuelles, tandis qu'un développeur interne coûte plus de 90 000 $/an. Avec Oakivo, vous travaillez directement avec nos associés basés au Canada, à prix fixe, pour connecter ce que vous utilisez déjà—avec vos données hébergées strictement au Canada."
        : "Adding another off-the-shelf SaaS app usually creates another place to re-type data, and an internal hire costs $90k+ per year. With Oakivo, senior Canadian partners connect your existing software on a fixed-scope sprint—with all records hosted strictly in Canada."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#000000] border-t border-[#1e2d27]/70 relative text-[#f7faf9]">
      <div className="container mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="nova-eyebrow text-[#23c694] mb-3">
            {isFr ? 'QUESTIONS FRÉQUENTES' : 'FREQUENTLY ASKED QUESTIONS'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-light text-white tracking-[-0.035em] mb-4">
            {isFr 
              ? 'Réponses claires pour les dirigeants d’entreprise.'
              : 'Direct answers for practical business leaders.'
            }
          </h2>
          <p className="text-[#a8b0ad] text-sm sm:text-base leading-relaxed font-light">
            {isFr
              ? 'Pas de jargon technique. Des réponses transparentes sur le fonctionnement, les garanties et la rentabilité.'
              : 'Zero technical buzzwords. Honest answers about implementation, security, and bottom-line economics.'
            }
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl bg-[#070a09] border border-[#1e2d27] hover:border-[#23c694]/40 transition-colors overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-display font-light text-white tracking-tight">
                    {faq.q}
                  </span>
                  <div className={`p-1.5 rounded-lg bg-[#000000] text-[#7c8581] border border-[#1e2d27] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-[#23c694] border-[#23c694]/40' : ''}`}>
                    <ChevronDown size={17} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#a8b0ad] font-light leading-relaxed border-t border-[#1e2d27]/60">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default SmallBizFaq;
