import React, { useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { Play, Shield, Terminal, Key, Activity, X } from 'lucide-react';
import { useLanguage, translations } from '../context/LanguageContext';

type SimId = 'cspm' | 'devsecops' | 'iam' | 'sre';

const SchematicPreview: React.FC<{ id: SimId }> = ({ id }) => {
  switch (id) {
    case 'cspm':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="180" fill="#030504" />
          <path d="M0 45 H320 M0 90 H320 M0 135 H320 M80 0 V180 M160 0 V180 M240 0 V180" stroke="#1e2d27" strokeWidth="0.7" opacity="0.55" />
          <path d="M56 90 L124 52 L196 52 L264 90 L196 128 L124 128 Z" fill="none" stroke="#23c694" strokeWidth="1.2" opacity="0.55" />
          <path d="M56 90 H264 M124 52 L196 128 M196 52 L124 128" stroke="#1e2d27" strokeWidth="1" />
          <rect x="42" y="76" width="28" height="28" rx="6" fill="#070a09" stroke="#23c694" strokeWidth="1.2" />
          <rect x="110" y="38" width="28" height="28" rx="6" fill="#070a09" stroke="#85e1bf" strokeWidth="1" />
          <rect x="182" y="38" width="28" height="28" rx="6" fill="#070a09" stroke="#d4a373" strokeWidth="1.2" />
          <rect x="250" y="76" width="28" height="28" rx="6" fill="#0f5e4a" stroke="#23c694" strokeWidth="1.4" />
          <circle cx="160" cy="90" r="14" fill="#070a09" stroke="#23c694" strokeWidth="1.4" />
          <circle cx="160" cy="90" r="4" fill="#23c694" />
          <text x="160" y="160" textAnchor="middle" fill="#7c8581" fontSize="9" fontFamily="monospace" letterSpacing="2">POLICY-AS-CODE DRIFT MATRIX</text>
        </svg>
      );
    case 'devsecops':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="180" fill="#030504" />
          <path d="M0 45 H320 M0 90 H320 M0 135 H320" stroke="#1e2d27" strokeWidth="0.6" opacity="0.5" />
          <path d="M40 90 H280" stroke="#23c694" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
          {[55, 125, 195, 265].map((cx, i) => (
            <g key={cx}>
              <rect x={cx - 22} y="64" width="44" height="52" rx="8" fill="#070a09" stroke={i === 3 ? '#23c694' : '#1e2d27'} strokeWidth="1.3" />
              <circle cx={cx} cy="82" r="5" fill={i === 2 ? '#d4a373' : '#23c694'} opacity="0.9" />
              <rect x={cx - 12} y="96" width="24" height="3" rx="1.5" fill="#1e2d27" />
              <rect x={cx - 12} y="103" width="16" height="3" rx="1.5" fill={i === 3 ? '#23c694' : '#36423d'} />
            </g>
          ))}
          <text x="160" y="156" textAnchor="middle" fill="#7c8581" fontSize="9" fontFamily="monospace" letterSpacing="2">COSIGN · SBOM · OPA GATE</text>
        </svg>
      );
    case 'iam':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="180" fill="#030504" />
          <circle cx="160" cy="86" r="62" fill="none" stroke="#1e2d27" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="160" cy="86" r="42" fill="none" stroke="#23c694" strokeWidth="1.2" opacity="0.5" />
          <circle cx="160" cy="86" r="22" fill="#0f5e4a" fillOpacity="0.3" stroke="#23c694" strokeWidth="1.5" />
          <line x1="60" y1="86" x2="138" y2="86" stroke="#23c694" strokeWidth="1.2" />
          <line x1="182" y1="86" x2="260" y2="86" stroke="#d4a373" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="60" cy="86" r="6" fill="#070a09" stroke="#23c694" strokeWidth="1.5" />
          <circle cx="260" cy="86" r="6" fill="#070a09" stroke="#d4a373" strokeWidth="1.5" />
          <circle cx="160" cy="86" r="5" fill="#85e1bf" />
          <text x="160" y="164" textAnchor="middle" fill="#7c8581" fontSize="9" fontFamily="monospace" letterSpacing="2">EPHEMERAL IAM · CA-CENTRAL-1</text>
        </svg>
      );
    case 'sre':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="180" fill="#030504" />
          <path d="M0 128 H320 M0 88 H320 M0 48 H320" stroke="#1e2d27" strokeWidth="0.6" opacity="0.5" />
          <path
            d="M20 116 C55 116, 68 62, 102 68 C134 74, 146 106, 178 52 C204 12, 224 96, 258 84 C276 78, 288 84, 300 84"
            fill="none"
            stroke="#23c694"
            strokeWidth="2"
          />
          <path
            d="M20 124 C64 124, 88 94, 124 98 C158 102, 188 122, 220 92 C248 68, 272 104, 300 100"
            fill="none"
            stroke="#d4a373"
            strokeWidth="1.2"
            opacity="0.7"
          />
          <circle cx="178" cy="52" r="4.5" fill="#23c694" />
          <circle cx="258" cy="84" r="3.5" fill="#85e1bf" />
          <text x="160" y="158" textAnchor="middle" fill="#7c8581" fontSize="9" fontFamily="monospace" letterSpacing="2">eBPF SYSCALL TELEMETRY</text>
        </svg>
      );
  }
};

const videos: { id: SimId; icon: React.ReactNode }[] = [
  { id: 'cspm', icon: <Shield size={20} /> },
  { id: 'devsecops', icon: <Terminal size={20} /> },
  { id: 'iam', icon: <Key size={20} /> },
  { id: 'sre', icon: <Activity size={20} /> }
];

const SolutionsInAction: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<SimId | null>(null);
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
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
                whileTap={{ scale: 0.992, transition: { duration: 0.12 } }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.18 }}
                className="group text-left cursor-pointer rounded-2xl bg-[#070a09] border border-[#1e2d27] p-3.5 hover:border-[#23c694]/50 hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.85)] transition-colors duration-200 flex flex-col justify-between"
                onClick={() => setActiveVideo(vid.id)}
              >
                <div>
                  <div className="relative rounded-xl overflow-hidden mb-4 border border-[#1e2d27] aspect-video shadow-md bg-[#030504]">
                    <div className="w-full h-full transition-transform duration-200 group-hover:scale-[1.02]">
                      <SchematicPreview id={vid.id} />
                    </div>
                    <div className="absolute inset-0 bg-[#000000]/25 group-hover:bg-[#000000]/10 transition-colors" />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-[#070a09]/90 border border-[#23c694]/40 flex items-center justify-center group-hover:bg-[#23c694] text-[#dce3e0] group-hover:text-[#000000] transition-colors duration-150 shadow-xl">
                        <Play className="ml-0.5" size={18} fill="currentColor" />
                      </div>
                    </div>

                    <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#000000]/85 border border-[#1e2d27] text-[10px] font-mono text-[#23c694]">
                      {isFr ? 'SCHÉMA' : 'SCHEMATIC'}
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
                initial={{ scale: 0.96, y: 12 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 12 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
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
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 }}
                        className="text-xs md:text-sm space-y-3"
                      >
                        <div className="text-[#7c8581]">root@oakivo-sec:~# ./analyze_posture.sh --target prod-cluster</div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-[#85e1bf]">
                          {isFr
                            ? '[INFO] Analyse de configuration et inspection réseau en cours...'
                            : '[INFO] Initiating deep packet inspection and configuration audit...'}
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="flex items-center gap-2 text-[#23c694]">
                          <Shield size={14} />
                          <span>
                            {isFr
                              ? 'Vérifié : politiques d’accès IAM intactes.'
                              : 'Verified: Identity Access Management policies intact.'}
                          </span>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="flex items-center gap-2 text-[#23c694]">
                          <Key size={14} />
                          <span>
                            {isFr
                              ? "Vérifié : aucun mouvement latéral dans 'payment-processing'."
                              : "Verified: No lateral movement detected in 'payment-processing'."}
                          </span>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }} className="flex items-center gap-2 text-amber-400 mt-4">
                          <Activity size={14} />
                          <span>
                            {isFr
                              ? "[ALERTE] Trafic sortant inhabituel sur le compartiment S3 'assets-public'."
                              : "[WARNING] Anomalous outbound traffic detected in S3 bucket 'assets-public'."}
                          </span>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }} className="text-rose-400 font-semibold">
                          {isFr
                            ? '[CRITIQUE] Règle ACL autorisant l’accès public en écriture détectée.'
                            : '[CRITICAL] Misconfigured ACL allowing public read/write access.'}
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.0 }} className="text-[#85e1bf] mt-4">
                          {isFr
                            ? '[ACTION] Application du correctif Terraform Zéro Confiance...'
                            : '[ACTION] Applying Zero-Trust Terraform remediation...'}
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6 }} className="text-[#dce3e0]">
                          terraform apply ./remediation/s3-acl-lockdown.tfplan
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.2 }} className="text-[#23c694] font-semibold mt-4 flex items-center gap-2">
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
                    ca-central-1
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
