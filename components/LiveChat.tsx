import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  MessageSquare, X, Send, Bot, Minus, Phone, Check,
  Loader2, Calendar, RefreshCw, ArrowRight, Copy
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../utils/database';

interface SuggestedAction {
  label: string;
  to: string;
}

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: string;
  actions?: SuggestedAction[];
  isStreaming?: boolean;
  isError?: boolean;
}

const CHAT_STORAGE_KEY = 'oakivo_livechat_history_v2';

const LiveChat: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const isFr = language === 'fr';
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const saved = sessionStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage access restriction
    }
    return [];
  });
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Callback Request State
  const [showCallbackMode, setShowCallbackMode] = useState(false);
  const [callbackContact, setCallbackContact] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);
  const [isSubmittingCallback, setIsSubmittingCallback] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const getInitialGreeting = (fr: boolean) =>
    fr
      ? "Bonjour et bienvenue chez Oakivo ! Nous concevons des logiciels de gestion modernes, automatisons vos flux opérationnels et bâtissons des expériences numériques à haute conversion au Canada. Comment pouvons-nous vous aider aujourd'hui ?"
      : "Hello and welcome to Oakivo! We build clean business software, automate the daily workflow grind, and design high-converting digital experiences. How can our engineering advisors help you today?";

  // Initialize or keep single greeting synced with language switch
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0 || (prev.length === 1 && prev[0].id === 'init-1')) {
        return [{
          id: 'init-1',
          type: 'bot',
          content: getInitialGreeting(isFr),
          timestamp: new Date().toISOString()
        }];
      }
      return prev;
    });
  }, [isFr]);

  // Persist non-streaming conversation history in sessionStorage
  useEffect(() => {
    try {
      const cleanMessages = messages
        .filter((m) => !m.isStreaming && m.content.trim())
        .slice(-30);
      if (cleanMessages.length > 0) {
        sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(cleanMessages));
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [messages]);

  // Close with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized, isTyping, showCallbackMode]);

  const routeStarters = useMemo(() => {
    const path = location.pathname.toLowerCase();
    if (path.includes('compliance') || path.includes('risk')) {
      return isFr
        ? [
            'Comment garantir la conformité Loi 25 et LPRPDE dans ca-central-1 ?',
            'Combien de temps faut-il pour préparer un audit SOC 2 Type II ?',
            'Comment fonctionne votre évaluateur de risque Zéro Confiance ?'
          ]
        : [
            'How do you enforce Quebec Law 25 and PIPEDA residency in ca-central-1?',
            'How fast can we achieve SOC 2 Type II audit readiness?',
            'What remediation happens inside a 14-day hardening sprint?'
          ];
    }
    if (path.includes('services') || path.includes('small-business') || path.includes('methodology')) {
      return isFr
        ? [
            'Comment remplacez-vous nos tableurs ERP en moins de 90 jours ?',
            'Quel est le coût et le ROI d’un sprint d’automatisation de 14 jours ?',
            'Comment fonctionne la validation humaine en 1 clic sur vos flux ?'
          ]
        : [
            'How do you replace scattered ERP spreadsheets in under 90 days?',
            'What ROI can we expect from a 14-day workflow automation sprint?',
            'How does your 1-tap human approval safeguard prevent billing errors?'
          ];
    }
    return isFr
      ? [
          'Comment automatisez-vous la facturation et les devis ?',
          'Pouvez-vous remplacer nos tableurs ERP obsolètes ?',
          'Qu’est-ce qui rend vos expériences numériques performantes ?',
          'Comment réserver un appel de découverte gratuit ?'
        ]
      : [
          'How do you automate invoicing & quote-to-cash?',
          'Can you replace our outdated ERP spreadsheets?',
          'What makes your digital experiences high-converting?',
          'How do I schedule a free discovery call?'
        ];
  }, [location.pathname, isFr]);

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setTimeout(() => inputRef.current?.focus(), 140);
  };

  const handleCopy = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isTyping) return;

    // Lead detection for seamless founder capture
    const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    const phoneMatch = text.match(/(?:\+?1[-.\s]?)?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}/);

    if (emailMatch || phoneMatch) {
      db.saveEntry(
        'lead',
        {
          ...(emailMatch ? { email: emailMatch[0] } : {}),
          ...(phoneMatch ? { phone: phoneMatch[0] } : {}),
          chatSnippet: text,
          source: 'Live Chat Lead Detection',
          timestamp: new Date().toISOString()
        },
        { language }
      ).catch((e) => console.warn('Lead capture exception:', e));
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: text,
      timestamp: new Date().toISOString()
    };

    const botMsgId = `bot-${Date.now() + 1}`;
    const streamingBotPlaceholder: Message = {
      id: botMsgId,
      type: 'bot',
      content: '',
      timestamp: new Date().toISOString(),
      isStreaming: true
    };

    const historyForApi = [...messages, userMessage]
      .filter((m) => m.content.trim().length > 0 && !m.isError)
      .slice(-12)
      .map((m) => ({ type: m.type, content: m.content }));

    setMessages((prev) => [...prev, userMessage, streamingBotPlaceholder]);
    setInputValue('');
    setIsTyping(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream'
        },
        signal: controller.signal,
        body: JSON.stringify({
          stream: true,
          messages: historyForApi,
          language,
          context: {
            path: location.pathname,
            title: typeof document !== 'undefined' ? document.title : ''
          }
        })
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}));
        throw new Error(errPayload.error || `Request failed (${response.status})`);
      }

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('text/event-stream') || !response.body) {
        const data = await response.json();
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMsgId
              ? {
                  ...m,
                  content: data.reply || '',
                  actions: data.actions,
                  isStreaming: false
                }
              : m
          )
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulatedText = '';
      let resolvedActions: SuggestedAction[] | undefined;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const evt of events) {
          const line = evt
            .split('\n')
            .find((l) => l.startsWith('data:'));
          if (!line) continue;

          const rawPayload = line.replace(/^data:\s*/, '').trim();
          if (rawPayload === '[DONE]') continue;

          try {
            const parsed = JSON.parse(rawPayload);
            if (parsed.error) {
              throw new Error(parsed.error);
            }
            if (parsed.delta) {
              accumulatedText += parsed.delta;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === botMsgId ? { ...m, content: accumulatedText, isStreaming: true } : m
                )
              );
            }
            if (parsed.done) {
              resolvedActions = parsed.actions;
            }
          } catch (parseErr: any) {
            if (parseErr?.message && !parseErr.message.includes('JSON')) {
              throw parseErr;
            }
          }
        }
      }

      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMsgId
            ? {
                ...m,
                content: accumulatedText || (isFr ? 'Réponse indisponible.' : 'No response received.'),
                actions: resolvedActions,
                isStreaming: false
              }
            : m
        )
      );
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      console.warn('Chat stream error:', err);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMsgId
            ? {
                ...m,
                isStreaming: false,
                isError: true,
                content: isFr
                  ? "Le conseiller en ligne n'a pas pu finaliser la réponse. Vous pouvez réessayer, écrire à hello@oakivo.com ou réserver un créneau de 30 minutes."
                  : "Our live advisor encountered an interruption. Please retry, email hello@oakivo.com directly, or book a 30-minute founder discovery call.",
                actions: [
                  {
                    label: isFr ? 'Appel Découverte (30m)' : 'Book 30-Min Discovery',
                    to: '/booking'
                  }
                ]
              }
            : m
        )
      );
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackContact.trim()) return;

    setIsSubmittingCallback(true);
    try {
      const val = callbackContact.trim();
      const isEmail = val.includes('@');
      await db.saveEntry(
        'lead',
        {
          ...(isEmail ? { email: val.toLowerCase() } : { phone: val }),
          contact: val,
          inquiryType: 'Instant Callback Request',
          source: 'Live Chat Quick Callback Request',
          timestamp: new Date().toISOString()
        },
        { language }
      );

      setCallbackSubmitted(true);
      setTimeout(() => {
        setCallbackSubmitted(false);
        setShowCallbackMode(false);
        setCallbackContact('');
      }, 3200);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingCallback(false);
    }
  };

  const handleResetChat = () => {
    abortControllerRef.current?.abort();
    setIsTyping(false);
    const resetMsg: Message = {
      id: 'init-1',
      type: 'bot',
      content: getInitialGreeting(isFr),
      timestamp: new Date().toISOString()
    };
    setMessages([resetMsg]);
    try {
      sessionStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[80] font-sans antialiased">
      {/* 1. Floating Launch Trigger Button */}
      {!isOpen && (
        <motion.button
          type="button"
          onClick={handleOpen}
          initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={prefersReducedMotion ? undefined : { y: -2, transition: { duration: 0.16 } }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          aria-label={isFr ? 'Ouvrir le conseiller en direct' : 'Open live advisor chat'}
          className="group flex items-center gap-2.5 bg-[#070a09] hover:bg-[#0d1411] text-white border border-[#1e2d27] hover:border-[#23c694]/55 px-4 py-3 rounded-full shadow-2xl transition-colors duration-150 cursor-pointer"
        >
          <MessageSquare size={15} className="text-[#23c694] shrink-0" />
          <span className="text-xs font-mono font-medium text-[#dce3e0]">
            {isFr ? 'Conseiller Direct' : 'Engineering Advisor'}
          </span>
        </motion.button>
      )}

      {/* 2. Chat Window Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label={isFr ? 'Conseiller technique Oakivo' : 'Oakivo engineering advisor'}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`w-[92vw] sm:w-[400px] bg-[#070a09]/98 backdrop-blur-2xl border border-[#1e2d27] rounded-2xl shadow-[0_16px_50px_rgba(0,0,0,0.88)] overflow-hidden flex flex-col transition-all duration-150 ${
              isMinimized ? 'h-16' : 'h-[540px] max-h-[82vh]'
            }`}
          >
            {/* Header */}
            <div className="bg-[#040706] border-b border-[#1e2d27] px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#0f5e4a]/25 border border-[#23c694]/35 flex items-center justify-center shrink-0">
                  <Bot size={14} className="text-[#23c694]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white tracking-tight">Oakivo Direct</span>
                    <span className="text-[10px] font-mono text-[#23c694]">AST</span>
                  </div>
                  <span className="text-[10px] text-[#a8b0ad] block -mt-0.5">
                    {isTyping
                      ? isFr ? 'Rédaction en cours...' : 'Streaming response...'
                      : isFr ? 'Ingénierie & Conseil · Dieppe, N.-B.' : 'Senior Advisors · Dieppe, NB'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[#a8b0ad]">
                <button
                  type="button"
                  onClick={() => setLanguage(isFr ? 'en' : 'fr')}
                  title={isFr ? 'Switch to English' : 'Passer en français'}
                  className="px-2 py-0.5 rounded text-[10px] font-mono text-[#a8b0ad] hover:text-[#23c694] hover:bg-white/[0.05] transition-colors cursor-pointer"
                >
                  {isFr ? 'EN' : 'FR'}
                </button>

                <button
                  type="button"
                  onClick={handleResetChat}
                  title={isFr ? 'Réinitialiser la conversation' : 'Reset conversation'}
                  aria-label={isFr ? 'Réinitialiser la conversation' : 'Reset conversation'}
                  className="p-1.5 rounded text-[#a8b0ad] hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
                >
                  <RefreshCw size={13} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsMinimized(!isMinimized)}
                  title={isMinimized ? 'Expand' : 'Minimize'}
                  aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
                  className="p-1.5 rounded text-[#a8b0ad] hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
                >
                  <Minus size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  aria-label="Close chat"
                  className="p-1.5 rounded text-[#a8b0ad] hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {showCallbackMode && (
                  <div className="p-4 bg-[#040706] border-b border-[#1e2d27] space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white flex items-center gap-1.5">
                        <Phone size={13} className="text-[#23c694]" />
                        {isFr ? 'Demande de rappel téléphonique' : 'Request Founder Callback'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowCallbackMode(false)}
                        className="text-[11px] text-[#a8b0ad] hover:text-white cursor-pointer"
                      >
                        {isFr ? 'Annuler' : 'Cancel'}
                      </button>
                    </div>

                    {callbackSubmitted ? (
                      <div className="p-3 bg-[#0f5e4a]/20 border border-[#23c694]/35 rounded-xl text-xs text-[#85e1bf] flex items-center gap-2">
                        <Check size={14} />
                        <span>{isFr ? 'Rappel demandé ! Nous vous contactons sous peu.' : 'Callback request logged! We will call you shortly.'}</span>
                      </div>
                    ) : (
                      <form onSubmit={handleCallbackSubmit} className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={callbackContact}
                          onChange={(e) => setCallbackContact(e.target.value)}
                          placeholder={isFr ? 'Votre numéro ou courriel...' : 'Your phone or work email...'}
                          className="flex-1 bg-[#070a09] border border-[#1e2d27] rounded-xl px-3 py-2 text-xs text-white placeholder-[#7c8581] focus:outline-none focus:border-[#23c694]"
                        />
                        <button
                          type="submit"
                          disabled={isSubmittingCallback}
                          className="px-3 py-2 bg-[#23c694] hover:bg-[#3ad7a6] text-[#040706] font-bold text-xs rounded-xl transition-colors cursor-pointer shrink-0"
                        >
                          {isSubmittingCallback ? <Loader2 size={13} className="animate-spin" /> : (isFr ? 'Envoyer' : 'Request')}
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-white/10">
                  {messages.map((msg) => {
                    const isBot = msg.type === 'bot';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}
                      >
                        <div className={`flex gap-2.5 w-full ${isBot ? 'items-start' : 'items-end justify-end'}`}>
                          {isBot && (
                            <div className="w-6 h-6 rounded-full bg-[#0f5e4a]/25 border border-[#23c694]/35 flex items-center justify-center shrink-0 mt-0.5">
                              <Bot size={13} className="text-[#23c694]" />
                            </div>
                          )}

                          <div
                            className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                              isBot
                                ? 'bg-[#040706] border border-[#1e2d27] text-[#dce3e0]'
                                : 'bg-[#23c694] text-[#040706] font-medium rounded-br-none shadow-sm'
                            }`}
                          >
                            {isBot ? (
                              msg.content ? (
                                <div className="prose prose-invert prose-xs max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0.5 prose-strong:text-white prose-code:text-[#85e1bf] prose-a:text-[#23c694]">
                                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 text-[#85e1bf] font-mono text-[11px]">
                                  <Loader2 size={12} className="animate-spin" />
                                  {isFr ? 'Analyse en cours...' : 'Drafting response...'}
                                </span>
                              )
                            ) : (
                              <p className="whitespace-pre-wrap">{msg.content}</p>
                            )}

                            <div className="flex items-center justify-between gap-3 mt-1.5">
                              {isBot && msg.content && !msg.isStreaming && (
                                <button
                                  type="button"
                                  onClick={() => handleCopy(msg.id, msg.content)}
                                  className="text-[10px] font-mono text-[#7c8581] hover:text-[#23c694] inline-flex items-center gap-1 cursor-pointer transition-colors"
                                  title={isFr ? 'Copier la réponse' : 'Copy reply'}
                                >
                                  {copiedId === msg.id ? <Check size={10} className="text-[#23c694]" /> : <Copy size={10} />}
                                  <span>{copiedId === msg.id ? (isFr ? 'Copié' : 'Copied') : (isFr ? 'Copier' : 'Copy')}</span>
                                </button>
                              )}
                              <span
                                className={`text-[9px] font-mono ml-auto ${
                                  isBot ? 'text-[#7c8581]' : 'text-[#040706]/75'
                                }`}
                              >
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Contextual Action Chips for this assistant response */}
                        {isBot && !msg.isStreaming && msg.actions && msg.actions.length > 0 && (
                          <div className="pl-8 pt-1.5 flex flex-wrap gap-1.5">
                            {msg.actions.map((action) => (
                              <Link
                                key={`${msg.id}-${action.to}`}
                                to={action.to}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0f5e4a]/20 hover:bg-[#0f5e4a]/40 border border-[#23c694]/35 text-[10px] font-mono text-[#85e1bf] transition-colors"
                              >
                                <span>{action.label}</span>
                                <ArrowRight size={10} />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Route-aware Quick Starters */}
                  {messages.length <= 2 && !isTyping && (
                    <div className="pt-2 space-y-1.5">
                      <span className="text-[10px] font-mono text-[#7c8581] uppercase block tracking-wider">
                        {isFr ? 'Questions suggérées :' : 'Suggested prompts:'}
                      </span>
                      <div className="flex flex-col gap-1.5">
                        {routeStarters.map((q, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSend(q)}
                            className="text-left text-[11px] p-2.5 rounded-xl bg-[#040706] hover:bg-[#0f5e4a]/20 text-[#dce3e0] hover:text-white border border-[#1e2d27] hover:border-[#23c694]/40 transition-colors cursor-pointer flex items-center justify-between"
                          >
                            <span>{q}</span>
                            <ArrowRight size={11} className="text-[#23c694] shrink-0 ml-1.5" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Action Strip */}
                <div className="px-3 py-1.5 bg-[#040706] border-t border-[#1e2d27] flex items-center justify-between text-[11px] font-mono">
                  <button
                    type="button"
                    onClick={() => setShowCallbackMode(!showCallbackMode)}
                    className="text-[#a8b0ad] hover:text-[#23c694] flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Phone size={11} />
                    <span>{isFr ? 'Demander un rappel' : 'Request Callback'}</span>
                  </button>

                  <Link
                    to="/booking"
                    onClick={() => setIsOpen(false)}
                    className="text-[#23c694] hover:text-[#85e1bf] flex items-center gap-1 font-semibold transition-colors"
                  >
                    <Calendar size={11} />
                    <span>{isFr ? 'Prendre RDV (30m)' : 'Book 30-Min Call'}</span>
                  </Link>
                </div>

                {/* Input Box */}
                <div className="p-3 bg-[#040706] border-t border-[#1e2d27] flex items-center gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={isFr ? 'Posez votre question...' : 'Ask our advisors anything...'}
                    className="flex-1 bg-[#070a09] border border-[#1e2d27] focus:border-[#23c694] rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#7c8581] focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => handleSend()}
                    disabled={!inputValue.trim() || isTyping}
                    className="p-2.5 rounded-xl bg-[#23c694] hover:bg-[#3ad7a6] disabled:opacity-40 disabled:hover:bg-[#23c694] text-[#040706] font-bold transition-colors cursor-pointer shrink-0"
                    aria-label="Send message"
                  >
                    <Send size={13} />
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiveChat;
