import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavRoute } from '../types';
import SEO from '../components/SEO';
import { 
  ShieldCheck, 
  Activity, 
  Server, 
  Database, 
  Lock, 
  AlertTriangle,
  ArrowRight,
  LogOut,
  Zap,
  Terminal,
  CheckCircle2,
  RefreshCw,
  Cpu,
  GlobeLock,
  Box,
  Fingerprint,
  ShieldAlert,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar,
  ComposedChart, Line, Legend,
  ScatterChart, Scatter, ZAxis, Cell
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';

import InteractivePlayground from '../components/InteractivePlayground';

// --- Mock Data ---

const pipelineData = [
  { day: 'Mon', deploys: 12, errors: 0 },
  { day: 'Tue', deploys: 28, errors: 1 },
  { day: 'Wed', deploys: 45, errors: 0 },
  { day: 'Thu', deploys: 32, errors: 0 },
  { day: 'Fri', deploys: 56, errors: 2 },
  { day: 'Sat', deploys: 18, errors: 0 },
  { day: 'Sun', deploys: 22, errors: 0 },
];

const complianceData = [
  { subject: 'IAM', A: 98, fullMark: 100 },
  { subject: 'Network', A: 95, fullMark: 100 },
  { subject: 'Data At Rest', A: 100, fullMark: 100 },
  { subject: 'AppSec', A: 92, fullMark: 100 },
  { subject: 'Logging', A: 99, fullMark: 100 },
  { subject: 'Incident', A: 95, fullMark: 100 },
];

const threatDataEn = [
  { type: 'DDoS Attempts', count: 145 },
  { type: 'Bot Scans', count: 890 },
  { type: 'Malicious Payloads', count: 32 },
  { type: 'Unauthorized Auth', count: 12 },
];

const threatDataFr = [
  { type: 'Tentatives DDoS', count: 145 },
  { type: 'Scans de robots', count: 890 },
  { type: 'Charges malveillantes', count: 32 },
  { type: 'Auth non autorisée', count: 12 },
];

// Vulnerability Burn-Down (SLA)
const vulnerabilitySlaDataEn = [
  { day: 'D-14', discovered: 24, remediated: 12 },
  { day: 'D-10', discovered: 18, remediated: 16 },
  { day: 'D-7', discovered: 32, remediated: 28 },
  { day: 'D-5', discovered: 15, remediated: 22 },
  { day: 'D-3', discovered: 8, remediated: 15 },
  { day: 'D-1', discovered: 4, remediated: 8 },
  { day: 'Today', discovered: 2, remediated: 5 },
];

const vulnerabilitySlaDataFr = [
  { day: 'J-14', discovered: 24, remediated: 12 },
  { day: 'J-10', discovered: 18, remediated: 16 },
  { day: 'J-7', discovered: 32, remediated: 28 },
  { day: 'J-5', discovered: 15, remediated: 22 },
  { day: 'J-3', discovered: 8, remediated: 15 },
  { day: 'J-1', discovered: 4, remediated: 8 },
  { day: "Aujourd'hui", discovered: 2, remediated: 5 },
];

// Active Global Infrastructure Nodes (Scatter Map Simulation)
const activeNodesEn = [
  { name: 'ca-central-1 (Montreal)', x: 30, y: 70, latency: 12, status: 'Healthy' },
  { name: 'us-east-1 (N. Virginia)', x: 40, y: 60, latency: 24, status: 'Healthy' },
  { name: 'eu-west-1 (Ireland)', x: 75, y: 65, latency: 85, status: 'Healthy' },
  { name: 'ap-northeast-1 (Tokyo)', x: 140, y: 50, latency: 140, status: 'Warning' },
];

const activeNodesFr = [
  { name: 'ca-central-1 (Montréal)', x: 30, y: 70, latency: 12, status: 'Sain' },
  { name: 'us-east-1 (Virginie du Nord)', x: 40, y: 60, latency: 24, status: 'Sain' },
  { name: 'eu-west-1 (Irlande)', x: 75, y: 65, latency: 85, status: 'Sain' },
  { name: 'ap-northeast-1 (Tokyo)', x: 140, y: 50, latency: 140, status: 'Dégradé' },
];

const rawTerminalStringsEn = [
  '[SYSTEM] Initializing Zero-Trust runtime enforcement...',
  '[AUTH] Validating service-mesh mTLS certificates...',
  '[SUCCESS] Certificates rotated successfully.',
  '[SCAN] Initiating container image analysis on gcr.io/acme/api:v4.2...',
  '[INFO] No critical CVEs found in base image.',
  '[NET] Anomalous traffic detected from 192.168.1.45. Triggering WAF ruleset...',
  '[WARN] DDoS mitigation engaged on edge node (eu-west-1).',
  '[SUCCESS] Attack thwarted. Normalizing traffic patterns.',
  '[INFO] Kubernetes cluster autoscaler scaled up node pool default-pool.',
  '[SYSTEM] CPU utilization stabilized at 45%.'
];

const rawTerminalStringsFr = [
  '[SYSTÈME] Initialisation du moteur d\'exécution Zéro Confiance...',
  '[AUTH] Validation des certificats mTLS du maillage de services...',
  '[SUCCÈS] Certificats renouvelés avec succès.',
  '[SCAN] Analyse de sécurité de l\'image de conteneur gcr.io/acme/api:v4.2...',
  '[INFO] Aucune CVE critique détectée dans l\'image de base.',
  '[RÉSEAU] Trafic anormal détecté depuis 192.168.1.45. Déclenchement WAF...',
  '[AVERT.] Atténuation DDoS activée sur le nœud périphérique (eu-west-1).',
  '[SUCCÈS] Attaque neutralisée. Retour à la normale du flux réseau.',
  '[INFO] Autoscaler Kubernetes : pool de nœuds ajusté automatiquement.',
  '[SYSTÈME] Utilisation processeur stabilisée à 45%.'
];

const ClientPortalDemo: React.FC = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const threatData = isFr ? threatDataFr : threatDataEn;
  const vulnerabilitySlaData = isFr ? vulnerabilitySlaDataFr : vulnerabilitySlaDataEn;
  const activeNodes = isFr ? activeNodesFr : activeNodesEn;
  const rawTerminalStrings = isFr ? rawTerminalStringsFr : rawTerminalStringsEn;

  const mockLogs = [
    { id: 1, type: 'success', message: isFr ? 'Mise à l\'échelle automatique du cluster Kubernetes' : 'Kubernetes cluster scaled automatically', time: isFr ? 'À l\'instant' : 'Just now' },
    { id: 2, type: 'info', message: isFr ? 'PR Dependabot fusionné (vulnérabilité corrigée)' : 'Dependabot PR merged (High Severity patched)', time: isFr ? 'Il y a 2m' : '2m ago' },
    { id: 3, type: 'warning', message: isFr ? 'Limite de débit atteinte sur la passerelle API' : 'Rate limit triggered on API Gateway', time: isFr ? 'Il y a 14m' : '14m ago' },
    { id: 4, type: 'success', message: isFr ? 'Audit des rôles IAM (Zéro Confiance validé)' : 'IAM Roles audited (Zero-Trust verified)', time: isFr ? 'Il y a 1h' : '1h ago' },
  ];

  const [logs, setLogs] = useState(mockLogs);
  const [pulse, setPulse] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[]>([rawTerminalStrings[0]]);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate incoming logs for Activity Feed
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 500);

      const newLog = {
        id: Date.now(),
        type: Math.random() > 0.8 ? 'warning' : 'success',
        message: isFr ? 'Vérification de pipeline CI/CD automatisée validée (Zéro Dérive)' : 'Automated CI/CD pipeline check passed (Zero Drift)',
        time: isFr ? 'À l\'instant' : 'Just now'
      };
      
      setLogs(prev => [newLog, ...prev.slice(0, 4)]);
    }, 8000);

    return () => clearInterval(interval);
  }, [isFr]);

  useEffect(() => {
    // Simulate terminal typing
    let lineIndex = 1;
    const terminalInterval = setInterval(() => {
      if (lineIndex < rawTerminalStrings.length) {
        setTerminalLines(prev => [...prev, rawTerminalStrings[lineIndex]]);
        lineIndex++;
      } else {
        // Loop it with a fake timestamp
        const time = new Date().toLocaleTimeString();
        setTerminalLines(prev => [...prev.slice(1), `[INFO] ${time} - ${isFr ? 'Synchronisation de télémétrie terminée.' : 'Background telemetry sync complete.'}`]);
      }
      
      // Auto-scroll
      if (terminalRef.current) {
        terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
      }
    }, 3500);

    return () => clearInterval(terminalInterval);
  }, [rawTerminalStrings, isFr]);

  const dashboardMenu = isFr 
    ? ['Vue d\'ensemble', 'Conformité (SOC 2)', 'Pipelines CI/CD', 'Menaces Actives', 'FinOps & Coûts']
    : ['Overview', 'Compliance (SOC 2)', 'Pipelines', 'Active Threats', 'FinOps & Cost'];

  return (
    <div className="min-h-screen bg-[#000000] text-[#dce3e0] font-sans selection:bg-[#23c694]/30">
      <SEO 
        title={isFr ? "Démonstration du Portail DevSecOps | Oakivo Canada atlantique" : "DevSecOps Portal Demo | Oakivo Atlantic Canada"}
        description={isFr
          ? "Explorez le tableau de bord client DevSecOps d'Oakivo. Visualisez les scores simulés de conformité cloud, les analyses de vulnérabilité et l'automatisation des processus au Canada atlantique."
          : "Experience Oakivo's DevSecOps client dashboard. View simulated cloud security compliance scores, vulnerability scans, and process automation in Atlantic Canada."}
        noindex={true}
      />

      {/* Demo Mode Banner */}
      <div className="bg-gradient-to-r from-[#0f5e4a] to-[#0b4637] text-white text-xs font-semibold py-2 px-4 flex justify-between items-center sticky top-20 z-30 shadow-lg border-b border-[#23c694]/30">
        <div className="flex items-center gap-2">
          <GlobeLock size={14} className="text-[#85e1bf]" />
          <span>{isFr ? "Mode Démonstration Interactive : Accès Lecture Seule" : "Interactive Demo Mode: Read-Only Access"}</span>
        </div>
        <button 
          onClick={() => navigate(NavRoute.HOME)}
          className="flex items-center gap-1 hover:text-[#85e1bf] transition-colors cursor-pointer"
        >
          {isFr ? "Quitter la Démo" : "Exit Demo"} <LogOut size={14} />
        </button>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-32px)]">
        
        {/* Sidebar */}
        <div className="w-full lg:w-64 bg-[#070a09] border-r border-[#1e2d27] p-6 flex flex-col hidden lg:flex">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 bg-[#0f5e4a]/25 border border-[#23c694]/40 rounded flex items-center justify-center">
              <Box size={18} className="text-[#23c694]" />
            </div>
            <div>
              <div className="font-bold text-white tracking-tight leading-none mb-1">Acme Corp</div>
              <div className="text-[10px] text-[#23c694] font-mono tracking-wider">
                {isFr ? "ENVIRONNEMENT PRODUCTION" : "PRODUCTION ENV"}
              </div>
            </div>
          </div>

          <div className="space-y-1 flex-1">
            <div className="text-xs font-semibold text-[#7c8581] mb-4 tracking-wider uppercase">
              {isFr ? "Tableaux de bord" : "Dashboards"}
            </div>
            {dashboardMenu.map((item, i) => (
              <button 
                key={item} 
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors flex items-center gap-3 cursor-pointer ${
                  i === 0 ? 'bg-[#0f5e4a]/25 text-[#85e1bf] font-medium border border-[#23c694]/25' : 'text-[#a8b0ad] hover:bg-[#0e1512] hover:text-white'
                }`}
              >
                {i === 0 && <Activity size={16} />}
                {i === 1 && <ShieldCheck size={16} />}
                {i === 2 && <Terminal size={16} />}
                {i === 3 && <ShieldAlert size={16} />}
                {i === 4 && <Database size={16} />}
                {item}
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-[#1e2d27] mt-auto">
            <button 
              onClick={() => navigate(NavRoute.BOOKING)}
              className="kpmg-primary-btn w-full py-3 rounded-md text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isFr ? "Obtenir Votre Portail Dédié" : "Get Your Own Portal"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 lg:p-8 overflow-y-auto bg-[#000000]">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-display font-medium text-white mb-1">
                {isFr ? "Aperçu de l'Infrastructure" : "Infrastructure Overview"}
              </h1>
              <p className="text-sm text-[#a8b0ad]">
                {isFr 
                  ? "Télémétrie en temps réel et statut de conformité pour tous vos clusters connectés."
                  : "Real-time telemetry and compliance status across all connected clusters."}
              </p>
            </div>
            
            <div className="flex items-center gap-3 bg-[#070a09] border border-[#1e2d27] px-4 py-2 rounded-full shadow-inner">
              <div className={`w-2.5 h-2.5 rounded-full ${pulse ? 'bg-[#85e1bf]' : 'bg-[#23c694]'}`}></div>
              <span className="text-sm font-medium text-[#23c694]">
                {isFr ? "Système Sécurisé" : "System Secure"}
              </span>
              <span className="text-xs text-[#7c8581] border-l border-[#1e2d27] pl-3 ml-1">
                {isFr ? "99,99 % Disponibilité" : "99.99% Uptime"}
              </span>
            </div>
          </div>

          <div className="mb-8">
            <InteractivePlayground />
          </div>

          {/* Metric Cards (Top Row) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
            {[
              { label: isFr ? 'Score Global de Sécurité' : 'Overall Security Score', value: '98/100', icon: ShieldCheck, color: 'text-[#23c694]', bg: 'bg-[#0f5e4a]/25' },
              { label: isFr ? 'Préparation Conformité' : 'Compliance Readiness', value: '100%', icon: CheckCircle2, color: 'text-[#85e1bf]', bg: 'bg-[#0f5e4a]/25' },
              { label: isFr ? 'Menaces Bloquées (24h)' : 'Blocked Threats (24h)', value: '1,067', icon: Lock, color: 'text-[#23c694]', bg: 'bg-[#0f5e4a]/25' },
              { label: isFr ? 'Santé Ressources Cloud' : 'Cloud Resource Health', value: isFr ? 'Optimale' : 'Optimal', icon: Cpu, color: 'text-amber-400', bg: 'bg-amber-400/10' },
            ].map((metric, i) => (
              <div key={i} className="nova-card rounded-xl p-5 shadow-sm hover:border-[#23c694]/40 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-lg ${metric.bg} flex items-center justify-center`}>
                    <metric.icon size={20} className={metric.color} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
                <div className="text-xs font-medium text-[#a8b0ad] uppercase tracking-wider">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* Complex Visualizations Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            
            {/* Vulnerability Burn-Down (Composed Chart) */}
            <div className="lg:col-span-2 nova-card rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {isFr ? "Résolution des Vulnérabilités (SLA Burn-Down)" : "Vulnerability SLA Burn-Down"}
                  </h3>
                  <p className="text-xs text-[#a8b0ad]">
                    {isFr ? "Suivi Détectées vs Corrigées (14 Derniers Jours)" : "Tracking Discovered vs. Remediated CVEs (14 Days)"}
                  </p>
                </div>
                <button className="text-[#a8b0ad] hover:text-white transition-colors cursor-pointer" aria-label="Refresh">
                  <RefreshCw size={16} />
                </button>
              </div>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={vulnerabilitySlaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e2d27" />
                    <XAxis dataKey="day" stroke="#7c8581" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#7c8581" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#070a09', border: '1px solid #1e2d27', borderRadius: '8px', color: '#f7faf9' }}
                      itemStyle={{ color: '#23c694' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="discovered" name={isFr ? "Nouvellement Détectées" : "Newly Discovered"} barSize={20} fill="#0f5e4a" radius={[4, 4, 0, 0]} />
                    <Line type="monotone" dataKey="remediated" name={isFr ? "Corrigées / Patchées" : "Remediated / Patched"} stroke="#23c694" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Global Active Nodes (Scatter) */}
            <div className="nova-card rounded-xl p-6 shadow-sm flex flex-col">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Globe size={18} className="text-[#23c694]" /> {isFr ? "Nœuds d'Infrastructure" : "Infrastructure Nodes"}
                </h3>
                <p className="text-xs text-[#a8b0ad]">
                  {isFr ? "Santé des Clusters & Latence Mondiale" : "Global Cluster Health & Latency"}
                </p>
              </div>
              
              <div className="flex-1 h-[200px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                    <XAxis type="number" dataKey="x" name="Longitude" hide domain={[0, 160]} />
                    <YAxis type="number" dataKey="y" name="Latitude" hide domain={[0, 100]} />
                    <ZAxis type="number" dataKey="latency" range={[50, 400]} name="Latency (ms)" />
                    <Tooltip 
                      cursor={{strokeDasharray: '3 3'}}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-[#070a09] border border-[#1e2d27] p-3 rounded-lg shadow-xl">
                              <p className="text-sm font-bold text-white mb-1">{data.name}</p>
                              <p className="text-xs text-[#dce3e0]">
                                {isFr ? "Latence :" : "Latency:"} <span className="text-[#23c694]">{data.latency}ms</span>
                              </p>
                              <p className="text-xs text-[#dce3e0]">
                                {isFr ? "Statut :" : "Status:"} <span className={data.status === 'Healthy' || data.status === 'Sain' ? 'text-[#23c694]' : 'text-amber-400'}>{data.status}</span>
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Scatter name="Nodes" data={activeNodes} fill="#23c694">
                      {activeNodes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.status === 'Healthy' || entry.status === 'Sain' ? '#23c694' : '#f59e0b'} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-4 pt-4 border-t border-[#1e2d27]/60 flex justify-between text-xs text-[#a8b0ad]">
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#23c694]"></div> 
                  {isFr ? "Sains (3)" : "Healthy (3)"}
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div> 
                  {isFr ? "Dégradés (1)" : "Degraded (1)"}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Live Terminal Log Viewer */}
            <div className="nova-card rounded-xl p-6 shadow-sm flex flex-col h-[320px]">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#1e2d27]/60">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Terminal size={18} className="text-[#23c694]" /> {isFr ? "Journaux d'Audit d'Exécution" : "Runtime Audit Logs"}
                </h3>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-[#23c694]"></div>
                </div>
              </div>
              
              <div 
                ref={terminalRef}
                className="flex-1 overflow-y-auto font-mono text-xs sm:text-sm bg-[#040706] p-4 rounded-lg border border-[#1e2d27] custom-scrollbar"
              >
                {terminalLines.map((line, idx) => (
                  <div key={idx} className="mb-2">
                    <span className="text-[#7c8581] mr-2">{'>'}</span>
                    <span className={
                      (line || "").includes('[SUCCESS]') || (line || "").includes('[SUCCÈS]') ? 'text-[#23c694]' :
                      (line || "").includes('[WARN]') || (line || "").includes('[AVERT.]') ? 'text-amber-400' :
                      (line || "").includes('[NET]') || (line || "").includes('[RÉSEAU]') ? 'text-rose-400' :
                      'text-[#85e1bf]'
                    }>{line}</span>
                  </div>
                ))}
                <div className="animate-pulse inline-block w-2 h-4 bg-[#23c694] mt-2"></div>
              </div>
            </div>

            {/* Blocked Threats (Bar Chart) */}
            <div className="nova-card rounded-xl p-6 shadow-sm flex flex-col h-[320px]">
              <h3 className="text-lg font-bold text-white mb-2">
                {isFr ? "Atténuation des Menaces Périphériques" : "Edge Threat Mitigation"}
              </h3>
              <p className="text-xs text-[#a8b0ad] mb-6">
                {isFr ? "Interventions du pare-feu applicatif (WAF) sur les 24 dernières heures" : "WAF interventions over the last 24 hours"}
              </p>
              
              <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={threatData} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#1e2d27" />
                    <XAxis type="number" stroke="#7c8581" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis dataKey="type" type="category" stroke="#a8b0ad" fontSize={11} width={130} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{fill: '#0e1512'}}
                      contentStyle={{ backgroundColor: '#070a09', border: '1px solid #1e2d27', borderRadius: '8px', color: '#f7faf9' }}
                    />
                    <Bar dataKey="count" fill="#23c694" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
          </div>

          {/* CTA Panel */}
          <div className="mt-8 nova-card border-[#23c694]/35 rounded-2xl p-8 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
              <ShieldAlert size={200} className="text-[#23c694]" />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-2xl font-display font-medium text-white mb-3">
                {isFr 
                  ? "Vous souhaitez ce niveau de visibilité sur votre propre infrastructure ?"
                  : "Want this level of visibility into your own infrastructure?"}
              </h2>
              <p className="text-[#a8b0ad] mb-6 font-light">
                {isFr
                  ? "Oakivo construit des pipelines DevSecOps sur mesure et des tableaux de bord de conformité automatisés pour les entreprises du Canada atlantique. Ne naviguez plus à vue."
                  : "Oakivo builds bespoke DevSecOps pipelines and automated compliance dashboards for Atlantic Canadian enterprises. Stop flying blind."}
              </p>
              <button 
                onClick={() => navigate(NavRoute.BOOKING)}
                className="kpmg-primary-btn px-8 py-3 rounded-md font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {isFr ? "Réserver une Révision d'Architecture" : "Book an Architectural Review"}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ClientPortalDemo;

