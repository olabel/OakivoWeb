import React, { useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { Play, Shield, Terminal, Key, Activity, X } from 'lucide-react';
import { useLanguage, translations } from '../context/LanguageContext';
import OptimizedImage from './OptimizedImage';

const videos = [
  {
    id: 'cspm',
    thumbnail: '/images/insights/soc2-compliance-automation.jpg',
    icon: <Shield size={20} />,
  },
  {
    id: 'devsecops',
    thumbnail: '/images/insights/ai-in-devsecops.jpg',
    icon: <Terminal size={20} />,
  },
  {
    id: 'iam',
    thumbnail: '/images/insights/zero-trust-architecture-2026.jpg',
    icon: <Key size={20} />,
  },
  {
    id: 'sre',
    thumbnail: '/images/insights/cnapp-ebpf-runtime-security.jpg',
    icon: <Activity size={20} />,
  }
];

const SolutionsInAction: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const solData = translations[language].solutions_in_action;

  const localizedVideos = videos.map((vid, i) => ({
    ...vid,
    title: solData.videos[i].title,
    description: solData.videos[i].description
  }));

  return (
    <MotionConfig reducedMotion="user">
      <section id="solutions-in-action" className="py-24 px-6 bg-[#000000] border-t border-[#1e2d27]/70 relative">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-xs font-mono font-semibold tracking-widest text-[#23c694] uppercase mb-4">
              <span>{isFr ? 'ÉPROUVÉ EN PRODUCTION' : 'PROVEN IN PRODUCTION'}</span>
              <span className="text-[#36423d]" aria-hidden="true">·</span>
              <span>{solData.badge}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-light text-white mb-5 tracking-tight">
              {solData.title}
            </h2>
            <p className="text-[#a8b0ad] font-light max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              {solData.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {localizedVideos.map((vid, idx) => (
              <motion.button
                key={vid.id}
                type="button"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="group text-left cursor-pointer rounded-2xl bg-[#070a09] border border-[#1e2d27] p-3.5 hover:border-[#23c694]/50 transition-colors duration-300 flex flex-col justify-between"
                onClick={() => setActiveVideo(vid.id)}
              >
                <div>
                  <div className="relative rounded-xl overflow-hidden mb-4 border border-[#1e2d27] aspect-video shadow-md bg-[#030504]">
                    <OptimizedImage
                      src={vid.thumbnail}
                      alt={
                        isFr
                          ? `${vid.title} — Démonstration technique Oakivo`
                          : `${vid.title} - Oakivo DevSecOps Demonstration`
                      }
                      className="w-full h-full transform group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-95 object-cover"
                    />
                    <div className="absolute inset-0 bg-[#000000]/45 group-hover:bg-[#000000]/25 transition-colors" />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#070a09]/90 border border-[#23c694]/40 flex items-center justify-center group-hover:bg-[#23c694] text-[#dce3e0] group-hover:text-[#000000] transition-colors duration-200 shadow-xl">
                        <Play className="ml-0.5" size={20} fill="currentColor" />
                      </div>
                    </div>

                    <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#000000]/80 border border-[#1e2d27] text-[10px] font-mono text-[#23c694]">
                      {isFr ? 'SIMULATION' : 'SIMULATION'}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-2 px-1">
                    <div className="text-[#23c694] shrink-0">{vid.icon}</div>
                    <h3 className="text-base font-display font-medium text-white group-hover:text-[#23c694] transition-colors leading-snug">
                      {vid.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#a8b0ad] font-light leading-relaxed line-clamp-2 px-1 mb-2">
                    {vid.description}
                  </p>
                </div>

                <div className="px-1 pt-2 border-t border-[#1e2d27]/70 flex items-center justify-between text-[11px] font-mono text-[#7c8581] group-hover:text-[#23c694] transition-colors">
                  <span>{isFr ? 'Lancer le terminal' : 'Launch Simulation'}</span>
                  <span aria-hidden="true">→</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Simulation Modal */}
        <AnimatePresence>
          {activeVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#000000]/90 backdrop-blur-xl"
              onClick={() => setActiveVideo(null)}
            >
              <motion.div
                initial={{ scale: 0.96, y: 16 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 16 }}
                className="relative w-full max-w-5xl bg-[#070a09] border border-[#1e2d27] rounded-3xl overflow-hidden shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label={isFr ? 'Fermer la simulation' : 'Close simulation'}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#000000]/70 hover:bg-[#23c694] rounded-full flex items-center justify-center text-white hover:text-black transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>

                <div className="aspect-video bg-[#030504] relative flex items-center justify-center">
                  <div className="absolute inset-0 flex flex-col font-mono">
                    <div className="h-10 bg-[#070a09] border-b border-[#1e2d27] flex items-center px-4 gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1e2d27]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1e2d27]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1e2d27]" />
                      </div>
                      <div className="ml-4 text-xs text-[#7c8581] flex items-center gap-2">
                        <Terminal size={12} />
                        <span>oakivo-security-pipeline</span>
                      </div>
                    </div>

                    <div className="flex-1 p-6 overflow-y-auto relative bg-[#030504]">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="text-xs md:text-sm space-y-3"
                      >
                        <div className="text-[#7c8581]">root@oakivo-sec:~# ./analyze_posture.sh --target prod-cluster</div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-[#85e1bf]">
                          {isFr
                            ? '[INFO] Analyse de configuration et inspection réseau en cours...'
                            : '[INFO] Initiating deep packet inspection and configuration audit...'}
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="flex items-center gap-2 text-[#23c694]">
                          <Shield size={14} />
                          <span>
                            {isFr
                              ? 'Vérifié : politiques d’accès IAM intactes.'
                              : 'Verified: Identity Access Management policies intact.'}
                          </span>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="flex items-center gap-2 text-[#23c694]">
                          <Key size={14} />
                          <span>
                            {isFr
                              ? "Vérifié : aucun mouvement latéral dans 'payment-processing'."
                              : "Verified: No lateral movement detected in 'payment-processing'."}
                          </span>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }} className="flex items-center gap-2 text-amber-400 mt-4">
                          <Activity size={14} />
                          <span>
                            {isFr
                              ? "[ALERTE] Trafic sortant inhabituel sur le compartiment S3 'assets-public'."
                              : "[WARNING] Anomalous outbound traffic detected in S3 bucket 'assets-public'."}
                          </span>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.0 }} className="text-rose-400 font-semibold">
                          {isFr
                            ? '[CRITIQUE] Règle ACL autorisant l’accès public en écriture détectée.'
                            : '[CRITICAL] Misconfigured ACL allowing public read/write access.'}
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.8 }} className="text-[#85e1bf] mt-4">
                          {isFr
                            ? '[ACTION] Application du correctif Terraform Zéro Confiance...'
                            : '[ACTION] Applying Zero-Trust Terraform remediation...'}
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.5 }} className="text-[#dce3e0]">
                          terraform apply ./remediation/s3-acl-lockdown.tfplan
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5.2 }} className="text-[#23c694] font-semibold mt-4 flex items-center gap-2">
                          <Shield size={16} />
                          <span>
                            {isFr
                              ? '[SUCCÈS] Accès verrouillé. Conformité restaurée.'
                              : '[SUCCESS] Access locked down. Compliance verified.'}
                          </span>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-[#070a09] flex items-center justify-between border-t border-[#1e2d27]">
                  <div>
                    <h4 className="text-white font-medium font-display text-lg">
                      {localizedVideos.find(v => v.id === activeVideo)?.title} · {solData.demo}
                    </h4>
                    <p className="text-[#a8b0ad] text-xs font-mono">Oakivo Solutions Inc.</p>
                  </div>
                  <div className="text-xs font-mono text-[#23c694]">
                    {isFr ? 'ca-central-1' : 'ca-central-1'}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
};

export default SolutionsInAction;
