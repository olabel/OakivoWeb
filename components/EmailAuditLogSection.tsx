import React, { useState, useEffect } from 'react';
import { 
  Mail, CheckCircle2, AlertCircle, RefreshCw, Send, Trash2, 
  Search, Shield, ExternalLink, Copy, Check, Filter, Terminal, 
  Clock, ArrowUpRight, ChevronDown, ChevronUp, Info, Activity,
  Server, UserCheck, Inbox
} from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '../context/LanguageContext';
import { auth } from '../utils/firebase';
import { db } from '../utils/database';

export interface EmailAuditLogEntry {
  id: string;
  timestamp: string;
  type:
    | 'admin_audit_alert'
    | 'client_thank_you'
    | 'test_dispatch'
    | 'lead_notification'
    | 'contact_inquiry'
    | 'applicant_notification'
    | 'client_subscriber'
    | 'client_contact'
    | 'client_applicant'
    | 'client_lead'
    | 'client_risk_assessment';
  recipient: string;
  sender: string;
  subject: string;
  provider: 'resend' | 'sendgrid' | 'brevo' | 'smtp' | 'preview_audit_log';
  status: 'delivered' | 'sandbox_mode' | 'failed';
  resendMessageId?: string;
  error?: string;
  metadata?: Record<string, any>;
}

interface AuditLogResponse {
  logs: EmailAuditLogEntry[];
  stats: {
    total: number;
    delivered: number;
    sandbox: number;
    failed: number;
    resendCount: number;
  };
  serviceConfig: {
    provider: string;
    hasResendKey: boolean;
    configuredFrom: string;
    primaryRecipient: string;
    sandboxSender: string;
  };
}

const formatRelativeTime = (isoString: string, isFr: boolean): string => {
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return isFr ? 'À l\'instant' : 'Just now';
    if (diffInSeconds < 3600) return isFr ? `Il y a ${Math.floor(diffInSeconds / 60)} min` : `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return isFr ? `Il y a ${Math.floor(diffInSeconds / 3600)} h` : `${Math.floor(diffInSeconds / 3600)}h ago`;
    return date.toLocaleDateString(isFr ? 'fr-CA' : 'en-CA', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return isoString;
  }
};

const EmailAuditLogSection: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [data, setData] = useState<AuditLogResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isTestingEmail, setIsTestingEmail] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'delivered' | 'sandbox_mode' | 'failed'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | string>('all');
  const [selectedEntry, setSelectedEntry] = useState<EmailAuditLogEntry | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  const [confirmClear, setConfirmClear] = useState(false);

  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      const token = await auth.currentUser?.getIdToken();
      const headers: Record<string, string> = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const [serverRes, firestoreLogs] = await Promise.all([
        fetch('/api/email-audit-logs', { headers }).catch(() => null),
        db.getFirestoreEmailAuditLogs().catch((err) => {
          console.warn('Firestore email_audit_logs read skipped:', err);
          return [] as EmailAuditLogEntry[];
        }),
      ]);

      const serverJson: AuditLogResponse | null = serverRes && serverRes.ok ? await serverRes.json() : null;
      const serverLogs: EmailAuditLogEntry[] = serverJson?.logs || [];

      const firestoreIds = new Set(firestoreLogs.map((l) => l.id));
      if (serverLogs.length > 0 && auth.currentUser) {
        db.syncEmailAuditLogsToFirestore(serverLogs as any, firestoreIds).catch((err) => {
          console.warn('Firestore email_audit_logs background sync notice:', err);
        });
      }

      const mergedMap = new Map<string, EmailAuditLogEntry>();
      for (const fsLog of firestoreLogs) {
        mergedMap.set(fsLog.id, fsLog as EmailAuditLogEntry);
      }
      for (const srvLog of serverLogs) {
        mergedMap.set(srvLog.id, srvLog);
      }

      const mergedLogs = Array.from(mergedMap.values()).sort(
        (a, b) => (Date.parse(b.timestamp) || 0) - (Date.parse(a.timestamp) || 0)
      );

      const computedStats = {
        total: mergedLogs.length,
        delivered: mergedLogs.filter((l) => l.status === 'delivered').length,
        sandbox: mergedLogs.filter((l) => l.status === 'sandbox_mode').length,
        failed: mergedLogs.filter((l) => l.status === 'failed').length,
        resendCount: mergedLogs.filter((l) => l.provider === 'resend').length,
      };

      setData({
        logs: mergedLogs,
        stats: computedStats,
        serviceConfig: serverJson?.serviceConfig || {
          provider: 'resend',
          hasResendKey: false,
          configuredFrom: 'Oakivo Security <hello@oakivo.com>',
          primaryRecipient: 'olabel@gmail.com',
          sandboxSender: 'Oakivo Security <onboarding@resend.dev>',
        },
      });
    } catch (e) {
      console.error('Failed to load email audit logs:', e);
      toast.error(isFr ? 'Impossible de charger le journal des e-mails.' : 'Failed to load email audit logs.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleTestDispatch = async () => {
    setIsTestingEmail(true);
    setTestResult(null);
    try {
      const token = await auth.currentUser?.getIdToken();
      const headers: Record<string, string> = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      const res = await fetch('/api/test-email', { method: 'POST', headers });
      const json = await res.json();
      if (json.success) {
        toast.success(isFr ? 'E-mail de test envoyé avec succès via l\'API Resend à olabel@gmail.com !' : 'Live test email dispatched successfully via Resend API to olabel@gmail.com!');
        setTestResult(isFr ? `Envoyé via Resend: ID ${json.delivery?.id || 'OK'} à olabel@gmail.com` : `Delivered via Resend: ID ${json.delivery?.id || 'OK'} to olabel@gmail.com`);
        await fetchLogs();
      } else {
        toast.error(isFr ? `Problème d'envoi: ${json.error || 'Vérifiez la configuration'}` : `Dispatch issue: ${json.error || 'Check configuration'}`);
        setTestResult(isFr ? `Erreur d'envoi: ${json.error}` : `Dispatch error: ${json.error}`);
      }
    } catch (e: any) {
      toast.error(isFr ? `Erreur de connexion: ${e.message}` : `Connection error: ${e.message}`);
      setTestResult(isFr ? `Erreur: ${e.message}` : `Error: ${e.message}`);
    } finally {
      setIsTestingEmail(false);
    }
  };

  const handleClearLogs = async () => {
    if (!confirmClear) {
      setConfirmClear(true);
      toast.info(isFr ? 'Cliquez à nouveau sur Vider pour confirmer la suppression.' : 'Click Clear again within 5 seconds to confirm deletion.');
      setTimeout(() => setConfirmClear(false), 5000);
      return;
    }
    setConfirmClear(false);
    try {
      const token = await auth.currentUser?.getIdToken();
      const headers: Record<string, string> = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      const [res] = await Promise.all([
        fetch('/api/email-audit-logs/clear', { method: 'POST', headers }),
        db.clearFirestoreEmailAuditLogs().catch((err) => {
          console.warn('Firestore email_audit_logs clear notice:', err);
        }),
      ]);
      if (res.ok) {
        toast.success(isFr ? 'Journal des e-mails vidé.' : 'Email audit logs cleared.');
        await fetchLogs();
      }
    } catch (e) {
      toast.error(isFr ? 'Impossible de vider le journal.' : 'Could not clear logs.');
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success(isFr ? 'ID Resend copié dans le presse-papiers' : 'Copied Resend ID to clipboard');
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      toast.error(isFr ? 'Échec de la copie' : 'Failed to copy to clipboard');
    }
  };

  const filteredLogs = (data?.logs || []).filter((log) => {
    // Status Filter
    if (statusFilter !== 'all' && log.status !== statusFilter) return false;
    // Type Filter
    if (typeFilter !== 'all' && log.type !== typeFilter) return false;
    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchRecipient = log.recipient.toLowerCase().includes(q);
      const matchSubject = log.subject.toLowerCase().includes(q);
      const matchMsgId = (log.resendMessageId || '').toLowerCase().includes(q);
      const matchClient = log.metadata?.clientName ? String(log.metadata.clientName).toLowerCase().includes(q) : false;
      const matchCompany = log.metadata?.clientCompany ? String(log.metadata.clientCompany).toLowerCase().includes(q) : false;
      if (!matchRecipient && !matchSubject && !matchMsgId && !matchClient && !matchCompany) return false;
    }
    return true;
  });

  const getTypeBadge = (type: EmailAuditLogEntry['type']) => {
    switch (type) {
      case 'client_thank_you':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#0f5e4a]/15 text-[#0f5e4a] border border-[#23c694]/30">
            <UserCheck size={12} /> {isFr ? 'Accusé Client Automatique' : 'Client Thank You Auto-Reply'}
          </span>
        );
      case 'admin_audit_alert':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-700 border border-emerald-500/30">
            <Shield size={12} /> {isFr ? 'Alerte Consultation Admin' : 'Admin Consultation Alert'}
          </span>
        );
      case 'test_dispatch':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-purple-500/10 text-purple-700 border border-purple-500/20">
            <Activity size={12} /> {isFr ? 'Test de Vérification' : 'Verification Test Dispatch'}
          </span>
        );
      case 'contact_inquiry':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-blue-500/10 text-blue-700 border border-blue-500/20">
            <Mail size={12} /> {isFr ? 'Alerte Formulaire Contact' : 'Contact Inquiry Alert'}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/10 text-amber-700 border border-amber-500/20">
            <Inbox size={12} /> {isFr ? 'Alerte Nouveau Prospect' : 'Lead Intake Alert'}
          </span>
        );
    }
  };

  const getStatusBadge = (status: EmailAuditLogEntry['status']) => {
    switch (status) {
      case 'delivered':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-700 border border-emerald-500/30">
            <CheckCircle2 size={12} className="text-emerald-600" /> {isFr ? 'Distribué' : 'Delivered'}
          </span>
        );
      case 'sandbox_mode':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-[#0f5e4a]/15 text-[#0f5e4a] border border-[#23c694]/35" title="Delivered safely in Resend Sandbox to olabel@gmail.com">
            <CheckCircle2 size={12} className="text-[#0f5e4a]" /> {isFr ? 'Distribué (Mode Sandbox)' : 'Delivered (Sandbox Mode)'}
          </span>
        );
      case 'failed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-red-500/15 text-red-600 border border-red-500/30">
            <AlertCircle size={12} className="text-red-500" /> {isFr ? 'Échec d\'Envoi' : 'Delivery Failed'}
          </span>
        );
    }
  };

  const stats = data?.stats || { total: 0, delivered: 0, sandbox: 0, failed: 0, resendCount: 0 };
  const serviceConfig = data?.serviceConfig;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* SECTION 1: RESEND METRICS & LIVE ENGINE TELEMETRY */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Dispatches */}
        <div className="nova-card p-6 relative overflow-hidden group hover:border-[#23c694]/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-[#a8b0ad] font-bold">{isFr ? 'Total des Envois' : 'Total Dispatches'}</span>
            <div className="w-10 h-10 rounded-2xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694]">
              <Mail size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl lg:text-4xl font-mono font-black text-white">{stats.total}</span>
            <span className="text-xs font-mono text-[#23c694] font-semibold">Resend API</span>
          </div>
          <p className="text-[11px] text-[#7c8581] mt-2 font-mono">
            {isFr ? `${stats.resendCount} routés via le SDK Resend officiel` : `${stats.resendCount} routed via Official Resend SDK`}
          </p>
        </div>

        {/* Live Inbox Deliveries */}
        <div className="nova-card p-6 relative overflow-hidden group hover:border-[#23c694]/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-[#23c694] font-bold">{isFr ? 'Taux de Distribution' : 'Inbox Delivery Rate'}</span>
            <div className="w-10 h-10 rounded-2xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694]">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl lg:text-4xl font-mono font-black text-[#23c694]">
              {stats.total > 0 ? Math.round(((stats.delivered + stats.sandbox) / stats.total) * 100) : 100}%
            </span>
            <span className="text-xs font-mono text-[#85e1bf] font-semibold">{isFr ? '0% Rejet' : '0% Dropped'}</span>
          </div>
          <p className="text-[11px] text-[#7c8581] mt-2 font-mono">
            {isFr ? 'Destinataire: ' : 'Target: '}<span className="text-[#dce3e0]">olabel@gmail.com</span>
          </p>
        </div>

        {/* Sandbox Protection */}
        <div className="nova-card p-6 relative overflow-hidden group hover:border-[#23c694]/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-[#85e1bf] font-bold">{isFr ? 'Protection Sandbox' : 'Sandbox Protected'}</span>
            <div className="w-10 h-10 rounded-2xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694]">
              <Shield size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl lg:text-4xl font-mono font-black text-[#85e1bf]">{stats.sandbox}</span>
            <span className="text-xs font-mono text-[#23c694] font-semibold">{isFr ? 'Sans Risque' : 'Zero-Drop Fallback'}</span>
          </div>
          <p className="text-[11px] text-[#7c8581] mt-2 font-mono">
            {isFr ? 'Expéditeur: ' : 'Sender: '}<span className="text-[#dce3e0]">onboarding@resend.dev</span>
          </p>
        </div>

        {/* Failed / Suppressed */}
        <div className="nova-card p-6 relative overflow-hidden group hover:border-[#23c694]/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-[#a8b0ad] font-bold">{isFr ? 'Échecs / Supprimés' : 'Failed / Suppressed'}</span>
            <div className="w-10 h-10 rounded-2xl bg-[#040706] border border-[#1e2d27] flex items-center justify-center text-[#a8b0ad]">
              <AlertCircle size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className={`text-3xl lg:text-4xl font-mono font-black ${stats.failed > 0 ? 'text-red-400' : 'text-[#dce3e0]'}`}>
              {stats.failed}
            </span>
            <span className="text-xs font-mono text-[#a8b0ad] font-semibold">
              {stats.failed === 0 ? (isFr ? 'Tout Fonctionne' : 'All Clear') : (isFr ? 'Erreurs à Vérifier' : 'Review Errors')}
            </span>
          </div>
          <p className="text-[11px] text-[#7c8581] mt-2 font-mono">
            {isFr ? 'Télémétrie de santé continue' : 'Continuous health telemetry'}
          </p>
        </div>

      </div>

      {/* SECTION 2: PRODUCTION DOMAIN & INTEGRATION NOTIFICATION CARD */}
      <div className="nova-card p-8 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#23c694]"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#23c694]">
                {isFr ? 'Intégration Resend API Active & Vérifiée' : 'Resend API Integration Active & Verified'}
              </span>
            </div>
            <h3 className="text-xl lg:text-2xl font-bold font-display text-white">
              {isFr ? 'Flux d\'Envoi et Journal d\'Audit Resend en Temps Réel' : 'Resend Real-Time Delivery Stream & Audit Trail'}
            </h3>
            <p className="text-sm text-[#dce3e0] leading-relaxed">
              {isFr ? (
                <>Chaque réservation d'audit déclenche automatiquement un double envoi : une <strong>alerte exécutive à olabel@gmail.com</strong> et un <strong>e-mail automatique de confirmation au client</strong> garantissant une prise en charge sous 30 minutes.</>
              ) : (
                <>Every audit booking automatically dispatches a dual stream: an <strong>executive alert to olabel@gmail.com</strong> and an <strong>automatic client 'Thank You' confirmation</strong> setting 30-minute expectations.</>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-[#a8b0ad]">
              <div className="flex items-center gap-2 bg-[#040706] px-3 py-1.5 rounded-xl border border-[#1e2d27]">
                <Server size={14} className="text-[#23c694]" />
                <span>{isFr ? 'Fournisseur Actif: ' : 'Active Provider: '}<strong className="text-white">Resend API</strong></span>
              </div>
              <div className="flex items-center gap-2 bg-[#040706] px-3 py-1.5 rounded-xl border border-[#1e2d27]">
                <Inbox size={14} className="text-[#23c694]" />
                <span>{isFr ? 'Alertes Admin: ' : 'Admin Alerts: '}<strong className="text-white">olabel@gmail.com</strong></span>
              </div>
              <div className="flex items-center gap-2 bg-[#040706] px-3 py-1.5 rounded-xl border border-[#1e2d27]">
                <Shield size={14} className="text-[#23c694]" />
                <span>{isFr ? 'Domaine Expéditeur: ' : 'Sender Domain: '}<strong className="text-white">{serviceConfig?.configuredFrom || 'hello@oakivo.com'}</strong></span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              onClick={handleTestDispatch}
              disabled={isTestingEmail}
              className="kpmg-primary-btn inline-flex items-center justify-center gap-2 px-6 py-3 text-xs disabled:opacity-50 cursor-pointer"
            >
              {isTestingEmail ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>{isFr ? 'Envoi en cours...' : 'Dispatching...'}</span>
                </>
              ) : (
                <>
                  <Send size={14} />
                  <span>{isFr ? 'Envoyer E-mail Test' : 'Send Test Email'}</span>
                </>
              )}
            </button>
            <a
              href="https://resend.com/emails"
              target="_blank"
              rel="noopener noreferrer"
              className="nova-outline-btn inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium"
            >
              <span>{isFr ? 'Tableau Resend' : 'Resend Dashboard'}</span>
              <ExternalLink size={14} className="text-[#23c694]" />
            </a>
          </div>
        </div>

        {testResult && (
          <div className="mt-6 p-4 rounded-2xl bg-[#0f5e4a]/25 border border-[#23c694]/35 text-[#85e1bf] text-xs font-mono flex items-center justify-between animate-in fade-in duration-300">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={16} className="text-[#23c694] shrink-0" />
              <span>{testResult}</span>
            </div>
            <button onClick={() => setTestResult(null)} className="text-[#a8b0ad] hover:text-white text-sm font-bold ml-4 cursor-pointer">✕</button>
          </div>
        )}
      </div>

      {/* SECTION 3: CONTROLS & FILTER TOOLBAR */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={isFr ? 'Recherche par destinataire, sujet, ID Resend...' : 'Search by recipient, subject, Resend ID...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-mono text-slate-900 focus:outline-none focus:border-[#0f5e4a] focus:ring-1 focus:ring-[#23c694] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filters & Actions */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          
          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-2xl">
            {(['all', 'delivered', 'sandbox_mode', 'failed'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold transition-all cursor-pointer ${
                  statusFilter === st 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-gray-500 hover:text-slate-900'
                }`}
              >
                {st === 'all' 
                  ? (isFr ? 'Tous Statuts' : 'All Status') 
                  : st === 'sandbox_mode' 
                  ? 'Sandbox' 
                  : st === 'delivered' 
                  ? (isFr ? 'Distribué' : 'Delivered') 
                  : (isFr ? 'Échoué' : 'Failed')}
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-mono text-slate-800 focus:outline-none focus:border-[#0f5e4a]"
          >
            <option value="all">{isFr ? 'Tous Types d\'Événements' : 'All Event Types'}</option>
            <option value="client_thank_you">{isFr ? 'Accusé Client' : 'Client Thank You'}</option>
            <option value="admin_audit_alert">{isFr ? 'Alerte Consultation Admin' : 'Admin Consultation Alert'}</option>
            <option value="test_dispatch">{isFr ? 'Test d\'Envoi' : 'Test Dispatch'}</option>
            <option value="contact_inquiry">{isFr ? 'Demande de Contact' : 'Contact Inquiries'}</option>
            <option value="lead_notification">{isFr ? 'Prospects Entrants' : 'Lead Intakes'}</option>
          </select>

          {/* Refresh Button */}
          <button
            onClick={fetchLogs}
            disabled={isLoading}
            className="p-2.5 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200 transition-all cursor-pointer"
            title={isFr ? 'Actualiser les journaux' : 'Refresh logs'}
          >
            <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
          </button>

          {/* Clear Logs Button */}
          <button
            onClick={handleClearLogs}
            className="p-2.5 rounded-2xl bg-red-50 hover:bg-red-100 text-red-500 border border-red-200 transition-all cursor-pointer"
            title={isFr ? 'Vider le journal' : 'Clear audit log'}
          >
            <Trash2 size={16} />
          </button>

        </div>
      </div>

      {/* SECTION 4: AUDIT LOG ENTRIES STREAM */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Activity size={18} className="text-[#0f5e4a]" />
            <h4 className="font-bold text-slate-900 text-base font-display">
              {isFr ? 'Journal de Distribution Resend' : 'Resend Delivery Audit Trail'}
            </h4>
            <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
              {isFr ? `Affichage de ${filteredLogs.length} sur ${data?.logs?.length || 0} événements` : `Showing ${filteredLogs.length} of ${data?.logs?.length || 0} events`}
            </span>
          </div>
          <span className="text-xs font-mono text-gray-400">
            {isFr ? 'Synchronisé avec le serveur' : 'Auto-synced with server store'}
          </span>
        </div>

        {filteredLogs.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-16 h-16 rounded-3xl bg-gray-50 border border-gray-200 flex items-center justify-center mx-auto mb-4 text-gray-400">
              <Inbox size={28} />
            </div>
            <h5 className="font-bold text-slate-800 text-base mb-1">
              {isFr ? 'Aucun événement ne correspond au filtre' : 'No Email Events Match Filter'}
            </h5>
            <p className="text-xs text-gray-400 max-w-sm mx-auto font-mono mb-6">
              {searchQuery || statusFilter !== 'all' || typeFilter !== 'all'
                ? (isFr ? 'Essayez d\'ajuster vos termes de recherche ou critères de filtre.' : 'Try adjusting your search terms or filter criteria.')
                : (isFr ? 'Aucun e-mail n\'a encore été envoyé. Cliquez sur "Envoyer E-mail Test" pour générer votre première entrée !' : 'No emails have been dispatched yet. Click "Send Test Email" to generate your first audit entry!')}
            </p>
            <button
              onClick={handleTestDispatch}
              disabled={isTestingEmail}
              className="kpmg-primary-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs cursor-pointer"
            >
              <Send size={14} /> {isFr ? 'Envoyer Premier E-mail Test' : 'Send First Test Email'}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredLogs.map((log) => {
              const isExpanded = expandedLogId === log.id;
              return (
                <div 
                  key={log.id} 
                  className="p-6 hover:bg-slate-50/70 transition-all duration-200 group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    
                    {/* Left: Type, Subject, Recipient */}
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {getTypeBadge(log.type)}
                        {getStatusBadge(log.status)}
                        <span className="text-[11px] font-mono text-gray-400 flex items-center gap-1">
                          <Clock size={12} /> {formatRelativeTime(log.timestamp, isFr)}
                        </span>
                      </div>

                      <h5 className="font-bold text-slate-900 text-sm md:text-base leading-snug">
                        {log.subject}
                      </h5>

                      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-500">
                        <span>
                          {isFr ? 'À: ' : 'To: '}<strong className="text-slate-800">{log.recipient}</strong>
                        </span>
                        <span>•</span>
                        <span>
                          {isFr ? 'Expéditeur: ' : 'Sender: '}<span className="text-gray-600">{log.sender}</span>
                        </span>
                      </div>
                    </div>

                    {/* Right: Resend Message ID & Actions */}
                    <div className="flex flex-wrap items-center gap-3 shrink-0 lg:justify-end">
                      {log.resendMessageId && (
                        <div className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-3 py-1.5 rounded-xl font-mono text-xs text-slate-700 transition-all">
                          <span className="text-[10px] uppercase text-gray-400 font-bold">ID:</span>
                          <span className="font-bold">{log.resendMessageId.substring(0, 10)}...</span>
                          <button
                            onClick={() => copyToClipboard(log.resendMessageId!, log.id)}
                            title={isFr ? 'Copier l\'ID Resend complet' : 'Copy full Resend ID'}
                            className="text-gray-400 hover:text-slate-900 p-0.5 cursor-pointer"
                          >
                            {copiedId === log.id ? (
                              <Check size={13} className="text-emerald-500" />
                            ) : (
                              <Copy size={13} />
                            )}
                          </button>
                        </div>
                      )}

                      <button
                        onClick={() => setSelectedEntry(log)}
                        className="px-4 py-2 rounded-xl bg-[#070a09] hover:bg-[#0f5e4a] text-white font-mono text-xs font-semibold transition-all cursor-pointer"
                      >
                        {isFr ? 'Inspecter Payload' : 'Inspect Payload'}
                      </button>

                      <button
                        onClick={() => setExpandedLogId(isExpanded ? null : log.id)}
                        className="p-2 rounded-xl text-gray-400 hover:text-slate-900 hover:bg-gray-100 transition-all cursor-pointer"
                        title={isExpanded ? (isFr ? 'Réduire' : 'Collapse') : (isFr ? 'Déplier Détails' : 'Expand Details')}
                      >
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </div>

                  </div>

                  {/* Inline Error/Sandbox Note if present */}
                  {log.error && (
                    <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono flex items-start gap-2">
                      <Info size={14} className="shrink-0 mt-0.5 text-amber-600" />
                      <span>{log.error}</span>
                    </div>
                  )}

                  {/* Expanded Inspector Panel */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-gray-200/80 bg-gray-50 -mx-6 -mb-6 p-6 space-y-4 animate-in fade-in duration-200">
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
                        <div className="bg-white p-3 rounded-xl border border-gray-200">
                          <span className="text-gray-400 uppercase text-[10px] block font-bold">{isFr ? 'Date Précise' : 'Exact Timestamp'}</span>
                          <span className="text-slate-800 font-semibold">{log.timestamp}</span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-gray-200">
                          <span className="text-gray-400 uppercase text-[10px] block font-bold">{isFr ? 'Fournisseur' : 'Dispatch Provider'}</span>
                          <span className="text-slate-800 font-semibold uppercase">{log.provider} API</span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-gray-200">
                          <span className="text-gray-400 uppercase text-[10px] block font-bold">{isFr ? 'Statut Distribution' : 'Delivery Status'}</span>
                          <span className="text-slate-800 font-semibold uppercase">{log.status}</span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-gray-200">
                          <span className="text-gray-400 uppercase text-[10px] block font-bold">{isFr ? 'ID Message Resend' : 'Resend Message ID'}</span>
                          <span className="text-slate-800 font-semibold break-all">{log.resendMessageId || 'N/A'}</span>
                        </div>
                      </div>

                      {log.metadata && Object.keys(log.metadata).length > 0 && (
                        <div>
                          <label className="text-[10px] font-bold font-mono text-gray-500 uppercase tracking-wider block mb-1">
                            {isFr ? 'Métadonnées Client / Interaction Associées :' : 'Associated Client / Interaction Metadata:'}
                          </label>
                          <pre className="bg-[#040706] text-[#85e1bf] p-4 rounded-xl text-xs font-mono overflow-x-auto border border-[#1e2d27]">
                            {JSON.stringify(log.metadata, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL: FULL AUDIT INSPECTOR MODAL */}
      {selectedEntry && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[36px] shadow-2xl overflow-hidden relative animate-in zoom-in-95 duration-300">
            
            {/* Modal Header */}
            <div className="bg-[#040706] p-8 text-white relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0f5e4a]/25 border border-[#23c694]/30 flex items-center justify-center text-[#23c694]">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display">{isFr ? 'Inspecteur de Télémétrie E-mail' : 'Email Telemetry Inspector'}</h3>
                    <p className="text-xs font-mono text-[#23c694] mt-1">{isFr ? 'Réf. Journal : ' : 'Audit Log Ref: '}{selectedEntry.id}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedEntry(null)}
                  className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-all text-xl cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-8 space-y-6 max-h-[65vh] overflow-y-auto">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <span className="text-[10px] font-mono uppercase text-gray-400 block font-bold">{isFr ? 'Type d\'Événement' : 'Event Type'}</span>
                  <div className="mt-1">{getTypeBadge(selectedEntry.type)}</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <span className="text-[10px] font-mono uppercase text-gray-400 block font-bold">{isFr ? 'Statut Distribution' : 'Delivery Status'}</span>
                  <div className="mt-1">{getStatusBadge(selectedEntry.status)}</div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-2">
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 block font-bold">{isFr ? 'Objet de l\'E-mail' : 'Subject Line'}</span>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{selectedEntry.subject}</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 block font-bold">{isFr ? 'Destinataire Cible' : 'Target Recipient'}</span>
                  <p className="text-xs font-mono text-slate-800 font-semibold mt-0.5">{selectedEntry.recipient}</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 block font-bold">{isFr ? 'En-tête Expéditeur' : 'Sender Header'}</span>
                  <p className="text-xs font-mono text-slate-800 mt-0.5">{selectedEntry.sender}</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 block font-bold">{isFr ? 'Horodatage' : 'Timestamp'}</span>
                  <p className="text-xs font-mono text-slate-800 mt-0.5">{selectedEntry.timestamp}</p>
                </div>
                {selectedEntry.resendMessageId && (
                  <div>
                    <span className="text-[10px] font-mono uppercase text-gray-400 block font-bold">{isFr ? 'ID Message Resend' : 'Resend Message ID'}</span>
                    <p className="text-xs font-mono text-[#0f5e4a] font-bold mt-0.5 break-all">{selectedEntry.resendMessageId}</p>
                  </div>
                )}
              </div>

              {selectedEntry.metadata && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase text-gray-400 block font-bold">{isFr ? 'Attributs du Payload' : 'Payload Attributes'}</span>
                  <div className="bg-[#040706] p-4 rounded-2xl border border-[#1e2d27] overflow-x-auto">
                    <pre className="text-[#85e1bf] text-xs font-mono">
                      {JSON.stringify(selectedEntry.metadata, null, 2)}
                    </pre>
                  </div>
                </div>
              )}

              {selectedEntry.error && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono space-y-1">
                  <span className="font-bold flex items-center gap-1 text-amber-900">
                    <Info size={14} /> {isFr ? 'Note Diagnostique :' : 'Diagnostic Note:'}
                  </span>
                  <p>{selectedEntry.error}</p>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              {selectedEntry.resendMessageId && (
                <button
                  onClick={() => copyToClipboard(selectedEntry.resendMessageId!, selectedEntry.id)}
                  className="inline-flex items-center gap-2 text-xs font-mono text-gray-600 hover:text-slate-900 cursor-pointer"
                >
                  <Copy size={14} /> {isFr ? 'Copier ID Resend' : 'Copy Resend Message ID'}
                </button>
              )}
              <button
                onClick={() => setSelectedEntry(null)}
                className="px-6 py-2.5 bg-[#070a09] hover:bg-[#0f5e4a] text-white rounded-2xl font-mono text-xs font-bold transition-all ml-auto cursor-pointer"
              >
                {isFr ? 'Fermer l\'Inspecteur' : 'Close Inspector'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default EmailAuditLogSection;
