import React, { useEffect } from 'react';
import { TrendingUp, ArrowRight, Sparkles } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import DownloadBrochureButton from '../components/DownloadBrochureButton';
import CaseStudyBeforeAfter from '../components/CaseStudyBeforeAfter';
import { caseStudiesData, caseStudiesDataFr, CaseStudyItem } from '../content/caseStudies';
import NovaCard from '../components/NovaCard';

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
      <section className="relative pt-14 pb-20 md:pt-24 md:pb-28 border-b border-[#1e2d27] bg-[#000000] overflow-hidden">
        <div className="absolute top-0 right-0 w-[520px] h-[360px] bg-[#23c694]/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
          <div className="max-w-4xl space-y-6">
            <span className="nova-eyebrow inline-flex items-center gap-2 text-[#23c694]">
              <TrendingUp size={13} className="text-[#23c694]" />
              {isFr ? 'Schémas d’Architecture & Benchmarks Vérifiés' : 'Architecture Blueprints & Verified Benchmarks'}
            </span>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-[#f7faf9] leading-[1.06]">
              {isFr ? 'Gains Concrets & Chiffrés pour les ' : 'Measurable Operational Wins for '}{' '}
              <span className="text-[#23c694] font-semibold">
                {isFr ? 'Entreprises Canadiennes' : 'Canadian Enterprises'}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#a8b0ad] font-normal leading-relaxed max-w-3xl">
              {isFr
                ? 'Des déploiements mesurables sans promesses exagérées. Explorez nos architectures techniques et comparez l’avant et l’après sur vos flux de facturation, d’ERP et de cybersécurité souveraine.'
                : 'Measured production outcomes with zero inflated claims. Explore our technical architectures and inspect the before-and-after impact across workflow automation, modern ERP, and sovereign cloud security.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button 
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-lead-drawer'))}
                className="kpmg-primary-btn px-7 py-4 text-xs flex items-center gap-2 group"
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
      <section className="py-16 md:py-24 relative border-b border-[#1e2d27] bg-[#000000]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="space-y-14">
            {activeStudies.map((study, idx) => (
              <NovaCard
                key={study.id}
                id={study.id}
                className="p-6 md:p-10 relative overflow-hidden scroll-mt-28"
                hoverLift={-2}
              >
                <div className="space-y-8">
                  
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1e2d27]">
                    <div>
                      <span className="text-xs font-mono text-[#23c694] uppercase tracking-wider block">
                        {isFr ? `Étude de Cas 0${idx + 1}` : `Case Study 0${idx + 1}`} • {study.location}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#f7faf9] mt-1">
                        {study.client}: {study.title}
                      </h2>
                    </div>

                    <Link
                      to={`/insights?category=${
                        study.id === 'atlantic-health-informatics' ? 'healthcare' : 
                        study.id === 'fundy-digital-capital' ? 'security' : 'erp'
                      }`}
                      className="nova-outline-btn px-4 py-2 text-xs font-mono group"
                    >
                      <Sparkles size={13} className="text-[#23c694]" />
                      <span>{isFr ? 'Rapports Techniques Associés' : 'Related Sector Intelligence'}</span>
                      <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                  {/* Quantitative Metric Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {study.results.map((res, rIdx) => (
                      <div key={rIdx} className="p-4 rounded-xl bg-[#040706] border border-[#1e2d27] text-center">
                        <span className="text-2xl md:text-3xl font-extrabold font-mono text-[#f7faf9] block">
                          {res.metric}
                        </span>
                        <span className="text-xs font-mono text-[#23c694] mt-1 block">
                          {res.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Before / After Comparison */}
                  <CaseStudyBeforeAfter studyId={study.id} isFr={isFr} />

                  {/* Challenge & Solution Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 p-5 rounded-xl bg-[#040706] border border-[#1e2d27]">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                        {isFr ? 'Défi Opérationnel' : 'Operational Challenge'}
                      </h3>
                      <p className="text-xs md:text-sm text-[#a8b0ad] leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="space-y-2 p-5 rounded-xl bg-[#040706] border border-[#1e2d27]">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#23c694]">
                        {isFr ? 'Architecture Déployée Clé en Main' : 'Turnkey Applied Solution'}
                      </h3>
                      <p className="text-xs md:text-sm text-[#a8b0ad] leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <div className="p-6 rounded-xl bg-[#0f5e4a]/15 border border-[#23c694]/30 space-y-3">
                    <p className="text-sm md:text-base text-[#f7faf9] italic font-normal leading-relaxed">
                      "{study.testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#7c8581]">
                      <span className="text-[#f7faf9] font-bold">{study.testimonial.author}</span>
                      <span>—</span>
                      <span className="text-[#23c694]">{study.testimonial.role}, {study.client}</span>
                    </div>
                  </div>

                </div>
              </NovaCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 md:py-24 relative bg-[#000000]">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <NovaCard className="p-8 md:p-14 text-center space-y-6 relative overflow-hidden" hoverLift={-2}>
            <div className="max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#f7faf9]">
                {isFr ? 'Prêt à Libérer les Heures de Votre Équipe ?' : 'Ready to Reclaim Your Staff Hours?'}
              </h2>
              <p className="text-sm md:text-base text-[#a8b0ad] max-w-2xl mx-auto">
                {isFr
                  ? 'Réservez dès aujourd’hui une session d’audit de facturation et de processus de 15 minutes avec notre équipe du Canada atlantique.'
                  : 'Book a complimentary 15-minute workflow and invoice audit with our Atlantic Canada engineering team today.'}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-lead-drawer'))}
                className="w-full sm:w-auto kpmg-primary-btn px-8 py-4 text-xs flex items-center justify-center gap-2 group"
              >
                <span>{isFr ? 'Réserver Votre Audit de 15 Minutes' : 'Book Your Free 15-Minute Workflow Audit'}</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              <DownloadBrochureButton size="lg" variant="outline" />
            </div>
          </NovaCard>
        </div>
      </section>
    </>
  );
};

export default CaseStudies;
