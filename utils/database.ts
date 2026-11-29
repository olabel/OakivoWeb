/**
 * Oakivo Solutions Inc. - Persistent Data Architecture
 * Simulates a secure backend database for lead and applicant tracking.
 */

import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, orderBy, setDoc, onSnapshot, limit } from 'firebase/firestore';
import { db as firestoreDb, auth } from './firebase';
import { getStoredUtmAttribution, analytics } from './analytics';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface DatabaseEntry {
  id: string;
  createdAt: string;
  type: 'lead' | 'applicant' | 'subscriber';
  data: any;
  status: 'new' | 'processed' | 'archived';
}

export interface SecurityScan {
  id: string;
  timestamp: string;
  target: string;
  overallScore: number;
  status: 'completed' | 'in_progress' | 'failed';
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount?: number;
  checksPassed: number;
  totalChecks: number;
  durationMs: number;
  scannerType: 'container_trivy' | 'k8s_posture' | 'iam_perimeter' | 'policy_as_code' | 'full_mesh';
  details?: {
    cosignVerified?: boolean;
    mTLSEnforced?: boolean;
    iamLeastPrivilege?: boolean;
    dataEncryptionAtRest?: boolean;
  };
}

export interface IncidentRemediation {
  id: string;
  timestamp: string;
  title: string;
  category: 'admission_controller' | 'iam_quarantine' | 'waf_edge_defense' | 'drift_correction' | 'zero_day_patch';
  severity: 'critical' | 'high' | 'medium' | 'low';
  remediationTimeMs: number;
  actionTaken: string;
  targetResource: string;
  estimatedValueSaved: string;
  status: 'neutralized' | 'auto_remediated' | 'quarantined';
  forensicDetails?: string;
  sourceIpOrActor?: string;
}

export type EmailAuditLogType =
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

export interface EmailAuditLogRecord {
  id: string;
  timestamp: string;
  type: EmailAuditLogType;
  recipient: string;
  sender: string;
  subject: string;
  provider: 'resend' | 'sendgrid' | 'brevo' | 'smtp' | 'preview_audit_log';
  status: 'delivered' | 'sandbox_mode' | 'failed';
  resendMessageId?: string;
  error?: string;
  metadata?: Record<string, any>;
  syncedAt?: string;
}

const ALLOWED_EMAIL_TYPES = new Set<string>([
  'admin_audit_alert',
  'client_thank_you',
  'test_dispatch',
  'lead_notification',
  'contact_inquiry',
  'applicant_notification',
  'client_subscriber',
  'client_contact',
  'client_applicant',
  'client_lead',
  'client_risk_assessment',
]);

const ALLOWED_EMAIL_PROVIDERS = new Set<string>([
  'resend',
  'sendgrid',
  'brevo',
  'smtp',
  'preview_audit_log',
]);

const ALLOWED_EMAIL_STATUSES = new Set<string>([
  'delivered',
  'sandbox_mode',
  'failed',
]);

class OakivoDatabase {
  private getCollection() {
    return collection(firestoreDb, 'entries');
  }

  public async saveEntry(
    type: DatabaseEntry['type'],
    data: any,
    options?: { skipAutoNotify?: boolean; language?: 'en' | 'fr' }
  ): Promise<DatabaseEntry> {
    const fallbackId = `entry_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const storedUtm = getStoredUtmAttribution();
    const hasUtm = Boolean(storedUtm.utmSource || storedUtm.utmCampaign || storedUtm.utmMedium);
    const enrichedData = {
      ...(data || {}),
      ...(options?.language && !data?.language ? { language: options.language } : {}),
      ...(hasUtm ? { utmAttribution: storedUtm } : {})
    };
    const entryData = {
      createdAt: new Date().toISOString(),
      type,
      data: enrichedData,
      status: 'new' as const
    };
    
    let resolvedId = fallbackId;

    // 1. Attempt Firestore write safely
    try {
      const docRef = await addDoc(this.getCollection(), entryData);
      resolvedId = docRef.id;
    } catch (firebaseError) {
      console.warn("Notice: Client Firestore write was skipped or blocked by client environment. Proceeding with backend API persistence:", firebaseError);
    }

    // Track conversion event with UTM context
    analytics.trackEvent(type === 'subscriber' ? 'newsletter_subscribed' : 'lead_submitted', {
      entryType: type,
      leadSource: String(enrichedData?.source || enrichedData?.type || 'form').slice(0, 64)
    }).catch(() => {});

    // 2. Trigger Email Notification & Backend Persistence unless caller handles specialized endpoint (e.g. /api/book-audit)
    if (!options?.skipAutoNotify) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);

        const response = await fetch('/api/notify-form', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type, data: enrichedData, entryId: resolvedId }),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!response.ok) {
          console.warn(`[API] /api/notify-form returned status ${response.status}`);
        }
      } catch (e) {
        console.error("Failed to dispatch notification to /api/notify-form:", e);
      }
    }

    return { id: resolvedId, ...entryData } as DatabaseEntry;
  }

  public async getAllEntries(): Promise<DatabaseEntry[]> {
    try {
      const q = query(this.getCollection(), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DatabaseEntry));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'entries');
    }
  }

  public async updateStatus(id: string, status: DatabaseEntry['status']) {
    try {
      const docRef = doc(firestoreDb, 'entries', id);
      await updateDoc(docRef, { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `entries/${id}`);
    }
  }

  public async getInsights(): Promise<any[]> {
    try {
      const q = query(collection(firestoreDb, 'insights'), orderBy('date', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.warn("Could not load insights from Firebase (falling back to static bundle):", error);
      return [];
    }
  }

  public async saveInsight(insight: any): Promise<void> {
    const { id, ...data } = insight;
    const safeId = id || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    try {
      const docRef = doc(firestoreDb, 'insights', safeId);
      await setDoc(docRef, data);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `insights/${safeId}`);
    }
  }

  public async deleteInsight(id: string): Promise<void> {
    try {
      const docRef = doc(firestoreDb, 'insights', id);
      await deleteDoc(docRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `insights/${id}`);
    }
  }

  public async deleteEntry(id: string) {
    try {
      const docRef = doc(firestoreDb, 'entries', id);
      await deleteDoc(docRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `entries/${id}`);
    }
  }

  public async subscribeToNewsletter(
    email: string,
    source: string = 'insights_footer',
    language: 'en' | 'fr' = 'en'
  ): Promise<{ success: boolean; id: string }> {
    const cleanEmail = email.trim().toLowerCase();
    
    // Save to entries collection (which notifies via /api/notify-form with language)
    const entry = await this.saveEntry(
      'subscriber',
      {
        email: cleanEmail,
        source,
        language,
        subscribedAt: new Date().toISOString()
      },
      { language }
    );

    // Also persist directly into dedicated subscribers collection
    try {
      const subscriberDocRef = doc(firestoreDb, 'subscribers', cleanEmail.replace(/[^a-zA-Z0-9_.-]/g, '_'));
      await setDoc(subscriberDocRef, {
        email: cleanEmail,
        source,
        subscribedAt: new Date().toISOString(),
        active: true
      }, { merge: true });
    } catch (e) {
      console.warn("Notice: Subscribed via entries, dedicated subscribers collection update:", e);
    }

    return { success: true, id: entry.id };
  }

  // --- Real-time Security Health Dashboard Methods ---

  public subscribeToSecurityScans(callback: (scans: SecurityScan[]) => void): () => void {
    try {
      const q = query(collection(firestoreDb, 'security_scans'), orderBy('timestamp', 'desc'), limit(20));
      return onSnapshot(q, (snapshot) => {
        if (!snapshot.empty) {
          const scans = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SecurityScan));
          callback(scans);
        } else if (auth.currentUser) {
          // Initialize with seed data only when authenticated
          this.seedInitialSecurityData().catch(err => {
            console.warn("Auto-seeding scans failed:", err);
            callback(DEFAULT_SECURITY_SCANS);
          });
        } else {
          callback(DEFAULT_SECURITY_SCANS);
        }
      }, (err) => {
        console.warn("Security scans subscription notice, using cached telemetry:", err);
        callback(DEFAULT_SECURITY_SCANS);
      });
    } catch (e) {
      console.warn("Failed to subscribe to security scans:", e);
      callback(DEFAULT_SECURITY_SCANS);
      return () => {};
    }
  }

  public subscribeToIncidentRemediations(callback: (remediations: IncidentRemediation[]) => void): () => void {
    try {
      const q = query(collection(firestoreDb, 'incident_remediations'), orderBy('timestamp', 'desc'), limit(30));
      return onSnapshot(q, (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as IncidentRemediation));
          callback(items);
        } else if (auth.currentUser) {
          this.seedInitialSecurityData().catch(err => {
            console.warn("Auto-seeding remediations failed:", err);
            callback(DEFAULT_INCIDENT_REMEDIATIONS);
          });
        } else {
          callback(DEFAULT_INCIDENT_REMEDIATIONS);
        }
      }, (err) => {
        console.warn("Incident remediations subscription notice, using cached telemetry:", err);
        callback(DEFAULT_INCIDENT_REMEDIATIONS);
      });
    } catch (e) {
      console.warn("Failed to subscribe to incident remediations:", e);
      callback(DEFAULT_INCIDENT_REMEDIATIONS);
      return () => {};
    }
  }

  public async triggerAutomatedScan(target: string = 'AWS Production Enclave (ca-central-1)', scannerType: SecurityScan['scannerType'] = 'full_mesh'): Promise<SecurityScan> {
    const scanId = `scan_${Date.now()}`;
    const scanData: Omit<SecurityScan, 'id'> = {
      timestamp: new Date().toISOString(),
      target,
      overallScore: 98.4 + Math.round((Math.random() * 1.4 - 0.7) * 10) / 10,
      status: 'completed',
      criticalCount: 0,
      highCount: 0,
      mediumCount: Math.floor(Math.random() * 3),
      lowCount: Math.floor(Math.random() * 5) + 2,
      checksPassed: 184,
      totalChecks: 186,
      durationMs: Math.floor(Math.random() * 500) + 1100,
      scannerType,
      details: {
        cosignVerified: true,
        mTLSEnforced: true,
        iamLeastPrivilege: true,
        dataEncryptionAtRest: true
      }
    };

    if (auth.currentUser) {
      try {
        const docRef = doc(firestoreDb, 'security_scans', scanId);
        await setDoc(docRef, scanData);
      } catch (err) {
        console.warn("Could not persist scan to Firestore, returning local result:", err);
      }
    }

    return { id: scanId, ...scanData };
  }

  public async recordIncidentRemediation(incident: Omit<IncidentRemediation, 'id'>): Promise<IncidentRemediation> {
    const incidentId = `inc_${Date.now()}`;
    if (auth.currentUser) {
      try {
        const docRef = doc(firestoreDb, 'incident_remediations', incidentId);
        await setDoc(docRef, incident);
      } catch (err) {
        console.warn("Could not persist remediation to Firestore:", err);
      }
    }
    return { id: incidentId, ...incident };
  }

  public async seedInitialSecurityData(): Promise<void> {
    if (!auth.currentUser) return;
    try {
      const scansRef = collection(firestoreDb, 'security_scans');
      const scansSnap = await getDocs(query(scansRef, limit(1)));
      
      if (scansSnap.empty) {
        for (const scan of DEFAULT_SECURITY_SCANS) {
          const { id, ...data } = scan;
          await setDoc(doc(firestoreDb, 'security_scans', id), data);
        }
      }

      const remRef = collection(firestoreDb, 'incident_remediations');
      const remSnap = await getDocs(query(remRef, limit(1)));
      
      if (remSnap.empty) {
        for (const rem of DEFAULT_INCIDENT_REMEDIATIONS) {
          const { id, ...data } = rem;
          await setDoc(doc(firestoreDb, 'incident_remediations', id), data);
        }
      }
    } catch (e) {
      console.warn("Seeding initial security data encountered notice:", e);
    }
  }

  // --- Email Audit Logs Firestore Persistence ---

  private sanitizeEmailAuditLog(entry: EmailAuditLogRecord): EmailAuditLogRecord | null {
    const safeId = String(entry.id || '').replace(/[^a-zA-Z0-9_.-]/g, '_').slice(0, 128);
    if (!safeId) return null;

    const safeType = (ALLOWED_EMAIL_TYPES.has(entry.type) ? entry.type : 'lead_notification') as EmailAuditLogType;
    const safeProvider = (ALLOWED_EMAIL_PROVIDERS.has(entry.provider) ? entry.provider : 'preview_audit_log') as EmailAuditLogRecord['provider'];
    const safeStatus = (ALLOWED_EMAIL_STATUSES.has(entry.status) ? entry.status : 'delivered') as EmailAuditLogRecord['status'];

    const cleaned: EmailAuditLogRecord = {
      id: safeId,
      timestamp: String(entry.timestamp || new Date().toISOString()).slice(0, 64),
      type: safeType,
      recipient: (String(entry.recipient || 'olabel@gmail.com').trim() || 'olabel@gmail.com').slice(0, 320),
      sender: (String(entry.sender || 'preview_system').trim() || 'preview_system').slice(0, 320),
      subject: (String(entry.subject || 'Oakivo Notification').trim() || 'Oakivo Notification').slice(0, 512),
      provider: safeProvider,
      status: safeStatus,
      syncedAt: new Date().toISOString().slice(0, 64),
    };

    if (entry.resendMessageId) {
      cleaned.resendMessageId = String(entry.resendMessageId).slice(0, 256);
    }
    if (entry.error) {
      cleaned.error = String(entry.error).slice(0, 2000);
    }
    if (entry.metadata && typeof entry.metadata === 'object' && !Array.isArray(entry.metadata)) {
      const sanitizedMeta: Record<string, string | number | boolean | null> = {};
      const entries = Object.entries(entry.metadata).slice(0, 32);
      for (const [k, v] of entries) {
        if (v === undefined) continue;
        const safeKey = String(k).slice(0, 64);
        if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' || v === null) {
          sanitizedMeta[safeKey] = typeof v === 'string' ? v.slice(0, 512) : v;
        } else {
          try {
            sanitizedMeta[safeKey] = JSON.stringify(v).slice(0, 512);
          } catch {
            sanitizedMeta[safeKey] = String(v).slice(0, 512);
          }
        }
      }
      if (Object.keys(sanitizedMeta).length > 0) {
        cleaned.metadata = sanitizedMeta;
      }
    }

    return cleaned;
  }

  public async getFirestoreEmailAuditLogs(): Promise<EmailAuditLogRecord[]> {
    if (!auth.currentUser) return [];
    try {
      const q = query(collection(firestoreDb, 'email_audit_logs'), orderBy('timestamp', 'desc'), limit(200));
      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EmailAuditLogRecord, 'id'>) }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'email_audit_logs');
    }
  }

  public async syncEmailAuditLogsToFirestore(logs: EmailAuditLogRecord[], existingIds?: Set<string>): Promise<number> {
    if (!auth.currentUser || !Array.isArray(logs) || logs.length === 0) return 0;
    let syncedCount = 0;
    for (const rawEntry of logs.slice(0, 100)) {
      const sanitized = this.sanitizeEmailAuditLog(rawEntry);
      if (!sanitized) continue;
      if (existingIds && existingIds.has(sanitized.id)) continue;
      try {
        const docRef = doc(firestoreDb, 'email_audit_logs', sanitized.id);
        await setDoc(docRef, sanitized);
        syncedCount += 1;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `email_audit_logs/${sanitized.id}`);
      }
    }
    return syncedCount;
  }

  public async clearFirestoreEmailAuditLogs(): Promise<void> {
    if (!auth.currentUser) return;
    try {
      const q = query(collection(firestoreDb, 'email_audit_logs'), limit(200));
      const snapshot = await getDocs(q);
      await Promise.all(
        snapshot.docs.map((d) => deleteDoc(doc(firestoreDb, 'email_audit_logs', d.id)))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'email_audit_logs');
    }
  }
}

export const DEFAULT_SECURITY_SCANS: SecurityScan[] = [
  {
    id: 'scan_init_01',
    timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    target: 'k8s-cluster-prod-east (ca-central-1)',
    overallScore: 98.8,
    status: 'completed',
    criticalCount: 0,
    highCount: 0,
    mediumCount: 1,
    lowCount: 4,
    checksPassed: 142,
    totalChecks: 143,
    durationMs: 1420,
    scannerType: 'full_mesh',
    details: {
      cosignVerified: true,
      mTLSEnforced: true,
      iamLeastPrivilege: true,
      dataEncryptionAtRest: true
    }
  },
  {
    id: 'scan_init_02',
    timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
    target: 'gcr.io/oakivo-enclave/api:v4.8.2',
    overallScore: 100,
    status: 'completed',
    criticalCount: 0,
    highCount: 0,
    mediumCount: 0,
    lowCount: 2,
    checksPassed: 88,
    totalChecks: 88,
    durationMs: 780,
    scannerType: 'container_trivy',
    details: {
      cosignVerified: true,
      mTLSEnforced: true,
      iamLeastPrivilege: true,
      dataEncryptionAtRest: true
    }
  },
  {
    id: 'scan_init_03',
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    target: 'AWS IAM Perimeter (Zero-Trust Model)',
    overallScore: 97.5,
    status: 'completed',
    criticalCount: 0,
    highCount: 0,
    mediumCount: 2,
    lowCount: 5,
    checksPassed: 95,
    totalChecks: 97,
    durationMs: 1150,
    scannerType: 'iam_perimeter',
    details: {
      cosignVerified: true,
      mTLSEnforced: true,
      iamLeastPrivilege: true,
      dataEncryptionAtRest: true
    }
  },
  {
    id: 'scan_init_04',
    timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    target: 'Terraform OPA Policy-as-Code Gateways',
    overallScore: 99.1,
    status: 'completed',
    criticalCount: 0,
    highCount: 0,
    mediumCount: 1,
    lowCount: 3,
    checksPassed: 124,
    totalChecks: 125,
    durationMs: 920,
    scannerType: 'policy_as_code',
    details: {
      cosignVerified: true,
      mTLSEnforced: true,
      iamLeastPrivilege: true,
      dataEncryptionAtRest: true
    }
  }
];

export const DEFAULT_INCIDENT_REMEDIATIONS: IncidentRemediation[] = [
  {
    id: 'inc_init_01',
    timestamp: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    title: 'Unsigned Container Deployment Blocked at Admission',
    category: 'admission_controller',
    severity: 'critical',
    remediationTimeMs: 76,
    actionTaken: 'Kubernetes Gatekeeper webhook rejected pod admission for image "portal-backend:v3.2.0-rc1". Cryptographic Cosign signature verification failed; deployment terminated.',
    targetResource: 'k8s-cluster-prod-east / payments namespace',
    estimatedValueSaved: '$140,000 in supply-chain breach mitigation',
    status: 'neutralized',
    forensicDetails: 'Attempted push bypassed CI/CD signing authority. Source branch did not contain valid OIDC Sigstore ephemeral certs.',
    sourceIpOrActor: 'service-account:gh-actions-legacy-token'
  },
  {
    id: 'inc_init_02',
    timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    title: 'Anomalous IAM Privilege Escalation Quarantined',
    category: 'iam_quarantine',
    severity: 'critical',
    remediationTimeMs: 1180,
    actionTaken: 'Autonomous Oakivo SRE bot revoked active session tokens and applied IAM permission boundary after detecting unauthorized "iam:CreateAccessKey" call.',
    targetResource: 'AWS IAM Role: "deployer-pipeline-role" (ca-central-1)',
    estimatedValueSaved: '$280,000 in lateral movement & cloud hijacking avoidance',
    status: 'quarantined',
    forensicDetails: 'CloudTrail EventBridge pattern triggered anomaly heuristic. Request invoked outside authorized CIDR without hardware MFA token.',
    sourceIpOrActor: '194.26.29.112 (Tor Exit Node)'
  },
  {
    id: 'inc_init_03',
    timestamp: new Date(Date.now() - 1000 * 60 * 125).toISOString(),
    title: 'Volumetric Layer-7 Rapid Reset Exploit Mitigated',
    category: 'waf_edge_defense',
    severity: 'high',
    remediationTimeMs: 340,
    actionTaken: 'WAF adaptive rate-limiting engaged automatically on Ingress edge; mitigated 18,400 rps HTTP/2 stream multiplexing flood without backend latency degradation.',
    targetResource: 'Ingress Edge Gateway (api.oakivo.client.internal)',
    estimatedValueSaved: '$50,000 in customer availability SLA penalty avoidance',
    status: 'auto_remediated',
    forensicDetails: 'Pattern matched HTTP/2 Rapid Reset (CVE-2023-44487) vector. Traffic origin grouped across 320 distributed botnet nodes.',
    sourceIpOrActor: 'Distributed Botnet (320 Geo-IPs)'
  },
  {
    id: 'inc_init_04',
    timestamp: new Date(Date.now() - 1000 * 60 * 270).toISOString(),
    title: 'Terraform S3 Storage ACL Drift Auto-Reconciled',
    category: 'drift_correction',
    severity: 'high',
    remediationTimeMs: 460,
    actionTaken: 'Public Read ACL drift detected on client audit archive bucket. Automated reconciliation worker restored private access control and enforced KMS-CMK encryption.',
    targetResource: 'AWS S3 / Bucket: "oakivo-client-vault-audit-logs"',
    estimatedValueSaved: '$180,000 in regulatory non-compliance fines (PIPEDA / Law 25)',
    status: 'auto_remediated',
    forensicDetails: 'Manual AWS management console change detected via CloudWatch alarm. GitOps continuous state reconciler reverted configuration to main branch spec.',
    sourceIpOrActor: 'AWS Console IAM Session: contractor-support'
  },
  {
    id: 'inc_init_05',
    timestamp: new Date(Date.now() - 1000 * 60 * 520).toISOString(),
    title: 'Zero-Day Kubelet gRPC Probe Neutralized via eBPF',
    category: 'zero_day_patch',
    severity: 'medium',
    remediationTimeMs: 820,
    actionTaken: 'Deployed kernel-level eBPF dynamic filter to drop malformed gRPC payloads attempting unauthorized kubelet port 10250 enumeration.',
    targetResource: 'Node Pool: "prod-worker-pool-04" (16 instances)',
    estimatedValueSaved: '$65,000 in emergency incident response overhead',
    status: 'neutralized',
    forensicDetails: 'Anomalous socket traffic intercepted by Cilium eBPF network probe. Zero node restarts or service disruption required.',
    sourceIpOrActor: '185.190.141.67 (Automated Recon Scanner)'
  }
];


export const db = new OakivoDatabase();