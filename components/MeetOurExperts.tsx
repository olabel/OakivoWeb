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
      roleEn: 'Founding Partner & Principal Cloud Architect',
      roleFr: 'Associé Fondateur & Architecte Cloud Principal',
      bioEn: '14+ years in sovereign cloud engineering, Terraform infrastructure-as-code, and FinOps optimization across Canadian mid-market organizations.',
      bioFr: '14+ ans d’expérience en infonuagique souveraine, infrastructure Terraform et FinOps auprès d’entreprises canadiennes.',
      spec: 'AWS / Azure ca-central · FinOps · Zero Trust',
      location: 'Dieppe, NB (AST)'
    },
    {
      name: 'Mathieu Cormier',
      roleEn: 'Partner & Lead Enterprise Systems Architect',
      roleFr: 'Associé & Architecte Systèmes ERP d’Entreprise',
      bioEn: 'Specializes in turnkey Odoo ERP deployments, multi-warehouse automated logistics, and Canadian banking & accounting automation.',
      bioFr: 'Spécialiste des déploiements Odoo ERP clés en main, logistique multi-entrepôts et flux bancaires canadiens automatisés.',
      spec: 'Odoo Enterprise · EFT Reconciliations · Workflow Automation',
      location: 'Dieppe, NB (AST)'
    }
  ];

  return (
    <section className="py-20 md:py-28 px-6 bg-[#000000] border-t border-[#1e2d27]">
      <div className="container mx-auto max-w-6xl space-y-12">
        <div className="max-w-2xl space-y-3">
          <div className="nova-eyebrow text-[#23c694]">
            {isFr ? 'DIRECTION TECHNIQUE' : 'ENGINEERING LEADERSHIP'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            {isFr ? 'Rencontrez Vos Architectes Dédiés' : 'Direct Access to Senior Engineering Principals'}
          </h2>
          <p className="text-[#a8b0ad] text-sm font-light leading-relaxed">
            {isFr
              ? 'Aucune délégation à des centres d’appels ou analystes juniors. Vous collaborez directement avec des fondateurs expérimentés.'
              : 'Zero delegation to call centers or junior ticket queues. You work directly with veteran architects who take direct ownership.'}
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
