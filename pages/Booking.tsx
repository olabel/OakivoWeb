import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useSearchParams } from 'react-router-dom';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Globe, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  User, 
  Mail, 
  Video, 
  Sparkles, 
  Terminal, 
  Building2, 
  Server, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  ExternalLink, 
  Lock, 
  PhoneCall, 
  Laptop,
  FileCheck2,
  CalendarCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import Section from '../components/Section';
import { db } from '../utils/database';
import { analytics, getStoredUtmAttribution } from '../utils/analytics';

interface ConsultationOption {
  id: string;
  title: string;
  desc: string;
  icon: string;
}

const getConsultationTopics = (isFr: boolean): ConsultationOption[] => [
  {
    id: 'modern_erp_operations',
    title: isFr ? 'ERP Moderne & Opérations Claires' : 'Modern ERP & Clean Operations',
    desc: isFr ? 'Remplacer vos tableurs disparates par une source unique de données reliant ventes, stocks et comptabilité en moins de 90 jours.' : 'Replace messy spreadsheets with a single source of truth connecting sales, inventory, and accounting in under 90 days.',
    icon: 'database'
  },
  {
    id: 'workflow_billing_automation',
    title: isFr ? 'Automatisation des Flux & Facturation' : 'Workflow & Billing Automation',
    desc: isFr ? 'Éliminer la ressaisie manuelle, automatiser le cycle devis-facturation et accélérer les rentrées de fonds.' : 'Eliminate manual double-entry, automate your quote-to-cash pipeline, and speed up customer payments.',
    icon: 'zap'
  },
  {
    id: 'digital_experiences_studio',
    title: isFr ? 'Expériences Numériques & Studio Web' : 'High-Impact Digital Experiences & Web Studio',
    desc: isFr ? 'Concevoir des expériences numériques sur mesure, rapides et optimisées pour la conversion qui fidélisent vos clients.' : 'Design custom, high-converting digital experiences and web portals that strengthen your market presence and win clients.',
    icon: 'palette'
  },
  {
    id: 'sovereign_cloud_security',
    title: isFr ? 'Cloud Souverain & Sécurité Concrète' : 'Sovereign Canadian Cloud & Practical Security',
    desc: isFr ? 'Hébergement souverain au Canada (AWS/Azure), 99,99 % de disponibilité et conformité LPRPDE / Loi 25 / SOC 2 sans stress.' : 'Sovereign Canadian cloud hosting (AWS/Azure), 99.99% uptime, and painless compliance for PIPEDA, Law 25, and SOC 2.',
    icon: 'shield'
  },
];

const TZ_OFFSETS: Record<string, number> = {
  AST: -4,
  EST: -5,
  CST: -6,
  MST: -7,
  PST: -8,
  UTC: 0,
};

const getTimezones = (isFr: boolean) => [
  { code: 'AST', label: isFr ? 'Heure de l’Atlantique (Siège - Dieppe/Moncton/Halifax)' : 'Atlantic Time (HQ - Dieppe/Moncton/Halifax)', offset: 'UTC-4 / AST' },
  { code: 'EST', label: isFr ? 'Heure de l’Est (Toronto/Montréal/New York)' : 'Eastern Time (Toronto/Montreal/New York)', offset: 'UTC-5 / EST' },
  { code: 'CST', label: isFr ? 'Heure du Centre (Winnipeg/Chicago)' : 'Central Time (Winnipeg/Chicago)', offset: 'UTC-6 / CST' },
  { code: 'MST', label: isFr ? 'Heure des Rocheuses (Calgary/Edmonton)' : 'Mountain Time (Calgary/Edmonton)', offset: 'UTC-7 / MST' },
  { code: 'PST', label: isFr ? 'Heure du Pacifique (Vancouver/San Francisco)' : 'Pacific Time (Vancouver/San Francisco)', offset: 'UTC-8 / PST' },
  { code: 'UTC', label: isFr ? 'Temps Universel Coordonné (UTC/GMT)' : 'Coordinated Universal Time (UTC/GMT)', offset: 'UTC+0' }
];

const getMeetingFormats = (isFr: boolean) => [
  { id: 'google_meet', label: isFr ? 'Google Meet (Lien Vidéo HD)' : 'Google Meet (HD Video Link)', icon: Video },
  { id: 'teams', label: isFr ? 'Microsoft Teams' : 'Microsoft Teams', icon: Laptop },
  { id: 'phone', label: isFr ? 'Appel Téléphonique Direct' : 'Direct Phone Call', icon: PhoneCall },
];

const MORNING_SLOTS = ['09:00 AM', '10:15 AM', '11:30 AM'];
const AFTERNOON_SLOTS = ['01:30 PM', '02:45 PM', '04:00 PM', '05:15 PM'];

function formatAtlanticTimeFromSlot(slot: string, selectedTz: string): string {
  const match = slot.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return slot;
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const meridiem = match[3].toUpperCase();
  if (meridiem === 'PM' && hour !== 12) hour += 12;
  if (meridiem === 'AM' && hour === 12) hour = 0;

  const deltaFromAst = -4 - (TZ_OFFSETS[selectedTz] ?? -4);
  let astHour = (hour + deltaFromAst + 24) % 24;
  const astMeridiem = astHour >= 12 ? 'PM' : 'AM';
  const displayHour = astHour % 12 === 0 ? 12 : astHour % 12;
  return `${String(displayHour).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${astMeridiem} AST`;
}

export const Booking: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const consultationTopics = useMemo(() => getConsultationTopics(isFr), [isFr]);
  const timezones = useMemo(() => getTimezones(isFr), [isFr]);
  const meetingFormats = useMemo(() => getMeetingFormats(isFr), [isFr]);

  const bData = {
    hero_title: isFr ? "Appel Découverte & Stratégie de 30 Minutes." : "30-Minute Discovery & Strategy Call.",
    hero_subtitle: isFr ? "Sélectionnez un créneau pratique pour échanger directement avec nos fondateurs seniors. Sans pression commerciale." : "Choose a time that works for you. You'll speak directly with our senior founders to explore your bottlenecks, software needs, or digital experience goals.",
    success_title: isFr ? "Appel Découverte Confirmé." : "Discovery Call Confirmed.",
    success_message: isFr ? "Une invitation d'agenda (.ics) avec les détails de la réunion a été envoyée à votre courriel professionnel." : "A calendar invitation (.ics) with meeting details has been sent to your work email."
  };

  // Live Atlantic (Moncton/Dieppe) live clock
  const [monctonTimeStr, setMonctonTimeStr] = useState<string>('');
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat(isFr ? 'fr-CA' : 'en-CA', {
          timeZone: 'America/Moncton',
          hour: '2-digit',
          minute: '2-digit',
          hour12: !isFr,
          timeZoneName: 'short'
        }).format(new Date());
        setMonctonTimeStr(formatted);
      } catch {
        setMonctonTimeStr('AST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, [isFr]);

  const [currentStep, setCurrentStep] = useState<number>(1);

  const availableDates = useMemo(() => {
    const dates: { dayName: string; monthName: string; dayNum: number; fullDate: string; displayDate: string; isoDate: string; isWeekend: boolean }[] = [];
    const base = new Date();
    base.setDate(base.getDate() + 1);

    let count = 0;
    let dayCursor = 0;
    while (count < 24 && dayCursor < 60) {
      const d = new Date(base);
      d.setDate(base.getDate() + dayCursor);
      const dayOfWeek = d.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      if (!isWeekend) {
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        dates.push({
          dayName: d.toLocaleDateString(language === 'fr' ? 'fr-CA' : 'en-CA', { weekday: 'short' }),
          monthName: d.toLocaleDateString(language === 'fr' ? 'fr-CA' : 'en-CA', { month: 'short' }),
          dayNum: d.getDate(),
          fullDate: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          displayDate: d.toLocaleDateString(language === 'fr' ? 'fr-CA' : 'en-CA', { month: 'short', day: 'numeric', year: 'numeric' }),
          isoDate: `${yyyy}-${mm}-${dd}`,
          isWeekend: false,
        });
        count++;
      }
      dayCursor++;
    }
    return dates;
  }, [language]);

  const [searchParams] = useSearchParams();
  const diagnosticSource = searchParams.get('source') || '';
  const diagnosticScore = searchParams.get('score') || '';
  const diagnosticGrade = searchParams.get('grade') || '';
  const diagnosticSavings = searchParams.get('savings') || '';
  const diagnosticHours = searchParams.get('hours') || '';
  const urlFocusParam = searchParams.get('focus') || '';

  const validFocusIds = useMemo(
    () => new Set(['modern_erp_operations', 'workflow_billing_automation', 'digital_experiences_studio', 'sovereign_cloud_security']),
    []
  );
  const [selectedFocus, setSelectedFocus] = useState<string>(() =>
    validFocusIds.has(urlFocusParam) ? urlFocusParam : 'modern_erp_operations'
  );
  const [meetingFormat, setMeetingFormat] = useState<string>('google_meet');
  const [timezone, setTimezone] = useState<string>('AST');

  const [selectedDate, setSelectedDate] = useState<string | null>(() => availableDates[0]?.fullDate || null);
  const [selectedTime, setSelectedTime] = useState<string | null>('10:15 AM');
  const [monthOffset, setMonthOffset] = useState<number>(0);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    teamSize: '20-100 employees',
    cloudProvider: 'Multi-Cloud (AWS + Azure/GCP)',
    urgency: 'Standard (Within 2 Weeks)',
    bottleneck: '',
  });

  useEffect(() => {
    if (urlFocusParam && validFocusIds.has(urlFocusParam)) {
      setSelectedFocus(urlFocusParam);
    }
    if (diagnosticSource && !form.bottleneck) {
      const parts: string[] = [`Diagnostic source: ${diagnosticSource}`];
      if (diagnosticScore) parts.push(`Score: ${diagnosticScore}/100${diagnosticGrade ? ` (Grade ${diagnosticGrade})` : ''}`);
      if (diagnosticSavings) parts.push(`Estimated annual recovery: $${Number(diagnosticSavings).toLocaleString()} CAD/yr`);
      if (diagnosticHours) parts.push(`Manual hours reclaimed: ${Number(diagnosticHours).toLocaleString()} hrs/yr`);
      setForm(prev => (prev.bottleneck ? prev : { ...prev, bottleneck: parts.join(' | ') }));
    }
  }, [urlFocusParam, diagnosticSource, diagnosticScore, diagnosticGrade, diagnosticSavings, diagnosticHours, validFocusIds]);

  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [bookingConfirmationCode, setBookingConfirmationCode] = useState<string>('');

  const pagedDates = useMemo(() => {
    const startIndex = monthOffset * 6;
    return availableDates.slice(startIndex, startIndex + 6);
  }, [availableDates, monthOffset]);

  const maxPages = Math.ceil(availableDates.length / 6);

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      setBookingConfirmationCode(`OAK-${Math.floor(100000 + Math.random() * 900000)}`);
      setCurrentStep(4);
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.company.trim() || !form.bottleneck.trim()) {
      setErrorMessage(isFr ? 'Veuillez renseigner votre nom, courriel professionnel, organisation et une brève description de vos besoins.' : 'Please provide your name, work email, organization, and a brief description of your technical challenge.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMessage(isFr ? 'Veuillez saisir une adresse courriel professionnelle valide (ex. nom@entreprise.ca).' : 'Please enter a valid work email address (e.g. name@company.ca).');
      return;
    }

    if (meetingFormat === 'phone' && form.phone.replace(/\D/g, '').length < 7) {
      setErrorMessage(isFr ? 'Veuillez renseigner un numéro de téléphone direct valide pour un appel téléphonique.' : 'Please provide a valid direct phone number for phone consultations.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const generatedCode = `OAK-${Math.floor(100000 + Math.random() * 900000)}`;
    const matchedDateObj = availableDates.find(d => d.fullDate === selectedDate) || availableDates[0];
    const effectiveDate = matchedDateObj ? (isFr ? matchedDateObj.displayDate : matchedDateObj.fullDate) : 'Upcoming Business Day';
    const effectiveIsoDate = matchedDateObj?.isoDate;
    const effectiveTime = selectedTime || '10:15 AM';
    const resolvedFocusLabel = consultationTopics.find(c => c.id === selectedFocus)?.title || selectedFocus;
    const resolvedFormatLabel = meetingFormats.find(m => m.id === meetingFormat)?.label || meetingFormat;

    const submissionPayload = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim() || 'N/A',
      company: form.company.trim(),
      bottleneck: form.bottleneck.trim(),
      selectedDate: effectiveDate,
      selectedTime: effectiveTime,
      timezone,
      consultationFocus: resolvedFocusLabel,
      meetingFormat: resolvedFormatLabel,
      confirmationCode: generatedCode,
      diagnosticSource: diagnosticSource || 'direct',
      ...(diagnosticScore ? { diagnosticScore } : {}),
      ...(diagnosticGrade ? { diagnosticGrade } : {}),
      ...(diagnosticSavings ? { diagnosticSavings } : {}),
      utmAttribution: getStoredUtmAttribution(),
      type: '30_MIN_DISCOVERY_BOOKING',
      submittedAt: new Date().toISOString(),
    };

    try {
      await db.saveEntry('lead', submissionPayload, { skipAutoNotify: true, language });

      const res = await fetch('/api/book-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          teamSize: form.teamSize,
          cloudProvider: form.cloudProvider,
          urgency: form.urgency,
          message: form.bottleneck.trim(),
          selectedDate: effectiveDate,
          isoDate: effectiveIsoDate,
          selectedTime: effectiveTime,
          timezone,
          consultationFocus: resolvedFocusLabel,
          meetingFormat: resolvedFormatLabel,
          confirmationCode: generatedCode,
          diagnosticSource: diagnosticSource || undefined,
          language,
        })
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `Request failed with status ${res.status}`);
      }

      analytics.trackEvent('booking_confirmed', {
        focus: selectedFocus,
        source: diagnosticSource || 'direct'
      });

      setBookingConfirmationCode(generatedCode);
      setCurrentStep(4);
      toast.success(isFr ? 'Session Confirmée !' : 'Discovery Call Confirmed', {
        description: isFr ? 'Une invitation calendrier (.ics) et un récapitulatif ont été envoyés.' : 'Confirmation dossier & calendar invite (.ics) dispatched to your email.'
      });
    } catch (err: any) {
      console.error("Booking Error:", err);
      setErrorMessage(
        isFr
          ? 'Impossible d’envoyer la demande pour le moment. Veuillez réessayer ou écrire directement à hello@oakivo.com.'
          : 'Unable to dispatch booking request right now. Please try again or email hello@oakivo.com directly.'
      );
      toast.error(isFr ? 'Erreur de réservation' : 'Scheduling Error', {
        description: isFr ? 'Veuillez vérifier vos informations et réessayer.' : 'Please verify your details and try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const calendarWindow = useMemo(() => {
    const matchedDateObj = availableDates.find(d => d.fullDate === selectedDate) || availableDates[0];
    const [year, month, day] = matchedDateObj
      ? matchedDateObj.isoDate.split('-').map(Number)
      : [new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate() + 1];

    const timeStr = selectedTime || '10:15 AM';
    const timeMatch = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    let hour = 10;
    let minute = 15;
    if (timeMatch) {
      hour = parseInt(timeMatch[1], 10);
      minute = parseInt(timeMatch[2], 10);
      const meridiem = timeMatch[3].toUpperCase();
      if (meridiem === 'PM' && hour !== 12) hour += 12;
      if (meridiem === 'AM' && hour === 12) hour = 0;
    }

    const offsetHrs = TZ_OFFSETS[timezone] ?? -4;
    const startMs = Date.UTC(year, month - 1, day, hour - offsetHrs, minute, 0);
    const endMs = startMs + 30 * 60 * 1000;
    const fmtUtc = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    return {
      startUtc: fmtUtc(startMs),
      endUtc: fmtUtc(endMs),
    };
  }, [availableDates, selectedDate, selectedTime, timezone]);

  const googleCalendarUrl = useMemo(() => {
    const focusLabel = consultationTopics.find(c => c.id === selectedFocus)?.title || selectedFocus;
    const formatLabel = meetingFormats.find(m => m.id === meetingFormat)?.label || meetingFormat;
    const title = encodeURIComponent(isFr ? `Session Découverte Oakivo (${form.company || 'Entreprise'})` : `Oakivo Discovery & Strategy Call (${form.company || 'Enterprise'})`);
    const details = encodeURIComponent(
      isFr
        ? `Session Découverte Confidentielle - Oakivo Solutions\n\nClient : ${form.name} (${form.company})\nThème : ${focusLabel}\nFormat : ${formatLabel}\nFuseau : ${timezone}\n\nOakivo Solutions Inc. (Dieppe, N.-B.) • hello@oakivo.com`
        : `Oakivo Solutions Confidential Discovery Session\n\nClient: ${form.name} (${form.company})\nFocus: ${focusLabel}\nFormat: ${formatLabel}\nTimezone: ${timezone}\n\nAssigned: Senior Partner Team\nOakivo Solutions Inc. (Dieppe, NB)\nInquiries: hello@oakivo.com`
    );
    const location = encodeURIComponent(formatLabel || 'Google Meet');
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${calendarWindow.startUtc}/${calendarWindow.endUtc}&details=${details}&location=${location}`;
  }, [form, selectedFocus, meetingFormat, timezone, isFr, calendarWindow, consultationTopics, meetingFormats]);

  const downloadIcsFile = () => {
    const focusLabel = consultationTopics.find(c => c.id === selectedFocus)?.title || selectedFocus;
    const formatLabel = meetingFormats.find(m => m.id === meetingFormat)?.label || meetingFormat;
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Oakivo Solutions Inc//Discovery Schedule//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:REQUEST',
      'BEGIN:VEVENT',
      `UID:${bookingConfirmationCode || 'OAK-BOOKING'}@oakivo.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART:${calendarWindow.startUtc}`,
      `DTEND:${calendarWindow.endUtc}`,
      `SUMMARY:${isFr ? 'Session Découverte Oakivo' : 'Oakivo Discovery & Strategy Call'} - ${form.company || 'Enterprise'}`,
      `DESCRIPTION:${isFr ? 'Consultation confidentielle avec l’équipe associée Oakivo.' : 'Confidential consultation with Oakivo Senior Partners.'}\\nFocus: ${focusLabel}\\nFormat: ${formatLabel}\\nTimezone: ${timezone}`,
      `LOCATION:${formatLabel}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Oakivo-Discovery-${bookingConfirmationCode || 'Confirmation'}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    toast.success(isFr ? 'Fichier calendrier (.ics) téléchargé' : 'Calendar file (.ics) downloaded');
  };

  return (
    <>
      <SEO 
        title={isFr ? "Réserver un Appel Découverte de 30 Minutes | Oakivo Solutions" : "Book a 30-Minute Discovery & Strategy Call | Oakivo Solutions"}
        description={isFr ? "Réservez un échange sans engagement de 30 minutes avec nos fondateurs seniors. Discutons de vos besoins ERP, d'automatisation, d'expériences numériques ou de sécurité infonuagique." : "Schedule a free 30-minute discovery call with senior founders. Explore your ERP bottlenecks, workflow automations, digital experience goals, or Canadian cloud security."}
        keywords="Book discovery call, Modern ERP Atlantic Canada, Workflow Automation Moncton, Digital Experiences Halifax, Canadian Cloud Security"
        canonical="/booking"
      />

      {/* Hero Header */}
      <section className="bg-[#000000] text-[#f7faf9] pt-36 pb-14 relative overflow-hidden border-b border-[#1e2d27]" aria-label="Appointment Hero">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-6xl h-80 bg-[#23c694]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#070a09] border border-[#23c694]/35 px-4 py-1.5 rounded-full mb-6">
            <Terminal size={14} className="text-[#23c694]" />
            <span className="text-[11px] font-mono text-[#85e1bf] font-semibold uppercase tracking-wider">
              {isFr ? 'Session Stratégique & Découverte' : 'Senior Partner Discovery Desk'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#f7faf9] mb-4 leading-tight">
            {bData.hero_title}
          </h1>
          <p className="text-sm md:text-base text-[#a8b0ad] font-normal leading-relaxed max-w-2xl mx-auto">
            {bData.hero_subtitle}
          </p>

          {/* Trust Highlights + Live Atlantic Clock */}
          <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-xs text-[#a8b0ad] font-mono">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#23c694]" />
              <span>{isFr ? 'Protégé par Accord de Confidentialité (NDA)' : '100% Mutual NDA Protected'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock size={15} className="text-[#23c694]" />
              <span>{isFr ? 'Résidence des Données au Canada' : 'Canadian Data Residency'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 size={15} className="text-[#85e1bf]" />
              <span>
                {isFr ? 'Dieppe, N.-B.' : 'Dieppe, NB HQ'}
                {monctonTimeStr ? ` · ${monctonTimeStr}` : ''}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Scheduling Application Canvas */}
      <Section className="py-12 md:py-16 bg-[#000000] text-[#f7faf9]">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">

          {/* Stepper Progress Bar */}
          <div className="max-w-4xl mx-auto mb-10">
            <div className="grid grid-cols-4 gap-2 sm:gap-4 relative">
              {[
                { num: 1, title: isFr ? 'Objectif' : 'Focus Area', subtitle: isFr ? 'Étape 1' : 'Step 1' },
                { num: 2, title: isFr ? 'Créneau' : 'Date & Time', subtitle: isFr ? 'Étape 2' : 'Step 2' },
                { num: 3, title: isFr ? 'Dossier' : 'Details', subtitle: isFr ? 'Étape 3' : 'Step 3' },
                { num: 4, title: isFr ? 'Confirmé' : 'Confirmed', subtitle: isFr ? 'Étape 4' : 'Step 4' },
              ].map((s) => {
                const isActive = currentStep === s.num;
                const isPassed = currentStep > s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    disabled={currentStep === 4 || s.num > currentStep + 1}
                    onClick={() => {
                      if (s.num < currentStep && currentStep !== 4) setCurrentStep(s.num);
                    }}
                    className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-[#070a09] border-[#23c694] shadow-lg shadow-[#23c694]/15' 
                        : isPassed 
                        ? 'bg-[#070a09] border-[#0f5e4a] text-[#dce3e0]'
                        : 'bg-[#040706] border-[#1e2d27] text-[#7c8581] cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                        isPassed 
                          ? 'bg-[#0f5e4a] text-[#dffff1]' 
                          : isActive 
                          ? 'bg-[#23c694] text-[#000000]' 
                          : 'bg-[#1e2d27] text-[#7c8581]'
                      }`}>
                        {isPassed ? <Check size={11} /> : s.num}
                      </span>
                      <span className="text-[10px] font-mono uppercase text-[#7c8581] hidden sm:inline-block">
                        {s.subtitle}
                      </span>
                    </div>
                    <p className={`text-xs font-semibold truncate ${isActive ? 'text-[#f7faf9]' : isPassed ? 'text-[#a8b0ad]' : 'text-[#7c8581]'}`}>
                      {s.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form Container */}
          <div className="max-w-5xl mx-auto nova-card shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">

              {/* Left Sidebar */}
              <div className="lg:col-span-4 bg-[#040706] p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-[#1e2d27] flex flex-col justify-between">
                <div className="space-y-6">
                  <div>
                    <div className="w-11 h-11 bg-[#0f5e4a]/25 rounded-2xl flex items-center justify-center text-[#23c694] mb-4 border border-[#23c694]/35">
                      <Video size={22} />
                    </div>
                    <h2 className="text-xl font-bold text-[#f7faf9] tracking-tight">
                      {isFr ? 'Session Découverte 30 Min' : '30-Min Discovery Session'}
                    </h2>
                    <p className="text-xs text-[#a8b0ad] mt-1 font-light leading-relaxed">
                      {isFr 
                        ? 'Session stratégique directe axée sur des gains opérationnels rapides.'
                        : 'Senior partner briefing focused on clear, actionable operational next steps.'
                      }
                    </p>
                  </div>

                  {/* Live Atlantic Clock Card */}
                  {monctonTimeStr && (
                    <div className="px-3.5 py-2.5 rounded-xl bg-[#070a09] border border-[#1e2d27] flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[#7c8581] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#23c694] animate-pulse" />
                        {isFr ? 'Heure Moncton (Siège)' : 'Dieppe / Moncton HQ'}
                      </span>
                      <span className="text-[#23c694] font-bold">{monctonTimeStr}</span>
                    </div>
                  )}

                  {/* Summary Checklist */}
                  <div className="space-y-3.5 pt-4 border-t border-[#1e2d27] text-xs text-[#a8b0ad]">
                    <div className="flex items-center gap-3">
                      <Clock size={16} className="text-[#23c694] shrink-0" />
                      <span><strong className="text-[#f7faf9]">{isFr ? 'Durée :' : 'Duration:'}</strong> {isFr ? '30 Minutes (Démarrage ponctuel)' : '30 Minutes (Prompt start)'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe size={16} className="text-[#23c694] shrink-0" />
                      <span><strong className="text-[#f7faf9]">{isFr ? 'Fuseau horaire :' : 'Timezone:'}</strong> {timezone} {isFr ? 'Sélectionné' : 'Selected'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Laptop size={16} className="text-[#23c694] shrink-0" />
                      <span><strong className="text-[#f7faf9]">{isFr ? 'Format :' : 'Format:'}</strong> {meetingFormats.find(m => m.id === meetingFormat)?.label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <ShieldCheck size={16} className="text-[#23c694] shrink-0" />
                      <span><strong className="text-[#f7faf9]">{isFr ? 'Intervenant :' : 'Lead:'}</strong> {isFr ? 'Associé Senior (Dieppe, N.-B.)' : 'Senior Partner (Dieppe, NB)'}</span>
                    </div>
                  </div>

                  {/* Focus Capsule */}
                  {selectedFocus && (
                    <div className="p-3.5 bg-[#070a09] rounded-2xl border border-[#1e2d27]">
                      <span className="text-[10px] font-mono text-[#23c694] uppercase tracking-wider block mb-1">
                        {isFr ? 'Thème Sélectionné' : 'Selected Focus'}
                      </span>
                      <p className="text-xs font-semibold text-[#f7faf9]">
                        {consultationTopics.find(c => c.id === selectedFocus)?.title}
                      </p>
                    </div>
                  )}

                  {/* Selection Preview */}
                  {selectedDate && selectedTime && (
                    <div className="p-3.5 bg-[#0f5e4a]/20 border border-[#23c694]/35 rounded-2xl space-y-1">
                      <span className="text-[10px] font-mono text-[#23c694] uppercase tracking-wider block">
                        {isFr ? 'Créneau Réservé' : 'Reserved Slot'}
                      </span>
                      <p className="text-xs font-bold text-[#f7faf9] flex items-center gap-2">
                        <CalendarCheck size={14} className="text-[#23c694] shrink-0" />
                        <span>{(isFr ? availableDates.find(d => d.fullDate === selectedDate)?.displayDate : selectedDate) || selectedDate} {isFr ? 'à' : 'at'} {selectedTime} ({timezone})</span>
                      </p>
                      {timezone !== 'AST' && (
                        <p className="text-[10px] font-mono text-[#85e1bf]">
                          ≈ {formatAtlanticTimeFromSlot(selectedTime, timezone)} {isFr ? '(Dieppe/Moncton)' : '(Atlantic HQ)'}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer Assurance */}
                <div className="pt-6 border-t border-[#1e2d27] mt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#070a09] border border-[#1e2d27] rounded-full flex items-center justify-center text-[#23c694] font-mono text-xs font-bold">
                      OS
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#f7faf9]">Oakivo Solutions Inc.</p>
                      <p className="text-[10px] text-[#7c8581] font-mono">Dieppe, New Brunswick • Canada</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Multi-Step Workspace */}
              <div className="lg:col-span-8 p-6 md:p-8 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  
                  {/* STEP 1 */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      {diagnosticSource && (
                        <div className="p-3.5 rounded-2xl bg-[#0f5e4a]/20 border border-[#23c694]/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2 text-[#85e1bf] font-mono">
                            <Sparkles size={14} className="shrink-0 text-[#23c694]" />
                            <span>
                              {isFr ? 'Contexte diagnostique préchargé :' : 'Diagnostic Context Loaded:'}{' '}
                              <strong className="text-[#f7faf9]">{diagnosticSource}</strong>
                              {diagnosticScore ? ` · ${diagnosticScore}/100` : ''}
                              {diagnosticSavings ? ` · $${Number(diagnosticSavings).toLocaleString()} CAD/yr` : ''}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold text-[#f7faf9]">
                            {isFr ? '1. Sélectionnez le Thème d\'Intervention' : '1. Choose Consultation Objective'}
                          </h3>
                          <p className="text-xs text-[#a8b0ad]">
                            {isFr ? 'Personnalisez le périmètre de la revue technique selon les priorités de votre architecture.' : 'Tailor the technical evaluation to your architecture\'s priority.'}
                          </p>
                        </div>
                        <span className="text-xs font-mono text-[#23c694] bg-[#0f5e4a]/25 px-2.5 py-1 rounded-full border border-[#23c694]/35">
                          {isFr ? 'Étape 1 sur 3' : 'Step 1 of 3'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {consultationTopics.map((topic) => {
                          const isSelected = selectedFocus === topic.id;
                          return (
                            <button
                              key={topic.id}
                              type="button"
                              onClick={() => setSelectedFocus(topic.id)}
                              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                                isSelected 
                                  ? 'bg-[#0f5e4a]/25 border-[#23c694] shadow-md shadow-[#23c694]/10 text-[#f7faf9]' 
                                  : 'bg-[#040706] border-[#1e2d27] text-[#a8b0ad] hover:border-[#23c694]/40 hover:text-[#f7faf9]'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-2">
                                <span className={`text-xs font-bold ${isSelected ? 'text-[#23c694]' : 'text-[#f7faf9]'}`}>
                                  {topic.title}
                                </span>
                                {isSelected && <CheckCircle2 size={16} className="text-[#23c694] shrink-0" />}
                              </div>
                              <p className="text-[11px] text-[#a8b0ad] font-light leading-relaxed">
                                {topic.desc}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1e2d27]">
                        <div>
                          <label className="text-[11px] font-mono uppercase text-[#7c8581] block mb-2 font-semibold">
                            {isFr ? 'Canal de Réunion' : 'Meeting Channel'}
                          </label>
                          <div className="space-y-2">
                            {meetingFormats.map((fmt) => {
                              const FormatIcon = fmt.icon;
                              const isFmtSelected = meetingFormat === fmt.id;
                              return (
                                <button
                                  key={fmt.id}
                                  type="button"
                                  onClick={() => setMeetingFormat(fmt.id)}
                                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                                    isFmtSelected
                                      ? 'bg-[#0f5e4a]/25 border-[#23c694] text-[#f7faf9]'
                                      : 'bg-[#040706] border-[#1e2d27] text-[#a8b0ad] hover:border-[#23c694]/40 hover:text-[#f7faf9]'
                                  }`}
                                >
                                  <FormatIcon size={15} className={isFmtSelected ? 'text-[#23c694]' : 'text-[#7c8581]'} />
                                  <span>{fmt.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="text-[11px] font-mono uppercase text-[#7c8581] block mb-2 font-semibold">
                            {isFr ? 'Votre Fuseau Horaire' : 'Your Timezone'}
                          </label>
                          <select
                            value={timezone}
                            onChange={(e) => setTimezone(e.target.value)}
                            className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl p-3 text-xs text-[#f7faf9] focus:outline-none focus:border-[#23c694] cursor-pointer font-mono"
                          >
                            {timezones.map((tz) => (
                              <option key={tz.code} value={tz.code} className="bg-[#070a09] text-[#f7faf9]">
                                {tz.label} ({tz.offset})
                              </option>
                            ))}
                          </select>
                          <p className="text-[10px] text-[#7c8581] mt-2 font-light">
                            {isFr 
                              ? 'Chaque confirmation inclut une pièce jointe calendrier (.ics) calée sur votre fuseau horaire.' 
                              : 'Every confirmation email attaches a synchronized (.ics) calendar invite for your timezone.'
                            }
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(2)}
                          className="kpmg-primary-btn px-6 py-3 text-xs"
                        >
                          <span>{isFr ? 'Continuer vers les Créneaux' : 'Proceed to Timeslots'}</span>
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2 */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold text-[#f7faf9]">
                            {isFr ? '2. Choisissez la Date et l\'Heure' : '2. Select Date & Timeslot'}
                          </h3>
                          <p className="text-xs text-[#a8b0ad]">
                            {isFr 
                              ? <>Heures au format <strong className="text-[#23c694]">{timezone}</strong> (Équipe Dieppe : {monctonTimeStr || 'AST'})</>
                              : <>Times formatted in <strong className="text-[#23c694]">{timezone}</strong> (Dieppe Desk: {monctonTimeStr || 'AST'})</>
                            }
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-1.5 bg-[#040706] border border-[#1e2d27] p-1 rounded-xl">
                          <button
                            type="button"
                            disabled={monthOffset === 0}
                            onClick={() => setMonthOffset(p => Math.max(0, p - 1))}
                            aria-label={isFr ? "Semaine précédente" : "Previous week"}
                            className="p-1.5 rounded-lg text-[#a8b0ad] hover:text-[#f7faf9] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <span className="text-[11px] font-mono text-[#dce3e0] px-2">
                            {isFr ? `Semaine ${monthOffset + 1} sur ${maxPages}` : `Week ${monthOffset + 1} of ${maxPages}`}
                          </span>
                          <button
                            type="button"
                            disabled={monthOffset >= maxPages - 1}
                            onClick={() => setMonthOffset(p => Math.min(maxPages - 1, p + 1))}
                            aria-label={isFr ? "Semaine suivante" : "Next week"}
                            className="p-1.5 rounded-lg text-[#a8b0ad] hover:text-[#f7faf9] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {pagedDates.map((item, idx) => {
                          const isSelected = selectedDate === item.fullDate;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setSelectedDate(item.fullDate)}
                              className={`flex flex-col items-center p-3 rounded-2xl border transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#23c694] text-[#000000] border-[#85e1bf] font-bold shadow-lg shadow-[#23c694]/25'
                                  : 'bg-[#040706] text-[#a8b0ad] border-[#1e2d27] hover:border-[#23c694]/40 hover:text-[#f7faf9]'
                              }`}
                            >
                              <span className={`text-[10px] font-mono uppercase mb-1 ${isSelected ? 'text-[#000000] font-bold' : 'text-[#7c8581]'}`}>
                                {item.dayName}
                              </span>
                              <span className="text-xl font-extrabold tracking-tight">
                                {item.dayNum}
                              </span>
                              <span className={`text-[10px] font-mono mt-1 ${isSelected ? 'text-[#050807]' : 'text-[#7c8581]'}`}>
                                {item.monthName}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="space-y-4 pt-4 border-t border-[#1e2d27]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-[11px] font-mono uppercase text-[#a8b0ad] font-semibold flex items-center gap-2">
                            <Clock size={13} className="text-[#23c694]" />
                            <span>{selectedDate ? (isFr ? `Créneaux pour le ${availableDates.find(d => d.fullDate === selectedDate)?.displayDate || selectedDate}` : `Timeslots for ${selectedDate}`) : (isFr ? 'Créneaux Disponibles' : 'Available Timeslots')}</span>
                          </h4>
                          <span className="text-[10px] font-mono text-[#23c694] bg-[#0f5e4a]/25 border border-[#23c694]/35 px-2.5 py-0.5 rounded-full">
                            {isFr ? 'Associé Disponible' : 'Senior Partner Available'}
                          </span>
                        </div>

                        <div>
                          <p className="text-[10px] font-mono text-[#7c8581] mb-2 uppercase">{isFr ? 'Sessions du Matin' : 'Morning Sessions'}</p>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {MORNING_SLOTS.map((slot) => {
                              const isSelected = selectedTime === slot;
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setSelectedTime(slot)}
                                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold font-mono transition-all cursor-pointer text-center ${
                                    isSelected
                                      ? 'bg-[#23c694] text-[#000000] border-[#85e1bf] shadow-md shadow-[#23c694]/25 font-bold'
                                      : 'bg-[#040706] text-[#dce3e0] border-[#1e2d27] hover:border-[#23c694]/40'
                                  }`}
                                >
                                  <div>{slot}</div>
                                  {timezone !== 'AST' && (
                                    <div className={`text-[9px] mt-0.5 ${isSelected ? 'text-[#050807]' : 'text-[#7c8581]'}`}>
                                      {formatAtlanticTimeFromSlot(slot, timezone)}
                                    </div>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <p className="text-[10px] font-mono text-[#7c8581] mb-2 uppercase">{isFr ? 'Sessions de l\'Après-Midi' : 'Afternoon Sessions'}</p>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {AFTERNOON_SLOTS.map((slot) => {
                              const isSelected = selectedTime === slot;
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setSelectedTime(slot)}
                                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold font-mono transition-all cursor-pointer text-center ${
                                    isSelected
                                      ? 'bg-[#23c694] text-[#000000] border-[#85e1bf] shadow-md shadow-[#23c694]/25 font-bold'
                                      : 'bg-[#040706] text-[#dce3e0] border-[#1e2d27] hover:border-[#23c694]/40'
                                  }`}
                                >
                                  <div>{slot}</div>
                                  {timezone !== 'AST' && (
                                    <div className={`text-[9px] mt-0.5 ${isSelected ? 'text-[#050807]' : 'text-[#7c8581]'}`}>
                                      {formatAtlanticTimeFromSlot(slot, timezone)}
                                    </div>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#1e2d27] flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className="px-4 py-2.5 rounded-full border border-[#1e2d27] hover:border-[#23c694]/40 text-[#a8b0ad] hover:text-[#f7faf9] text-xs font-mono flex items-center gap-2 cursor-pointer transition-all"
                        >
                          <ArrowLeft size={14} />
                          <span>{isFr ? 'Retour' : 'Back'}</span>
                        </button>

                        <button
                          type="button"
                          disabled={!selectedDate || !selectedTime}
                          onClick={() => setCurrentStep(3)}
                          className="kpmg-primary-btn px-6 py-3 text-xs disabled:opacity-40"
                        >
                          <span>{isFr ? 'Confirmer le Créneau' : 'Confirm Slot & Enter Details'}</span>
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3 */}
                  {currentStep === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <form onSubmit={handleComplete} className="space-y-4">
                        <input
                          type="text"
                          name="b_office_phone"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                          className="hidden absolute opacity-0 pointer-events-none -z-10"
                          aria-hidden="true"
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="text-lg font-bold text-[#f7faf9]">
                              {isFr ? '3. Dossier Technique de l\'Organisation' : '3. Organization & Architecture Brief'}
                            </h3>
                            <p className="text-xs text-[#a8b0ad]">
                              {isFr 
                                ? 'Permet à notre architecte senior d\'analyser les schémas d\'architecture pertinents avant l\'appel.'
                                : 'Helps our senior architect review relevant blueprints before connecting.'
                              }
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(2)}
                            className="text-xs font-mono text-[#23c694] hover:underline cursor-pointer"
                          >
                            {isFr ? `Modifier l'heure (${selectedTime})` : `Edit Time (${selectedTime})`}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-[11px] font-mono uppercase text-[#dce3e0] block mb-1.5 font-semibold">
                              {isFr ? 'Nom Complet *' : 'Full Name *'}
                            </label>
                            <div className="relative">
                              <User size={14} className="absolute left-3.5 top-3.5 text-[#7c8581]" />
                              <input
                                type="text"
                                required
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                placeholder={isFr ? "Sarah Tremblay" : "Sarah Jenkins"}
                                className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#f7faf9] placeholder-[#7c8581] focus:outline-none focus:border-[#23c694]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[11px] font-mono uppercase text-[#dce3e0] block mb-1.5 font-semibold">
                              {isFr ? 'Courriel Professionnel *' : 'Work Email *'}
                            </label>
                            <div className="relative">
                              <Mail size={14} className="absolute left-3.5 top-3.5 text-[#7c8581]" />
                              <input
                                type="email"
                                required
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                placeholder="sarah@enterprise.ca"
                                className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#f7faf9] placeholder-[#7c8581] focus:outline-none focus:border-[#23c694]"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-[11px] font-mono uppercase text-[#dce3e0] block mb-1.5 font-semibold">
                              {meetingFormat === 'phone' 
                                ? (isFr ? 'Numéro de Téléphone Direct *' : 'Direct Phone Number *')
                                : (isFr ? 'Téléphone Direct (Optionnel)' : 'Direct Phone (Optional)')}
                            </label>
                            <div className="relative">
                              <PhoneCall size={14} className="absolute left-3.5 top-3.5 text-[#7c8581]" />
                              <input
                                type="tel"
                                required={meetingFormat === 'phone'}
                                value={form.phone}
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                placeholder="+1 (506) 555-0199"
                                className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#f7faf9] placeholder-[#7c8581] focus:outline-none focus:border-[#23c694]"
                              />
                            </div>
                            {meetingFormat === 'phone' && (
                              <p className="text-[10px] text-[#23c694] mt-1 font-mono">
                                {isFr ? 'Requis pour l\'appel téléphonique direct.' : 'Required for direct telephone consultations.'}
                              </p>
                            )}
                          </div>

                          <div>
                            <label className="text-[11px] font-mono uppercase text-[#dce3e0] block mb-1.5 font-semibold">
                              {isFr ? 'Organisation / Entreprise *' : 'Organization / Company *'}
                            </label>
                            <div className="relative">
                              <Building2 size={14} className="absolute left-3.5 top-3.5 text-[#7c8581]" />
                              <input
                                type="text"
                                required
                                value={form.company}
                                onChange={(e) => setForm({ ...form, company: e.target.value })}
                                placeholder="Acme Logistics Corp"
                                className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#f7faf9] placeholder-[#7c8581] focus:outline-none focus:border-[#23c694]"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-[11px] font-mono uppercase text-[#dce3e0] block mb-1.5 font-semibold">
                              {isFr ? 'Taille de l\'Équipe' : 'Team Size'}
                            </label>
                            <select
                              value={form.teamSize}
                              onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                              className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl px-3 py-2.5 text-xs text-[#f7faf9] focus:outline-none focus:border-[#23c694] font-mono"
                            >
                              <option value="1-20 engineers">{isFr ? '1 - 20 ingénieurs / employés' : '1 - 20 engineers / staff'}</option>
                              <option value="20-100 employees">{isFr ? '20 - 100 employés' : '20 - 100 employees'}</option>
                              <option value="100-500 employees">{isFr ? '100 - 500 employés' : '100 - 500 employees'}</option>
                              <option value="500+ enterprise">{isFr ? '500+ Grande Entreprise / Secteur Public' : '500+ Enterprise / Public Sector'}</option>
                            </select>
                          </div>

                          <div>
                            <label className="text-[11px] font-mono uppercase text-[#dce3e0] block mb-1.5 font-semibold">
                              {isFr ? 'Environnement Cloud Principal' : 'Primary Cloud Environment'}
                            </label>
                            <div className="relative">
                              <Server size={14} className="absolute left-3.5 top-3.5 text-[#7c8581]" />
                              <input
                                type="text"
                                value={form.cloudProvider}
                                onChange={(e) => setForm({ ...form, cloudProvider: e.target.value })}
                                placeholder={isFr ? "AWS, Azure, GCP ou Hybride" : "AWS, Azure, GCP, or Hybrid"}
                                className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#f7faf9] placeholder-[#7c8581] focus:outline-none focus:border-[#23c694]"
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="text-[11px] font-mono uppercase text-[#dce3e0] block mb-1.5 font-semibold">
                            {isFr ? 'Échéance / Urgence' : 'Timeline / Urgency'}
                          </label>
                          <select
                            value={form.urgency}
                            onChange={(e) => setForm({ ...form, urgency: e.target.value })}
                            className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl px-3 py-2.5 text-xs text-[#f7faf9] focus:outline-none focus:border-[#23c694] font-mono"
                          >
                            <option value="Immediate (Active Audit/Remediation)">{isFr ? 'Immédiat (Audit actif / Remédiation urgente)' : 'Immediate (Active Audit / Remediation Needed)'}</option>
                            <option value="Standard (Within 2 Weeks)">{isFr ? 'Standard (Dans les 2 prochaines semaines)' : 'Standard (Within Next 2 Weeks)'}</option>
                            <option value="Strategic Planning (Next Quarter)">{isFr ? 'Planification Stratégique (Budget prochain trimestre)' : 'Strategic Planning (Next Quarter Budget)'}</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[11px] font-mono uppercase text-[#dce3e0] block mb-1.5 font-semibold">
                            {isFr ? 'Défi Technique Principal / Objectif de Sécurité *' : 'Primary Infrastructure Challenge / Security Goal *'}
                          </label>
                          <textarea
                            rows={3}
                            required
                            value={form.bottleneck}
                            onChange={(e) => setForm({ ...form, bottleneck: e.target.value })}
                            placeholder={isFr ? "ex. Préparation à l'audit SOC 2 Type II, automatisation des barrières de sécurité conteneurs dans GitLab/GitHub Actions, ou isolation de bases de données ERP multi-tenants..." : "e.g. Preparing for SOC 2 Type II audit, automating container security gating in GitLab/GitHub Actions, or isolating multi-tenant ERP databases..."}
                            className="w-full bg-[#040706] border border-[#1e2d27] rounded-xl p-3 text-xs text-[#f7faf9] placeholder-[#7c8581] focus:outline-none focus:border-[#23c694] resize-none font-sans"
                          />
                        </div>

                        {errorMessage && (
                          <div className="text-rose-400 text-xs font-semibold bg-rose-500/10 border border-rose-500/25 p-3 rounded-xl">
                            {errorMessage}
                          </div>
                        )}

                        <div className="pt-4 border-t border-[#1e2d27] flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setCurrentStep(2)}
                            className="px-4 py-2.5 rounded-full border border-[#1e2d27] hover:border-[#23c694]/40 text-[#a8b0ad] hover:text-[#f7faf9] text-xs font-mono flex items-center gap-2 cursor-pointer transition-all"
                          >
                            <ArrowLeft size={14} />
                            <span>{isFr ? 'Retour au Calendrier' : 'Back to Calendar'}</span>
                          </button>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="kpmg-primary-btn px-6 py-3.5 text-xs disabled:opacity-50"
                          >
                            {isSubmitting ? (
                              <span className="animate-pulse">{isFr ? 'Confirmation du créneau...' : 'Confirming Discovery Slot...'}</span>
                            ) : (
                              <>
                                <Sparkles size={14} />
                                <span>{isFr ? 'Confirmer l’Appel Découverte' : 'Confirm Discovery Session'}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {/* STEP 4 */}
                  {currentStep === 4 && (
                    <motion.div
                      key="step-4"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="text-center pb-4 border-b border-[#1e2d27]">
                        <div className="w-14 h-14 bg-[#0f5e4a]/25 border border-[#23c694]/40 text-[#23c694] rounded-full flex items-center justify-center mx-auto mb-4">
                          <CheckCircle2 size={32} />
                        </div>
                        <span className="text-[11px] font-mono text-[#23c694] font-bold uppercase tracking-widest block mb-1">
                          {isFr ? 'Consultation Confirmée et Transmise' : 'Consultation Confirmed & Dispatched'}
                        </span>
                        <h3 className="text-2xl font-bold text-[#f7faf9] tracking-tight">
                          {bData.success_title}
                        </h3>
                        <p className="text-xs text-[#a8b0ad] max-w-md mx-auto mt-1 font-light">
                          {bData.success_message}
                        </p>
                      </div>

                      <div className="p-5 bg-[#040706] rounded-2xl border border-[#1e2d27] space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e2d27] pb-3">
                          <div>
                            <span className="text-[10px] font-mono text-[#7c8581] uppercase">{isFr ? 'Référence de Confirmation' : 'Confirmation Reference'}</span>
                            <p className="text-sm font-mono font-bold text-[#23c694]">{bookingConfirmationCode}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] font-mono text-[#7c8581] uppercase">{isFr ? 'Intervenant Assigné' : 'Consultation Lead'}</span>
                            <p className="text-xs font-semibold text-[#f7faf9]">{isFr ? 'Associé Senior (Dieppe, N.-B.)' : 'Senior Partner (Dieppe, NB)'}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div>
                            <span className="text-[#7c8581] block text-[11px]">{isFr ? 'Créneau de la Réunion' : 'Appointment Slot'}</span>
                            <span className="font-semibold text-[#f7faf9]">{(isFr ? availableDates.find(d => d.fullDate === selectedDate)?.displayDate : selectedDate) || selectedDate} {isFr ? 'à' : 'at'} {selectedTime} ({timezone})</span>
                          </div>
                          <div>
                            <span className="text-[#7c8581] block text-[11px]">{isFr ? 'Canal de Réunion' : 'Meeting Channel'}</span>
                            <span className="font-semibold text-[#f7faf9]">{meetingFormats.find(m => m.id === meetingFormat)?.label}</span>
                          </div>
                          <div>
                            <span className="text-[#7c8581] block text-[11px]">{isFr ? 'Organisation Cliente' : 'Client Organization'}</span>
                            <span className="font-semibold text-[#f7faf9]">{form.company} ({form.name})</span>
                          </div>
                          <div>
                            <span className="text-[#7c8581] block text-[11px]">{isFr ? 'Objectif' : 'Objective'}</span>
                            <span className="font-semibold text-[#f7faf9]">{consultationTopics.find(c => c.id === selectedFocus)?.title}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        <a
                          href={googleCalendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nova-outline-btn w-full py-3 px-4 font-mono text-xs font-semibold"
                        >
                          <CalendarIcon size={14} className="text-[#23c694]" />
                          <span>{isFr ? 'Ajouter à Google Agenda' : 'Add to Google Calendar'}</span>
                          <ExternalLink size={12} className="text-[#7c8581]" />
                        </a>

                        <button
                          type="button"
                          onClick={downloadIcsFile}
                          className="w-full py-3 px-4 rounded-full bg-[#040706] hover:bg-[#0f5e4a]/20 border border-[#1e2d27] hover:border-[#23c694]/50 text-[#f7faf9] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                        >
                          <Download size={14} className="text-[#23c694]" />
                          <span>{isFr ? 'Télécharger le fichier .ics (Outlook/Apple)' : 'Download .ics File (Outlook/Apple)'}</span>
                        </button>
                      </div>

                      <div className="p-4 bg-[#040706] rounded-2xl border border-[#1e2d27] text-xs text-[#a8b0ad]">
                        <p className="font-mono text-[#23c694] text-[11px] font-semibold uppercase mb-1.5 flex items-center gap-1.5">
                          <FileCheck2 size={13} />
                          <span>{isFr ? 'Préparation Recommandée pour Optimiser la Session' : 'Recommended Preparation for Maximum Value'}</span>
                        </p>
                        <ul className="space-y-1 list-disc list-inside text-[#a8b0ad] font-light text-[11px]">
                          <li>{isFr ? 'Identifiez les principaux outils ou tableurs que votre équipe souhaite remplacer ou relier.' : 'Have a quick list of core software tools or spreadsheets your team wants to streamline.'}</li>
                          <li>{isFr ? 'Notez vos priorités de croissance, vos cibles d’expériences numériques ou vos exigences de conformité (LPRPDE, Loi 25, SOC 2).' : 'Note key growth targets, digital experience priorities, or compliance requirements (SOC 2, PIPEDA, Law 25).'}</li>
                          <li>{isFr ? 'Invitez les décideurs clés qui bénéficieraient d’une démonstration ou feuille de route directe.' : 'Include any operational leads who would benefit from a practical architecture roadmap.'}</li>
                        </ul>
                      </div>

                      <div className="pt-2 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentStep(1);
                            setMonthOffset(0);
                            setSelectedDate(availableDates[0]?.fullDate || null);
                            setSelectedTime('10:15 AM');
                            setForm({
                              name: '',
                              email: '',
                              phone: '',
                              company: '',
                              teamSize: '20-100 employees',
                              cloudProvider: 'Multi-Cloud (AWS + Azure/GCP)',
                              urgency: 'Standard (Within 2 Weeks)',
                              bottleneck: '',
                            });
                          }}
                          className="text-xs font-mono text-[#7c8581] hover:text-[#f7faf9] transition-colors cursor-pointer"
                        >
                          {isFr ? 'Planifier une autre session découverte' : 'Schedule another discovery consultation'}
                        </button>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>
      </Section>
    </>
  );
};

export default Booking;
