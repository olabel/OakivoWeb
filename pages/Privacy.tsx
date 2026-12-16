import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';

const Privacy: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const sections = [
    {
      num: '01',
      titleEn: '100% Canadian Data Residency (AWS Montreal)',
      titleFr: 'Résidence Canadienne Exclusive (AWS Montréal)',
      bodyEn:
        'Every custom AI pipeline, retrieval index, backup, and model endpoint Oakivo engineers for clients is provisioned exclusively inside Canadian regions (AWS Montreal) to satisfy federal PIPEDA and Quebec Law 25 rules.',
      bodyFr:
        'Chaque flux IA, index documentaire, sauvegarde et endpoint conçu par Oakivo pour ses clients est déployé exclusivement au Canada (AWS Montréal) conformément à la LPRPDE et à la Loi 25.'
    },
    {
      num: '02',
      titleEn: 'Client-Owned Environments & Zero External Training',
      titleFr: 'Environnements Client Isolés & Zéro Entraînement Externe',
      bodyEn:
        'Oakivo engineers dedicated, client-owned AI architectures under contractual zero-retention terms. Your pricing sheets, contracts, invoices, and prompts are never shared across clients or used to train external models.',
      bodyFr:
        'Oakivo déploie des architectures dédiées sous la gouverne de chaque client avec clause de non-rétention. Vos grilles tarifaires, contrats, factures et requêtes ne sont jamais partagés ni utilisés pour entraîner des modèles tiers.'
    },
    {
      num: '03',
      titleEn: 'Encryption, Role Isolation & Human Approval',
      titleFr: 'Chiffrement, Contrôle par Rôle & Validation Humaine',
      bodyEn:
        'All traffic uses TLS 1.3 and data at rest uses AES-256 KMS encryption. Permissions inherit your Microsoft 365 or Google roles, and 1-click staff approval is enforced before external sends or accounting ledger posts.',
      bodyFr:
        'Chiffrement TLS 1.3 en transit et AES-256 KMS au repos. Les accès reprennent vos groupes Microsoft 365 ou Google et toute sortie exige une approbation humaine en 1 clic.'
    },
    {
      num: '04',
      titleEn: 'Advisory & Roadmap Confidentiality',
      titleFr: 'Confidentialité des Demandes de Feuille de Route',
      bodyEn:
        'Information submitted when requesting a 48-hour roadmap, running the Grader, or subscribing to briefings is used solely by Oakivo Solutions Inc. (Dieppe, NB) engineering advisors to scope your engagement and is never sold or shared.',
      bodyFr:
        'Les renseignements transmis pour votre feuille de route de 48 heures ou votre abonnement servent uniquement aux conseillers techniques d’Oakivo Solutions Inc. (Dieppe, N.-B.) et ne sont jamais vendus ni partagés.'
    }
  ];

  return (
    <div className="bg-[#F8F7F4] text-[#0B192C]">
      <SEO
        title={isFr ? 'Confidentialité & Résidence au Canada | Oakivo' : 'Canadian Data Residency & Privacy Protocol | Oakivo'}
        description={
          isFr
            ? 'Protocole de confidentialité Oakivo : hébergement exclusif à Montréal, zéro entraînement externe, LPRPDE et Loi 25 du Québec.'
            : 'Oakivo privacy protocol: exclusive AWS Montreal data residency, zero external AI training, AES-256 encryption, PIPEDA, and Law 25.'
        }
        canonical="/privacy"
      />

      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1] p-6 sm:p-10 lg:p-14">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
              {isFr ? 'PROTOCOLE DE CONFIDENTIALITÉ' : 'PRIVACY & DATA CUSTODY PROTOCOL'}
            </div>
            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
              {isFr ? 'Soumission & Souveraineté Canadienne' : 'Canadian Data Custody & Privacy'}
            </h1>
            <p className="mt-4 text-base text-[#475569] max-w-2xl leading-relaxed">
              {isFr
                ? 'Oakivo Solutions Inc. (Dieppe, Nouveau-Brunswick) applique les principes Zéro Confiance et une résidence stricte des données au Canada.'
                : 'Oakivo Solutions Inc. (Dieppe, New Brunswick) enforces Zero-Trust access control and strict Canadian hosting across every AI and security engagement.'}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#CBD5E1] bg-[#FFFFFF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1] divide-y divide-[#CBD5E1]">
            {sections.map((s) => (
              <div key={s.num} className="grid grid-cols-1 md:grid-cols-12 p-6 sm:p-10 gap-4 items-baseline">
                <div className="md:col-span-1 font-mono-tech text-sm font-bold text-[#1D4ED8]">{s.num}</div>
                <div className="md:col-span-4 text-xl font-bold">{isFr ? s.titleFr : s.titleEn}</div>
                <div className="md:col-span-7 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {isFr ? s.bodyFr : s.bodyEn}
                </div>
              </div>
            ))}
          </div>

          <div className="border-x border-t border-[#CBD5E1] bg-[#F8F7F4] p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-[#475569]">
              {isFr
                ? 'Questions sur votre évaluation EFVP / LPRPDE ? Écrivez à hello@oakivo.com.'
                : 'Questions about PIPEDA, Law 25, or data deletion? Email hello@oakivo.com directly.'}
            </div>
            <Link to="/roadmap" className="arch-btn-primary">
              <span>{isFr ? 'Demander votre feuille de route 48 h' : 'Request 48-Hr Roadmap'}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
