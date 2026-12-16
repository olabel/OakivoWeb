import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage } = useLanguage();
  const isFr = language === 'fr';

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    {
      path: '/solutions',
      label: isFr ? 'Solutions IA' : 'Solutions',
      matchPaths: ['/solutions', '/services', '/verticals', '/case-studies']
    },
    {
      path: '/security',
      label: isFr ? 'Sécurité' : 'Security',
      matchPaths: ['/security', '/compliance-matrix', '/methodology', '/privacy']
    },
    {
      path: '/grader',
      label: isFr ? 'ROI & Évaluateur' : 'ROI & Grader',
      matchPaths: ['/grader', '/compliance-grader', '/risk-calculator']
    },
    {
      path: '/atlantic-canada',
      label: isFr ? 'Canada Atlantique' : 'Atlantic Canada',
      matchPaths: ['/atlantic-canada', '/locations', '/about', '/contact']
    }
  ];

  const isLinkActive = (item: (typeof navLinks)[number]) =>
    item.matchPaths.some((prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F8F7F4]/95 backdrop-blur-md border-b border-[#CBD5E1]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="h-[68px] flex items-center justify-between gap-4">
          {/* Zone 1: Single Clean Geometric Wordmark */}
          <Link
            to="/"
            className="text-[#0B192C] font-extrabold text-[22px] tracking-[-0.04em] leading-none shrink-0 hover:opacity-80 transition-opacity"
            aria-label="Oakivo Solutions Home"
          >
            OAKIVO
          </Link>

          {/* Zone 2: Center 4 Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((item) => {
              const active = isLinkActive(item);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-[14px] font-medium whitespace-nowrap transition-colors py-1 border-b ${
                    active
                      ? 'text-[#0B192C] border-[#0B192C] font-semibold'
                      : 'text-[#475569] border-transparent hover:text-[#0B192C]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Single Primary CTA */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <div className="flex items-center text-[13px] font-mono-tech" role="group" aria-label="Language selection">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 cursor-pointer transition-colors ${
                  language === 'en' ? 'text-[#0B192C] font-bold' : 'text-[#64748B] hover:text-[#0B192C]'
                }`}
              >
                EN
              </button>
              <span className="text-[#CBD5E1] px-0.5">/</span>
              <button
                type="button"
                onClick={() => setLanguage('fr')}
                className={`px-1.5 py-0.5 cursor-pointer transition-colors ${
                  language === 'fr' ? 'text-[#0B192C] font-bold' : 'text-[#64748B] hover:text-[#0B192C]'
                }`}
              >
                FR
              </button>
            </div>

            <Link
              to="/roadmap"
              className="arch-btn-primary !py-2.5 !px-4 !text-[13px]"
            >
              <span>{isFr ? 'Feuille de route 48 h' : 'Request 48-Hr Roadmap'}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setLanguage(isFr ? 'en' : 'fr')}
              className="text-xs font-mono-tech font-semibold text-[#0B192C] border border-[#CBD5E1] px-2.5 py-1.5 bg-[#FFFFFF]"
            >
              {isFr ? 'EN' : 'FR'}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 text-[#0B192C] border border-[#CBD5E1] bg-[#FFFFFF]"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Architectural Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#F8F7F4] border-t border-[#CBD5E1]">
          <nav className="max-w-[1380px] mx-auto px-4 py-4 flex flex-col divide-y divide-[#CBD5E1]">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`py-3.5 text-base font-medium flex items-center justify-between ${
                  isLinkActive(item) ? 'text-[#0B192C] font-bold' : 'text-[#475569]'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={15} className="text-[#64748B]" />
              </Link>
            ))}
            <div className="pt-4 pb-2">
              <Link
                to="/roadmap"
                onClick={() => setIsOpen(false)}
                className="arch-btn-primary w-full justify-center"
              >
                {isFr ? 'Demander votre feuille de route 48 h' : 'Request Your 48-Hr Roadmap'}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
