import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import ComplianceVerificationMatrix from '../components/ComplianceVerificationMatrix';
import vaultImg from '../src/assets/images/sovereign_server_architecture_1797446831441.jpg';

const SECURITY_LAYERS = [
  {
    num: '01',
    titleEn: 'Exclusive Montreal Data Custody',
    titleFr: 'Résidence Exclusive à Montréal (Canada)',
    descEn: 'All prompt inputs, retrieval indexes, and accounting sync logs stay strictly inside AWS Montreal—shielding bids and client agreements from cross-border disclosure rules.',
    descFr: 'Chaque requête, index documentaire et journal comptable demeure strictement dans AWS Montréal — à l’abri des juridictions étrangères et litiges de transfert.'
  },
  {
    num: '02',
    titleEn: 'Zero External Model Training on Margins',
    titleFr: 'Zéro Entraînement Externe Sur Vos Marges',
    descEn: 'Commercial unit rates, customer contracts, and tender costings run inside isolated single-tenant boundaries with contractual zero-retention agreements.',
    descFr: 'Vos coûts unitaires, ententes clients et marges commerciales s’exécutent en environnement cloisonné sous clause stricte de non-rétention.'
  },
  {
    num: '03',
    titleEn: 'Automated Redaction of Sensitive IDs',
    titleFr: 'Masquage Automatique des Identifiants Sensibles',
    descEn: 'Employee SINs, provincial health numbers, and banking details are scrubbed automatically prior to processing and exposed solely to cleared finance or HR roles.',
    descFr: 'Les NAS, numéros d’assurance maladie et coordonnées bancaires sont masqués avant traitement et accessibles uniquement aux rôles autorisés.'
  },
  {
    num: '04',
    titleEn: 'Role Boundaries Synced to Microsoft 365 & Google',
    titleFr: 'Cloisons Alignées Sur Microsoft 365 & Google',
    descEn: 'Permissions inherit your existing identity groups so estimators query job specs without ever accessing payroll spreadsheets or board files.',
    descFr: 'Les droits d’accès héritent de vos groupes actuels : les estimateurs consultent les cahiers techniques sans jamais accéder à la paie ou aux dossiers de direction.'
  },
  {
    num: '05',
    titleEn: 'Timestamped Approval Logs for Prime Buyers',
    titleFr: 'Journaux Horodatés Prêts Pour Audits Clients',
    descEn: 'Every external quote or ledger commit records a named one-click staff authorization—producing immediate evidence for enterprise procurement reviews.',
    descFr: 'Chaque soumission externe ou écriture comptable consigne une validation nominative en un clic — fournissant une preuve immédiate aux grands acheteurs.'
  }
];

const COMPLIANCE_FRAMEWORKS = [
  {
    code: 'PIPEDA',
    scopeEn: 'Federal Commercial Privacy',
    scopeFr: 'LPRPDE · Confidentialité Fédérale',
    controlEn: 'Maintains domestic Canadian storage for commercial and personal records with documented consent and role controls.',
    controlFr: 'Assure l’hébergement au Canada des dossiers commerciaux et personnels avec traçabilité complète des accès.'
  },
  {
    code: 'LAW 25 / LOI 25',
    scopeEn: 'Quebec & Bilingual Contracts',
    scopeFr: 'Contrats Québec & Bilingues',
    controlEn: 'Satisfies Privacy Impact Assessment (EFVP) transfer rules so Atlantic suppliers retain interprovincial eligibility.',
    controlFr: 'Satisfait aux exigences d’évaluation EFVP afin de préserver votre admissibilité aux contrats québécois et fédéraux.'
  },
  {
    code: 'PHIPA / PHIA',
    scopeEn: 'Clinics & Regional Health',
    scopeFr: 'Cliniques & Santé Atlantique',
    controlEn: 'Isolates patient referral and diagnostic identifiers while reducing front-desk sorting delays by 4x.',
    controlFr: 'Isole les identifiants de santé et demandes cliniques tout en réduisant par 4 les délais de tri administratif.'
  },
  {
    code: 'SOC 2 TYPE II',
    scopeEn: 'Prime-Contractor Qualification',
    scopeFr: 'Admissibilité Grands Donneurs d’Ordres',
    controlEn: 'Compresses vendor security questionnaire clearance from months to weeks without adding dedicated security hires.',
    controlFr: 'Accélère la qualification aux questionnaires de sécurité des grands donneurs d’ordres sans embaucher d’équipe dédiée.'
  },
  {
    code: 'BILL C-26',
    scopeEn: 'Marine, Energy & Defence Supply',
    scopeFr: 'Loi C-26 · Maritime, Énergie & Défense',
    controlEn: 'Establishes continuous access logging and incident reporting readiness for port, utility, and critical supply operators.',
    controlFr: 'Met en place la journalisation d’accès et la préparation à la déclaration d’incidents pour les opérateurs portuaires et énergétiques.'
  }
];

const Security: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: isFr
      ? 'Architecture IA privée hébergée à Montréal & conformité LPRPDE / Loi 25 / SOC 2'
      : 'Montreal-Hosted Private AI & PIPEDA / Law 25 / SOC 2 Compliance',
    provider: {
      '@type': 'Organization',
      name: 'Oakivo Solutions Inc.',
      url: 'https://www.oakivo.com'
    },
    areaServed: ['NB', 'NS', 'PE', 'NL', 'QC', 'ON']
  };

  return (
    <div className="bg-[#F8F7F4] text-[#0B192C]">
      <SEO
        title={
          isFr
            ? 'Résidence des Données, Loi 25 & LPRPDE IA | Oakivo'
            : 'Canadian Data Residency, PIPEDA & Law 25 AI | Oakivo'
        }
        description={
          isFr
            ? 'Résidence des données à Montréal, Loi 25, LPRPDE et SOC 2 Type II. Vérifiez nos contrôles de sécurité IA et éliminez les fuites hors du Canada.'
            : 'Canadian data residency, Law 25, PIPEDA & SOC 2 AI security firm. Verify Montreal cloud controls, end Shadow AI leaks, and keep client data in Canada.'
        }
        keywords="Canadian data residency AI, Law 25 AI compliance, PIPEDA data protection Canada, AWS Montreal ca-central-1 AI, Shadow AI security Atlantic Canada, SOC 2 Type II"
        canonical="/security"
        schema={serviceSchema}
      />

      {/* Hero Split */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#CBD5E1]">
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-[#CBD5E1]">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
                {isFr ? 'ARCHITECTURE SÉCURITAIRE SUR MESURE' : 'CANADIAN DATA RESIDENCY & AI GOVERNANCE'}
              </div>
              <h1 className="mt-4 text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold tracking-[-0.03em] leading-[1.06]">
                {isFr ? (
                  <>
                    Résidence Canadienne, Loi 25 &amp; LPRPDE.{' '}
                    <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">
                      Zéro fuite commerciale. Audits vérifiés.
                    </span>
                  </>
                ) : (
                  <>
                    Canadian Data Residency, PIPEDA &amp; Law 25.{' '}
                    <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">
                      Zero margin leaks. Verified audit readiness.
                    </span>
                  </>
                )}
              </h1>
              <p className="mt-5 text-base text-[#475569] leading-relaxed max-w-2xl">
                {isFr
                  ? 'Interdire ChatGPT pousse vos équipes à copier vos soumissions sur des comptes personnels. Nos spécialistes en sécurité conçoivent et déploient votre infrastructure IA isolée à Montréal — sous votre contrôle exclusif.'
                  : 'Blanket bans drive employees to paste tender pricing and customer records into personal consumer AI accounts. Our security architects engineer and deploy a dedicated AI environment you own exclusively inside Canadian cloud boundaries.'}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link to="/grader" className="arch-btn-primary">
                  <span>{isFr ? 'Mesurer votre exposition en 90 s' : 'Score Your Leak Exposure'}</span>
                  <ArrowRight size={15} />
                </Link>
                <Link to="/roadmap" className="arch-link-secondary">
                  <span>{isFr ? 'Demander la feuille de route 48 h' : 'Request 48-Hr Roadmap'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#E2E8F0] min-h-[260px]">
              <img
                src={vaultImg}
                alt={
                  isFr
                    ? 'Infrastructure canadienne isolée hébergée à Montréal'
                    : 'Private Canadian enterprise server room in Montreal'
                }
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contrast Table */}
      <section className="border-b border-[#CBD5E1] bg-[#FFFFFF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1]">
            <div className="p-6 sm:p-10 border-b border-[#CBD5E1]">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                {isFr ? 'EXPOSITION COMMERCIALE' : 'EXPOSURE ANALYSIS'}
              </div>
              <h2 className="mt-1 text-2xl font-bold">
                {isFr ? 'Comptes IA grand public vs Infrastructure privée déployée par Oakivo' : 'Consumer Public AI vs. Client-Owned Montreal Infrastructure'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#CBD5E1]">
              <div className="p-6 sm:p-8 bg-[#F8F7F4]">
                <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-rose-800 mb-4">
                  {isFr ? 'COMPTES PERSONNELS NON ENCADRÉS' : 'UNMONITORED CONSUMER AI'}
                </div>
                <ul className="space-y-3 text-sm text-[#475569]">
                  {[
                    isFr ? 'Soumissions et prix transférés sur des serveurs hors Canada' : 'Bid margins and customer specs routed onto US servers',
                    isFr ? 'Aucune cloison entre paie, direction et postes terrain' : 'No isolation between sensitive finance files and operating teams',
                    isFr ? 'Rétention de données exposant votre confidentialité contractuelle' : 'Data retention clauses conflicting with NDA & procurement terms',
                    isFr ? 'Aucune preuve auditable pour les questionnaires clients' : 'Zero verifiable logs when prime buyers run security reviews'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <X size={15} className="text-rose-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8 bg-[#0B192C] text-[#F8F7F4]">
                <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#93C5FD] mb-4">
                  {isFr ? 'ARCHITECTURE PRIVÉE (DÉPLOYÉE CHEZ VOUS À MONTRÉAL)' : 'CLIENT-OWNED MONTREAL AI ARCHITECTURE'}
                </div>
                <ul className="space-y-3 text-sm text-[#E2E8F0]">
                  {[
                    isFr ? 'Traitement, index et sauvegardes chiffrés exclusivement au Canada' : 'Processing, indexes, and backups encrypted inside AWS Montreal',
                    isFr ? 'Droits d’accès alignés sur vos groupes Microsoft ou Google' : 'Role boundaries matched to existing Microsoft 365 or Google groups',
                    isFr ? 'Clauses zéro rétention et zéro apprentissage externe sur vos tarifs' : 'Contractual zero external model training on pricing or tenders',
                    isFr ? 'Validation humaine 1 clic et journaux d’audit prêts à remettre' : '1-click staff approval gates with exportable audit evidence'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check size={15} className="text-[#93C5FD] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Canadian Data Residency & Law 25 / PIPEDA Compliance Verification Matrix */}
      <ComplianceVerificationMatrix />

      {/* Five Security Outcomes */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1]">
            <div className="p-6 sm:p-10 border-b border-[#CBD5E1]">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                {isFr ? 'CINQ CONTRÔLES VÉRIFIABLES' : 'FIVE ENFORCED CONTROLS'}
              </div>
              <h2 className="mt-1 text-2xl font-bold">
                {isFr ? 'Contrôles techniques conçus pour vos appels d’offres et équipes' : 'Enforced safeguards built for commercial procurement reviews'}
              </h2>
            </div>

            <div className="divide-y divide-[#CBD5E1] bg-[#FFFFFF]">
              {SECURITY_LAYERS.map((layer) => (
                <div key={layer.num} className="grid grid-cols-1 md:grid-cols-12 p-6 sm:p-8 gap-4 items-baseline">
                  <div className="md:col-span-1 font-mono-tech text-sm font-bold text-[#1D4ED8]">{layer.num}</div>
                  <div className="md:col-span-4 text-lg font-bold text-[#0B192C]">
                    {isFr ? layer.titleFr : layer.titleEn}
                  </div>
                  <div className="md:col-span-7 text-sm text-[#475569] leading-relaxed">
                    {isFr ? layer.descFr : layer.descEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Canadian Compliance Mapping */}
      <section className="border-b border-[#CBD5E1] bg-[#FFFFFF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1]">
            <div className="p-6 sm:p-10 border-b border-[#CBD5E1] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                  {isFr ? 'ADMISSIBILITÉ AUX MARCHÉS' : 'PROCUREMENT ELIGIBILITY'}
                </div>
                <h2 className="mt-1 text-2xl font-bold">
                  {isFr ? 'Répondez aux exigences fédérales, québécoises et maritimes' : 'Clear Canadian privacy statutes and enterprise vendor reviews'}
                </h2>
              </div>
              <Link to="/grader" className="arch-btn-primary">
                <span>{isFr ? 'Évaluer votre posture' : 'Run Readiness Grader'}</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="divide-y divide-[#CBD5E1]">
              {COMPLIANCE_FRAMEWORKS.map((fw) => (
                <div key={fw.code} className="grid grid-cols-1 md:grid-cols-12 p-6 gap-4 items-center">
                  <div className="md:col-span-3 font-mono-tech text-sm font-bold text-[#0B192C]">{fw.code}</div>
                  <div className="md:col-span-3 text-sm font-semibold text-[#1D4ED8]">
                    {isFr ? fw.scopeFr : fw.scopeEn}
                  </div>
                  <div className="md:col-span-6 text-sm text-[#475569]">
                    {isFr ? fw.controlFr : fw.controlEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Security;
