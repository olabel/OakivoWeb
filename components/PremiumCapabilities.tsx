import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const PremiumCapabilities: React.FC = () => {
  const { t } = useLanguage();

  const capabilities = [
    {
      id: '01',
      title: t('caps.cspm_title'),
      description: t('caps.cspm_desc'),
      features: [t('caps.cspm_f1'), t('caps.cspm_f2'), t('caps.cspm_f3')]
    },
    {
      id: '02',
      title: t('caps.ci_title'),
      description: t('caps.ci_desc'),
      features: [t('caps.ci_f1'), t('caps.ci_f2'), t('caps.ci_f3')]
    },
    {
      id: '03',
      title: t('caps.iam_title'),
      description: t('caps.iam_desc'),
      features: [t('caps.iam_f1'), t('caps.iam_f2'), t('caps.iam_f3')]
    },
    {
      id: '04',
      title: t('caps.odoo_title'),
      description: t('caps.odoo_desc'),
      features: [t('caps.odoo_f1'), t('caps.odoo_f2'), t('caps.odoo_f3')]
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#040706] text-[#f7faf9] border-t border-[#1e2d27]" id="capabilities">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column - Sticky Header */}
          <div className="lg:col-span-4 relative">
            <div className="lg:sticky lg:top-32">
              <h2 className="nova-eyebrow text-[#23c694] mb-6">{t('caps.badge')}</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6 text-white">
                {t('caps.title')}
              </h3>
              <p className="text-lg text-[#a8b0ad] font-light leading-relaxed mb-8">
                {t('caps.subtitle')}
              </p>
              <a href="#methodology" className="inline-flex items-center gap-3 text-[#23c694] hover:text-[#85e1bf] transition-colors font-mono text-sm tracking-wide uppercase group">
                {t('caps.cta')} 
                <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column - Capability Rows */}
          <div className="lg:col-span-8 flex flex-col">
            {capabilities.map((cap, index) => (
              <div 
                key={cap.id} 
                className={`py-12 md:py-16 flex flex-col md:flex-row gap-8 md:gap-12 group transition-all duration-500 ${index === 0 ? 'pt-0 lg:pt-4' : 'border-t border-[#1e2d27]'}`}
              >
                {/* Minimalist Number */}
                <div className="shrink-0">
                  <span className="text-6xl md:text-7xl font-display font-light text-[#1e2d27] group-hover:text-[#23c694]/60 transition-colors duration-500 select-none">
                    {cap.id}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h4 className="text-2xl md:text-3xl font-display font-bold mb-6 text-white group-hover:text-[#23c694] transition-colors duration-300">
                    {cap.title}
                  </h4>
                  <p className="text-[#a8b0ad] text-lg leading-relaxed mb-8 font-light">
                    {cap.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                    {cap.features.map(feature => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 mt-2 rounded-full bg-[#1e2d27] group-hover:bg-[#23c694] shrink-0 transition-colors duration-300"></span>
                        <span className="text-[#dce3e0] text-sm font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default PremiumCapabilities;
