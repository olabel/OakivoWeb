import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';

export const NotFound: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  return (
    <>
      <SEO
        title="404 - Page Not Found | Oakivo Solutions"
        description="The requested page could not be found."
        canonical="/404"
        noindex
      />
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-[#F8F7F4] text-[#0B192C] py-24 border-b border-[#CBD5E1]">
        <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#1D4ED8] mb-3">
          404 · {isFr ? 'PAGE INTROUVABLE' : 'ROUTE NOT FOUND'}
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0B192C] mb-4">
          {isFr ? 'Cette adresse n’existe plus.' : 'This page could not be found.'}
        </h1>
        <p className="text-[#475569] max-w-md mx-auto text-sm leading-relaxed mb-8">
          {isFr
            ? 'Explorez nos solutions IA et sécurité pour le Canada atlantique ou demandez votre feuille de route sur 48 heures.'
            : 'Explore our Atlantic Canada AI and security solutions or request your tailored 48-hour transformation roadmap.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="arch-btn-primary">
            <HomeIcon size={14} />
            <span>{isFr ? 'Retour à l’accueil' : 'Return to Home'}</span>
          </Link>
          <Link to="/roadmap" className="arch-link-secondary">
            <span>{isFr ? 'Feuille de route 48 h' : 'Request 48-Hr Roadmap'}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
