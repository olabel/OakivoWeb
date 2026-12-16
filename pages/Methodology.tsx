import React, { useState } from 'react';
import { Lock, ArrowRight, Server, Code, FileKey, Check } from 'lucide-react';
import SEO from '../components/SEO';
import LeadDrawer from '../components/LeadDrawer';
import OakivoROIEngine from '../components/OakivoROIEngine';
import InteractivePlayground from '../components/InteractivePlayground';
import MethodologyTimeline from '../components/MethodologyTimeline';
import { useLanguage } from '../context/LanguageContext';

const Methodology: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerTopic, setDrawerTopic] = useState('');
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const handleOpenStageDrawer = (stageTitle?: string) => {
    if (stageTitle) {
      setDrawerTopic(stageTitle);
    }
    setIsDrawerOpen(true);
  };

  return (
    <div className="bg-[#000000] text-[#f7faf9]">
      <SEO
        title={
          isFr
            ? "Comment Nous Déployons en 14 Jours | Oakivo Solutions Canada"
            : "How Your First Workflow Goes Live in 14 Days | Oakivo Solutions"
        }
        description={
          isFr
            ? "Découvrez notre méthode claire en 4 étapes pour relier vos devis, bons de commande et factures en 14 jours sans perturber vos équipes ni changer de logiciels."
            : "See our step-by-step 14-day rollout connecting quoting, purchase orders, and billing to your existing tools with 1-click sign-off and Canadian data hosting."
        }
        canonical="/methodology"
      />

      {/* Hero Section */}
      <section className="bg-[#000000] text-[#f7faf9] pt-32 pb-24 relative overflow-hidden border-b border-[#1e2d27]/70">
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-[#0f5e4a]/20 via-transparent to-transparent blur-[120px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <span className="nova-eyebrow text-[#23c694] mb-4">
            {isFr ? "MÉTHODE DE DÉPLOIEMENT EN 14 JOURS" : "14-DAY PILOT ROLLOUT"}
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-light text-white tracking-[-0.035em] mb-6 text-balance">
            {isFr ? "Comment Nous Relions Vos Outils Sans Interrompre Vos Ventes" : "How We Connect Your Workflow Without Disrupting Daily Work"}
          </h1>
          <p className="text-base md:text-xl text-[#a8b0ad] max-w-2xl mx-auto font-light leading-relaxed">
            {isFr
              ? "Quatre étapes transparentes pour relier vos courriels, devis, bons de commande et factures en 14 jours—testées sur une copie sécurisée avant toute mise en ligne."
              : "Four predictable stages to connect quoting, purchase orders, and billing in 14 days—verified in a safe copy before touching your live accounting." }
          </p>
        </div>
      </section>

      {/* Interactive 4-Stage Visual Roadmap */}
      <MethodologyTimeline onSelectStage={handleOpenStageDrawer} />

      {/* Canadian Hosting & Safe Rollback Section */}
      <section className="bg-[#030504] text-[#f7faf9] py-24 border-b border-[#1e2d27]/70">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0f5e4a]/25 border border-[#23c694]/35 text-[#23c694]">
                <Code size={22} />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-light text-white tracking-tight leading-tight">
                {isFr ? "Configuration Vérifiée et Repli Instantané au Canada" : "Locked-Down Setup Strictly Inside Canadian Data Centers"}
              </h2>
              <p className="text-[#a8b0ad] font-light leading-relaxed text-sm md:text-base">
                {isFr
                  ? "Nous configurons votre espace d’intégration à Montréal (AWS ca-central-1) avec des règles écrites et versionnées—jamais de réglages manuels fragiles. Vous savez exactement où vivent vos factures et pouvez revenir en arrière en quelques secondes."
                  : "Every workflow bridge runs inside an isolated AWS Montreal (ca-central-1) setup defined in version-controlled templates rather than fragile manual clicks—making rollbacks instant and keeping client records strictly inside Canada."}
              </p>
              <ul className="space-y-3.5 text-sm font-mono text-[#dce3e0]">
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-[#23c694] shrink-0" />
                  <span>{isFr ? "Environnement test identique avant toute mise en ligne" : "Identical safe sandbox tested before connecting live books"}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-[#23c694] shrink-0" />
                  <span>{isFr ? "Interrupteur d’arrêt et retour arrière immédiat garanti" : "Instant off-switch and rollback protection included"}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-[#23c694] shrink-0" />
                  <span>{isFr ? "Données hébergées exclusivement au Canada (ca-central-1)" : "100% Canadian cloud region residency (AWS Montreal)"}</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#070a09] rounded-2xl p-8 border border-[#1e2d27] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#1e2d27] pb-4 mb-4">
                <span className="text-xs font-mono text-[#23c694]">canadian-enclave-config.tf</span>
                <span className="text-[11px] font-mono text-[#7c8581]">ca-central-1 (Montreal)</span>
              </div>
              <pre className="text-[11px] sm:text-xs text-[#85e1bf] font-mono overflow-x-auto leading-relaxed">
                <code>{`resource "aws_security_group" "zero_trust" {
  name        = "strict-enclave"
  description = "Managed by Oakivo IaC"
  vpc_id      = var.vpc_id

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [var.internal_cidr]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Continuous Compliance Section */}
      <section className="bg-[#000000] text-[#f7faf9] py-24 border-b border-[#1e2d27]/70">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="bg-[#070a09] rounded-2xl p-8 border border-[#1e2d27] shadow-2xl space-y-4">
              <div className="flex items-center justify-between p-4 border border-[#1e2d27] rounded-xl bg-[#030504]">
                <div className="flex items-center gap-3">
                  <FileKey size={18} className="text-[#23c694]" />
                  <span className="text-xs font-mono font-semibold uppercase text-white">
                    {isFr ? "Journal de Validation 1-Clic" : "1-Click Approval Audit Log"}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#23c694]">
                  {isFr ? "Horodaté" : "Recorded"}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 border border-[#1e2d27] rounded-xl bg-[#030504]">
                <div className="flex items-center gap-3">
                  <Lock size={18} className="text-[#23c694]" />
                  <span className="text-xs font-mono font-semibold uppercase text-white">
                    {isFr ? "Permissions par Rôle d’Équipe" : "Role-Based Staff Permissions"}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#23c694]">
                  {isFr ? "Appliqué" : "Enforced"}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 border border-[#1e2d27] rounded-xl bg-[#030504]">
                <div className="flex items-center gap-3">
                  <Server size={18} className="text-[#23c694]" />
                  <span className="text-xs font-mono font-semibold uppercase text-white">
                    {isFr ? "Hébergement Canada (Loi 25 / LPRPDE)" : "Canada Hosting (PIPEDA / Law 25)"}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#23c694]">
                  {isFr ? "Vérifié" : "Verified"}
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0f5e4a]/25 border border-[#23c694]/35 text-[#23c694]">
                <Lock size={22} />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-light text-white tracking-tight leading-tight">
                {isFr ? "Conformité Canadienne et Contrôle Intégrés" : "Built-In Canadian Privacy & Approval Controls"}
              </h2>
              <p className="text-[#a8b0ad] font-light leading-relaxed text-sm md:text-base">
                {isFr
                  ? "Vos dossiers clients, soumissions et factures restent au Canada. Chaque flux conserve la trace de qui a validé chaque document, pour passer sereinement les vérifications LPRPDE, Loi 25 (Québec) et SOC 2."
                  : "Client quotes, purchase orders, and invoices never leave Canada. Every workflow records which team member approved each transaction so PIPEDA, Quebec Law 25, and vendor security reviews stay effortless."}
              </p>
              <button
                type="button"
                onClick={() => handleOpenStageDrawer(isFr ? 'Contrôles de confidentialité canadiens' : 'Canadian privacy and approval controls')}
                className="group inline-flex items-center gap-2 text-[#23c694] font-mono font-semibold text-xs uppercase tracking-widest hover:text-[#85e1bf] transition-colors cursor-pointer"
              >
                <span>{isFr ? "Vérifier Nos Contrôles de Sécurité" : "Review Privacy & Approval Controls"}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Uptime & Failover Simulation */}
      <section className="bg-[#030504] text-[#f7faf9] py-24 border-b border-[#1e2d27]/70">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-14 space-y-3">
            <span className="nova-eyebrow text-[#23c694]">
              {isFr ? 'TEST DE FIABILITÉ EN DIRECT' : 'LIVE RELIABILITY CHECK'}
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-light text-white tracking-tight">
              {isFr ? "Comment Vos Flux Restent En Ligne Sans Interruption" : "How Your Quote & Billing Connections Stay Online 99.99%"}
            </h2>
            <p className="text-[#a8b0ad] font-light leading-relaxed max-w-2xl mx-auto text-sm md:text-base">
              {isFr
                ? "Déclenchez une simulation de surcharge pour voir nos serveurs canadiens isoler l’incident et basculer automatiquement vers un nœud de relève."
                : "Trigger a simulated traffic surge to see how our Canadian servers isolate faulty nodes and switch workflows cleanly to healthy backup capacity."}
            </p>
          </div>
          <InteractivePlayground />
        </div>
      </section>

      {/* Interactive ROI Engine */}
      <OakivoROIEngine />

      {/* Bottom CTA */}
      <section className="py-24 bg-[#000000] relative">
        <div className="container mx-auto px-6">
          <div className="bg-[#070a09] rounded-3xl p-10 md:p-14 border border-[#1e2d27] text-[#f7faf9] max-w-5xl mx-auto text-center space-y-6">
            <span className="nova-eyebrow text-[#23c694]">
              {isFr ? "PLANIFIER VOTRE PILOTE DE 14 JOURS" : "START YOUR 14-DAY PILOT"}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-light text-white tracking-tight">
              {isFr ? "Prêt pour un Déploiement Clair en 4 Étapes ?" : "Ready for a Predictable 14-Day Rollout?"}
            </h2>
            <p className="text-sm md:text-base text-[#a8b0ad] font-light max-w-2xl mx-auto">
              {isFr
                ? "Supprimez 10 à 15 heures de saisie hebdomadaire avec une garantie pilote de 30 jours et aucun changement forcé de vos logiciels actuels."
                : "Eliminate 10–15 hours of weekly quote and invoice re-typing with a fixed scope, 30-day pilot guarantee, and zero software replacement."}
            </p>
            <button
              type="button"
              onClick={() => handleOpenStageDrawer('')}
              className="nova-outline-btn py-3.5 px-8 inline-flex items-center gap-2 mt-2 cursor-pointer"
            >
              <span>{isFr ? "Réserver un Audit Gratuit (15 Min)" : "Book Free 15-Min Workflow Audit"}</span>
              <ArrowRight size={14} className="text-[#23c694]" />
            </button>
          </div>
        </div>
      </section>

      <LeadDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        defaultTopic={drawerTopic}
      />
    </div>
  );
};

export default Methodology;
