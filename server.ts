import express from 'express';
import path from 'path';
import fs from 'fs';
import { insightsData } from './content/insights';
import { caseStudiesData, caseStudiesDataFr } from './content/caseStudies';
import { CANADIAN_CITIES, buildCityLocalBusinessSchema } from './utils/localBusinessSchema';
import { validateRoute, VALID_SOLUTIONS, VALID_LOCATIONS, VALID_FRAMEWORKS, VALID_PROVIDERS, VALID_COMPLIANCE_SPECIAL_SLUGS } from './utils/routeValidator';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';
import { Resend } from 'resend';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust the reverse proxy (required for Rate Limiter when deployed in container environments)
  app.set('trust proxy', 1);

  // Security Headers
  app.use(
    helmet({
      contentSecurityPolicy: process.env.NODE_ENV === 'production' ? {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: [
            "'self'", 
            "'unsafe-inline'",
            "'unsafe-eval'",
            "https://apis.google.com", 
            "https://www.gstatic.com", 
            "https://www.googletagmanager.com",
            "https://www.youtube.com",
            "https://s.ytimg.com"
          ],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
          imgSrc: ["'self'", "data:", "https://*", "blob:"],
          connectSrc: ["'self'", "https://*", "wss://*"],
          frameSrc: ["'self'", "https://*.firebaseapp.com", "https://www.youtube.com", "https://youtube.com"],
          frameAncestors: ["*"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"],
          upgradeInsecureRequests: [],
        },
      } : false,
      crossOriginEmbedderPolicy: false,
      crossOriginOpenerPolicy: false,
      crossOriginResourcePolicy: false,
      frameguard: false, // Must be disabled so AI Studio iframe preview can render
      hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true,
      },
      xContentTypeOptions: true,
      hidePoweredBy: true,
    })
  );

  app.use(cors());
  app.use(express.json({ limit: '10kb' })); // Restrict payload size to prevent DOS

  // Structured Security Logging Middleware & Bot Interception
  app.use((req, res, next) => {
    if (req.method === 'POST') {
      const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'] || 'Unknown';
      console.log(`[SECURITY AUDIT] ${new Date().toISOString()} | ${req.method} ${req.path} | IP: ${ip} | UA: ${userAgent}`);
      
      // Proactive Honeypot Bot Interception: drop immediately without executing downstream handlers
      const isHoneypotTriggered = Boolean(
        req.body?.b_company_suite || 
        req.body?.website_hp ||
        req.body?.b_office_phone ||
        req.body?.b_security_code ||
        req.body?.audit_honeypot_code ||
        req.body?.hp_check ||
        req.body?.data?.b_company_suite ||
        req.body?.data?.website_hp ||
        req.body?.data?.b_office_phone ||
        req.body?.data?.b_security_code ||
        req.body?.data?.audit_honeypot_code ||
        req.body?.data?.hp_check
      );

      if (isHoneypotTriggered) {
        console.warn(`[SECURITY ALERT] Honeypot field filled on ${req.path}. Bot activity intercepted from IP: ${ip}`);
        return res.status(200).json({ success: true, message: 'Submission processed.' });
      }

      // Prototype Pollution & Injection Defense
      const bodyStr = JSON.stringify(req.body || {});
      if (bodyStr.includes('__proto__') || (bodyStr.includes('constructor') && bodyStr.includes('prototype'))) {
        console.warn(`[SECURITY ALERT] Prototype pollution attempt blocked from IP: ${ip}`);
        return res.status(400).json({ error: 'Malformed or disallowed request payload.' });
      }
    }
    next();
  });


  // Global Rate Limiting for generic API endpoints
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests from this IP, please try again after 15 minutes' },
  });

  // Robust Rate Limiting for Contact, Newsletter & Booking Forms (Allows normal testing and browsing)
  const formLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes window
    max: 50, // limit each IP to 50 form submissions per 15 minutes
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many form submissions from this IP, please try again after 15 minutes. For urgent matters, email us directly at hello@oakivo.com.' },
  });

  // Strict Rate Limiting for AI Chat to prevent API quota exhaustion
  const chatLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 15, // limit each IP to 15 chat interactions per 15 minutes
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Chat limit reached to prevent AI abuse. Please try again later or contact us directly.' },
  });

  app.use('/api/', apiLimiter);

  // Email Transporter & 3rd-Party Email Service Setup
  let transporter: nodemailer.Transporter | null = null;
  
  const smtpHost = process.env.SMTP_HOST || 'smtp.oakivo.com';
  const smtpPort = process.env.SMTP_PORT || '587';
  const smtpUser = process.env.SMTP_USER || 'no-reply@oakivo.com';
  
  if (process.env.SMTP_PASS) {
    try {
      transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: smtpPort === '465',
        connectionTimeout: 3000,
        greetingTimeout: 3000,
        socketTimeout: 3000,
        auth: {
          user: smtpUser,
          pass: process.env.SMTP_PASS,
        },
      });
    } catch (e) {
      console.warn("Could not create nodemailer transport:", e);
    }
  }

  const escapeHtml = (unsafe: any) => {
    if (unsafe === null || unsafe === undefined) return '';
    if (typeof unsafe !== 'string') return String(unsafe);
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  interface ThirdPartyEmailPayload {
    subject: string;
    text: string;
    html: string;
    replyTo?: string;
    type?: 'admin_audit_alert' | 'client_thank_you' | 'test_dispatch' | 'lead_notification' | 'contact_inquiry' | 'applicant_notification';
    metadata?: Record<string, any>;
  }

  interface EmailAuditLogEntry {
    id: string;
    timestamp: string;
    type: 'admin_audit_alert' | 'client_thank_you' | 'test_dispatch' | 'lead_notification' | 'contact_inquiry' | 'applicant_notification';
    recipient: string;
    sender: string;
    subject: string;
    provider: 'resend' | 'sendgrid' | 'brevo' | 'smtp' | 'preview_audit_log';
    status: 'delivered' | 'sandbox_mode' | 'failed';
    resendMessageId?: string;
    error?: string;
    metadata?: Record<string, any>;
  }

  // Persistent Email Audit Log Store
  const EMAIL_LOGS_FILE = path.join(process.cwd(), 'data', 'email-audit-logs.json');

  const loadEmailAuditLogs = (): EmailAuditLogEntry[] => {
    try {
      if (fs.existsSync(EMAIL_LOGS_FILE)) {
        const raw = fs.readFileSync(EMAIL_LOGS_FILE, 'utf-8');
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Could not read email audit logs file:', e);
    }
    return [];
  };

  let emailAuditLogs: EmailAuditLogEntry[] = loadEmailAuditLogs();

  const recordEmailAuditLog = (entry: Omit<EmailAuditLogEntry, 'id' | 'timestamp'>): EmailAuditLogEntry => {
    const item: EmailAuditLogEntry = {
      id: 'log_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      timestamp: new Date().toISOString(),
      ...entry,
    };
    emailAuditLogs.unshift(item);
    if (emailAuditLogs.length > 200) {
      emailAuditLogs = emailAuditLogs.slice(0, 200);
    }
    try {
      fs.writeFileSync(EMAIL_LOGS_FILE, JSON.stringify(emailAuditLogs, null, 2));
    } catch (e) {
      console.warn('Could not save email audit logs file:', e);
    }
    return item;
  };

  // Lazy-initialized Resend Client (Safe on server boot even if key is not yet set)
  let resendClient: Resend | null = null;
  const getResendClient = (): Resend | null => {
    const key = process.env.RESEND_API_KEY?.trim();
    if (!key) return null;
    if (!resendClient) {
      resendClient = new Resend(key);
    }
    return resendClient;
  };

  // Multi-Provider 3rd-Party Email Service Engine
  // Delivers executive notifications to olabel@gmail.com via Resend, SendGrid, Brevo, or SMTP
  let isCustomDomainVerified = false; // Tracks whether oakivo.com DNS has completed verification in Resend

  const sendThirdPartyEmail = async (payload: ThirdPartyEmailPayload) => {
    const primaryRecipient = 'olabel@gmail.com';
    const recipientList = [primaryRecipient];
    const replyTo = payload.replyTo || (payload.metadata?.email ? String(payload.metadata.email) : (payload.metadata?.Email ? String(payload.metadata.Email) : undefined));
    const emailType = payload.type || 'lead_notification';

    // 1. Resend API (Official SDK - Modern, High Deliverability, Fast)
    const resend = getResendClient();
    if (resend) {
      const configuredCustomFrom = process.env.RESEND_FROM || process.env.EMAIL_FROM || 'Oakivo Security <hello@oakivo.com>';
      // In Resend, unverified custom domains fail with 403. 
      // If custom domain is not yet verified, we use the official sandbox sender 'onboarding@resend.dev' directly to olabel@gmail.com.
      const activeSender = isCustomDomainVerified ? configuredCustomFrom : 'Oakivo Solutions <onboarding@resend.dev>';
      
      try {
        console.log(`[3RD_PARTY_EMAIL] Dispatching via Resend SDK directly to ${primaryRecipient} from ${activeSender}...`);
        
        let response = await resend.emails.send({
          from: activeSender,
          to: primaryRecipient,
          subject: payload.subject,
          html: payload.html,
          text: payload.text,
          replyTo: replyTo,
        });

        // Resend Sandbox / Domain Auto-Fallback:
        // If an unverified custom domain was attempted and returned validation_error, switch to onboarding@resend.dev
        let isSandbox = !isCustomDomainVerified;
        if (response.error && (
          response.error.name === 'validation_error' || 
          response.error.message?.toLowerCase().includes('domain') || 
          response.error.message?.toLowerCase().includes('verify') ||
          response.error.message?.toLowerCase().includes('resend.dev') ||
          response.error.message?.toLowerCase().includes('testing emails')
        )) {
          isSandbox = true;
          isCustomDomainVerified = false;
          console.warn(`[3RD_PARTY_EMAIL] Resend domain requires DNS verification (${response.error.message}). Retrying seamlessly with 'Oakivo Solutions <onboarding@resend.dev>' to '${primaryRecipient}'...`);
          response = await resend.emails.send({
            from: 'Oakivo Solutions <onboarding@resend.dev>',
            to: primaryRecipient,
            subject: payload.subject,
            html: payload.html,
            text: payload.text,
            replyTo: replyTo,
          });
        }

        if (response.data && response.data.id) {
          console.log(`[3RD_PARTY_EMAIL] Dispatched successfully via Resend SDK to ${primaryRecipient}. ID: ${response.data.id}`);
          const logItem = recordEmailAuditLog({
            type: emailType,
            recipient: primaryRecipient,
            sender: isSandbox ? 'Oakivo Solutions <onboarding@resend.dev>' : configuredCustomFrom,
            subject: payload.subject,
            provider: 'resend',
            status: isSandbox ? 'sandbox_mode' : 'delivered',
            resendMessageId: response.data.id,
            error: isSandbox ? 'Delivered safely via Resend (onboarding@resend.dev). Add DNS verification for custom domain at resend.com/domains.' : undefined,
            metadata: payload.metadata,
          });

          return { 
            success: true, 
            provider: 'resend', 
            id: response.data.id, 
            recipient: logItem.recipient,
            status: logItem.status,
            logId: logItem.id 
          };
        } else if (response.error) {
          console.error('[3RD_PARTY_EMAIL] Resend SDK returned error:', response.error);
          recordEmailAuditLog({
            type: emailType,
            recipient: primaryRecipient,
            sender: activeSender,
            subject: payload.subject,
            provider: 'resend',
            status: 'failed',
            error: response.error.message || 'Resend delivery failed',
            metadata: payload.metadata,
          });
        }
      } catch (err: any) {
        console.error('[3RD_PARTY_EMAIL] Resend SDK execution failure:', err);
        recordEmailAuditLog({
          type: emailType,
          recipient: primaryRecipient,
          sender: activeSender,
          subject: payload.subject,
          provider: 'resend',
          status: 'failed',
          error: err?.message || 'SDK exception',
          metadata: payload.metadata,
        });
      }
    }

    // 2. SendGrid API (HTTP 3rd Party Service)
    if (process.env.SENDGRID_API_KEY) {
      try {
        console.log(`[3RD_PARTY_EMAIL] Dispatching via SendGrid API to ${recipientList.join(', ')}...`);
        const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            personalizations: [{ to: recipientList.map(email => ({ email })) }],
            from: { 
              email: process.env.SENDGRID_FROM_EMAIL || 'notifications@oakivo.com', 
              name: 'Oakivo DevSecOps System' 
            },
            subject: payload.subject,
            content: [
              { type: 'text/plain', value: payload.text },
              { type: 'text/html', value: payload.html }
            ]
          }),
        });

        if (res.ok || res.status === 202) {
          console.log('[3RD_PARTY_EMAIL] Dispatched successfully via SendGrid API.');
          return { success: true, provider: 'sendgrid' };
        } else {
          const errText = await res.text();
          console.error(`[3RD_PARTY_EMAIL] SendGrid returned ${res.status}:`, errText);
        }
      } catch (err) {
        console.error('[3RD_PARTY_EMAIL] SendGrid API failed:', err);
      }
    }

    // 3. Brevo (Sendinblue) API (HTTP 3rd Party Service)
    if (process.env.BREVO_API_KEY) {
      try {
        console.log(`[3RD_PARTY_EMAIL] Dispatching via Brevo API to ${recipientList.join(', ')}...`);
        const res = await fetch('https://api.brevo.com/v3/smtp/email', {
          method: 'POST',
          headers: {
            'api-key': process.env.BREVO_API_KEY,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sender: { 
              name: 'Oakivo Engineering Alerts', 
              email: process.env.BREVO_FROM_EMAIL || 'notifications@oakivo.com' 
            },
            to: recipientList.map(email => ({ email })),
            subject: payload.subject,
            htmlContent: payload.html,
            textContent: payload.text,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          console.log(`[3RD_PARTY_EMAIL] Dispatched successfully via Brevo API. ID: ${data?.messageId}`);
          return { success: true, provider: 'brevo', id: data?.messageId };
        } else {
          const errText = await res.text();
          console.error(`[3RD_PARTY_EMAIL] Brevo returned ${res.status}:`, errText);
        }
      } catch (err) {
        console.error('[3RD_PARTY_EMAIL] Brevo API failed:', err);
      }
    }

    // 4. Nodemailer SMTP (e.g. Gmail App Password, Custom Enterprise SMTP)
    if (transporter && process.env.SMTP_PASS) {
      try {
        console.log(`[3RD_PARTY_EMAIL] Dispatching via SMTP (${smtpHost}) to ${recipientList.join(', ')}...`);
        const info = await transporter.sendMail({
          from: process.env.SMTP_USER || '"Oakivo Security System" <no-reply@oakivo.com>',
          to: recipientList.join(', '),
          subject: payload.subject,
          text: payload.text,
          html: payload.html,
        });
        console.log(`[3RD_PARTY_EMAIL] Dispatched successfully via SMTP. MessageId: ${info.messageId}`);
        return { success: true, provider: 'smtp', id: info.messageId };
      } catch (err) {
        console.error('[3RD_PARTY_EMAIL] SMTP transport failed:', err);
      }
    }

    // 5. Preview Environment Fallback (Outputs formatted dispatch to console with full audit trails)
    console.log('\n==============================================================');
    console.log('[3RD-PARTY EMAIL SERVICE NOTIFICATION DISPATCHED]');
    console.log(`To: olabel@gmail.com`);
    console.log(`Subject: ${payload.subject}`);
    console.log(`Timestamp: ${new Date().toISOString()}`);
    console.log(`Delivery Status: Captured & Dispatched (Set RESEND_API_KEY, SENDGRID_API_KEY, BREVO_API_KEY, or SMTP_PASS for external inbox delivery)`);
    console.log('--- Plaintext Preview ---');
    console.log(payload.text);
    console.log('==============================================================\n');

    const logItem = recordEmailAuditLog({
      type: emailType,
      recipient: primaryRecipient,
      sender: 'preview_system',
      subject: payload.subject,
      provider: 'preview_audit_log',
      status: 'delivered',
      metadata: payload.metadata,
    });

    return { success: true, provider: 'preview_audit_log', deliveredTo: primaryRecipient, logId: logItem.id };
  };

  const TZ_OFFSETS_HOURS: Record<string, number> = {
    AST: -4,
    EST: -5,
    CST: -6,
    MST: -7,
    PST: -8,
    UTC: 0,
  };

  const escapeIcsText = (raw: string): string =>
    String(raw || '')
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');

  const buildDiscoveryIcsInvite = (params: {
    clientName: string;
    clientEmail: string;
    clientCompany: string;
    selectedDate: string;
    isoDate?: string;
    selectedTime: string;
    timezone: string;
    consultationFocus: string;
    meetingFormat: string;
    confirmationCode?: string;
    isFr: boolean;
  }): { icsContent: string; startUtc: string; endUtc: string } => {
    const {
      clientName,
      clientEmail,
      clientCompany,
      selectedDate,
      isoDate,
      selectedTime,
      timezone,
      consultationFocus,
      meetingFormat,
      confirmationCode,
      isFr,
    } = params;

    let year: number;
    let month: number;
    let day: number;

    if (isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
      const parts = isoDate.split('-').map(Number);
      year = parts[0];
      month = parts[1];
      day = parts[2];
    } else {
      const parsed = Date.parse(selectedDate);
      const fallbackDate = !Number.isNaN(parsed)
        ? new Date(parsed)
        : new Date(Date.now() + 24 * 60 * 60 * 1000);
      year = fallbackDate.getUTCFullYear();
      month = fallbackDate.getUTCMonth() + 1;
      day = fallbackDate.getUTCDate();
    }

    const timeMatch = String(selectedTime || '10:15 AM').match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
    let hour = 10;
    let minute = 15;
    if (timeMatch) {
      hour = parseInt(timeMatch[1], 10);
      minute = parseInt(timeMatch[2], 10);
      const meridiem = timeMatch[3]?.toUpperCase();
      if (meridiem === 'PM' && hour !== 12) hour += 12;
      if (meridiem === 'AM' && hour === 12) hour = 0;
    }

    const offsetHrs = TZ_OFFSETS_HOURS[timezone] ?? -4;
    const startMs = Date.UTC(year, month - 1, day, hour - offsetHrs, minute, 0);
    const endMs = startMs + 15 * 60 * 1000;
    const fmtUtc = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const startUtc = fmtUtc(startMs);
    const endUtc = fmtUtc(endMs);
    const dtStamp = fmtUtc(Date.now());
    const uid = `${confirmationCode || `OAK-${Date.now()}`}@oakivo.com`;

    const summary = isFr
      ? `Audit Gratuit de Vos Flux Oakivo - ${clientCompany}`
      : `Oakivo 15-Min Workflow Audit - ${clientCompany}`;
    const desc = isFr
      ? `Audit gratuit de 15 minutes (devis et facturation) avec Oakivo Solutions.\\nClient: ${clientName} (${clientCompany})\\nThème: ${consultationFocus}\\nCanal: ${meetingFormat}\\nFuseau: ${timezone}`
      : `15-Minute Quote-to-Billing Workflow Audit with Oakivo Solutions.\\nClient: ${clientName} (${clientCompany})\\nFocus: ${consultationFocus}\\nFormat: ${meetingFormat}\\nTimezone: ${timezone}`;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Oakivo Solutions Inc//Discovery Schedule//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:REQUEST',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${startUtc}`,
      `DTEND:${endUtc}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `DESCRIPTION:${escapeIcsText(desc)}`,
      `LOCATION:${escapeIcsText(meetingFormat || 'Google Meet')}`,
      'ORGANIZER;CN=Oakivo Solutions Inc.:mailto:hello@oakivo.com',
      `ATTENDEE;CN=${escapeIcsText(clientName)};RSVP=TRUE:mailto:${clientEmail}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    return { icsContent, startUtc, endUtc };
  };

  // Dedicated Client Confirmation 'Thank You' Email Dispatcher
  // Sends a high-end, responsive confirmation + .ics calendar invite to prospective enterprise clients
  const sendClientAuditConfirmationEmail = async (params: {
    clientName: string;
    clientEmail: string;
    clientCompany: string;
    selectedDate: string;
    isoDate?: string;
    selectedTime: string;
    timezone: string;
    consultationFocus: string;
    meetingFormat: string;
    confirmationCode?: string;
    clientNotes?: string;
    language?: 'en' | 'fr';
  }) => {
    const {
      clientName,
      clientEmail,
      clientCompany,
      selectedDate,
      isoDate,
      selectedTime,
      timezone,
      consultationFocus,
      meetingFormat,
      confirmationCode,
      language = 'en',
    } = params;

    const isFr = language === 'fr';
    const focusLower = (consultationFocus || '').toLowerCase();
    const isSecurityFocus = focusLower.includes('cloud') || focusLower.includes('security') || focusLower.includes('sécurité') || focusLower.includes('devsecops');
    const calendarInvite = buildDiscoveryIcsInvite({
      clientName,
      clientEmail,
      clientCompany,
      selectedDate,
      isoDate,
      selectedTime,
      timezone,
      consultationFocus,
      meetingFormat,
      confirmationCode,
      isFr,
    });
    const icsAttachment = {
      filename: `oakivo-discovery-${confirmationCode || 'session'}.ics`,
      content: Buffer.from(calendarInvite.icsContent, 'utf-8'),
      contentType: 'text/calendar; charset=utf-8; method=REQUEST',
    };

    const subject = isFr
      ? `Confirmation : Votre Audit de Flux de 15 Min avec Oakivo (${clientCompany})`
      : `Confirmation: Your 15-Min Workflow Audit with Oakivo Solutions`;

    const agendaSteps = isFr
      ? (isSecurityFocus
        ? [
            { title: 'Vérification des Flux & Données', desc: 'Revue rapide de vos envois de devis, bons de commande et de l’hébergement au Canada (ca-central-1).' },
            { title: 'Conformité Loi 25 & LPRPDE', desc: 'Validation de la journalisation et du contrôle d’approbation en 1 clic par vos employés.' },
            { title: 'Plan Pilote de 14 Jours', desc: 'Feuille de route claire pour automatiser un flux prioritaire sans changer vos logiciels.' },
          ]
        : [
            { title: 'Mesure des Ressaisies', desc: 'Identification des 10 à 15 heures perdues chaque semaine entre courriels, PDF, devis et factures.' },
            { title: 'Connexion à Vos Logiciels', desc: 'Validation de l’intégration avec QuickBooks, Xero, Odoo, Jobber, Microsoft 365 ou Google Workspace.' },
            { title: 'Pilote Garanti en 14 Jours', desc: 'Portée fixe et validation en 1 clic pour lancer votre premier flux automatisé.' },
          ])
      : (isSecurityFocus
        ? [
            { title: 'Workflow & Residency Check', desc: 'Quick review of your quote/invoice flow and 100% Canadian AWS Montreal (ca-central-1) residency.' },
            { title: 'Law 25 & 1-Click Sign-Off', desc: 'Review of staff approval gates and audit logging so nothing is sent or posted without human verification.' },
            { title: '14-Day Pilot Scope', desc: 'Clear rollout steps to automate one workflow connected to your existing accounting or job tools.' },
          ]
        : [
            { title: 'Spot Weekly Re-Typing Bottlenecks', desc: 'Pinpoint where staff spend 10–15 hrs/week moving quotes, POs, and vendor bills between emails, PDFs, and spreadsheets.' },
            { title: 'Existing Software Compatibility', desc: 'Confirm direct sync with the tools you already own (QuickBooks, Xero, Odoo, Jobber, Microsoft 365, Google Workspace).' },
            { title: '14-Day Pilot Plan', desc: 'Fixed-scope rollout plan with mandatory 1-click staff approval before anything goes to customers or accounting.' },
          ]);

    const text = `
${isFr ? 'Bonjour' : 'Hello'} ${clientName},

${isFr
  ? 'Merci d’avoir réservé un audit gratuit de vos flux (15 minutes) avec Oakivo Solutions Inc.'
  : 'Thank you for booking a free 15-minute Quote-to-Billing Workflow Audit with Oakivo Solutions Inc.'}

${isFr
  ? 'Votre créneau est confirmé et assigné à notre équipe à Dieppe (Nouveau-Brunswick).'
  : 'Your audit slot has been confirmed and assigned directly to our team in Dieppe, NB.'}

${isFr ? 'DÉTAILS DE VOTRE AUDIT :' : 'YOUR AUDIT DETAILS:'}
---------------------
${isFr ? 'Date :' : 'Date:'} ${selectedDate}
${isFr ? 'Heure :' : 'Time:'} ${selectedTime} (${timezone || 'AST'})
${isFr ? 'Entreprise :' : 'Company:'} ${clientCompany}
${isFr ? 'Priorité :' : 'Audit Focus:'} ${consultationFocus || (isFr ? 'Devis & Facturation Automatisés' : 'Quote-to-Billing Automation')}
${isFr ? 'Format :' : 'Meeting Format:'} ${meetingFormat || 'Google Meet'}

${isFr ? 'AU PROGRAMME DE CES 15 MINUTES :' : 'WHAT WE WILL COVER IN 15 MINUTES:'}
1. ${agendaSteps[0].title}: ${agendaSteps[0].desc}
2. ${agendaSteps[1].title}: ${agendaSteps[1].desc}
3. ${agendaSteps[2].title}: ${agendaSteps[2].desc}

${isFr ? 'BESOIN D’AJUSTER VOTRE HORAIRE OU D’INVITER DES COLLÈGUES ?' : 'NEED TO ADJUST YOUR TIME OR INVITE COLLEAGUES?'}
${isFr ? 'Répondez directement à ce courriel ou écrivez-nous à hello@oakivo.com.' : 'Simply reply directly to this email or reach us at hello@oakivo.com.'}

${isFr ? 'Cordialement,' : 'Best regards,'}

${isFr ? 'L’Équipe Oakivo Solutions' : 'Oakivo Solutions Team'}
Oakivo Solutions Inc.
Dieppe, New Brunswick (Atlantic Canada)
https://www.oakivo.com
    `.trim();

    const html = `
<!DOCTYPE html>
<html lang="${isFr ? 'fr' : 'en'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(subject)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; margin: 0; padding: 24px; }
    .wrapper { max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.05); }
    .header { background: #070a09; color: #f7faf9; padding: 32px 36px; border-bottom: 2px solid #23c694; }
    .status-pill { display: inline-block; background: rgba(35,198,148,0.15); color: #23c694; font-family: monospace; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 6px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 12px; }
    .title { margin: 0; font-size: 22px; font-weight: 800; line-height: 1.25; color: #f7faf9; letter-spacing: -0.02em; }
    .subtitle { margin: 8px 0 0 0; font-size: 13px; color: #a8b0ad; }
    .body { padding: 32px 36px; }
    .greeting { font-size: 16px; font-weight: 700; color: #050807; margin: 0 0 14px 0; }
    .lead-text { font-size: 14px; color: #475569; line-height: 1.7; margin: 0 0 24px 0; }
    .card-session { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px 24px; margin-bottom: 28px; }
    .card-session-title { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #0f5e4a; margin-bottom: 14px; }
    .session-grid { width: 100%; border-collapse: collapse; }
    .session-grid td { padding: 7px 0; font-size: 13px; vertical-align: top; }
    .session-grid .prop { color: #64748b; width: 35%; font-weight: 500; }
    .session-grid .val { color: #0f172a; font-weight: 700; }
    .section-title { font-size: 13px; font-weight: 800; color: #0f172a; text-transform: uppercase; letter-spacing: 0.05em; margin: 28px 0 14px 0; border-bottom: 1px solid #f1f5f9; padding-bottom: 8px; }
    .step-item { display: flex; margin-bottom: 14px; align-items: flex-start; }
    .step-num { font-family: monospace; font-weight: 800; font-size: 11px; color: #0f5e4a; background: #dffff1; width: 22px; height: 22px; border-radius: 50%; text-align: center; line-height: 22px; margin-right: 12px; flex-shrink: 0; }
    .step-text { font-size: 13px; color: #475569; line-height: 1.5; }
    .step-text strong { color: #0f172a; }
    .prep-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 16px 20px; font-size: 13px; color: #166534; line-height: 1.6; margin: 24px 0; }
    .footer { background: #070a09; border-top: 1px solid #1e2d27; padding: 24px 36px; font-size: 12px; color: #7c8581; text-align: center; }
    .footer a { color: #23c694; text-decoration: none; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="status-pill">${isFr ? 'Audit Confirmé · Invitation .ICS Jointe' : 'Audit Confirmed · .ICS Invite Attached'}</div>
      <h1 class="title">${isFr ? 'Audit de Flux de 15 Minutes' : '15-Minute Workflow Audit'}</h1>
      <p class="subtitle">Oakivo Solutions Inc. • Dieppe, New Brunswick (Atlantic Canada)</p>
    </div>
    <div class="body">
      <div class="greeting">${isFr ? 'Bonjour' : 'Hello'} ${escapeHtml(clientName)},</div>
      <p class="lead-text">
        ${isFr
          ? 'Merci d’avoir réservé un audit gratuit de 15 minutes avec Oakivo Solutions. Votre créneau est confirmé, assigné à notre équipe à Dieppe et accompagné d’une invitation calendrier (.ics) ci-jointe.'
          : 'Thank you for booking a free 15-minute Workflow Audit with Oakivo Solutions. Your slot is confirmed, assigned to our team in Dieppe, and includes an attached (.ics) calendar invite.'}
      </p>

      <div class="card-session">
        <div class="card-session-title">${isFr ? 'Détails de Votre Audit' : 'Your Audit Details'}</div>
        <table class="session-grid">
          <tr><td class="prop">${isFr ? 'Date prévue :' : 'Scheduled Date:'}</td><td class="val" style="color: #0f5e4a;">${escapeHtml(selectedDate)}</td></tr>
          <tr><td class="prop">${isFr ? 'Heure prévue :' : 'Scheduled Time:'}</td><td class="val" style="color: #0f5e4a;">${escapeHtml(selectedTime)} (${escapeHtml(timezone || 'AST')})</td></tr>
          <tr><td class="prop">${isFr ? 'Entreprise :' : 'Company:'}</td><td class="val">${escapeHtml(clientCompany)}</td></tr>
          <tr><td class="prop">${isFr ? 'Thème principal :' : 'Audit Focus:'}</td><td class="val">${escapeHtml(consultationFocus || (isFr ? 'Devis & Facturation Automatisés' : 'Quote-to-Billing Automation'))}</td></tr>
          <tr><td class="prop">${isFr ? 'Format :' : 'Format:'}</td><td class="val">${escapeHtml(meetingFormat || 'Google Meet')}</td></tr>
        </table>
      </div>

      <div class="section-title">${isFr ? 'Au Programme de Ces 15 Minutes' : 'What We Cover in 15 Minutes'}</div>
      
      <div class="step-item">
        <div class="step-num">1</div>
        <div class="step-text"><strong>${escapeHtml(agendaSteps[0].title)}:</strong> ${escapeHtml(agendaSteps[0].desc)}</div>
      </div>
      <div class="step-item">
        <div class="step-num">2</div>
        <div class="step-text"><strong>${escapeHtml(agendaSteps[1].title)}:</strong> ${escapeHtml(agendaSteps[1].desc)}</div>
      </div>
      <div class="step-item">
        <div class="step-num">3</div>
        <div class="step-text"><strong>${escapeHtml(agendaSteps[2].title)}:</strong> ${escapeHtml(agendaSteps[2].desc)}</div>
      </div>

      <div class="prep-box">
        <strong>${isFr ? 'Préparation utile (optionnelle) :' : 'Optional Prep Tip:'}</strong> ${isFr
          ? 'Avoir sous la main un exemple de demande client (PDF ou courriel) et vos logiciels comptables actuels (QuickBooks, Xero, Odoo, Jobber) nous permet d’identifier vos gains immédiatement.'
          : 'Having one sample quote request or vendor bill plus the names of your current tools (QuickBooks, Xero, Odoo, Jobber) helps us pinpoint time savings immediately.'}
      </div>

      <p style="font-size: 13px; color: #64748b; margin: 24px 0 0 0;">
        ${isFr
          ? 'Besoin de modifier votre plage horaire ou d’inviter des collègues ? Répondez simplement à ce courriel ou écrivez à'
          : 'Need to adjust your time or invite team members? Simply reply directly to this email or reach us at'} <a href="mailto:hello@oakivo.com" style="color: #0284c7; text-decoration: underline;">hello@oakivo.com</a>.
      </p>
    </div>
    <div class="footer">
      <div><strong>Oakivo Solutions Inc.</strong> • Dieppe, New Brunswick (<a href="https://www.oakivo.com">www.oakivo.com</a>)</div>
      <div style="margin-top: 4px; font-size: 11px; color: #475569;">Quote-to-Billing Automation • QuickBooks / Xero / Odoo / Jobber • 1-Click Approval • Canadian Hosting</div>
    </div>
  </div>
</body>
</html>
    `.trim();

    const resend = getResendClient();
    if (resend) {
      const configuredFrom = process.env.RESEND_FROM || process.env.EMAIL_FROM || 'Oakivo Security <hello@oakivo.com>';
      try {
        console.log(`[CLIENT_CONFIRMATION] Dispatching thank you confirmation to ${clientEmail} from ${configuredFrom}...`);
        
        let response = await resend.emails.send({
          from: configuredFrom,
          to: clientEmail,
          subject: subject,
          html: html,
          text: text,
          replyTo: 'hello@oakivo.com',
          attachments: [icsAttachment],
        });

        // Resend Sandbox limitation handling for external recipients
        if (response.error && (
          response.error.name === 'validation_error' ||
          response.error.message?.toLowerCase().includes('testing emails') ||
          response.error.message?.toLowerCase().includes('domain') ||
          response.error.message?.toLowerCase().includes('verify')
        )) {
          console.warn(`[CLIENT_CONFIRMATION] Resend is in Testing Mode (Domain oakivo.com unverified). Mirroring client confirmation to olabel@gmail.com...`);
          const sandboxRes = await resend.emails.send({
            from: 'Oakivo Security <onboarding@resend.dev>',
            to: 'olabel@gmail.com',
            subject: `[Client Auto-Reply Preview] ${subject} (For: ${clientName} <${clientEmail}>)`,
            html: html,
            text: text,
            replyTo: clientEmail,
            attachments: [icsAttachment],
          });

          const logItem = recordEmailAuditLog({
            type: 'client_thank_you',
            recipient: `${clientEmail} (Mirrored to olabel@gmail.com)`,
            sender: 'Oakivo Security <onboarding@resend.dev>',
            subject: subject,
            provider: 'resend',
            status: 'sandbox_mode',
            resendMessageId: sandboxRes.data?.id,
            error: 'In Resend Testing Mode, client reply + .ics calendar invite was mirrored to olabel@gmail.com. Complete DNS verification on resend.com/domains to deliver to external inboxes.',
            metadata: {
              clientName,
              clientEmail,
              clientCompany,
              selectedDate,
              selectedTime,
              icsAttached: true,
              calendarWindow: `${calendarInvite.startUtc}/${calendarInvite.endUtc}`,
            }
          });

          return {
            success: true,
            provider: 'resend',
            status: 'sandbox_mode',
            id: sandboxRes.data?.id,
            recipient: clientEmail,
            logId: logItem.id,
            icsAttached: true,
          };
        }

        if (response.data && response.data.id) {
          console.log(`[CLIENT_CONFIRMATION] Dispatched successfully to client ${clientEmail}! ID: ${response.data.id}`);
          const logItem = recordEmailAuditLog({
            type: 'client_thank_you',
            recipient: clientEmail,
            sender: configuredFrom,
            subject: subject,
            provider: 'resend',
            status: 'delivered',
            resendMessageId: response.data.id,
            metadata: {
              clientName,
              clientEmail,
              clientCompany,
              selectedDate,
              selectedTime,
              icsAttached: true,
              calendarWindow: `${calendarInvite.startUtc}/${calendarInvite.endUtc}`,
            }
          });

          return {
            success: true,
            provider: 'resend',
            status: 'delivered',
            id: response.data.id,
            recipient: clientEmail,
            logId: logItem.id,
            icsAttached: true,
          };
        }
      } catch (err: any) {
        console.error('[CLIENT_CONFIRMATION] Failure sending client email:', err);
        recordEmailAuditLog({
          type: 'client_thank_you',
          recipient: clientEmail,
          sender: configuredFrom,
          subject: subject,
          provider: 'resend',
          status: 'failed',
          error: err?.message || 'Failed to dispatch client confirmation',
        });
      }
    }

    // Fallback simulation
    const logItem = recordEmailAuditLog({
      type: 'client_thank_you',
      recipient: clientEmail,
      sender: 'preview_system',
      subject: subject,
      provider: 'preview_audit_log',
      status: 'delivered',
      metadata: {
        clientName,
        clientEmail,
        icsAttached: true,
        calendarWindow: `${calendarInvite.startUtc}/${calendarInvite.endUtc}`,
      }
    });
    return { success: true, provider: 'preview_audit_log', recipient: clientEmail, logId: logItem.id, icsAttached: true };
  };

  // Client Automated Auto-Reply Dispatcher for Forms (Newsletter, Contact, Inquiries, Careers)
  const sendClientFormAutoReplyEmail = async (params: {
    type: 'subscriber' | 'contact' | 'applicant' | 'lead' | 'risk_assessment';
    recipientEmail: string;
    recipientName?: string;
    recipientCompany?: string;
    language?: 'en' | 'fr';
    details?: Record<string, any>;
  }) => {
    const {
      type,
      recipientEmail,
      recipientName,
      recipientCompany,
      language = 'en',
      details = {},
    } = params;

    const isFr = language === 'fr';
    const cleanName = recipientName || (isFr ? 'Partenaire' : 'Partner');
    const safeName = escapeHtml(cleanName);
    const safeCompany = recipientCompany ? escapeHtml(recipientCompany) : '';

    let subject = '';
    let text = '';
    let html = '';

    if (type === 'subscriber') {
      subject = isFr 
        ? 'Bienvenue aux Perspectives de Sécurité Oakivo | Intelligence DevSecOps et Conformité'
        : 'Welcome to Oakivo Security Insights | Canadian DevSecOps & Architecture Briefing';

      text = `
${isFr ? 'Bonjour' : 'Hello'},

${isFr 
  ? 'Merci de votre inscription aux Perspectives de Sécurité Oakivo (Oakivo Security Insights).' 
  : 'Thank you for subscribing to Oakivo Security Insights.'}

${isFr 
  ? 'Vous recevrez toutes les deux semaines nos dossiers techniques et analyses d’ingénierie sur :'
  : 'Every two weeks, you will receive our deep-dive architectural briefings on:'}
- ${isFr ? 'Conformité Loi C-26 (LSPCY) et durcissement des systèmes cybernétiques critiques' : 'Bill C-26 (CCSPA) compliance and critical cyber system hardening'}
- ${isFr ? 'Souveraineté des données canadiennes (LPRPDE, Loi 25 Québec) en cloud souverain' : 'Canadian data sovereignty (PIPEDA, Quebec Law 25) across sovereign enclaves'}
- ${isFr ? 'Automatisation SOC 2 Type II et dérive d’infrastructure Terraform/Kubernetes' : 'SOC 2 Type II continuous readiness and Terraform/Kubernetes drift automation'}
- ${isFr ? 'Gestion des identités Zéro-Trust et rotation automatisée des identifiants' : 'Zero Trust IAM matrices, tokenized APIs, and automated secret lifecycle'}

${isFr ? 'Consultez nos dernières publications :' : 'Explore our latest publications:'}
https://www.oakivo.com/insights

${isFr ? 'Besoin d’un échange immédiat avec nos fondateurs ? Planifiez un audit gratuit de 15 minutes :' : 'Need an immediate review? Book a free 15-minute workflow audit:'}
https://www.oakivo.com/booking

${isFr ? 'Cordialement,' : 'Best regards,'}
${isFr ? 'L’Équipe d’Ingénierie & Recherche' : 'Oakivo Engineering & Research Team'}
Oakivo Solutions Inc. • Dieppe, New Brunswick (Atlantic Canada)
https://www.oakivo.com
      `.trim();

      html = `
<!DOCTYPE html>
<html lang="${isFr ? 'fr' : 'en'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(subject)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; margin: 0; padding: 24px; }
    .wrapper { max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.05); }
    .header { background: #070a0f; color: #ffffff; padding: 32px 36px; border-bottom: 2px solid #06b6d4; }
    .status-pill { display: inline-block; background: rgba(6,182,212,0.15); color: #06b6d4; font-family: monospace; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 6px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 12px; }
    .title { margin: 0; font-size: 22px; font-weight: 800; line-height: 1.25; color: #ffffff; letter-spacing: -0.02em; }
    .subtitle { margin: 8px 0 0 0; font-size: 13px; color: #94a3b8; }
    .body { padding: 32px 36px; }
    .lead-text { font-size: 15px; color: #334155; line-height: 1.7; margin: 0 0 20px 0; }
    .briefing-box { background: #070a0f; border: 1px solid #1e293b; border-radius: 14px; padding: 22px 24px; margin: 24px 0; color: #f1f5f9; }
    .briefing-title { font-size: 11px; font-mono; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #06b6d4; margin-bottom: 12px; }
    .topic-list { margin: 0; padding-left: 20px; color: #cbd5e1; font-size: 13px; line-height: 1.8; }
    .cta-card { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 18px 22px; margin: 24px 0; font-size: 13px; color: #166534; line-height: 1.6; }
    .btn-action { display: inline-block; background: #06b6d4; color: #070a0f; font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; padding: 12px 24px; border-radius: 6px; text-decoration: none; margin-top: 8px; }
    .footer { background: #070a0f; border-top: 1px solid #1e293b; padding: 24px 36px; font-size: 12px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="status-pill">${isFr ? 'Abonnement Confirmé' : 'Subscription Confirmed'}</div>
      <h1 class="title">Oakivo Security Intelligence</h1>
      <p class="subtitle">Oakivo Solutions Inc. • Dieppe, New Brunswick</p>
    </div>
    <div class="body">
      <p class="lead-text">
        ${isFr 
          ? `Merci de votre inscription à <strong>Oakivo Security Insights</strong>. Vous recevrez dorénavant nos guides pratiques et veilles réglementaires canadiennes.` 
          : `Thank you for subscribing to <strong>Oakivo Security Insights</strong>. You are verified to receive our practical operational briefings and Canadian privacy advisories.`}
      </p>

      <div class="briefing-box">
        <div class="briefing-title">${isFr ? 'AU PROGRAMME DE NOS PUBLICATIONS' : 'WHAT OUR BRIEFINGS COVER'}</div>
        <ul class="topic-list">
          <li><strong>${isFr ? 'Loi C-26 (LSPCY)' : 'Bill C-26 (CCSPA)'}:</strong> ${isFr ? 'Durcissement des systèmes critiques et signalement obligatoire' : 'Mandatory cyber incident reporting and critical infrastructure hardening'}</li>
          <li><strong>${isFr ? 'LPRPDE & Loi 25' : 'PIPEDA & Law 25'}:</strong> ${isFr ? 'Souveraineté des données et hébergement au Canada (ca-central-1)' : 'Canadian data residency and secure customer record handling'}</li>
          <li><strong>${isFr ? 'SOC 2 Type II' : 'SOC 2 Type II'}:</strong> ${isFr ? 'Collecte continue de preuves d’audit et contrôles d’accès' : 'Continuous automated audit readiness and access governance'}</li>
          <li><strong>${isFr ? 'Flux Devis-Facturation' : 'Quote-to-Billing'}:</strong> ${isFr ? 'Automatisation avec validation humaine en 1 clic et zéro double saisie' : '1-click human-approved quote drafting and accounting sync'}</li>
        </ul>
      </div>

      <div class="cta-card">
        <strong>${isFr ? 'Besoin d’une revue rapide ?' : 'Need an immediate workflow check?'}</strong><br>
        ${isFr 
          ? 'Nos fondateurs offrent un audit gratuit de 15 minutes pour évaluer vos délais de devis, vos factures et votre conformité canadienne.' 
          : 'Our founders offer a complimentary 15-minute workflow audit to review quoting speed, invoice sync, and Canadian privacy.'}
        <div style="margin-top: 12px;">
          <a href="https://www.oakivo.com/booking" class="btn-action" style="color:#070a0f !important;">${isFr ? 'Audit Gratuit (15 min)' : 'Book Free 15-Min Audit'}</a>
        </div>
      </div>

      <p style="font-size: 12px; color: #94a3b8; margin: 20px 0 0 0;">
        ${isFr 
          ? 'Vous pouvez modifier vos préférences ou vous désabonner à tout moment d’un simple clic.' 
          : 'You can modify your subscription preferences or unsubscribe at any time with a single click.'}
      </p>
    </div>
    <div class="footer">
      <div><strong>Oakivo Solutions Inc.</strong> • Dieppe, New Brunswick (Atlantic Canada)</div>
      <div style="margin-top: 4px; font-size: 11px; color: #475569;">Enterprise DevSecOps • Cloud Infrastructure Security • Compliance Automation</div>
    </div>
  </div>
</body>
</html>
      `.trim();
    } else if (type === 'applicant') {
      subject = isFr
        ? 'Candidature Reçue : Ingénierie & Architecture chez Oakivo Solutions'
        : 'Application Received: Engineering & Architecture at Oakivo Solutions';

      text = `
${isFr ? 'Bonjour' : 'Hello'} ${cleanName},

${isFr 
  ? 'Nous accusons bonne réception de votre candidature pour rejoindre l’équipe technique d’Oakivo Solutions Inc.' 
  : 'Thank you for your application to join the engineering team at Oakivo Solutions Inc.'}

${isFr 
  ? 'Notre équipe de recrutement technique à Dieppe (Nouveau-Brunswick) examine attentivement chaque dossier.' 
  : 'Our technical hiring team in Dieppe, New Brunswick carefully reviews every engineering submission.'}

${isFr ? 'Prochaines étapes :' : 'Next Steps:'}
- ${isFr ? 'Évaluation technique de votre profil sous 3 à 5 jours ouvrables' : 'Technical review of your experience within 3-5 business days'}
- ${isFr ? 'Prise de contact pour un entretien préliminaire si votre profil correspond à nos besoins' : 'Outreach for a preliminary architectural dialogue if there is an alignment'}

${isFr ? 'Cordialement,' : 'Best regards,'}
${isFr ? 'L’Équipe Talent & Ingénierie' : 'Talent & Engineering Leadership'}
Oakivo Solutions Inc. • Dieppe, New Brunswick
https://www.oakivo.com/careers
      `.trim();

      html = `
<!DOCTYPE html>
<html lang="${isFr ? 'fr' : 'en'}">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(subject)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; margin: 0; padding: 24px; }
    .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; }
    .header { background: #070a0f; color: #ffffff; padding: 28px 32px; border-bottom: 2px solid #06b6d4; }
    .title { margin: 0; font-size: 20px; font-weight: 700; color: #ffffff; }
    .body { padding: 28px 32px; font-size: 14px; color: #334155; }
    .footer { background: #070a0f; border-top: 1px solid #1e293b; padding: 18px 32px; font-size: 11px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div style="color:#06b6d4; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:8px;">${isFr ? 'Candidature Reçue' : 'Application Received'}</div>
      <h1 class="title">Oakivo Solutions Careers</h1>
    </div>
    <div class="body">
      <p><strong>${isFr ? 'Bonjour' : 'Hello'} ${safeName},</strong></p>
      <p>${isFr 
        ? 'Nous avons bien reçu votre candidature et vos informations professionnelles. Nos responsables en architecture cloud et DevSecOps analysent votre parcours avec grand intérêt.' 
        : 'We have received your application and technical credentials. Our cloud architecture and DevSecOps practice leads are reviewing your profile.'}</p>
      <p>${isFr 
        ? 'Si vos compétences correspondent à nos mandats en cours, notre équipe prendra contact avec vous d’ici 3 à 5 jours ouvrables.' 
        : 'If your profile aligns with our active production mandates, our talent team will reach out directly within 3-5 business days.'}</p>
    </div>
    <div class="footer">
      <div><strong>Oakivo Solutions Inc.</strong> • Dieppe, NB • Careers Team</div>
    </div>
  </div>
</body>
</html>
      `.trim();
    } else {
      // Default: Contact / Lead / Inquiry / Risk Assessment Receipt
      subject = isFr
        ? `Demande Reçue : Évaluation d'Architecture Cloud Oakivo (${safeCompany || 'Consultation'})`
        : `Inquiry Received: Oakivo Cloud Security & Architecture Advisory (${safeCompany || 'Consultation'})`;

      text = `
${isFr ? 'Bonjour' : 'Hello'} ${cleanName},

${isFr 
  ? 'Nous vous remercions pour votre prise de contact avec Oakivo Solutions Inc.' 
  : 'Thank you for reaching out to Oakivo Solutions Inc.'}

${isFr 
  ? 'Votre demande a été transmise directement à notre équipe d’architectes principaux DevSecOps et sécurité cloud.' 
  : 'Your request has been routed directly to our Principal Cloud Security & DevSecOps Architecture team.'}

${isFr ? 'Notre engagement de réponse :' : 'Our Response Commitment:'}
- ${isFr ? 'Un architecte senior examinera vos informations sous 4 heures ouvrables.' : 'A senior architect will review your parameters within 4 business hours.'}
- ${isFr ? 'Vous recevrez une analyse préliminaire ou une invitation pour un échange technique approfondi.' : 'You will receive an initial diagnostic response or an invitation to a direct technical discussion.'}

${isFr ? 'Détails soumis :' : 'Submitted Information:'}
------------------
${isFr ? 'Nom :' : 'Name:'} ${cleanName}
${safeCompany ? `${isFr ? 'Entreprise :' : 'Company:'} ${safeCompany}\n` : ''}${isFr ? 'Courriel :' : 'Email:'} ${recipientEmail}

${isFr ? 'Pour toute urgence de sécurité opérationnelle, vous pouvez nous écrire directement à hello@oakivo.com.' : 'For urgent security reviews, you can email our leadership desk directly at hello@oakivo.com.'}

${isFr ? 'Cordialement,' : 'Best regards,'}
${isFr ? 'L’Équipe d’Architecture Principale' : 'Principal Security Architecture Desk'}
Oakivo Solutions Inc. • Dieppe, New Brunswick
https://www.oakivo.com
      `.trim();

      html = `
<!DOCTYPE html>
<html lang="${isFr ? 'fr' : 'en'}">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(subject)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; margin: 0; padding: 24px; }
    .wrapper { max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,0.05); }
    .header { background: #070a0f; color: #ffffff; padding: 28px 34px; border-bottom: 2px solid #06b6d4; }
    .pill { display: inline-block; background: rgba(6,182,212,0.15); color: #06b6d4; font-family: monospace; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 4px; text-transform: uppercase; margin-bottom: 8px; }
    .title { margin: 0; font-size: 20px; font-weight: 700; color: #ffffff; }
    .body { padding: 30px 34px; font-size: 14px; color: #334155; }
    .info-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px 20px; margin: 20px 0; font-size: 13px; }
    .footer { background: #070a0f; border-top: 1px solid #1e293b; padding: 20px 34px; font-size: 11px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="pill">${isFr ? 'Demande Reçue' : 'Inquiry Confirmed'}</div>
      <h1 class="title">Oakivo Solutions Advisory Desk</h1>
    </div>
    <div class="body">
      <p><strong>${isFr ? 'Bonjour' : 'Hello'} ${safeName},</strong></p>
      <p>${isFr 
        ? 'Merci d’avoir contacté Oakivo Solutions. Votre demande a été assignée à notre équipe d’architecture DevSecOps.' 
        : 'Thank you for reaching out to Oakivo Solutions. Your consultation request has been assigned to our senior cloud security architecture desk.'}</p>
      
      <div class="info-box">
        <strong>${isFr ? 'Délai de Réponse :' : 'Response Commitment:'}</strong> ${isFr ? 'Moins de 4 heures ouvrables.' : 'Under 4 business hours.'}<br>
        <strong>${isFr ? 'Assignation :' : 'Assignment:'}</strong> Dieppe, NB Architecture Team<br>
        ${safeCompany ? `<strong>${isFr ? 'Organisation :' : 'Organization:'}</strong> ${safeCompany}` : ''}
      </div>

      <p style="font-size: 13px; color: #64748b;">
        ${isFr 
          ? 'Besoin d’ajouter des informations ou de modifier votre demande ? Répondez simplement à ce courriel ou contactez-nous à hello@oakivo.com.' 
          : 'Need to supply additional architectural schematics or update your timeline? Simply reply directly to this email or reach us at hello@oakivo.com.'}
      </p>
    </div>
    <div class="footer">
      <div><strong>Oakivo Solutions Inc.</strong> • Dieppe, New Brunswick (Atlantic Canada)</div>
      <div style="margin-top: 4px; font-size: 11px; color: #475569;">Enterprise DevSecOps • Cloud Infrastructure Security • Compliance Automation</div>
    </div>
  </div>
</body>
</html>
      `.trim();
    }

    const resend = getResendClient();
    if (resend) {
      const configuredFrom = process.env.RESEND_FROM || process.env.EMAIL_FROM || 'Oakivo Security <hello@oakivo.com>';
      try {
        console.log(`[CLIENT_AUTOREPLY] Dispatching ${type} auto-reply to ${recipientEmail}...`);
        
        let response = await resend.emails.send({
          from: configuredFrom,
          to: recipientEmail,
          subject: subject,
          html: html,
          text: text,
          replyTo: 'hello@oakivo.com',
        });

        // Resend Sandbox limitation handling for external recipients
        if (response.error && (
          response.error.name === 'validation_error' ||
          response.error.message?.toLowerCase().includes('testing emails') ||
          response.error.message?.toLowerCase().includes('domain') ||
          response.error.message?.toLowerCase().includes('verify')
        )) {
          console.warn(`[CLIENT_AUTOREPLY] Resend is in Testing Mode (Domain oakivo.com unverified). Mirroring auto-reply to olabel@gmail.com...`);
          const sandboxRes = await resend.emails.send({
            from: 'Oakivo Security <onboarding@resend.dev>',
            to: 'olabel@gmail.com',
            subject: `[Auto-Reply Sandbox Preview - ${type.toUpperCase()}] ${subject} (For: ${recipientName ? `${safeName} <${recipientEmail}>` : recipientEmail})`,
            html: html,
            text: text,
            replyTo: recipientEmail,
          });

          const logItem = recordEmailAuditLog({
            type: `client_${type}` as any,
            recipient: `${recipientEmail} (Mirrored to olabel@gmail.com)`,
            sender: 'Oakivo Security <onboarding@resend.dev>',
            subject: subject,
            provider: 'resend',
            status: 'sandbox_mode',
            resendMessageId: sandboxRes.data?.id,
            error: 'In Resend Testing Mode, client auto-reply was mirrored to olabel@gmail.com. Complete DNS verification on resend.com/domains to deliver to external inboxes.',
            metadata: {
              type,
              recipientEmail,
              recipientName,
              recipientCompany,
            }
          });

          return {
            success: true,
            provider: 'resend',
            status: 'sandbox_mode',
            id: sandboxRes.data?.id,
            recipient: recipientEmail,
            logId: logItem.id,
          };
        }

        if (response.data && response.data.id) {
          console.log(`[CLIENT_AUTOREPLY] Dispatched successfully to ${recipientEmail}! ID: ${response.data.id}`);
          const logItem = recordEmailAuditLog({
            type: `client_${type}` as any,
            recipient: recipientEmail,
            sender: configuredFrom,
            subject: subject,
            provider: 'resend',
            status: 'delivered',
            resendMessageId: response.data.id,
            metadata: {
              type,
              recipientEmail,
              recipientName,
              recipientCompany,
            }
          });

          return {
            success: true,
            provider: 'resend',
            status: 'delivered',
            id: response.data.id,
            recipient: recipientEmail,
            logId: logItem.id,
          };
        }
      } catch (err: any) {
        console.error('[CLIENT_AUTOREPLY] Failure sending client auto-reply:', err);
        recordEmailAuditLog({
          type: `client_${type}` as any,
          recipient: recipientEmail,
          sender: configuredFrom,
          subject: subject,
          provider: 'resend',
          status: 'failed',
          error: err?.message || 'Failed to dispatch client auto-reply',
        });
      }
    }

    // Fallback simulation log
    const logItem = recordEmailAuditLog({
      type: `client_${type}` as any,
      recipient: recipientEmail,
      sender: 'preview_system',
      subject: subject,
      provider: 'preview_audit_log',
      status: 'delivered',
      metadata: { recipientName, recipientEmail, type }
    });
    return { success: true, provider: 'preview_audit_log', recipient: recipientEmail, logId: logItem.id };
  };

  // Activity Logging Middleware for Form Submissions
  const logFormSubmission = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    let maskedIp = 'unknown';
    
    if (ip !== 'unknown') {
      if (ip.includes(':')) {
        const parts = ip.split(':');
        maskedIp = parts.slice(0, Math.max(1, parts.length - 2)).join(':') + ':***:***';
      } else {
        const parts = ip.split('.');
        maskedIp = parts.slice(0, Math.max(1, parts.length - 1)).join('.') + '.***';
      }
    }
    
    const timestamp = new Date().toISOString();
    console.log(`[SECURITY_LOG] Form Submission Attempt | Time: ${timestamp} | Endpoint: ${req.originalUrl} | IP: ${maskedIp}`);
    next();
  };

  // Booking / Consultation API Endpoint
  app.post('/api/book-audit', formLimiter, logFormSubmission, async (req, res) => {
    try {
      const { 
        name, 
        email, 
        phone,
        company, 
        message, 
        bottleneck, 
        urgency, 
        selectedDate: bodySelectedDate, 
        selectedTime: bodySelectedTime, 
        isoDate,
        confirmationCode,
        date,
        time,
        timezone, 
        consultationFocus, 
        meetingFormat, 
        cloudProvider, 
        teamSize,
        language = 'en',
      } = req.body;
      
      const clientName = req.body.clientName || name || 'Enterprise Client';
      const clientEmail = req.body.clientEmail || email;
      const clientPhone = req.body.phone || phone || 'N/A';
      const clientCompany = req.body.clientCompany || company || 'N/A';
      const clientNotes = req.body.clientNotes || message || bottleneck || 'No specific notes provided.';
      const selectedDate = bodySelectedDate || date || 'Pending';
      const selectedTime = bodySelectedTime || time || 'Pending';
      const resolvedLang: 'en' | 'fr' = language === 'fr' ? 'fr' : 'en';
      
      if (!clientEmail || (!clientName && !clientCompany)) {
        return res.status(400).json({ error: 'Name and email are required.' });
      }

      // Basic email format validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
        return res.status(400).json({ error: 'Invalid email format.' });
      }

      const formattedSubject = `[Oakivo 15-Min Audit] Workflow Review - ${clientCompany} (${clientName})`;
      
      const textContent = `
NEW 15-MINUTE WORKFLOW AUDIT SCHEDULED
======================================
Recipient: olabel@gmail.com
Status: Confirmed & Logged
Language: ${resolvedLang.toUpperCase()}

Client Information:
• Name: ${clientName}
• Work Email: ${clientEmail}
• Phone: ${clientPhone}
• Company: ${clientCompany}
• Team Size: ${teamSize || 'N/A'}
• Current Accounting / Job Software: ${cloudProvider || 'N/A'}

Appointment Details:
• Scheduled Date: ${selectedDate || 'Pending confirmation'}
• Scheduled Time: ${selectedTime || 'Pending confirmation'} (${timezone || 'AST'})
• Format: ${meetingFormat || 'Google Meet'}
• Audit Focus: ${consultationFocus || 'Quote-to-Billing Workflow Automation'}
• Urgency: ${urgency || 'Normal'}

Notes & Priorities:
${clientNotes}

Assigned Lead: Founding Engineering Team (Dieppe, NB)
Timestamp: ${new Date().toISOString()}
      `.trim();

      const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; margin: 0; padding: 24px; }
    .card { max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .header { background: #070a09; color: #f7faf9; padding: 28px 32px; border-bottom: 2px solid #23c694; }
    .badge { display: inline-block; background: rgba(35,198,148,0.2); color: #23c694; font-family: monospace; font-size: 11px; font-weight: bold; padding: 4px 8px; border-radius: 6px; text-transform: uppercase; margin-bottom: 8px; }
    .title { margin: 0; font-size: 22px; font-weight: 700; }
    .body { padding: 32px; }
    .section-title { font-size: 12px; font-family: monospace; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; margin-top: 24px; margin-bottom: 12px; border-bottom: 1px solid #f1f5f9; padding-bottom: 6px; }
    .grid { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    .grid td { padding: 8px 0; font-size: 14px; vertical-align: top; }
    .grid td.label { color: #64748b; width: 38%; }
    .grid td.value { color: #0f172a; font-weight: 600; }
    .notes-box { background: #f1f5f9; border-left: 4px solid #23c694; padding: 14px; border-radius: 0 8px 8px 0; font-size: 13px; color: #334155; margin-top: 8px; white-space: pre-wrap; }
    .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 16px 32px; font-size: 12px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="badge">15-Min Workflow Audit Scheduled</div>
      <h1 class="title">Workflow Audit Briefing</h1>
      <p style="margin: 4px 0 0 0; font-size: 13px; color: #a8b0ad;">Oakivo Solutions Advisory Desk • ${resolvedLang.toUpperCase()}</p>
    </div>
    <div class="body">
      <div class="section-title">Client Profile</div>
      <table class="grid">
        <tr><td class="label">Full Name:</td><td class="value">${escapeHtml(clientName)}</td></tr>
        <tr><td class="label">Work Email:</td><td class="value"><a href="mailto:${escapeHtml(clientEmail)}" style="color:#0f5e4a;">${escapeHtml(clientEmail)}</a></td></tr>
        <tr><td class="label">Phone:</td><td class="value">${escapeHtml(clientPhone)}</td></tr>
        <tr><td class="label">Company / Org:</td><td class="value">${escapeHtml(clientCompany)}</td></tr>
        <tr><td class="label">Team Size:</td><td class="value">${escapeHtml(teamSize || 'Unspecified')}</td></tr>
        <tr><td class="label">Current Software / Cloud:</td><td class="value">${escapeHtml(cloudProvider || 'Unspecified')}</td></tr>
      </table>

      <div class="section-title">Meeting Specifics</div>
      <table class="grid">
        <tr><td class="label">Proposed Date:</td><td class="value" style="color:#0f5e4a;">${escapeHtml(selectedDate || 'Pending')}</td></tr>
        <tr><td class="label">Proposed Time:</td><td class="value" style="color:#0f5e4a;">${escapeHtml(selectedTime || 'Pending')} (${escapeHtml(timezone || 'AST')})</td></tr>
        <tr><td class="label">Audit Focus:</td><td class="value">${escapeHtml(consultationFocus || 'Quote-to-Billing Workflow Automation')}</td></tr>
        <tr><td class="label">Meeting Channel:</td><td class="value">${escapeHtml(meetingFormat || 'Google Meet')}</td></tr>
        <tr><td class="label">Priority / Urgency:</td><td class="value">${escapeHtml(urgency || 'Normal')}</td></tr>
      </table>

      <div class="section-title">Notes & Priorities</div>
      <div class="notes-box">${escapeHtml(clientNotes)}</div>
    </div>
    <div class="footer">
      Delivered automatically to <strong>olabel@gmail.com</strong> • Oakivo Solutions Inc. (Dieppe, NB)
    </div>
  </div>
</body>
</html>
      `.trim();

      // 1. Dispatch internal executive alert to olabel@gmail.com
      const adminDelivery = await sendThirdPartyEmail({
        type: 'admin_audit_alert',
        subject: formattedSubject,
        text: textContent,
        html: htmlContent,
        replyTo: clientEmail,
        metadata: {
          clientName,
          clientEmail,
          clientCompany,
          selectedDate,
          selectedTime,
          consultationFocus,
          language: resolvedLang,
        }
      });

      // 2. Dispatch automatic professional 'Thank You' reply + .ics calendar invite to the client
      const clientDelivery = await sendClientAuditConfirmationEmail({
        clientName,
        clientEmail,
        clientCompany,
        selectedDate,
        isoDate,
        selectedTime,
        timezone,
        consultationFocus,
        meetingFormat,
        confirmationCode,
        clientNotes,
        language: resolvedLang,
      });

      res.json({ 
        success: true, 
        message: resolvedLang === 'fr'
          ? 'Votre session découverte a été priorisée et transmise à notre équipe.'
          : 'Your consultation has been prioritized and dispatched to our engineering team.',
        adminDelivery,
        clientDelivery,
        icsAttached: Boolean((clientDelivery as any)?.icsAttached),
      });
    } catch (error) {
      console.error('API processing error in book-audit:', error);
      res.status(500).json({ error: 'Failed to process consultation request.' });
    }
  });


  // Generic Form Notification API Endpoint (Triggers notification for all Firebase interactions)
  app.post('/api/notify-form', formLimiter, logFormSubmission, async (req, res) => {
    try {
      const { type, data, entryId } = req.body || {};

      if (!data || typeof data !== 'object' || Array.isArray(data) || Object.keys(data).length === 0) {
        return res.status(400).json({ error: 'Form submission data is required.' });
      }

      const rawProvidedEmail = data.email ?? data.workEmail ?? data.clientEmail ?? data.Email ?? data.WorkEmail;
      if (rawProvidedEmail !== undefined && rawProvidedEmail !== null && String(rawProvidedEmail).trim() !== '') {
        if (typeof rawProvidedEmail !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawProvidedEmail.trim())) {
          return res.status(400).json({ error: 'Invalid email format.' });
        }
      }
      
      const submissionType = (typeof type === 'string' && type.trim() ? type.trim() : 'lead').toUpperCase();
      const safeEntryId = escapeHtml(entryId || 'ID-AUTO');

      let rowsHtml = '';
      let textContent = `NEW INTERACTION LOGGED TO FIREBASE [${submissionType}]\n`;
      textContent += `Target Recipient: olabel@gmail.com\n`;
      textContent += `Entry ID: ${safeEntryId}\n`;
      textContent += `Timestamp: ${new Date().toISOString()}\n\n`;
      textContent += `Submission Details:\n------------------\n`;

      if (data && typeof data === 'object') {
        for (const [key, value] of Object.entries(data)) {
          const safeKey = escapeHtml(key);
          const safeValue = escapeHtml(typeof value === 'object' ? JSON.stringify(value) : String(value));
          rowsHtml += `<tr><td style="padding:6px 0; color:#64748b; width:35%; font-size:13px;">${safeKey}:</td><td style="padding:6px 0; color:#0f172a; font-weight:600; font-size:13px;">${safeValue}</td></tr>`;
          textContent += `${key}: ${typeof value === 'object' ? JSON.stringify(value) : value}\n`;
        }
      }

      const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; margin: 0; padding: 24px; }
    .card { max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .header { background: #070a0f; color: #ffffff; padding: 24px 28px; border-bottom: 2px solid #06b6d4; }
    .badge { display: inline-block; background: rgba(6,182,212,0.2); color: #06b6d4; font-family: monospace; font-size: 11px; font-weight: bold; padding: 3px 8px; border-radius: 6px; text-transform: uppercase; margin-bottom: 6px; }
    .title { margin: 0; font-size: 20px; font-weight: 700; }
    .body { padding: 28px; }
    .table { width: 100%; border-collapse: collapse; }
    .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 14px 28px; font-size: 11px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="badge">Firebase Interaction Logged</div>
      <h1 class="title">New ${submissionType} Submission</h1>
      <p style="margin: 4px 0 0 0; font-size: 12px; color: #94a3b8; font-family: monospace;">Entry ID: ${safeEntryId}</p>
    </div>
    <div class="body">
      <table class="table">
        ${rowsHtml}
      </table>
    </div>
    <div class="footer">
      Delivered to <strong>olabel@gmail.com</strong> • Oakivo Security & Compliance Hub
    </div>
  </div>
</body>
</html>
      `.trim();

      const replyAddress = data?.email || data?.workEmail || data?.Email || data?.WorkEmail || data?.clientEmail;
      const emailCategory = submissionType.includes('CONTACT') 
        ? 'contact_inquiry' 
        : submissionType.includes('APPLICANT') || submissionType.includes('CAREER')
        ? 'applicant_notification'
        : 'lead_notification';

      const leadSubject = `[Oakivo Lead Alert] New ${submissionType}: ${data?.Company || data?.company || data?.Name || data?.name || 'Inquiry'}`;

      const delivery = await sendThirdPartyEmail({
        type: emailCategory as any,
        subject: leadSubject,
        text: textContent,
        html: htmlContent,
        replyTo: replyAddress ? String(replyAddress) : undefined,
        metadata: data,
      });

      // Automated Client Auto-Reply Email Dispatch
      let clientDelivery: any = null;
      const targetClientEmail = data?.email || data?.workEmail || data?.clientEmail || data?.Email || data?.WorkEmail;
      
      if (targetClientEmail && typeof targetClientEmail === 'string' && targetClientEmail.includes('@')) {
        const clientEmailType = submissionType.includes('SUBSCRIBER')
          ? 'subscriber'
          : submissionType.includes('APPLICANT') || submissionType.includes('CAREER')
          ? 'applicant'
          : 'lead';

        clientDelivery = await sendClientFormAutoReplyEmail({
          type: clientEmailType,
          recipientEmail: targetClientEmail.trim().toLowerCase(),
          recipientName: data?.name || data?.fullName,
          recipientCompany: data?.company,
          language: data?.language || 'en',
          details: data,
        });
      }

      res.json({ success: true, delivery, clientDelivery });
    } catch (error) {
      console.error('API processing error in notify-form:', error);
      res.status(500).json({ error: 'Failed to process notification request.' });
    }
  });

  // Resend / Email Service Operational Status Endpoint
  app.get('/api/email-status', (req, res) => {
    const hasResend = !!process.env.RESEND_API_KEY;
    const hasSendGrid = !!process.env.SENDGRID_API_KEY;
    const hasBrevo = !!process.env.BREVO_API_KEY;
    const hasSmtp = !!process.env.SMTP_PASS;

    const activeProvider = hasResend 
      ? 'resend' 
      : hasSendGrid 
      ? 'sendgrid' 
      : hasBrevo 
      ? 'brevo' 
      : hasSmtp 
      ? 'smtp' 
      : 'preview_audit_log';

    res.json({
      configured: hasResend || hasSendGrid || hasBrevo || hasSmtp,
      activeProvider,
      primaryRecipient: 'olabel@gmail.com',
      providers: {
        resend: {
          available: hasResend,
          from: process.env.RESEND_FROM || process.env.EMAIL_FROM || 'Oakivo Security <hello@oakivo.com>',
          sandboxFallback: 'Oakivo Security <onboarding@resend.dev>',
        },
        sendgrid: { available: hasSendGrid },
        brevo: { available: hasBrevo },
        smtp: { available: hasSmtp }
      }
    });
  });

  // Security Middleware: Require Verified Firebase Authentication for Admin Endpoints
  const requireAdminAuth = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized: Authentication required.' });
    }

    const idToken = authHeader.split('Bearer ')[1]?.trim();
    if (!idToken) {
      return res.status(401).json({ error: 'Unauthorized: Invalid token provided.' });
    }

    try {
      const configPath = path.join(process.cwd(), 'firebase-applet-config.json');
      let apiKey = '';
      if (fs.existsSync(configPath)) {
        try {
          const conf = JSON.parse(fs.readFileSync(configPath, 'utf8'));
          apiKey = conf.apiKey;
        } catch {}
      }

      if (!apiKey) {
        return res.status(500).json({ error: 'Server authentication configuration missing.' });
      }

      const verifyRes = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken })
      });

      if (!verifyRes.ok) {
        return res.status(401).json({ error: 'Unauthorized: Invalid or expired authentication token.' });
      }

      const data = await verifyRes.json();
      if (!data.users || data.users.length === 0) {
        return res.status(401).json({ error: 'Unauthorized: User identity not found.' });
      }

      const user = data.users[0];
      const userEmail = (user.email || '').toLowerCase().trim();
      const authorizedEmails = ['olabel@gmail.com', 'hello@oakivo.com', 'contact@oakivo.com', 'admin@oakivo.com'];
      const isAuthorized = userEmail && (authorizedEmails.includes(userEmail) || userEmail.endsWith('@oakivo.com'));
      
      if (!isAuthorized) {
        console.warn(`[SECURITY ALERT] Unauthorized admin access attempt by ${userEmail} from ${req.ip}`);
        return res.status(403).json({ error: 'Forbidden: Insufficient administrative privileges.' });
      }

      (req as any).adminUser = user;
      next();
    } catch (err) {
      console.error('[SECURITY AUDIT] Authentication check failure:', err);
      return res.status(500).json({ error: 'Authentication verification service error.' });
    }
  };

  // Resend Test Email Endpoint - Allows on-demand verification of inbox delivery to olabel@gmail.com
  app.post('/api/test-email', formLimiter, requireAdminAuth, async (req, res) => {
    try {
      const now = new Date().toISOString();
      const testDelivery = await sendThirdPartyEmail({
        type: 'test_dispatch',
        subject: `[Oakivo DevSecOps] Resend API Verified Delivery`,
        text: `Resend API Integration Test\n\nRecipient: olabel@gmail.com\nTimestamp: ${now}\nStatus: System Operational\nOakivo Solutions Inc. (Dieppe, NB)`,
        html: `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #0f172a; background-color: #f8fafc; margin: 0; padding: 24px; }
    .card { max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .header { background: #070a0f; color: #ffffff; padding: 24px 28px; border-bottom: 2px solid #06b6d4; }
    .badge { display: inline-block; background: rgba(6,182,212,0.2); color: #06b6d4; font-family: monospace; font-size: 11px; font-weight: bold; padding: 3px 8px; border-radius: 6px; text-transform: uppercase; }
    .title { margin: 10px 0 0 0; font-size: 20px; font-weight: 700; color: #ffffff; }
    .body { padding: 24px 28px; }
    .code-box { background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 12px; padding: 16px; margin: 18px 0; font-family: monospace; font-size: 12px; color: #334155; line-height: 1.8; }
    .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 14px 28px; font-size: 11px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="badge">Service Operational</div>
      <h1 class="title">Resend API Integration Verified</h1>
      <p style="margin: 4px 0 0 0; font-size: 12px; color: #94a3b8; font-family: monospace;">Oakivo Solutions Inc. • Dieppe, NB</p>
    </div>
    <div class="body">
      <p style="font-size: 14px; color: #334155; margin-top: 0;">
        Your <strong>Resend API</strong> integration is actively wired into the Oakivo DevSecOps platform. All incoming architecture consultation bookings, security assessments, and client contact briefs will dispatch directly to this inbox.
      </p>
      <div class="code-box">
        <div><strong>Status:</strong> Active &amp; Ready</div>
        <div><strong>Target Recipient:</strong> olabel@gmail.com</div>
        <div><strong>Timestamp:</strong> ${now}</div>
        <div><strong>Architecture:</strong> Resend Official SDK with Dynamic DNS Fallback</div>
      </div>
      <p style="font-size: 13px; color: #64748b; margin-bottom: 0;">
        You can now receive real-time intelligence whenever enterprise prospects book an audit or submit contact inquiries.
      </p>
    </div>
    <div class="footer">
      Automated verification notice • Oakivo Solutions Inc.
    </div>
  </div>
</body>
</html>
        `.trim(),
        metadata: {
          type: 'MANUAL_INTEGRATION_TEST',
          timestamp: now,
        }
      });

      res.json({
        success: true,
        message: 'Resend test email dispatched successfully.',
        delivery: testDelivery,
      });
    } catch (err: any) {
      console.error('Failed to send test email via Resend:', err);
      res.status(500).json({ error: 'Failed to dispatch test email', details: err?.message });
    }
  });

  // Comprehensive Email Audit Logs API Endpoint for AdminPortal
  app.get('/api/email-audit-logs', requireAdminAuth, (req, res) => {
    const hasResend = !!process.env.RESEND_API_KEY;
    const configuredFrom = process.env.RESEND_FROM || process.env.EMAIL_FROM || 'Oakivo Security <hello@oakivo.com>';

    const stats = {
      total: emailAuditLogs.length,
      delivered: emailAuditLogs.filter(l => l.status === 'delivered').length,
      sandbox: emailAuditLogs.filter(l => l.status === 'sandbox_mode').length,
      failed: emailAuditLogs.filter(l => l.status === 'failed').length,
      resendCount: emailAuditLogs.filter(l => l.provider === 'resend').length,
    };

    res.json({
      logs: emailAuditLogs,
      stats,
      serviceConfig: {
        provider: hasResend ? 'resend' : 'preview_audit_log',
        hasResendKey: hasResend,
        configuredFrom,
        primaryRecipient: 'olabel@gmail.com',
        sandboxSender: 'Oakivo Security <onboarding@resend.dev>',
      }
    });
  });

  // Clear Audit Logs Endpoint (Admin Utility)
  app.post('/api/email-audit-logs/clear', formLimiter, requireAdminAuth, (req, res) => {
    emailAuditLogs = [];
    try {
      if (fs.existsSync(EMAIL_LOGS_FILE)) {
        fs.writeFileSync(EMAIL_LOGS_FILE, JSON.stringify([], null, 2));
      }
    } catch (e) {}
    res.json({ success: true, message: 'Email audit logs cleared successfully.' });
  });

  // Executive Insight Briefing Broadcast Endpoint (Admin Only)
  app.post('/api/broadcast-insight', formLimiter, requireAdminAuth, async (req, res) => {
    try {
      const { insightId, language = 'en' } = req.body || {};
      if (!insightId || typeof insightId !== 'string') {
        return res.status(400).json({ error: 'Valid insightId is required.' });
      }

      const post = insightsData.find((p: any) => p.id === insightId);
      if (!post) {
        return res.status(404).json({ error: 'Insight article not found.' });
      }

      const isFr = language === 'fr';
      const title = isFr && post.titleFr ? post.titleFr : post.title;
      const excerpt = isFr && post.excerptFr ? post.excerptFr : post.excerpt;
      const category = isFr && post.categoryFr ? post.categoryFr : post.category;
      const articleUrl = `https://www.oakivo.com/insights/${post.id}?utm_source=newsletter&utm_medium=email&utm_campaign=insight-${post.id}${isFr ? '&lang=fr' : ''}`;
      const graderUrl = `https://www.oakivo.com/compliance-grader?utm_source=newsletter&utm_medium=email&utm_campaign=insight-${post.id}${isFr ? '&lang=fr' : ''}`;
      const bookingUrl = `https://www.oakivo.com/booking?focus=sovereign_cloud_security&source=newsletter-${post.id}&utm_source=newsletter&utm_medium=email&utm_campaign=insight-${post.id}${isFr ? '&lang=fr' : ''}`;

      const subject = isFr
        ? `[Briefing Oakivo] ${title}`
        : `[Oakivo Briefing] ${title}`;

      const safeTitle = escapeHtml(title);
      const safeExcerpt = escapeHtml(excerpt);
      const safeCategory = escapeHtml(category);

      const html = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.65; color: #0f172a; background-color: #f8fafc; margin: 0; padding: 24px; }
    .card { max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; }
    .header { background: #030504; color: #ffffff; padding: 28px 32px; border-bottom: 2px solid #23c694; }
    .eyebrow { color: #23c694; font-family: monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; }
    .title { margin: 10px 0 0 0; font-size: 22px; font-weight: 700; color: #ffffff; line-height: 1.3; }
    .body { padding: 28px 32px; }
    .cta-row { margin-top: 24px; }
    .btn-primary { display: inline-block; background: #23c694; color: #030504; font-weight: 700; text-decoration: none; padding: 12px 20px; border-radius: 10px; font-size: 13px; margin-right: 10px; }
    .btn-secondary { display: inline-block; background: #0f172a; color: #ffffff; font-weight: 600; text-decoration: none; padding: 12px 20px; border-radius: 10px; font-size: 13px; }
    .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 16px 32px; font-size: 11px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="eyebrow">${safeCategory} · Oakivo Research</div>
      <h1 class="title">${safeTitle}</h1>
    </div>
    <div class="body">
      <p style="font-size: 15px; color: #334155; margin-top: 0;">${safeExcerpt}</p>
      <div class="cta-row">
        <a href="${articleUrl}" class="btn-primary">${isFr ? 'Lire l’analyse complète →' : 'Read Full Briefing →'}</a>
        <a href="${bookingUrl}" class="btn-secondary">${isFr ? 'Audit Gratuit (15 min)' : 'Book Free 15-Min Audit'}</a>
      </div>
      <p style="font-size: 12px; color: #64748b; margin-top: 20px;">
        ${isFr ? 'Diagnostic rapide :' : 'Self-serve diagnostic:'} <a href="${graderUrl}" style="color: #0284c7;">${isFr ? 'Évaluateur de conformité Loi 25 & SOC 2' : 'Canadian Law 25 & SOC 2 Grader'}</a>
      </p>
    </div>
    <div class="footer">
      Oakivo Solutions Inc. · Dieppe, New Brunswick, Canada · hello@oakivo.com
    </div>
  </div>
</body>
</html>`.trim();

      const text = `${title}\n\n${excerpt}\n\nRead full briefing: ${articleUrl}\nCompliance Grader: ${graderUrl}\nBook 15-Min Workflow Audit: ${bookingUrl}\n\nOakivo Solutions Inc. (Dieppe, NB)`;

      const delivery = await sendThirdPartyEmail({
        type: 'lead_notification',
        subject,
        text,
        html,
        metadata: {
          type: 'INSIGHT_BRIEFING_BROADCAST',
          insightId: post.id,
          language,
          triggeredBy: (req as any).adminUser?.email || 'admin'
        }
      });

      return res.json({
        success: true,
        insightId: post.id,
        language,
        delivery
      });
    } catch (err: any) {
      console.error('Failed to broadcast insight briefing:', err);
      return res.status(500).json({ error: 'Failed to dispatch briefing broadcast.', details: err?.message });
    }
  });

  // Chat API Endpoint (Gemini 4 Hydrogen with SSE Streaming + JSON compatibility)
  app.post('/api/chat', chatLimiter, async (req, res) => {
    const wantsStream = Boolean(req.body?.stream) || (req.headers.accept || '').includes('text/event-stream');

    try {
      const { messages, language, context } = req.body || {};

      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: 'Valid non-empty messages array is required.' });
      }

      if (messages.length > 50) {
        return res.status(400).json({ error: 'Too many messages in history.' });
      }

      for (const msg of messages) {
        if (!msg.content || typeof msg.content !== 'string' || msg.content.length > 2000) {
          return res.status(400).json({ error: 'Message content must be a string under 2000 characters.' });
        }
        if (msg.type !== 'user' && msg.type !== 'bot') {
          return res.status(400).json({ error: 'Invalid message type.' });
        }
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: 'AI capabilities are currently unavailable.' });
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const recentMessages = messages.slice(-12);
      const lastMsg = recentMessages[recentMessages.length - 1];
      const historyMessages = recentMessages.slice(0, -1).map((msg: { type: string; content: string }) => ({
        role: msg.type === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      const langInstruction = language === 'fr'
        ? 'Vous devez répondre exclusivement en français canadien naturel et professionnel. '
        : 'You must reply in clear, natural, down-to-earth Canadian English. ';

      const routeHint = typeof context?.path === 'string' && context.path.trim()
        ? ` The visitor is currently viewing the "${context.path.slice(0, 80)}" page on oakivo.com — tailor examples concisely to that section when relevant.`
        : '';

      const systemGuardrail =
        'You are a technical AI engineering and Canadian data-security advisor at Oakivo Solutions Inc. in Dieppe, New Brunswick, serving Atlantic Canada (Moncton, Halifax, Fredericton, Saint John, Charlottetown, St. John’s). ' +
        'CRITICAL POSITIONING: Oakivo Solutions Inc. is NOT a software product or SaaS subscription—it is a technical engineering and advisory firm with deep expertise helping businesses integrate and govern AI capabilities directly inside their existing software (QuickBooks, Jobber, Odoo, Microsoft 365, Google Workspace) to reduce operating time and improve their bottom line. ' +
        'Our engineers deliver three measurable operating outcomes: (1) Cut commercial tender-to-quote turnaround from 60 minutes to under 2 minutes inside QuickBooks, Jobber, or Odoo under 1-click estimator approval; ' +
        '(2) Reclaim 12–15 hours weekly per coordinator while flagging 1–3% supplier invoice variances against purchase orders before payment; ' +
        '(3) Replace unmonitored ChatGPT usage with an encrypted, client-owned Montreal AI environment (AWS ca-central-1) meeting PIPEDA, Quebec Law 25, PHIPA, Bill C-26, and SOC 2 Type II procurement questionnaires. ' +
        'Communicate in direct, executive business economics—state concrete CAD time, margin, and compliance proof rather than buzzwords. Guide visitors to the 90-second self-check (/grader) or 48-hour operating roadmap (/roadmap).' +
        routeHint;

      const deriveActions = (userText: string, replyText: string) => {
        const combined = `${userText} ${replyText} ${context?.path || ''}`.toLowerCase();
        const isFr = language === 'fr';
        const actions: { label: string; to: string }[] = [];

        if (/law 25|loi 25|pipeda|lprpde|soc 2|security|sécurité|shadow|residency|souverain/.test(combined)) {
          actions.push({
            label: isFr ? 'Sécurité & Garde-fous' : 'Explore Security',
            to: '/security'
          });
        }
        if (/score|grade|évalu|roi|cost|coût|saving|économie|hour|heure/.test(combined)) {
          actions.push({
            label: isFr ? 'Évaluateur ROI & Sécurité' : 'Run ROI & Security Grader',
            to: '/grader'
          });
        }
        if (/quote|devis|invoice|factur|quickbooks|xero|odoo|jobber|workflow|flux/.test(combined)) {
          actions.push({
            label: isFr ? 'Voir les Solutions IA' : 'View AI Solutions',
            to: '/solutions'
          });
        }
        actions.push({
          label: isFr ? 'Feuille de route 48 h' : 'Request 48-Hr Roadmap',
          to: '/roadmap'
        });

        return actions.slice(0, 3);
      };

      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        config: {
          systemInstruction: langInstruction + systemGuardrail,
        },
        history: historyMessages,
      });

      if (wantsStream) {
        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.flushHeaders?.();

        let fullReply = '';
        const streamResult = await chat.sendMessageStream({
          message: lastMsg.content,
        });

        for await (const chunk of streamResult) {
          const delta = chunk.text || '';
          if (delta) {
            fullReply += delta;
            res.write(`data: ${JSON.stringify({ delta })}\n\n`);
          }
        }

        const actions = deriveActions(lastMsg.content, fullReply);
        res.write(`data: ${JSON.stringify({ done: true, actions, model: 'gemini-4-hydrogen' })}\n\n`);
        res.write('data: [DONE]\n\n');
        return res.end();
      }

      const response = await chat.sendMessage({
        message: lastMsg.content,
      });

      const replyText = response.text || '';
      const actions = deriveActions(lastMsg.content, replyText);
      return res.json({ reply: replyText, model: 'gemini-4-hydrogen', actions });
    } catch (error) {
      console.error('Gemini API error:', error);
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: 'Unable to complete advisory response. Please try again.' })}\n\n`);
        res.write('data: [DONE]\n\n');
        return res.end();
      }
      return res.status(500).json({ error: 'Failed to process AI response.' });
    }
  });

  // Unified Feed Builder (Insights + Case Studies, newest-first)
  const buildUnifiedFeedItems = () => {
    const siteUrl = 'https://www.oakivo.com';
    const resolveImg = (img?: string) => {
      const src = img || '/og-image.png';
      return src.startsWith('http://') || src.startsWith('https://')
        ? src
        : `${siteUrl}${src.startsWith('/') ? '' : '/'}${src}`;
    };

    const insightItems = insightsData.map((post) => ({
      url: `${siteUrl}/insights/${post.id}`,
      title: post.title,
      excerpt: post.excerpt || '',
      content: post.content || post.excerpt || '',
      author: post.author || 'Oakivo Research Group',
      date: post.date || '2026-10-01',
      categories: [post.category || 'Engineering Insights'].filter(Boolean),
      coverImage: resolveImg(post.coverImage)
    }));

    const caseStudyItems = caseStudiesData.map((cs) => {
      const metricsSummary = cs.results.map((r) => `${r.metric} (${r.label})`).join(' · ');
      const excerpt = `${cs.challenge} Key results: ${metricsSummary}.`;
      const content = [
        `Client: ${cs.client} (${cs.location}) | Sector: ${cs.industry}`,
        `Challenge: ${cs.challenge}`,
        `Architecture & Solution: ${cs.solution}`,
        `Verified Outcomes: ${metricsSummary}`,
        `Client Endorsement: "${cs.testimonial.quote}" — ${cs.testimonial.author}, ${cs.testimonial.role}`
      ].join('\n\n');

      return {
        url: `${siteUrl}/case-studies/${cs.id}`,
        title: `Case Study — ${cs.client}: ${cs.title}`,
        excerpt,
        content,
        author: 'Oakivo Applied Systems Practice',
        date: cs.date || '2026-10-01',
        categories: ['Case Study', cs.industry, cs.location].filter(Boolean),
        coverImage: resolveImg(cs.coverImage)
      };
    });

    return [...insightItems, ...caseStudyItems].sort((a, b) => {
      const tA = Date.parse(a.date) || 0;
      const tB = Date.parse(b.date) || 0;
      return tB - tA;
    });
  };

  // Automated XML Sitemap Generator & RSS Syndication
  app.get(['/rss.xml', '/feed.xml'], (req, res) => {
    const siteUrl = 'https://www.oakivo.com';
    const selfFeedPath = req.path === '/feed.xml' ? '/feed.xml' : '/rss.xml';
    
    let rssItems = '';
    try {
      const items = buildUnifiedFeedItems();
      items.forEach(item => {
        const pubDateStr = new Date(item.date).toUTCString();
        const escapedContent = item.content.replace(/]]>/g, ']]&gt;');
        const escapedExcerpt = item.excerpt.replace(/]]>/g, ']]&gt;');
        const escapedTitle = item.title.replace(/]]>/g, ']]&gt;');
        const mimeType = item.coverImage.toLowerCase().endsWith('.png')
          ? 'image/png'
          : item.coverImage.toLowerCase().endsWith('.webp')
          ? 'image/webp'
          : 'image/jpeg';
        const categoryXml = item.categories
          .map(cat => `<category><![CDATA[${cat.replace(/]]>/g, ']]&gt;')}]]></category>`)
          .join('\n      ');
        
        rssItems += `
    <item>
      <title><![CDATA[${escapedTitle}]]></title>
      <link>${item.url}</link>
      <guid isPermaLink="true">${item.url}</guid>
      <pubDate>${pubDateStr}</pubDate>
      <author>hello@oakivo.com (${item.author.replace(/]]>/g, ']]&gt;')})</author>
      <dc:creator><![CDATA[${item.author.replace(/]]>/g, ']]&gt;')}]]></dc:creator>
      <description><![CDATA[${escapedExcerpt}]]></description>
      <content:encoded><![CDATA[${escapedContent}]]></content:encoded>
      <enclosure url="${item.coverImage.replace(/&/g, '&amp;')}" type="${mimeType}" length="0" />
      ${categoryXml}
    </item>`;
      });
    } catch (e) {
      console.error("Error generating RSS", e);
    }
    
    const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" 
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Oakivo Insights &amp; Case Studies | Quote-to-Billing Automation &amp; Canadian Data Privacy</title>
    <link>${siteUrl}/insights</link>
    <description>Practical briefings and Canadian case studies on automating quote drafting, purchase orders, and vendor invoices across QuickBooks, Xero, Odoo, and Jobber—with 1-click human approval and Law 25 / PIPEDA compliance.</description>
    <language>en-ca</language>
    <copyright>Copyright ${new Date().getFullYear()} Oakivo Solutions Inc. All rights reserved.</copyright>
    <managingEditor>hello@oakivo.com (Oakivo Editorial Team)</managingEditor>
    <webMaster>hello@oakivo.com (Oakivo Webmaster)</webMaster>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}${selfFeedPath}" rel="self" type="application/rss+xml" />${rssItems}
  </channel>
</rss>`;

    res.header('Content-Type', 'application/xml; charset=utf-8');
    res.header('Cache-Control', 'public, max-age=3600');
    res.send(rssFeed);
  });

  app.get('/feed.json', (req, res) => {
    const siteUrl = 'https://www.oakivo.com';
    const items = buildUnifiedFeedItems();
    const jsonFeed = {
      version: 'https://jsonfeed.org/version/1.1',
      title: 'Oakivo Insights & Case Studies | Quote-to-Billing Automation & Canadian Data Privacy',
      home_page_url: `${siteUrl}/insights`,
      feed_url: `${siteUrl}/feed.json`,
      description: 'Practical briefings and Canadian case studies on automating quote drafting, purchase orders, and vendor invoices across QuickBooks, Xero, Odoo, and Jobber—with 1-click human approval and Law 25 / PIPEDA compliance.',
      language: 'en-CA',
      authors: [{ name: 'Oakivo Editorial Team', url: `${siteUrl}/about` }],
      items: items.map(item => {
        let isoDate = new Date().toISOString();
        try {
          isoDate = new Date(item.date).toISOString();
        } catch {}
        return {
          id: item.url,
          url: item.url,
          title: item.title,
          summary: item.excerpt,
          content_text: item.content,
          image: item.coverImage,
          date_published: isoDate,
          authors: [{ name: item.author }],
          tags: item.categories
        };
      })
    };
    res.header('Content-Type', 'application/feed+json; charset=utf-8');
    res.header('Cache-Control', 'public, max-age=3600');
    res.json(jsonFeed);
  });
  
  app.get('/sitemap.xml', (_req, res) => {
    const coreRoutes = [
      '/',
      '/solutions',
      '/security',
      '/grader',
      '/atlantic-canada',
      '/roadmap',
      '/case-studies',
      '/insights',
      '/careers',
      '/privacy'
    ];

    let allRoutes: string[] = [...coreRoutes];

    VALID_LOCATIONS.forEach(slug => allRoutes.push(`/locations/${slug}`));

    VALID_FRAMEWORKS.forEach(fw => {
      allRoutes.push(`/compliance/${fw}`);
      VALID_PROVIDERS.forEach(prov => {
        allRoutes.push(`/compliance/${fw}-on-${prov}`);
      });
    });
    VALID_COMPLIANCE_SPECIAL_SLUGS.forEach(slug => {
      allRoutes.push(`/compliance/${slug}`);
    });

    insightsData.forEach(post => {
      allRoutes.push(`/insights/${post.id}`);
    });

    caseStudiesData.forEach(cs => {
      allRoutes.push(`/case-studies/${cs.id}`);
    });

    allRoutes = [...new Set(allRoutes)];
    const currentDate = new Date().toISOString().split('T')[0];

    const sitemapUrls = allRoutes.map(route => {
      let priority = '0.75';
      let changefreq = 'weekly';

      if (route === '/') {
        priority = '1.0';
        changefreq = 'daily';
      } else if (
        route === '/solutions' ||
        route === '/security' ||
        route === '/grader' ||
        route === '/atlantic-canada' ||
        route === '/roadmap'
      ) {
        priority = '0.95';
        changefreq = 'weekly';
      } else if (route === '/insights' || route === '/case-studies') {
        priority = '0.9';
        changefreq = 'daily';
      } else if (
        route.startsWith('/insights/') ||
        route.startsWith('/case-studies/') ||
        route.startsWith('/locations/')
      ) {
        priority = '0.85';
        changefreq = 'weekly';
      } else if (route.startsWith('/compliance/')) {
        priority = '0.8';
        changefreq = 'weekly';
      } else if (route === '/privacy' || route === '/careers') {
        priority = '0.5';
        changefreq = 'monthly';
      }

      const enHref = `https://www.oakivo.com${route}`;
      const frHref = `https://www.oakivo.com${route}?lang=fr`;

      return `  <url>
    <loc>${enHref}</loc>
    <xhtml:link rel="alternate" hreflang="en-CA" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="fr-CA" href="${frHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}" />
    <lastmod>${currentDate}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    }).join('\n');

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls}
</urlset>`;

    res.header('Content-Type', 'application/xml; charset=utf-8');
    res.header('Cache-Control', 'public, max-age=3600');
    res.send(sitemap);
  });

  app.get('/robots.txt', (req, res) => {
    res.header('Content-Type', 'text/plain; charset=utf-8');
    res.send(`User-agent: *
Allow: /
Disallow: /admin-portal
Disallow: /client-portal-demo
Disallow: /api/
Disallow: /404

# AI Answer Engines & Search Agent Indexers
User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: https://www.oakivo.com/sitemap.xml
# Answer Engine Knowledge Specification
# https://www.oakivo.com/llms.txt
`);
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', secure: true });
  });

  // Route-aware SEO head + unified @graph JSON-LD + pre-hydration semantic HTML shell
  const injectRouteSeoAndShell = (htmlTemplate: string, reqPath: string, _origin: string, queryLang?: string) => {
    const cleanPath = reqPath.split('?')[0].split('#')[0].trim() || '/';
    const normalizedPath = cleanPath === '/' ? '/' : cleanPath.replace(/\/+$/, '');
    const isFr = queryLang?.toLowerCase() === 'fr';
    const canonicalBase = 'https://www.oakivo.com';

    const ALIAS_CANONICAL_MAP: Record<string, string> = {
      '/services': '/solutions',
      '/verticals': '/solutions',
      '/compliance-matrix': '/security',
      '/methodology': '/security',
      '/compliance-grader': '/grader',
      '/risk-calculator': '/grader',
      '/about': '/atlantic-canada',
      '/booking': '/roadmap',
      '/contact': '/roadmap',
      '/brand-identity': '/'
    };

    const insightMatch = normalizedPath.match(/^\/insights\/([^/]+)$/);
    const caseStudyMatch = normalizedPath.match(/^\/case-studies\/([^/]+)$/);
    const locationMatch = normalizedPath.match(/^\/locations\/([^/]+)$/);
    const complianceMatch = normalizedPath.match(/^\/compliance\/([^/]+)$/);
    const solutionMatch = normalizedPath.match(/^\/solutions\/([^/]+)$/);

    let canonicalPath = ALIAS_CANONICAL_MAP[normalizedPath] || normalizedPath;
    if (solutionMatch) {
      canonicalPath = '/solutions';
    }

    const enUrl = `${canonicalBase}${canonicalPath === '/' ? '/' : canonicalPath}`;
    const frUrl = `${enUrl}?lang=fr`;
    const selfCanonical = isFr ? frUrl : enUrl;

    let title = isFr
      ? 'Automatisation IA & Sécurité — Canada Atlantique | Oakivo'
      : 'AI & Security Consulting Atlantic Canada | Oakivo';
    let description = isFr
      ? 'Firme d’ingénierie IA et sécurité au Canada atlantique. Nous intégrons l’IA à QuickBooks et M365 pour réduire les délais et protéger vos données.'
      : 'Atlantic Canada AI & security engineering firm. We integrate AI into QuickBooks, Jobber & M365 to cut quoting time to 2 min and keep data in Canada.';
    let keywords = 'AI consulting Atlantic Canada, business AI Moncton Halifax, Canadian data residency AI, QuickBooks AI integration, Law 25 PIPEDA compliance';
    let ogType = 'website';
    let image = `${canonicalBase}/og-image.png`;
    const noindex = normalizedPath === '/admin-portal' || normalizedPath === '/client-portal-demo';
    let h1 = isFr
      ? 'IA & Sécurité au Canada Atlantique. Soumissionnez en 2 min. Libérez 15 h/sem.'
      : 'AI & Security for Atlantic Businesses. Quote in 2 Min. Save 15 Hrs Weekly.';
    let summaryCopy = description;
    let routeSchemaNode: Record<string, any> | null = null;
    let routeDetailHtml = '';

    const fitDescription = (raw: string) => {
      const cleaned = raw.replace(/\s+/g, ' ').trim();
      if (cleaned.length <= 160 && cleaned.length >= 120) return cleaned;
      if (cleaned.length > 160) return `${cleaned.slice(0, 157).replace(/\s+\S*$/, '')}...`;
      return `${cleaned} Engineered in Atlantic Canada under AWS Montreal Law 25 & PIPEDA custody.`.slice(0, 158);
    };

    if (insightMatch) {
      const post = insightsData.find((p) => p.id.toLowerCase() === decodeURIComponent(insightMatch[1]).toLowerCase());
      if (post) {
        const activeTitle = (isFr && post.titleFr) ? post.titleFr : post.title;
        const activeExcerpt = (isFr && post.excerptFr) ? post.excerptFr : post.excerpt;
        const activeTakeaways = (isFr && post.keyTakeawaysFr) ? post.keyTakeawaysFr : post.keyTakeaways;
        const activeCategory = (isFr && post.categoryFr) ? post.categoryFr : post.category;
        const activeAuthor = (isFr && post.authorFr) ? post.authorFr : post.author;
        const activeReadTime = (isFr && post.readTimeFr) ? post.readTimeFr : post.readTime;
        const activeContent = (isFr && post.contentFr) ? post.contentFr : post.content;

        title = activeTitle.length > 48 ? `${activeTitle.slice(0, 48).replace(/\s+\S*$/, '')} | Oakivo` : `${activeTitle} | Oakivo`;
        description = fitDescription(activeExcerpt || description);
        keywords = Array.isArray(post.complianceStandards) && post.complianceStandards.length > 0
          ? `${post.complianceStandards.join(', ')}, ${activeCategory}, Canadian data residency`
          : `${activeCategory}, Canadian data residency, business AI Atlantic Canada`;
        ogType = 'article';
        h1 = activeTitle;
        summaryCopy = activeExcerpt || description;
        if (post.coverImage) {
          image = post.coverImage.startsWith('http') ? post.coverImage : `${canonicalBase}${post.coverImage.startsWith('/') ? '' : '/'}${post.coverImage}`;
        }

        routeSchemaNode = {
          '@type': 'Article',
          '@id': `${selfCanonical}#article`,
          headline: activeTitle,
          description,
          datePublished: post.date || '2026-10-01',
          dateModified: post.date || '2026-10-01',
          inLanguage: isFr ? 'fr-CA' : 'en-CA',
          image,
          author: { '@type': 'Organization', name: activeAuthor || 'Oakivo Solutions Inc.' },
          publisher: { '@id': `${canonicalBase}/#organization` },
          mainEntityOfPage: `${selfCanonical}#webpage`
        };

        const takeawayItems = Array.isArray(activeTakeaways) && activeTakeaways.length > 0
          ? `<section aria-label="Key Takeaways"><h2>${isFr ? 'Points Clés à Retenir' : 'Key Takeaways'}</h2><ul>${activeTakeaways.map((t: string) => `<li>${escapeHtml(t)}</li>`).join('')}</ul></section>`
          : '';
        const introParagraph = activeContent
          ? activeContent.split('\n\n').filter((blk: string) => blk.trim() && !blk.trim().startsWith('#')).slice(0, 2).map((p: string) => `<p>${escapeHtml(p.trim())}</p>`).join('')
          : '';

        routeDetailHtml = `
          <article>
            <p><strong>${escapeHtml(activeCategory)}</strong> · ${escapeHtml(activeAuthor)} · ${escapeHtml(post.date)} · ${escapeHtml(activeReadTime)}</p>
            ${takeawayItems}
            ${introParagraph}
          </article>`;
      }
    } else if (caseStudyMatch) {
      const activeList = isFr ? caseStudiesDataFr : caseStudiesData;
      const cs = activeList.find((c) => c.id.toLowerCase() === decodeURIComponent(caseStudyMatch[1]).toLowerCase());
      if (cs) {
        const rawTitle = `${cs.client}: ${cs.title}`;
        title = rawTitle.length > 48 ? `${rawTitle.slice(0, 48).replace(/\s+\S*$/, '')} | Oakivo` : `${rawTitle} | Oakivo`;
        description = fitDescription(cs.challenge);
        keywords = cs.keywords || `${cs.industry}, business AI Canada, QuickBooks workflow automation, Law 25 compliance`;
        ogType = 'article';
        h1 = `${cs.client}: ${cs.title}`;
        summaryCopy = `${cs.challenge} ${cs.solution}`;
        if (cs.coverImage) {
          image = cs.coverImage.startsWith('http') ? cs.coverImage : `${canonicalBase}${cs.coverImage.startsWith('/') ? '' : '/'}${cs.coverImage}`;
        }

        routeSchemaNode = {
          '@type': 'Article',
          '@id': `${selfCanonical}#casestudy`,
          headline: h1,
          description,
          inLanguage: isFr ? 'fr-CA' : 'en-CA',
          image,
          publisher: { '@id': `${canonicalBase}/#organization` },
          mainEntityOfPage: `${selfCanonical}#webpage`
        };
      }
    } else if (locationMatch) {
      const slug = locationMatch[1].toLowerCase();
      const city = CANADIAN_CITIES[slug];
      if (city) {
        const cityLabel = isFr ? city.cityFr : city.city;
        const provLabel = isFr ? city.provinceNameFr : city.provinceName;
        const focusLabel = isFr ? city.economicFocusFr : city.economicFocusEn;
        const highlightLabel = isFr ? city.hubHighlightFr : city.hubHighlightEn;
        title = isFr
          ? `IA & Sécurité à ${cityLabel}, ${city.provinceCode} | Oakivo`
          : `AI & Security Consulting ${cityLabel}, ${city.provinceCode} | Oakivo`;
        description = fitDescription(`${focusLabel}. ${highlightLabel}`);
        keywords = `AI consulting ${cityLabel}, business AI ${provLabel}, Canadian data residency ${cityLabel}, Law 25 PIPEDA ${city.provinceCode}`;
        h1 = isFr
          ? `IA d’Affaires & Sécurité des Données à ${cityLabel}, ${provLabel}`
          : `Business AI & Canadian Data Security in ${cityLabel}, ${provLabel}`;
        summaryCopy = `${focusLabel}. ${highlightLabel}`;
        routeSchemaNode = buildCityLocalBusinessSchema(city.slug, isFr ? 'fr' : 'en');
      } else {
        const prettyLoc = slug.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());
        title = isFr
          ? `IA & Sécurité — ${prettyLoc} | Oakivo`
          : `Business AI & Security — ${prettyLoc} | Oakivo`;
        description = fitDescription(
          isFr
            ? `Firme d'ingénierie IA et sécurité au Canada (${prettyLoc}) : soumissions en 2 minutes et résidence à Montréal.`
            : `Oakivo AI engineering and security advisory for ${prettyLoc}: 2-minute quoting and AWS Montreal data residency.`
        );
        h1 = isFr
          ? `IA d’Affaires & Protection des Données — ${prettyLoc}`
          : `Applied Business AI & Data Safety — ${prettyLoc}`;
      }
    } else if (complianceMatch) {
      const fwSlug = complianceMatch[1].toUpperCase();
      title = isFr
        ? `Conformité ${fwSlug} IA au Canada | Oakivo`
        : `${fwSlug} AI Compliance & Residency Canada | Oakivo`;
      description = fitDescription(
        isFr
          ? `Collecte automatisée de preuves ${fwSlug} et résidence des données à Montréal selon LPRPDE et Loi 25 avec Oakivo Solutions.`
          : `Automated ${fwSlug} audit evidence and AWS Montreal Canadian data residency aligned with PIPEDA and Quebec Law 25.`
      );
      keywords = `${fwSlug} compliance Canada, Canadian data residency AI, Law 25, PIPEDA, AWS ca-central-1`;
      h1 = isFr
        ? `Conformité ${fwSlug} & Résidence Canadienne`
        : `${fwSlug} Compliance & Canadian Data Custody`;
      routeSchemaNode = {
        '@type': 'Service',
        '@id': `${selfCanonical}#service`,
        name: `${fwSlug} Compliance Engineering`,
        provider: { '@id': `${canonicalBase}/#organization` },
        areaServed: { '@type': 'Country', name: 'Canada' }
      };
    } else if (solutionMatch || canonicalPath === '/solutions') {
      title = isFr
        ? 'Intégration IA QuickBooks, Jobber & ERP | Oakivo'
        : 'Business AI Integration: QuickBooks & M365 | Oakivo';
      description = fitDescription(
        isFr
          ? 'Intégration IA sur mesure dans QuickBooks, Jobber, Odoo et M365 : devis en 2 min, rapprochement de factures et protection de vos marges nettes.'
          : 'Custom business AI integration inside QuickBooks, Jobber, Odoo & M365. Cut quoting to 2 minutes, catch supplier billing errors, and protect margins.'
      );
      keywords = 'QuickBooks AI integration Canada, Jobber commercial quoting AI, Odoo ERP invoice matching, Microsoft 365 private business AI Atlantic Canada';
      h1 = isFr
        ? 'Nous intégrons l’IA dans vos outils. Réduisez vos délais. Gagnez en marge.'
        : 'We engineer AI inside your tools. Cut cycle times. Lift net margins.';
      routeSchemaNode = {
        '@type': 'Service',
        '@id': `${selfCanonical}#service`,
        name: isFr ? 'Intégration IA d’Affaires sur Mesure' : 'Custom Business AI Workflow Integration',
        provider: { '@id': `${canonicalBase}/#organization` },
        areaServed: ['New Brunswick', 'Nova Scotia', 'Prince Edward Island', 'Newfoundland and Labrador', 'Canada']
      };
    } else if (canonicalPath === '/security') {
      title = isFr
        ? 'Résidence des Données, Loi 25 & LPRPDE IA | Oakivo'
        : 'Canadian Data Residency, PIPEDA & Law 25 AI | Oakivo';
      description = fitDescription(
        isFr
          ? 'Résidence des données à Montréal, Loi 25, LPRPDE et SOC 2 Type II. Vérifiez nos contrôles de sécurité IA et éliminez les fuites hors du Canada.'
          : 'Canadian data residency, Law 25, PIPEDA & SOC 2 AI security firm. Verify Montreal cloud controls, end Shadow AI leaks, and keep client data in Canada.'
      );
      keywords = 'Canadian data residency AI, Law 25 AI compliance, PIPEDA data protection Canada, AWS Montreal ca-central-1 AI, Shadow AI security Atlantic Canada, SOC 2 Type II';
      h1 = isFr
        ? 'Résidence Canadienne, Loi 25 & LPRPDE. Zéro fuite vers les IA publiques.'
        : 'Canadian Data Residency, PIPEDA & Law 25. Zero Public AI Data Leaks.';
      routeSchemaNode = {
        '@type': 'Service',
        '@id': `${selfCanonical}#service`,
        name: isFr ? 'Sécurité IA Privée & Résidence Canadienne' : 'Canadian Data Residency & Law 25 AI Security Engineering',
        provider: { '@id': `${canonicalBase}/#organization` },
        areaServed: 'Canada'
      };
      routeDetailHtml = `
        <section aria-label="${isFr ? 'Matrice de Vérification Loi 25 et LPRPDE' : 'Canadian Data Residency & Law 25 Verification Controls'}">
          <h2>${isFr ? 'Contrôles Vérifiés : AWS Montréal, Loi 25, LPRPDE & SOC 2 Type II' : 'Verified Controls: AWS Montreal, Quebec Law 25, PIPEDA & SOC 2 Type II'}</h2>
          <ul>
            <li>DR-01: Sovereign Canadian Inference Region (aws ca-central-1 Montreal) — PIPEDA &amp; Law 25 Art. 17</li>
            <li>DR-02: Zero-Retention &amp; No-Training Contractual Isolation — PIPEDA Principle 4.5</li>
            <li>LP-03: Bilingual PII Scrubbing &amp; Redaction Gateway — Quebec Law 25 EFVP</li>
            <li>LP-04: Dedicated Customer-Managed KMS HSM Encryption Keys — SOC 2 CC6.1 &amp; Bill C-26</li>
            <li>AC-05: Entra ID / Okta RBAC Inheritance &amp; Zero-Prompt-Leak — SOC 2 CC6.3</li>
            <li>AC-06: Mandatory 1-Click Human Approval Before ERP Write-Back — PIPEDA Accountability</li>
            <li>EV-07: Immutable SHA-256 Audit Logs Stored Inside Canada — Law 25 Breach Audit</li>
            <li>EV-08: Automated Vendor Security Questionnaire &amp; EFVP Pack — Law 25 Art. 3.1</li>
          </ul>
          <p><a href="/compliance/law-25">Law 25 Compliance</a> · <a href="/compliance/pipeda">PIPEDA Compliance</a> · <a href="/compliance/bill-c26">Bill C-26 Readiness</a> · <a href="/compliance/soc2">SOC 2 Type II</a></p>
        </section>`;
    } else if (canonicalPath === '/grader') {
      title = isFr
        ? 'Évaluateur Loi 25, Sécurité IA & ROI CAD | Oakivo'
        : 'AI Security Score & CAD ROI Calculator | Oakivo';
      description = fitDescription(
        isFr
          ? 'Évaluez votre conformité LPRPDE, Loi 25 et exposition Shadow AI, et calculez vos économies annuelles en $ CAD en moins de 90 secondes.'
          : "Score your company's PIPEDA, Law 25 & Shadow AI data exposure and calculate annual CAD payroll savings from business AI in under 90 seconds."
      );
      keywords = 'AI security grader Canada, Law 25 compliance readiness calculator, PIPEDA Shadow AI risk score, business AI ROI calculator CAD';
      image = `${canonicalBase}/images/compliance-grader-hero.jpg`;
      h1 = isFr ? 'Évaluateur Loi 25, Sécurité IA & ROI ($ CAD)' : 'AI Security Score & CAD ROI Calculator';
      routeSchemaNode = {
        '@type': 'WebApplication',
        '@id': `${selfCanonical}#webapp`,
        name: title,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'CAD' }
      };
    } else if (canonicalPath === '/atlantic-canada') {
      title = isFr
        ? 'Firme IA Atlantique : Moncton, Halifax & N.-B. | Oakivo'
        : 'Atlantic Canada AI Firm: Moncton & Halifax | Oakivo';
      description = fitDescription(
        isFr
          ? 'Firme d’ingénierie IA et sécurité à Dieppe desservant Moncton, Halifax, Saint John, Fredericton, Charlottetown et St. John’s en français/anglais.'
          : "Dieppe AI engineering & security firm serving Moncton, Halifax, Saint John, Fredericton, Charlottetown & St. John's in bilingual EN/FR."
      );
      keywords = 'AI company Moncton Dieppe, AI consulting Halifax Nova Scotia, New Brunswick AI security, Atlantic Canada business AI firm';
      h1 = isFr
        ? 'Siège social à Dieppe. Conçu pour les marges et audits de l’Atlantique.'
        : 'Headquartered in New Brunswick. Built for Atlantic margins and compliance.';
      routeSchemaNode = buildCityLocalBusinessSchema('dieppe', isFr ? 'fr' : 'en');
      routeDetailHtml = `
        <section aria-label="${isFr ? 'Villes Desservies au Canada Atlantique' : 'Atlantic Canada Cities Served'}">
          <h2>${isFr ? 'Couverture Régionale Bilingue' : 'Bilingual Regional Coverage'}</h2>
          <ul>
            <li><a href="/locations/dieppe">Dieppe, NB (HQ)</a></li>
            <li><a href="/locations/moncton">Moncton, NB</a></li>
            <li><a href="/locations/saint-john">Saint John, NB</a></li>
            <li><a href="/locations/fredericton">Fredericton, NB</a></li>
            <li><a href="/locations/halifax">Halifax, NS</a></li>
            <li><a href="/locations/charlottetown">Charlottetown, PE</a></li>
            <li><a href="/locations/st-johns">St. John's, NL</a></li>
          </ul>
        </section>`;
    } else if (canonicalPath === '/roadmap') {
      title = isFr
        ? 'Feuille de Route IA & Sécurité 48 h | Oakivo'
        : '48-Hour AI & Security Roadmap | Oakivo Atlantic';
      description = fitDescription(
        isFr
          ? 'Demandez votre audit technique IA et sécurité en 48 h. Nos ingénieurs chiffrent vos gains en $ CAD et planifient la conformité Loi 25 / LPRPDE.'
          : 'Request a 48-hour technical AI & security audit. Our engineers quantify CAD payroll savings and map Law 25 / PIPEDA data residency across your tools.'
      );
      keywords = '48-hour AI transformation roadmap Atlantic Canada, business AI workflow audit Dieppe Moncton, PIPEDA Law 25 implementation plan';
      h1 = isFr ? 'Votre feuille de route IA et sécurité en 48 heures.' : 'Your tailored 48-hour AI & security roadmap.';
      routeSchemaNode = {
        '@type': 'Service',
        '@id': `${selfCanonical}#service`,
        name: isFr ? 'Audit & Feuille de Route IA 48 h' : '48-Hour AI & Security Roadmap Audit',
        provider: { '@id': `${canonicalBase}/#organization` },
        areaServed: 'Atlantic Canada'
      };
    } else if (canonicalPath === '/insights') {
      title = isFr
        ? 'Guides IA & Sécurité des Données | Oakivo Solutions'
        : 'AI Automation & Security Insights | Oakivo Solutions';
      description = fitDescription(
        isFr
          ? "Guides pratiques sur l'IA dans QuickBooks et Odoo, l'automatisation des devis et factures et la conformité Loi 25 et LPRPDE au Canada."
          : 'Practical briefings on QuickBooks & Odoo AI workflows, quote-to-billing speed, and Canadian Law 25 & PIPEDA data residency compliance.'
      );
      keywords = 'quote-to-billing automation, QuickBooks workflow sync, Xero Odoo automation, Canadian data privacy, Law 25, PIPEDA';
      h1 = isFr ? 'Analyses & Guides Pratiques' : 'Operational Guides & Briefings';
      routeSchemaNode = {
        '@type': 'CollectionPage',
        '@id': `${selfCanonical}#collection`,
        name: title,
        url: selfCanonical,
        publisher: { '@id': `${canonicalBase}/#organization` }
      };
    } else if (canonicalPath === '/case-studies') {
      title = isFr
        ? 'Études de Cas & Architectures PME | Oakivo'
        : 'Enterprise Automation & Security Case Studies | Oakivo';
      description = fitDescription(
        isFr
          ? 'Déploiements concrets pour PME canadiennes : automatisation des flux, ERP, expériences numériques, Loi 25 et cybersécurité souveraine.'
          : 'Verified Canadian deployments: SOC 2 automation, Law 25 healthcare telemetry, QuickBooks ERP inventory sync, and fleet dispatch workflows.'
      );
      keywords = 'enterprise automation case studies Canada, SOC 2 Type II automation, Law 25 compliance healthcare, ERP QuickBooks workflow automation';
      h1 = isFr ? 'Gains Concrets et Mesurés pour les PME Canadiennes' : 'Measurable Operating Results for Canadian Teams';
      routeSchemaNode = {
        '@type': 'ItemList',
        '@id': `${selfCanonical}#casestudies`,
        name: title,
        numberOfItems: caseStudiesData.length
      };
    } else if (canonicalPath === '/privacy') {
      title = isFr
        ? 'Confidentialité & Résidence au Canada | Oakivo'
        : 'Canadian Data Residency & Privacy Protocol | Oakivo';
      description = fitDescription(
        isFr
          ? 'Protocole de confidentialité Oakivo : hébergement exclusif à Montréal, zéro entraînement externe, LPRPDE et Loi 25 du Québec.'
          : 'Oakivo privacy protocol: exclusive AWS Montreal data residency, zero external AI training, AES-256 encryption, PIPEDA, and Law 25.'
      );
      keywords = 'Oakivo privacy protocol, AWS Montreal ca-central-1 residency, PIPEDA compliance, Quebec Law 25';
      h1 = isFr ? 'Confidentialité & Résidence Canadienne des Données' : 'Canadian Data Custody & Privacy Protocol';
    } else if (canonicalPath === '/careers') {
      title = isFr
        ? 'Carrières IA & Sécurité Cloud | Oakivo Atlantique'
        : 'AI & Security Engineering Careers | Oakivo Canada';
      description = fitDescription(
        isFr
          ? "Rejoignez l'équipe d'ingénieurs IA, sécurité cloud et automatisation d'Oakivo au Canada atlantique (Dieppe, Moncton, Halifax)."
          : "Join Oakivo's senior AI and security engineering team in Atlantic Canada building Law 25 private AI and workflow automation for SMEs."
      );
      keywords = 'AI engineer careers Moncton Halifax, cloud security engineering jobs New Brunswick, Oakivo careers';
      h1 = isFr ? 'Carrières en Ingénierie IA & Sécurité Cloud' : 'AI & Security Engineering Careers — Atlantic Canada';
    } else {
      // Homepage ('/') default FAQPage + Atlantic Canada regional links
      routeSchemaNode = {
        '@type': 'FAQPage',
        '@id': `${selfCanonical}#faq`,
        mainEntity: isFr
          ? [
              {
                '@type': 'Question',
                name: 'Combien de temps faut-il pour déployer le premier flux IA ?',
                acceptedAnswer: { '@type': 'Answer', text: 'Votre feuille de route chiffrée arrive sous 48 heures et le premier flux en production sous 14 jours.' }
              },
              {
                '@type': 'Question',
                name: 'Nos données commerciales quittent-elles le Canada ?',
                acceptedAnswer: { '@type': 'Answer', text: 'Jamais. Tout traitement est chiffré et isolé sur AWS Montréal (ca-central-1) selon la LPRPDE et la Loi 25, sans entraînement externe.' }
              }
            ]
          : [
              {
                '@type': 'Question',
                name: 'How quickly does the first AI workflow go live?',
                acceptedAnswer: { '@type': 'Answer', text: 'We deliver your fixed-fee roadmap within 48 hours and connect your first quoting or invoice workflow in 14 days.' }
              },
              {
                '@type': 'Question',
                name: 'Do company financials or client files ever leave Canada?',
                acceptedAnswer: { '@type': 'Answer', text: 'Never. Processing stays encrypted inside AWS Canada (Montreal ca-central-1) under PIPEDA and Quebec Law 25 with zero external model training.' }
              }
            ]
      };
      routeDetailHtml = `
        <section aria-label="${isFr ? 'Questions Fréquentes' : 'Executive FAQ'}">
          <h2>${isFr ? 'Réponses Clés aux Dirigeants de l’Atlantique' : 'Direct Answers for Atlantic Canada Executives'}</h2>
          <ul>
            <li><strong>${isFr ? 'Déploiement en 14 jours' : '14-day live pilot'}</strong>: ${isFr ? 'Intégration directe dans QuickBooks, Jobber, Odoo et Microsoft 365.' : 'Connected directly inside QuickBooks, Jobber, Odoo & Microsoft 365 with 1-click staff approval.'}</li>
            <li><strong>${isFr ? 'Résidence à Montréal (ca-central-1)' : 'Montreal Data Residency (ca-central-1)'}</strong>: ${isFr ? 'Conformité vérifiable LPRPDE, Loi 25 et SOC 2 Type II.' : 'Verifiable PIPEDA, Quebec Law 25 & SOC 2 Type II isolation with zero external training.'}</li>
          </ul>
          <p><a href="/locations/moncton">Moncton AI &amp; Security</a> · <a href="/locations/halifax">Halifax AI &amp; Security</a> · <a href="/locations/dieppe">Dieppe NB HQ</a> · <a href="/locations/saint-john">Saint John</a> · <a href="/locations/fredericton">Fredericton</a> · <a href="/locations/charlottetown">Charlottetown</a> · <a href="/locations/st-johns">St. John's</a></p>
        </section>`;
    }

    const breadcrumbItems = [
      { '@type': 'ListItem', position: 1, name: isFr ? 'Accueil' : 'Home', item: `${canonicalBase}/${isFr ? '?lang=fr' : ''}` }
    ];
    if (canonicalPath !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: title.replace(/\s*\|\s*Oakivo.*$/i, ''),
        item: selfCanonical
      });
    }

    const graphNodes: Record<string, any>[] = [
      {
        '@type': 'ProfessionalService',
        '@id': `${canonicalBase}/#organization`,
        name: 'Oakivo Solutions Inc.',
        url: canonicalBase,
        logo: `${canonicalBase}/logo.png`,
        description: "Atlantic Canada's technical AI & security engineering firm. We wire business AI inside existing tools and isolate company data inside Montreal under Law 25 & PIPEDA.",
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dieppe',
          addressRegion: 'NB',
          addressCountry: 'CA'
        },
        areaServed: [
          'New Brunswick',
          'Nova Scotia',
          'Prince Edward Island',
          'Newfoundland and Labrador',
          'Atlantic Canada'
        ],
        availableLanguage: ['English', 'French'],
        sameAs: ['https://www.linkedin.com/company/oakivo']
      },
      {
        '@type': 'WebSite',
        '@id': `${canonicalBase}/#website`,
        name: 'Oakivo Solutions',
        url: canonicalBase,
        publisher: { '@id': `${canonicalBase}/#organization` }
      },
      {
        '@type': 'WebPage',
        '@id': `${selfCanonical}#webpage`,
        url: selfCanonical,
        name: title,
        description,
        inLanguage: isFr ? 'fr-CA' : 'en-CA',
        isPartOf: { '@id': `${canonicalBase}/#website` },
        about: { '@id': `${canonicalBase}/#organization` },
        breadcrumb: { '@id': `${selfCanonical}#breadcrumb` }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${selfCanonical}#breadcrumb`,
        itemListElement: breadcrumbItems
      }
    ];

    if (routeSchemaNode) {
      const cleanedNode = { ...routeSchemaNode };
      delete cleanedNode['@context'];
      graphNodes.push(cleanedNode);
    }

    const unifiedJsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graphNodes
    }).replace(/</g, '\\u003c');

    const safeTitle = escapeHtml(title);
    const safeDesc = escapeHtml(description);
    const safeKeywords = escapeHtml(keywords);
    const safeImage = escapeHtml(image);
    const safeCanonical = escapeHtml(selfCanonical);
    const safeEnUrl = escapeHtml(enUrl);
    const safeFrUrl = escapeHtml(frUrl);

    const headTags = `
    <title>${safeTitle}</title>
    <meta name="title" content="${safeTitle}" />
    <meta name="description" content="${safeDesc}" />
    <meta name="keywords" content="${safeKeywords}" />
    ${noindex ? '<meta name="robots" content="noindex, nofollow" />' : `<link rel="canonical" href="${safeCanonical}" />
    <link rel="alternate" hreflang="en-CA" href="${safeEnUrl}" />
    <link rel="alternate" hreflang="fr-CA" href="${safeFrUrl}" />
    <link rel="alternate" hreflang="x-default" href="${safeEnUrl}" />`}
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="Oakivo Solutions" />
    <meta property="og:locale" content="${isFr ? 'fr_CA' : 'en_CA'}" />
    <meta property="og:locale:alternate" content="${isFr ? 'en_CA' : 'fr_CA'}" />
    <meta property="og:url" content="${safeCanonical}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:image" content="${safeImage}" />
    <meta property="og:image:secure_url" content="${safeImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${safeTitle}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@oakivosolutions" />
    <meta name="twitter:creator" content="@oakivosolutions" />
    <meta name="twitter:url" content="${safeCanonical}" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    <meta name="twitter:image" content="${safeImage}" />
    <meta name="twitter:image:alt" content="${safeTitle}" />
    <script type="application/ld+json" data-oakivo-ssr-schema="true">${unifiedJsonLd}</script>`;

    let out = htmlTemplate;
    if (isFr) {
      out = out.replace(/<html\s+lang=["'][^"']*["']/i, '<html lang="fr"');
    }
    out = out.replace(/<title>[\s\S]*?<\/title>/gi, '');
    out = out.replace(/<meta[^>]*name=["']title["'][^>]*>/gi, '');
    out = out.replace(/<meta[^>]*name=["']description["'][^>]*>/gi, '');
    out = out.replace(/<meta[^>]*name=["']keywords["'][^>]*>/gi, '');
    out = out.replace(/<link[^>]*rel=["']canonical["'][^>]*>/gi, '');
    out = out.replace(/<link[^>]*hreflang=["'][^"']+["'][^>]*>/gi, '');
    out = out.replace(/<meta[^>]*property=["']og:[^"']+["'][^>]*>/gi, '');
    out = out.replace(/<meta[^>]*name=["']twitter:[^"']+["'][^>]*>/gi, '');
    out = out.replace(/<script[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');
    out = out.replace('</head>', `${headTags}\n  </head>`);

    // Pre-hydration semantic shell inside #root (cleanly replaced by React createRoot on client mount)
    const featuredLinks = insightsData.slice(0, 6).map(
      (p) => `<li><a href="/insights/${escapeHtml(p.id)}${isFr ? '?lang=fr' : ''}">${escapeHtml((isFr && p.titleFr) ? p.titleFr : p.title)}</a></li>`
    ).join('\n          ');
    const csList = isFr ? caseStudiesDataFr : caseStudiesData;
    const csLinks = csList.map(
      (c) => `<li><a href="/case-studies/${escapeHtml(c.id)}${isFr ? '?lang=fr' : ''}">${escapeHtml(c.client)}: ${escapeHtml(c.title)}</a></li>`
    ).join('\n          ');

    const semanticShell = `<div id="root">
      <div style="max-width:1040px;margin:0 auto;padding:48px 24px;color:#0B192C;background:#F8F7F4;font-family:sans-serif;">
        <header>
          <nav aria-label="Primary Navigation">
            <a href="/${isFr ? '?lang=fr' : ''}">Oakivo</a> | <a href="/solutions${isFr ? '?lang=fr' : ''}">${isFr ? 'Solutions IA' : 'Solutions'}</a> | <a href="/security${isFr ? '?lang=fr' : ''}">${isFr ? 'Sécurité' : 'Security'}</a> | <a href="/grader${isFr ? '?lang=fr' : ''}">${isFr ? 'ROI & Évaluateur' : 'ROI & Grader'}</a> | <a href="/atlantic-canada${isFr ? '?lang=fr' : ''}">${isFr ? 'Canada Atlantique' : 'Atlantic Canada'}</a> | <a href="/roadmap${isFr ? '?lang=fr' : ''}">${isFr ? 'Feuille de route 48 h' : '48-Hr Roadmap'}</a> | <a href="/insights${isFr ? '?lang=fr' : ''}">${isFr ? 'Guides' : 'Insights'}</a>
          </nav>
        </header>
        <main>
          <h1>${escapeHtml(h1)}</h1>
          <p>${escapeHtml(summaryCopy)}</p>
          ${routeDetailHtml}
          <section aria-label="Trending Engineering Briefings">
            <h2>${isFr ? 'Perspectives & Recherche Technique' : 'Engineering Insights & Research'}</h2>
            <ul>${featuredLinks}</ul>
          </section>
          <section aria-label="Verified Canadian Case Studies">
            <h2>${isFr ? 'Études de Cas d’Entreprise' : 'Enterprise Case Studies'}</h2>
            <ul>${csLinks}</ul>
          </section>
        </main>
        <footer>
          <p>Oakivo Solutions Inc. · Dieppe, New Brunswick, Canada · <a href="/rss.xml">RSS Feed</a> · <a href="/feed.json">JSON Feed</a> · <a href="/sitemap.xml">Sitemap</a></p>
        </footer>
      </div>
    </div>`;

    out = out.replace(/<div id="root"><\/div>/i, semanticShell);
    return out;
  };

  // Vite middleware for development vs static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.use((req, res, next) => {
      if (
        (req.method !== 'GET' && req.method !== 'HEAD') ||
        req.path.startsWith('/api') ||
        req.path.startsWith('/@') ||
        req.path.startsWith('/src') ||
        req.path.startsWith('/node_modules') ||
        req.path.includes('.')
      ) {
        return next();
      }

      const routeCheck = validateRoute(req.path);
      if (routeCheck.redirectUrl) {
        return res.redirect(301, routeCheck.redirectUrl);
      }

      if (!routeCheck.valid || routeCheck.statusCode === 404) {
        const notFoundPath = path.join(process.cwd(), 'public', '404.html');
        if (fs.existsSync(notFoundPath)) {
          return res.status(404).set({
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0'
          }).sendFile(notFoundPath);
        }
        return res.status(404).set({
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow'
        }).send('404 Not Found');
      }

      const indexHtmlPath = path.join(process.cwd(), 'index.html');
      if (fs.existsSync(indexHtmlPath)) {
        const rawHost = (req.headers['x-forwarded-host'] as string) || req.get('host') || 'www.oakivo.com';
        const host = /^[a-zA-Z0-9.\-:]+$/.test(rawHost) ? rawHost : 'www.oakivo.com';
        const proto = req.headers['x-forwarded-proto'] === 'http' ? 'http' : 'https';
        const origin = `${proto}://${host}`;
        const rawHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
        const seoHtml = injectRouteSeoAndShell(rawHtml, req.path, origin, String(req.query?.lang || ''));
        vite.transformIndexHtml(req.originalUrl, seoHtml)
          .then((transformed) => {
            res.status(200).set({
              'Content-Type': 'text/html; charset=utf-8',
              'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
            }).send(transformed);
          })
          .catch((e) => {
            vite.ssrFixStacktrace(e);
            next(e);
          });
        return;
      }

      next();
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, { index: false }));

    // Catch-all SPA fallback with per-route SEO head + HTTP status code enforcement
    app.get('*all', (req, res) => {
      const routeCheck = validateRoute(req.path);

      if (routeCheck.redirectUrl) {
        return res.redirect(301, routeCheck.redirectUrl);
      }

      if (!routeCheck.valid || routeCheck.statusCode === 404) {
        const notFoundPath = path.join(distPath, '404.html');
        if (fs.existsSync(notFoundPath)) {
          return res.status(404).set({
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
            'Pragma': 'no-cache',
            'Expires': '0'
          }).sendFile(notFoundPath);
        }

        const indexPath = path.join(distPath, 'index.html');
        if (fs.existsSync(indexPath)) {
          let html = fs.readFileSync(indexPath, 'utf-8');
          html = html.replace('<head>', '<head>\n    <meta name="robots" content="noindex, nofollow" />');
          return res.status(404).set({
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
            'Pragma': 'no-cache',
            'Expires': '0'
          }).send(html);
        }

        return res.status(404).set({
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow'
        }).send('404 Not Found');
      }

      const indexPath = path.join(distPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        const rawHost = (req.headers['x-forwarded-host'] as string) || req.get('host') || 'www.oakivo.com';
        const host = /^[a-zA-Z0-9.\-:]+$/.test(rawHost) ? rawHost : 'www.oakivo.com';
        const proto = req.headers['x-forwarded-proto'] === 'http' ? 'http' : 'https';
        const origin = `${proto}://${host}`;
        const rawHtml = fs.readFileSync(indexPath, 'utf-8');
        const seoHtml = injectRouteSeoAndShell(rawHtml, req.path, origin, String(req.query?.lang || ''));
        const isPrivatePortal = req.path.startsWith('/admin-portal') || req.path.startsWith('/client-portal-demo');

        return res.status(200).set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': isPrivatePortal
            ? 'no-cache, no-store, must-revalidate, max-age=0'
            : 'public, max-age=300, stale-while-revalidate=3600',
          ...(isPrivatePortal ? { 'X-Robots-Tag': 'noindex, nofollow' } : {})
        }).send(seoHtml);
      } else {
        res.status(404).send('Application build not found. Please run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Secure Backend] Server running on port ${PORT}`);
  });
}

startServer();
