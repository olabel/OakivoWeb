import React, { useEffect } from 'react';
import { 
  TrendingUp, ArrowRight, Sparkles
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import DownloadBrochureButton from '../components/DownloadBrochureButton';
import { caseStudiesData, caseStudiesDataFr, CaseStudyItem } from '../content/caseStudies';

export { caseStudiesData, caseStudiesDataFr, type CaseStudyItem };

const CaseStudies: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const { id } = useParams<{ id?: string }>();
  const activeStudies = isFr ? caseStudiesDataFr : caseStudiesData;
  const focusedStudy = id ? activeStudies.find((s) => s.id === id) : undefined;

  useEffect(() => {
    if (id) {
      const targetEl = document.getElementById(id);
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [id]);

  const caseStudiesSchema = focusedStudy
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: `${focusedStudy.client}: ${focusedStudy.title}`,
        description: `${focusedStudy.challenge} ${focusedStudy.solution}`,
        datePublished: focusedStudy.date,
        dateModified: focusedStudy.date,
        image: `https://www.oakivo.com${focusedStudy.coverImage || '/og-image.png'}`,
        mainEntityOfPage: `https://www.oakivo.com/case-studies/${focusedStudy.id}`,
        author: {
          '@type': 'Organization',
          name: 'Oakivo Solutions Inc.',
          url: 'https://www.oakivo.com'
        },
        publisher: {
          '@type': 'Organization',
          name: 'Oakivo Solutions Inc.',
          logo: { '@type': 'ImageObject', url: 'https://www.oakivo.com/logo.png' }
        }
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: isFr ? 'Études de Cas Oakivo Solutions' : 'Oakivo Solutions Enterprise Case Studies',
        url: 'https://www.oakivo.com/case-studies',
        numberOfItems: activeStudies.length,
        itemListElement: activeStudies.map((study, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `https://www.oakivo.com/case-studies/${study.id}`,
          name: `${study.client}: ${study.title}`
        }))
      };

  const seoTitle = focusedStudy
    ? `${focusedStudy.client}: ${focusedStudy.title.slice(0, 42)} | Oakivo`
    : isFr
      ? 'Études de Cas & Architectures PME | Oakivo'
      : 'Enterprise Automation & Security Case Studies | Oakivo';

  const seoDescription = focusedStudy
    ? `${focusedStudy.challenge.slice(0, 155)}`
    : isFr
      ? 'Déploiements concrets pour PME canadiennes : automatisation des flux, ERP, expériences numériques, Loi 25 et cybersécurité souveraine.'
      : 'Verified Canadian deployments: SOC 2 automation, Law 25 healthcare telemetry, QuickBooks ERP inventory sync, and fleet dispatch workflows.';

  return (
    <>
      <SEO 
        title={seoTitle}
        description={seoDescription}
        canonical={focusedStudy ? `/case-studies/${focusedStudy.id}` : '/case-studies'}
        type={focusedStudy ? 'article' : 'website'}
        image={focusedStudy?.coverImage || '/og-image.png'}
        keywords={focusedStudy?.keywords || 'enterprise automation case studies Canada, SOC 2 Type II automation, Law 25 compliance healthcare, ERP QuickBooks workflow automation'}
        schema={caseStudiesSchema}
      />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-white/[0.08] overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0f5e4a]/25 border border-[#23c694]/35 backdrop-blur-md">
              <TrendingUp size={13} className="text-[#23c694]" />
              <span className="text-[11px] font-mono font-medium text-[#dce3e0]">
                {isFr ? 'Schémas d’Architecture & Benchmarks Réalistes' : 'Architecture Blueprints & Grounded Benchmarks'}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-100 leading-[1.06]">
              {isFr ? 'Gains Concrets & Chiffrés pour les ' : 'Measurable Operational Wins for '}{' '}
              <span className="text-[#23c694] font-semibold">
                {isFr ? 'PME Canadiennes' : 'Canadian Small Businesses'}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#8A8F98] font-normal leading-relaxed max-w-3xl">
              {isFr
                ? 'Pas de battage publicitaire ni de fausses promesses. Découvrez nos schémas techniques rigoureux pour accroître vos ventes, réduire vos coûts administratifs et verrouiller votre cybersécurité au Canada.'
                : 'No vanity hype or inflated promises. Explore our verified technical architectures designed to accelerate sales, slash 10+ hours of weekly admin toil, and lock down Canadian cybersecurity.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-lead-drawer'))}
                className="px-7 py-4 rounded-full bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wide transition-all shadow-[0_0_25px_rgba(255,255,255,0.25)] flex items-center gap-2 group cursor-pointer"
              >
                <span>{isFr ? 'Planifier une Découverte (30 min)' : 'Schedule 30-Min Discovery'}</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              <DownloadBrochureButton size="lg" variant="outline" />
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Cards */}
      <section className="py-16 md:py-24 relative border-b border-white/[0.08]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="space-y-16">
            {activeStudies.map((study, idx) => (
              <div 
                key={study.id}
                id={study.id}
                className="bg-slate-900/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-10 border border-white/[0.08] relative overflow-hidden scroll-mt-28"
              >
                <div className="space-y-8">
                  
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                    <div>
                      <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">
                        {isFr ? `Étude de Cas 0${idx + 1}` : `Case Study 0${idx + 1}`} • {study.location}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-1">
                        {study.client}: {study.title}
                      </h2>
                    </div>

                    <Link
                      to={`/insights?category=${
                        study.id === 'atlantic-health-informatics' ? 'healthcare' : 
                        study.id === 'fundy-digital-capital' ? 'security' : 
                        study.id === 'maritime-equipment-supplier' ? 'erp' : 'erp'
                      }`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-medium transition-all group"
                    >
                      <Sparkles size={13} />
                      <span>{isFr ? 'Rapports Techniques Associés' : 'Related Sector Intelligence'}</span>
                      <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                  {/* Quantitative Metric Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {study.results.map((res, rIdx) => (
                      <div key={rIdx} className="p-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-center">
                        <span className="text-2xl md:text-3xl font-extrabold font-mono text-white block">
                          {res.metric}
                        </span>
                        <span className="text-xs font-mono text-cyan-400 mt-1 block">
                          {res.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Challenge & Solution Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2 p-5 rounded-xl bg-black/40 border border-white/[0.06]">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                        {isFr ? 'Défi Opérationnel' : 'Operational Challenge'}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="space-y-2 p-5 rounded-xl bg-black/40 border border-white/[0.06]">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                        {isFr ? 'Architecture Déployée Clé en Main' : 'Turnkey Applied Solution'}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <div className="p-6 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-3">
                    <p className="text-sm md:text-base text-gray-200 italic font-normal leading-relaxed">
                      "{study.testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                      <span className="text-white font-bold">{study.testimonial.author}</span>
                      <span> - </span>
                      <span className="text-cyan-400">{study.testimonial.role}, {study.client}</span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 md:py-24 relative">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-8 md:p-14 border border-white/[0.08] text-center space-y-6 relative overflow-hidden">
            <div className="max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">
                {isFr ? 'Prêt à Libérer les Heures de Votre Équipe ?' : 'Ready to Reclaim Your Staff Hours?'}
              </h2>
              <p className="text-sm md:text-base text-[#8A8F98] max-w-2xl mx-auto">
                {isFr
                  ? 'Réservez dès aujourd’hui une session d’audit de facturation et de processus de 15 minutes avec notre équipe du Canada atlantique.'
                  : 'Book a complimentary 15-minute workflow and invoice audit with our Atlantic Canada engineering team today.'}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('open-lead-drawer'))}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wide shadow-[0_0_25px_rgba(255,255,255,0.25)] flex items-center justify-center gap-2 group transition-all cursor-pointer"
              >
                <span>{isFr ? 'Réserver Votre Audit de 15 Minutes' : 'Book Your Free 15-Minute Workflow Audit'}</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              <DownloadBrochureButton size="lg" variant="outline" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CaseStudies;
