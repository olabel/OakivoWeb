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
            ? "Méthodologie d'Ingénierie & Livraison | Oakivo Canada Atlantique"
            : "Engineering & Delivery Methodology | Oakivo Atlantic Canada"
        }
        description={
          isFr
            ? "Découvrez la méthode de livraison en 4 étapes d'Oakivo : plan d'architecture, infrastructure en code, validation parallèle et bascule sans interruption."
            : "Explore Oakivo's transparent 4-stage delivery methodology: architecture blueprints, Infrastructure as Code, parallel validation, and zero-downtime production cutover."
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
            {isFr ? "Cadre d'Ingénierie" : "Engineering Framework"}
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-light text-white tracking-[-0.035em] mb-6 text-balance">
            {isFr ? "La Méthodologie de Livraison Oakivo" : "The Oakivo Delivery Methodology"}
          </h1>
          <p className="text-base md:text-xl text-[#a8b0ad] max-w-2xl mx-auto font-light leading-relaxed">
            {isFr
              ? "Une méthode claire, étape par étape, pour moderniser vos outils, sécuriser votre nuage et livrer sans perturber vos ventes quotidiennes."
              : "A predictable, step-by-step approach to modernizing business systems, securing cloud infrastructure, and shipping without disrupting daily sales."}
          </p>
        </div>
      </section>

      {/* Interactive 4-Stage Visual Roadmap */}
      <MethodologyTimeline onSelectStage={handleOpenStageDrawer} />

      {/* Infrastructure as Code Section */}
      <section className="bg-[#030504] text-[#f7faf9] py-24 border-b border-[#1e2d27]/70">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0f5e4a]/25 border border-[#23c694]/35 text-[#23c694]">
                <Code size={22} />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-light text-white tracking-tight leading-tight">
                {isFr ? "Infrastructure en Code (IaC) Reproductible" : "Infrastructure as Code (IaC) Standardization"}
              </h2>
              <p className="text-[#a8b0ad] font-light leading-relaxed text-sm md:text-base">
                {isFr
                  ? "Nous écrivons l'intégralité de votre infrastructure sous forme de code versionné. Plutôt que de dépendre de réglages manuels fragiles, chaque serveur et pare-feu est défini avec Terraform et Kubernetes pour faciliter les restaurations et éviter les écarts."
                  : "We define your cloud infrastructure in version-controlled code rather than relying on manual console clicks. Rigorous Terraform and Kubernetes manifests keep environments consistent, prevent configuration drift, and speed up disaster recovery."}
              </p>
              <ul className="space-y-3.5 text-sm font-mono text-[#dce3e0]">
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-[#23c694] shrink-0" />
                  <span>{isFr ? "Déploiements identiques entre bac à sable et production" : "Consistent provisioning across staging and production"}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-[#23c694] shrink-0" />
                  <span>{isFr ? "Mises à jour reproductibles avec retour arrière rapide" : "Repeatable infrastructure updates with fast rollback"}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-[#23c694] shrink-0" />
                  <span>{isFr ? "Historique complet des changements sous Git (GitOps)" : "Full change history tracked in Git (GitOps)"}</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#070a09] rounded-2xl p-8 border border-[#1e2d27] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#1e2d27] pb-4 mb-4">
                <span className="text-xs font-mono text-[#23c694]">network-enclave.tf</span>
                <span className="text-[11px] font-mono text-[#7c8581]">ca-central-1</span>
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
                    {isFr ? "Contrôles SOC 2 Type II" : "SOC 2 Type II Controls"}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#23c694]">
                  {isFr ? "Automatisé" : "Automated"}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 border border-[#1e2d27] rounded-xl bg-[#030504]">
                <div className="flex items-center gap-3">
                  <Lock size={18} className="text-[#23c694]" />
                  <span className="text-xs font-mono font-semibold uppercase text-white">
                    {isFr ? "Gestion des Accès & IAM" : "Identity & Access Control"}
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
                    {isFr ? "Résidence des Données (Canada)" : "Data Residency (Canada)"}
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
                {isFr ? "Conformité Continue Sans Course de Fin d’Année" : "Continuous Compliance Posture"}
              </h2>
              <p className="text-[#a8b0ad] font-light leading-relaxed text-sm md:text-base">
                {isFr
                  ? "La conformité ne devrait pas devenir une course annuelle dans vos dossiers. Nos pipelines vérifient les règles de sécurité (SOC 2, ISO 27001, LPRPDE, Loi 25) à chaque déploiement et archivent automatiquement les preuves."
                  : "Compliance should not turn into an annual spreadsheet scramble. Our pipelines verify security rules against SOC 2, ISO 27001, PIPEDA, and Law 25 on every deployment and collect audit evidence automatically."}
              </p>
              <button
                type="button"
                onClick={() => handleOpenStageDrawer(isFr ? 'Architecture de conformité continue' : 'Continuous compliance architecture')}
                className="group inline-flex items-center gap-2 text-[#23c694] font-mono font-semibold text-xs uppercase tracking-widest hover:text-[#85e1bf] transition-colors cursor-pointer"
              >
                <span>{isFr ? "Discuter d'Architecture de Conformité" : "Discuss Compliance Architecture"}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Security Failover Playground */}
      <section className="bg-[#030504] text-[#f7faf9] py-24 border-b border-[#1e2d27]/70">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-14 space-y-3">
            <span className="nova-eyebrow text-[#23c694]">
              {isFr ? 'DÉMONSTRATION INTERACTIVE' : 'INTERACTIVE SIMULATION'}
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-light text-white tracking-tight">
              {isFr ? "Démonstration d'Architecture Zéro Confiance" : "Zero-Trust Failover Demo"}
            </h2>
            <p className="text-[#a8b0ad] font-light leading-relaxed max-w-2xl mx-auto text-sm md:text-base">
              {isFr
                ? "Simulez un pic de trafic anormal et observez nos contrôles isoler le nœud touché et basculer le trafic propre vers la relève."
                : "Trigger a simulated traffic spike and watch our automated controls isolate the affected node and route clean traffic to healthy capacity."}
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
              {isFr ? "Démarrer la Conversation" : "Start The Conversation"}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-light text-white tracking-tight">
              {isFr ? "Passez à des Systèmes Prévisibles" : "Move to Predictable Engineering"}
            </h2>
            <p className="text-sm md:text-base text-[#a8b0ad] font-light max-w-2xl mx-auto">
              {isFr
                ? "Réduisez la saisie manuelle, protégez vos environnements et avancez avec un plan en quatre étapes défini à l’avance."
                : "Cut repetitive manual work, protect production workloads, and ship with a clear four-stage delivery plan agreed upfront."}
            </p>
            <button
              type="button"
              onClick={() => handleOpenStageDrawer('')}
              className="nova-outline-btn py-3.5 px-8 inline-flex items-center gap-2 mt-2 cursor-pointer"
            >
              <span>{isFr ? "Demander un Audit d'Architecture" : "Request Architectural Review"}</span>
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
