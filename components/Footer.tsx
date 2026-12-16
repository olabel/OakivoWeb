import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../utils/database';

const Footer: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('submitting');
    try {
      await db.subscribeToNewsletter(trimmed, 'architectural_footer', language);
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer className="bg-[#F8F7F4] border-t border-[#CBD5E1] text-[#0B192C]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Top Row: Identity, Navigation, Regional Footprint, Briefing Form */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-x border-[#CBD5E1]">
          {/* Col 1: Firm Anchor */}
          <div className="md:col-span-4 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[#CBD5E1] flex flex-col justify-between gap-6">
            <div>
              <div className="text-2xl font-extrabold tracking-[-0.04em] text-[#0B192C]">OAKIVO</div>
              <p className="mt-3 text-sm text-[#475569] leading-relaxed max-w-sm">
                {isFr
                  ? 'Firme d’ingénierie et de conseil technique aidant les entreprises du Canada atlantique à exploiter l’IA pour réduire leurs délais, augmenter leur rentabilité et protéger leurs données au Canada.'
                  : 'Technical AI engineering and data-security firm helping Atlantic Canadian businesses put AI to work inside existing tools to cut operating hours and grow bottom-line profit.'}
              </p>
            </div>
            <div className="font-mono-tech text-[11px] text-[#64748B] space-y-1">
              <div>{isFr ? 'DIEPPE, N.-B. · AU SERVICE DE NB, N.-É., Î.-P.-É. & T.-N.-L.' : 'DIEPPE, NB · SERVING NB, NS, PE & NL'}</div>
              <div>{isFr ? 'ARCHITECTURE HÉBERGÉE À MONTRÉAL · LPRPDE & LOI 25' : 'MONTREAL CLOUD ARCHITECTURE · PIPEDA & LAW 25 READY'}</div>
              <div>hello@oakivo.com</div>
            </div>
          </div>

          {/* Col 2: Core Pages */}
          <div className="md:col-span-2 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[#CBD5E1]">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B] mb-4">
              {isFr ? 'La Firme' : 'The Firm'}
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-[#0B192C]">
              <li><Link to="/solutions" className="hover:text-[#1D4ED8] transition-colors">{isFr ? 'Intégrations IA' : 'AI Solutions'}</Link></li>
              <li><Link to="/security" className="hover:text-[#1D4ED8] transition-colors">{isFr ? 'Sécurité & Audits' : 'Security'}</Link></li>
              <li><Link to="/grader" className="hover:text-[#1D4ED8] transition-colors">{isFr ? 'ROI & Évaluateur' : 'ROI & Grader'}</Link></li>
              <li><Link to="/atlantic-canada" className="hover:text-[#1D4ED8] transition-colors">{isFr ? 'Canada Atlantique' : 'Atlantic Canada'}</Link></li>
              <li><Link to="/roadmap" className="hover:text-[#1D4ED8] transition-colors font-semibold">{isFr ? 'Feuille de route 48 h' : '48-Hr Roadmap'}</Link></li>
            </ul>
          </div>

          {/* Col 3: Atlantic Hubs & Resources */}
          <div className="md:col-span-3 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[#CBD5E1]">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B] mb-4">
              {isFr ? 'Provinces & Dossiers' : 'Regions & Briefings'}
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#475569]">
              <li><Link to="/locations/moncton" className="hover:text-[#0B192C]">Moncton / Dieppe</Link></li>
              <li><Link to="/locations/halifax" className="hover:text-[#0B192C]">Halifax, NS</Link></li>
              <li><Link to="/locations/saint-john" className="hover:text-[#0B192C]">Saint John, NB</Link></li>
              <li><Link to="/locations/charlottetown" className="hover:text-[#0B192C]">Charlottetown, PE</Link></li>
              <li><Link to="/locations/fredericton" className="hover:text-[#0B192C]">Fredericton, NB</Link></li>
              <li><Link to="/locations/st-johns" className="hover:text-[#0B192C]">St. John’s, NL</Link></li>
              <li><Link to="/case-studies" className="hover:text-[#0B192C]">{isFr ? 'Études de cas' : 'Case Studies'}</Link></li>
              <li><Link to="/insights" className="hover:text-[#0B192C]">{isFr ? 'Perspectives' : 'Insights'}</Link></li>
            </ul>
          </div>

          {/* Col 4: Executive Briefing Signup */}
          <div className="md:col-span-3 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B] mb-3">
                {isFr ? 'Bulletin Exécutif' : 'Executive Briefing'}
              </div>
              <p className="text-xs text-[#475569] leading-relaxed mb-4">
                {isFr
                  ? 'Notes mensuelles sur l’IA opérationnelle et les obligations canadiennes de sécurité.'
                  : 'Monthly Atlantic Canadian field notes on business AI rollouts and privacy governance.'}
              </p>

              {status === 'done' ? (
                <div className="p-3 border border-[#0F766E] bg-[#FFFFFF] text-xs text-[#0F766E] font-medium flex items-center gap-2">
                  <Check size={14} />
                  <span>{isFr ? 'Inscription confirmée.' : 'Subscribed to executive briefings.'}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="flex border border-[#CBD5E1] bg-[#FFFFFF]">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') setStatus('idle');
                      }}
                      placeholder={isFr ? 'courriel@entreprise.ca' : 'name@company.ca'}
                      aria-label={isFr ? 'Adresse courriel professionnelle' : 'Work email address'}
                      className="flex-1 min-w-0 px-3 py-2.5 text-xs bg-transparent text-[#0B192C] placeholder-[#64748B] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      aria-label={isFr ? 'S’abonner' : 'Subscribe'}
                      className="px-3.5 bg-[#0B192C] text-[#F8F7F4] hover:bg-[#1D4ED8] transition-colors cursor-pointer flex items-center justify-center shrink-0"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                  {status === 'error' && (
                    <p className="text-[11px] text-rose-700 font-medium">
                      {isFr ? 'Veuillez entrer une adresse courriel valide.' : 'Please enter a valid work email address.'}
                    </p>
                  )}
                </form>
              )}
            </div>

            <div className="pt-6 mt-6 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] font-mono-tech text-[#64748B]">
              <Link to="/privacy" className="hover:text-[#0B192C]">{isFr ? 'Confidentialité' : 'Privacy'}</Link>
              <Link to="/client-portal" className="hover:text-[#0B192C]">{isFr ? 'Portail Client' : 'Client Portal'}</Link>
              <Link to="/admin-portal" className="hover:text-[#0B192C]">Admin</Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="py-4 border-x border-t border-[#CBD5E1] px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono-tech text-[#64748B]">
          <span>© {new Date().getFullYear()} OAKIVO SOLUTIONS INC. · {isFr ? 'TOUS DROITS RÉSERVÉS' : 'ALL RIGHTS RESERVED'}</span>
          <span>MONCTON · HALIFAX · FREDERICTON · SAINT JOHN · CHARLOTTETOWN · ST. JOHN&apos;S</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
