import React, { useState, useRef, useEffect } from 'react';
import { ShieldAlert, Server, Zap, AlertTriangle, Shield, Terminal } from 'lucide-react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const InteractivePlayground: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [attackActive, setAttackActive] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [nodes, setNodes] = useState([
    { id: 1, status: 'healthy', load: 45 },
    { id: 2, status: 'healthy', load: 38 },
    { id: 3, status: 'healthy', load: 52 },
  ]);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(id => window.clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach(id => window.clearTimeout(id));
    timersRef.current = [];
  };

  const triggerAttack = () => {
    if (attackActive) return;
    clearTimers();
    setAttackActive(true);
    setLogs(
      isFr
        ? ['[ALERTE] Pic de trafic inhabituel détecté depuis plusieurs IP', '[CRITIQUE] Signature DDoS détectée : flux UDP']
        : ['[WARN] Unusual traffic spike detected from multiple IPs', '[CRIT] DDoS signature match: UDP Flood']
    );

    setNodes([
      { id: 1, status: 'warning', load: 89 },
      { id: 2, status: 'warning', load: 95 },
      { id: 3, status: 'critical', load: 99 },
    ]);

    timersRef.current.push(
      window.setTimeout(() => {
        setLogs(prev => [
          ...prev,
          isFr ? '[INFO] Contrôleur Zéro Confiance déclenché' : '[INFO] Zero-Trust Enforcer triggered',
          isFr ? '[ACTION] Isolation du nœud 3' : '[ACTION] Isolating Node 3'
        ]);
        setNodes([
          { id: 1, status: 'warning', load: 75 },
          { id: 2, status: 'warning', load: 82 },
          { id: 3, status: 'isolated', load: 0 },
        ]);
      }, 1400),
      window.setTimeout(() => {
        setLogs(prev => [
          ...prev,
          isFr ? '[INFO] Démarrage du nœud de relève dans ca-central-1' : '[INFO] Spinning up overflow node in ca-central-1',
          isFr ? '[ACTION] Réacheminement du trafic légitime via pare-feu WAF' : '[ACTION] Rerouting clean traffic via WAF'
        ]);
        setNodes([
          { id: 1, status: 'healthy', load: 55 },
          { id: 2, status: 'healthy', load: 60 },
          { id: 3, status: 'isolated', load: 0 },
          { id: 4, status: 'healthy', load: 35 },
        ]);
      }, 2800),
      window.setTimeout(() => {
        setLogs(prev => [
          ...prev,
          isFr ? '[SUCCÈS] Incident contenu. Disponibilité maintenue à 99,99 %.' : '[SUCCESS] Incident contained. 99.99% availability maintained.'
        ]);
        setAttackActive(false);
      }, 4200)
    );
  };

  const resetPlayground = () => {
    clearTimers();
    setAttackActive(false);
    setLogs([]);
    setNodes([
      { id: 1, status: 'healthy', load: 45 },
      { id: 2, status: 'healthy', load: 38 },
      { id: 3, status: 'healthy', load: 52 },
    ]);
  };

  const getStatusLabel = (status: string) => {
    if (!isFr) return status;
    switch (status) {
      case 'healthy': return 'sain';
      case 'warning': return 'alerte';
      case 'critical': return 'critique';
      case 'isolated': return 'isolé';
      default: return status;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#070a09] border border-[#1e2d27] rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        {/* Controls & Logs */}
        <div className="p-6 md:w-5/12 bg-[#030504] border-b md:border-b-0 md:border-r border-[#1e2d27] flex flex-col">
          <h3 className="text-lg font-display font-medium text-white mb-2 flex items-center gap-2">
            <Terminal size={18} className="text-[#23c694]" />
            <span>{isFr ? 'Simulation en Direct' : 'Live Simulation'}</span>
          </h3>
          <p className="text-xs text-[#a8b0ad] mb-6 leading-relaxed">
            {isFr
              ? 'Déclenchez un incident simulé pour observer l’isolation d’un nœud et le basculement automatique du trafic.'
              : 'Trigger a simulated incident to observe automated node isolation and failover routing.'}
          </p>

          <div className="flex gap-3 mb-6">
            <button
              type="button"
              onClick={triggerAttack}
              disabled={attackActive}
              className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                attackActive
                  ? 'bg-[#0a120f] text-[#6c7571] border border-[#1e2d27] cursor-not-allowed'
                  : 'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 border border-rose-500/40'
              }`}
            >
              {attackActive ? <Zap size={14} /> : <ShieldAlert size={14} />}
              <span>
                {attackActive
                  ? (isFr ? 'Isolation en cours...' : 'Containing...')
                  : (isFr ? 'Simuler un Incident' : 'Simulate Incident')}
              </span>
            </button>

            <button
              type="button"
              onClick={resetPlayground}
              disabled={attackActive}
              className="px-4 py-2.5 rounded-xl bg-[#0a120f] hover:bg-[#12201b] border border-[#1e2d27] text-[#dce3e0] text-xs font-mono font-semibold transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {isFr ? 'Réinitialiser' : 'Reset'}
            </button>
          </div>

          <div className="flex-1 bg-[#000000] rounded-xl p-4 border border-[#1e2d27] font-mono text-[11px] overflow-y-auto h-48 md:h-auto space-y-2">
            {logs.length === 0 && (
              <div className="text-[#6c7571]">
                {isFr ? 'En attente du déclenchement de la simulation...' : 'Waiting for simulation trigger...'}
              </div>
            )}
            <AnimatePresence>
              {logs.map((log, i) => (
                <motion.div
                  key={`${i}-${log}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={
                    log.includes('[CRIT]') || log.includes('[CRITIQUE]') || log.includes('[WARN]') || log.includes('[ALERTE]')
                      ? 'text-rose-400'
                      : log.includes('[ACTION]')
                      ? 'text-amber-300'
                      : log.includes('[SUCCESS]') || log.includes('[SUCCÈS]')
                      ? 'text-[#23c694]'
                      : 'text-[#85e1bf]'
                  }
                >
                  {log}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Visualization */}
        <div className="p-6 md:p-10 md:w-7/12 flex flex-col justify-center bg-[#050807]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-xl mx-auto">
            <AnimatePresence>
              {nodes.map(node => (
                <motion.div
                  key={node.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className={`relative p-4 rounded-xl border flex flex-col items-center justify-center gap-3 transition-colors duration-300 ${
                    node.status === 'healthy' ? 'bg-[#0f5e4a]/15 border-[#23c694]/40' : ''
                  } ${node.status === 'warning' ? 'bg-amber-500/10 border-amber-500/40' : ''} ${
                    node.status === 'critical' ? 'bg-rose-500/20 border-rose-500/50' : ''
                  } ${node.status === 'isolated' ? 'bg-[#030504] border-[#1e2d27] opacity-55' : ''}`}
                >
                  {node.status === 'healthy' && <Server size={24} className="text-[#23c694]" />}
                  {node.status === 'warning' && <AlertTriangle size={24} className="text-amber-400" />}
                  {node.status === 'critical' && <ShieldAlert size={24} className="text-rose-400" />}
                  {node.status === 'isolated' && <Shield size={24} className="text-[#6c7571]" />}

                  <div className="text-center">
                    <div className="text-xs font-semibold text-white">
                      {isFr ? `Nœud ${node.id}` : `Node ${node.id}`}
                    </div>
                    <div className="text-[10px] font-mono text-[#a8b0ad] uppercase tracking-widest">
                      {getStatusLabel(node.status)}
                    </div>
                  </div>

                  <div className="absolute top-2 right-2 text-[10px] font-mono font-bold tabular-nums">
                    <span
                      className={
                        node.status === 'isolated'
                          ? 'text-[#6c7571]'
                          : node.load > 90
                          ? 'text-rose-400'
                          : 'text-[#23c694]'
                      }
                    >
                      {node.load}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

export default InteractivePlayground;
