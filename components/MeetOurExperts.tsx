import React from 'react';
import { ShieldCheck, Mail, Linkedin, MapPin, Terminal, Cpu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import NovaCard from './NovaCard';

export const MeetOurExperts: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const experts = [
    {
      name: 'Alexandre Roy',
      roleEn: 'Founding Partner & Cloud Hosting Lead',
      roleFr: 'Associé Fondateur & Responsable Hébergement Canada',
      bioEn: '14+ years building reliable, PIPEDA and Law 25 compliant Canadian cloud hosting and security controls so client quotes, orders, and invoices never leave Canada.',
      bioFr: '14+ ans d’expérience en hébergement infonuagique canadien conforme LPRPDE et Loi 25 pour garder vos devis, commandes et factures strictement au Canada.',
      spec: 'AWS Montreal · PIPEDA & Law 25 · Access Controls',
      location: 'Dieppe, NB (AST)'
    },
    {
      name: 'Mathieu Cormier',
      roleEn: 'Partner & Quote-to-Billing Automation Lead',
      roleFr: 'Associé & Responsable Automatisation Devis-Facturation',
      bioEn: 'Connects email, PDFs, quoting sheets, and inventory directly into QuickBooks, Xero, Odoo, and Jobber—replacing hours of manual office re-typing with 1-click approvals.',
      bioFr: 'Relie courriels, PDF, grilles de devis et stocks à QuickBooks, Xero, Odoo et Jobber—remplaçant la saisie manuelle par une validation humaine en 1 clic.',
      spec: 'QuickBooks / Odoo / Jobber · PO & Billing Sync',
      location: 'Dieppe, NB (AST)'
    }
  ];

  return (
    <section className="py-20 md:py-28 px-6 bg-[#000000] border-t border-[#1e2d27]">
      <div className="container mx-auto max-w-6xl space-y-12">
        <div className="max-w-2xl space-y-3">
          <div className="nova-eyebrow text-[#23c694]">
            {isFr ? 'VOS INTERLOCUTEURS DIRECTS' : 'DIRECT PARTNER OWNERSHIP'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            {isFr ? 'Travaillez Directement Avec Nos Associés' : 'Work Directly With the Partners Building Your System'}
          </h2>
          <p className="text-[#a8b0ad] text-sm font-light leading-relaxed">
            {isFr
              ? 'Aucune sous-traitance ni file d’attente anonyme. Vous collaborez directement avec nos associés bilingues basés à Dieppe, Nouveau-Brunswick.'
              : 'No offshore handoffs or junior ticket queues. You collaborate directly with our bilingual partners in Dieppe, New Brunswick from audit to cutover.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experts.map((exp, idx) => (
            <NovaCard
              key={idx}
              className="p-8 space-y-4"
              hoverLift={-3}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-display font-bold text-white">{exp.name}</h3>
                  <div className="text-xs font-mono text-[#23c694]">{isFr ? exp.roleFr : exp.roleEn}</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694] font-mono font-bold">
                  {exp.name.charAt(0)}
                </div>
              </div>

              <p className="text-[#dce3e0] text-xs sm:text-sm font-light leading-relaxed">
                {isFr ? exp.bioFr : exp.bioEn}
              </p>

              <div className="pt-3 border-t border-[#1e2d27] flex items-center justify-between text-[11px] font-mono text-[#a8b0ad]">
                <span>{exp.spec}</span>
                <span className="flex items-center gap-1 text-[#dce3e0]">
                  <MapPin size={12} className="text-[#23c694]" />
                  <span>{exp.location}</span>
                </span>
              </div>
            </NovaCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetOurExperts;
