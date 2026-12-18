import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ATLANTIC_HUBS } from '../content/atlanticPlaybook';
import SEO from '../components/SEO';

const AtlanticCanada: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const [selectedSlug, setSelectedSlug] = useState<string>(ATLANTIC_HUBS[0].slug);

  const activeHub = ATLANTIC_HUBS.find((h) => h.slug === selectedSlug) || ATLANTIC_HUBS[0];

  return (
    <div className="bg-[#F8F7F4] text-[#0B192C]">
      <SEO
        title={
          isFr
            ? 'Firme IA Atlantique : Moncton, Halifax & N.-B. | Oakivo'
            : 'Atlantic Canada AI Firm: Moncton & Halifax | Oakivo'
        }
        description={
          isFr
            ? 'Firme d’ingénierie IA et sécurité à Dieppe desservant Moncton, Halifax, Saint John, Fredericton, Charlottetown et St. John’s en français/anglais.'
            : "Dieppe AI engineering & security firm serving Moncton, Halifax, Saint John, Fredericton, Charlottetown & St. John's in bilingual EN/FR."
        }
        keywords="AI company Moncton Dieppe, AI consulting Halifax Nova Scotia, New Brunswick AI security, Atlantic Canada business AI firm"
        canonical="/atlantic-canada"
        localBusinessCity={activeHub.slug}
      />

      {/* Top Statement */}
      <section className="border-b border-[#CBD5E1]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="border-x border-[#CBD5E1] p-6 sm:p-10 lg:p-14">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
              {isFr
                ? 'NOUVEAU-BRUNSWICK · NOUVELLE-ÉCOSSE · Î.-P.-É. · T.-N.-L.'
                : 'NEW BRUNSWICK · NOVA SCOTIA · PEI · NEWFOUNDLAND'}
            </div>
            <h1 className="mt-4 text-[clamp(2.1rem,3.9vw,3.5rem)] font-bold tracking-[-0.03em] leading-[1.06] max-w-4xl">
              {isFr ? (
                <>
                  Siège social à Dieppe.{' '}
                  <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">
                    Conçu pour les marges et audits de l’Atlantique.
                  </span>
                </>
              ) : (
                <>
                  Headquartered in New Brunswick.{' '}
                  <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">
                    Built for Atlantic margins and compliance.
                  </span>
                </>
              )}
            </h1>
            <p className="mt-5 text-base text-[#475569] leading-relaxed max-w-2xl">
              {isFr
                ? 'Oakivo est une firme de génie IA et de sécurité — pas un logiciel générique. Nos ingénieurs principaux accompagnent les dirigeants de Moncton, Halifax, Saint John, Fredericton, Charlottetown et St. John’s pour réduire les délais et protéger les marges en français et anglais.'
                : 'Oakivo is a technical AI and security firm—not off-the-shelf software. Operators across Moncton, Halifax, Saint John, Fredericton, Charlottetown, and St. John’s partner directly with our senior engineers to put AI inside existing tools, cut hours, and protect margins.'}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Atlantic Regional Table + Active Hub Spec */}
      <section className="border-b border-[#CBD5E1] bg-[#FFFFFF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#CBD5E1]">
            {/* Left Hub Selector */}
            <div className="lg:col-span-6 divide-y divide-[#CBD5E1] border-b lg:border-b-0 lg:border-r border-[#CBD5E1]">
              {ATLANTIC_HUBS.map((hub) => {
                const isSelected = hub.slug === selectedSlug;
                return (
                  <button
                    key={hub.slug}
                    type="button"
                    onClick={() => setSelectedSlug(hub.slug)}
                    className={`w-full text-left p-6 transition-colors cursor-pointer grid grid-cols-12 gap-3 items-center ${
                      isSelected ? 'bg-[#0B192C] text-[#F8F7F4]' : 'bg-[#FFFFFF] text-[#0B192C] hover:bg-[#F8F7F4]'
                    }`}
                  >
                    <div className="col-span-5">
                      <div className="text-base font-bold">{hub.city}</div>
                      <div className={`text-xs ${isSelected ? 'text-[#CBD5E1]' : 'text-[#64748B]'}`}>
                        {isFr ? hub.provinceFr : hub.provinceEn}
                      </div>
                    </div>
                    <div className={`col-span-5 text-xs truncate ${isSelected ? 'text-[#93C5FD]' : 'text-[#475569]'}`}>
                      {isFr ? hub.sectorsFr : hub.sectorsEn}
                    </div>
                    <div className="col-span-2 font-mono-tech text-xs text-right">
                      {hub.timezone}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Active City Briefing + Direct Action */}
            <div className="lg:col-span-6 p-6 sm:p-10 bg-[#F8F7F4] flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#CBD5E1] pb-4">
                  <div className="flex items-center gap-2 font-mono-tech text-xs font-bold text-[#1D4ED8]">
                    <MapPin size={14} />
                    <span>{activeHub.city.toUpperCase()} · {activeHub.provinceCode}</span>
                  </div>
                  <span className="font-mono-tech text-xs text-[#64748B]">
                    {activeHub.timezone} · {isFr ? activeHub.provinceFr : activeHub.provinceEn}
                  </span>
                </div>

                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#64748B]">
                    {isFr ? 'SECTEURS ACCOMPAGNÉS' : 'REGIONAL INDUSTRIES SERVED'}
                  </div>
                  <h2 className="mt-2 text-2xl font-bold text-[#0B192C]">
                    {isFr ? activeHub.sectorsFr : activeHub.sectorsEn}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {isFr ? activeHub.focusFr : activeHub.focusEn}
                </p>

                <div className="pt-2">
                  <Link
                    to={`/locations/${activeHub.slug === 'st-johns' ? 'newfoundland-labrador' : activeHub.slug}`}
                    className="arch-link-secondary"
                  >
                    <span>
                      {isFr ? `Voir les spécifications à ${activeHub.city}` : `Examine ${activeHub.city} deployment profile`}
                    </span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="p-6 bg-[#0B192C] text-[#F8F7F4] space-y-4">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#93C5FD]">
                  {isFr ? 'ENGAGEMENT SOUS 48 HEURES' : '48-HOUR OPERATING BRIEF'}
                </div>
                <p className="text-sm text-[#E2E8F0]">
                  {isFr
                    ? `Recevez votre analyse chiffrée en $ CAD et plan de protection pour votre site de ${activeHub.city} en 48 heures.`
                    : `Receive a fixed-scope CAD business case and Montreal data-custody plan for your ${activeHub.city} operation in 48 hours.`}
                </p>
                <Link to="/roadmap" className="arch-btn-light">
                  <span>{isFr ? 'Demander ma feuille de route 48 h' : 'Request 48-Hr Roadmap'}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AtlanticCanada;
