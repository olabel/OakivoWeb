import React from 'react';
import SEO from '../components/SEO';
import { Server, Lock, EyeOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Privacy: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  return (
    <>
      <SEO 
        title={isFr ? "Politique de Confidentialité & Sécurité Infonuagique | Oakivo Canada atlantique" : "Privacy & Cloud Security Policy | Oakivo Atlantic Canada"}
        description={isFr
          ? "L'engagement d'Oakivo envers la confidentialité des données, les protocoles de sécurité infonuagique, la conformité DevSecOps et la souveraineté des données au Canada atlantique."
          : "Oakivo's commitment to data privacy, cloud security protocols, DevSecOps compliance, and secure process automation workflows across Atlantic Canada."}
        canonical="/privacy"
      />

      <section className="bg-[#000000] text-[#f7faf9] pt-32 pb-24 border-b border-[#1e2d27]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
             <div className="inline-flex items-center gap-2 bg-[#070a09] border border-[#1e2d27] px-4 py-2 rounded-full mb-8">
                <span className="text-[10px] font-mono tracking-widest text-[#23c694] font-bold uppercase">
                  {isFr ? "Souveraineté des Données" : "Data Sovereignty"}
                </span>
             </div>
             <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tight text-white">
               {isFr ? "Protocole de Confidentialité" : "Privacy Protocol"}
             </h1>
             <p className="text-base md:text-xl text-[#a8b0ad] font-light leading-relaxed max-w-2xl mx-auto">
               {isFr
                 ? "Oakivo Solutions Inc. accorde la priorité absolue à la souveraineté technique des données de votre organisation. Nos standards reposent sur les principes Zéro Confiance et une stricte résidence des données en sol canadien."
                 : "Oakivo Solutions Inc. prioritizes the technical sovereignty of your organization's data. Our privacy standard is built on Zero-Trust principles and strict Canadian data residency."}
             </p>
          </div>
        </div>
      </section>

      <section className="bg-[#040706] text-[#f7faf9] py-24">
        <div className="max-w-4xl mx-auto space-y-20 px-6">
           
           <div className="nova-card p-8 md:p-10 space-y-6">
              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 bg-[#0f5e4a]/20 rounded-xl flex items-center justify-center text-[#23c694] border border-[#23c694]/25 shrink-0">
                    <Server size={32} />
                 </div>
                 <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                   {isFr ? "1. Résidence des Données en Sol Canadien" : "1. Canadian Data Residency"}
                 </h2>
              </div>
              <p className="text-sm md:text-base text-[#a8b0ad] leading-relaxed font-light">
                 {isFr ? (
                   <>
                     Contrairement à de nombreuses firmes de conseil multinationales, Oakivo garantit que toutes les données industrielles, dossiers clients et configurations d'infrastructure sont hébergés exclusivement dans des centres de données canadiens vérifiés. Nous nous conformons rigoureusement à la <strong className="text-[#dce3e0]">Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE)</strong> et à la <strong className="text-[#dce3e0]">Loi 25 du Québec</strong> comme socle opérationnel.
                   </>
                 ) : (
                   <>
                     Unlike many global consultants, Oakivo ensures that all industrial data, client records, and infrastructure configurations are hosted exclusively within verified Canadian data centers. We adhere strictly to the <strong className="text-[#dce3e0]">Personal Information Protection and Electronic Documents Act (PIPEDA)</strong> as the baseline for our operations.
                   </>
                 )}
              </p>
           </div>

           <div className="nova-card p-8 md:p-10 space-y-6">
              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 bg-[#0f5e4a]/20 rounded-xl flex items-center justify-center text-[#23c694] border border-[#23c694]/25 shrink-0">
                    <Lock size={32} />
                 </div>
                 <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                   {isFr ? "2. Mesures de Protection Techniques" : "2. Technical Safeguards"}
                 </h2>
              </div>
              <p className="text-sm md:text-base text-[#a8b0ad] leading-relaxed font-light">
                 {isFr
                   ? "Toutes les données en transit sont protégées par chiffrement TLS 1.3. Les données au repos sont sécurisées via un chiffrement AES 256 bits. Nous déployons systématiquement l'authentification multifacteur (MFA) et la gestion des identités Zéro Confiance sur chaque mandat."
                   : "All data in transit is protected by TLS 1.3 encryption. Data at rest is secured via AES-256-bit encryption. We implement Multi-Factor Authentication (MFA) and Zero-Trust identity management as standard across every implementation."}
              </p>
           </div>

           <div className="nova-card p-8 md:p-10 space-y-6">
              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 bg-[#0f5e4a]/20 rounded-xl flex items-center justify-center text-[#23c694] border border-[#23c694]/25 shrink-0">
                    <EyeOff size={32} />
                 </div>
                 <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                   {isFr ? "3. Utilisation des Données & Télémétrie" : "3. Data Usage & Telemetry"}
                 </h2>
              </div>
              <p className="text-sm md:text-base text-[#a8b0ad] leading-relaxed font-light">
                 {isFr ? (
                   <>
                     Oakivo Solutions Inc. <strong className="text-[#dce3e0]">n'utilise jamais les données industrielles de ses clients</strong> pour alimenter de la télémétrie dans des systèmes publics ou des modèles d'IA tiers. Tout flux de travail automatisé développé pour votre organisation demeure votre propriété intellectuelle exclusive et reste isolé dans votre environnement sécurisé.
                   </>
                 ) : (
                   <>
                     Oakivo Solutions Inc. <strong className="text-[#dce3e0]">does not use client industrial data</strong> to feed telemetry into public systems. Any automated workflows developed for your organization remain your intellectual property and are isolated within your secure environment.
                   </>
                 )}
              </p>
           </div>

           <div className="pt-12 border-t border-[#1e2d27] text-center">
              <p className="text-xs text-[#7c8581] font-mono font-bold uppercase tracking-widest mb-4">
                {isFr ? "Document Officiel de Gouvernance v2.4 (2026)" : "Official Governance Document v2.4 (2026)"}
              </p>
           </div>
        </div>
      </section>
    </>
  );
};

export default Privacy;
