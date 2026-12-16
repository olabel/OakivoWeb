import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  MessageSquare, X, Send, Minus, Phone, Check,
  Loader2, Calendar, RefreshCw, ArrowRight, Copy, Shield
} from 'lucide-react';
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

const CHAT_STORAGE_KEY = 'oakivo_livechat_history_v3';

const LiveChat: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const isFr = language === 'fr';
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const saved = sessionStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Storage blocked
    }
    return [];
  });
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [showCallbackMode, setShowCallbackMode] = useState(false);
  const [callbackContact, setCallbackContact] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);
  const [isSubmittingCallback, setIsSubmittingCallback] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const getInitialGreeting = (fr: boolean) =>
    fr
      ? "Bonjour. Je suis conseiller technique chez Oakivo Solutions à Dieppe (N.-B.). Demandez comment nos ingénieurs intègrent l’IA dans vos logiciels actuels pour réduire vos délais hebdomadaires et améliorer vos marges."
      : "Hello. I'm a technical advisor at Oakivo Solutions in Dieppe, NB. Ask how our engineers connect AI inside your existing software to cut weekly hours and grow bottom-line profit.";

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

  useEffect(() => {
    try {
      const clean = messages.filter((m) => !m.isStreaming && m.content.trim()).slice(-30);
      if (clean.length > 0) sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Ignore storage error
    }
  }, [messages]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized, isTyping, showCallbackMode]);

  const routeStarters = useMemo(() => {
    const path = location.pathname.toLowerCase();
    if (path.includes('security') || path.includes('compliance')) {
      return isFr
        ? [
            'Comment gardez-vous nos contrats et prix strictement au Canada ?',
            'Comment empêcher nos employés de coller des devis dans ChatGPT ?',
            'Est-ce suffisant pour réussir les audits Loi 25, LPRPDE et clients ?'
          ]
        : [
            'How do you keep all client contracts and bids inside Canada?',
            'How do we stop employees from pasting pricing into free ChatGPT?',
            'Does this satisfy PIPEDA, Law 25, and large client security audits?'
          ];
    }
    return isFr
      ? [
          'Que contient précisément la feuille de route livrée en 48 heures ?',
          'Comment connecter QuickBooks ou Jobber sans changer nos logiciels ?',
          'Comment le rapprochement bons/factures bloque-t-il les écarts ?'
        ]
      : [
          'What is inside the fixed-scope 48-hour operating roadmap?',
          'How do you integrate QuickBooks, Jobber, or Outlook without migration?',
          'How does three-way PO matching catch silent 1–3% supplier overbilling?'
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
      // Ignore clipboard failure
    }
  };

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isTyping) return;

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
      ).catch(() => {});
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
              ? { ...m, content: data.reply || '', actions: data.actions, isStreaming: false }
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
          const line = evt.split('\n').find((l) => l.startsWith('data:'));
          if (!line) continue;
          const rawPayload = line.replace(/^data:\s*/, '').trim();
          if (rawPayload === '[DONE]') continue;

          try {
            const parsed = JSON.parse(rawPayload);
            if (parsed.error) throw new Error(parsed.error);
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
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMsgId
            ? {
                ...m,
                isStreaming: false,
                isError: true,
                content: isFr
                  ? "Le conseiller en ligne est momentanément indisponible. Vous pouvez réessayer ou demander votre feuille de route de 48 heures directement."
                  : "Our live advisor hit a brief interruption. Please retry or request your 48-hour operating roadmap directly.",
                actions: [{ label: isFr ? 'Feuille de route 48 h' : 'Request 48-Hr Roadmap', to: '/roadmap' }]
              }
            : m
        )
      );
    } finally {
      setIsTyping(false);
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
          inquiryType: '48-Hr Roadmap Callback Request',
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
      }, 3000);
    } finally {
      setIsSubmittingCallback(false);
    }
  };

  const handleResetChat = () => {
    abortControllerRef.current?.abort();
    setIsTyping(false);
    setMessages([{
      id: 'init-1',
      type: 'bot',
      content: getInitialGreeting(isFr),
      timestamp: new Date().toISOString()
    }]);
    try {
      sessionStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[80] font-sans antialiased">
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpen}
          aria-label={isFr ? 'Ouvrir le conseiller IA & sécurité' : 'Open AI & security advisor'}
          className="flex items-center gap-2.5 bg-[#0B192C] hover:bg-[#1D4ED8] text-[#F8F7F4] border border-[#0B192C] px-4 py-3 shadow-lg transition-colors cursor-pointer"
        >
          <MessageSquare size={15} />
          <span className="text-xs font-mono-tech font-semibold tracking-wide uppercase">
            {isFr ? 'Conseiller Oakivo' : 'AI & Security Advisor'}
          </span>
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-label={isFr ? 'Conseiller Oakivo' : 'Oakivo advisor'}
          className={`w-[92vw] sm:w-[400px] bg-[#FFFFFF] border border-[#0B192C] shadow-2xl overflow-hidden flex flex-col ${
            isMinimized ? 'h-14' : 'h-[540px] max-h-[82vh]'
          }`}
        >
          {/* Header */}
          <div className="bg-[#0B192C] text-[#F8F7F4] px-4 py-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <Shield size={15} className="text-[#93C5FD]" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold tracking-tight">OAKIVO ADVISORY</span>
                  <span className="text-[10px] font-mono-tech text-[#94A3B8]">
                    {isFr ? 'HÉBERGÉ AU CANADA' : 'CANADIAN HOSTED'}
                  </span>
                </div>
                <span className="text-[10px] text-[#CBD5E1] block">
                  {isTyping
                    ? isFr ? 'Rédaction en cours...' : 'Drafting response...'
                    : isFr ? 'Dieppe, N.-B. · Heure Atlantique' : 'Dieppe, NB · Atlantic Time'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-[#CBD5E1]">
              <button
                type="button"
                onClick={() => setLanguage(isFr ? 'en' : 'fr')}
                className="px-2 py-0.5 text-[10px] font-mono-tech hover:text-white cursor-pointer"
              >
                {isFr ? 'EN' : 'FR'}
              </button>
              <button
                type="button"
                onClick={handleResetChat}
                aria-label="Reset conversation"
                className="p-1.5 hover:text-white cursor-pointer"
              >
                <RefreshCw size={13} />
              </button>
              <button
                type="button"
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
                className="p-1.5 hover:text-white cursor-pointer"
              >
                <Minus size={14} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="p-1.5 hover:text-white cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {showCallbackMode && (
                <div className="p-4 bg-[#F8F7F4] border-b border-[#CBD5E1] space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0B192C] flex items-center gap-1.5">
                      <Phone size={13} />
                      {isFr ? 'Demande de rappel direct' : 'Request Team Callback'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowCallbackMode(false)}
                      className="text-[11px] text-[#64748B] hover:text-[#0B192C] cursor-pointer"
                    >
                      {isFr ? 'Annuler' : 'Cancel'}
                    </button>
                  </div>
                  {callbackSubmitted ? (
                    <div className="p-2.5 bg-[#FFFFFF] border border-[#0F766E] text-xs text-[#0F766E] flex items-center gap-2">
                      <Check size={14} />
                      <span>{isFr ? 'Rappel confirmé sous peu.' : 'Callback logged. We will reach out shortly.'}</span>
                    </div>
                  ) : (
                    <form onSubmit={handleCallbackSubmit} className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={callbackContact}
                        onChange={(e) => setCallbackContact(e.target.value)}
                        placeholder={isFr ? 'Téléphone ou courriel pro...' : 'Phone or work email...'}
                        className="flex-1 bg-[#FFFFFF] border border-[#CBD5E1] px-3 py-2 text-xs text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                      />
                      <button
                        type="submit"
                        disabled={isSubmittingCallback}
                        className="px-3 py-2 bg-[#0B192C] text-[#F8F7F4] text-xs font-semibold cursor-pointer"
                      >
                        {isSubmittingCallback ? <Loader2 size={13} className="animate-spin" /> : (isFr ? 'Envoyer' : 'Send')}
                      </button>
                    </form>
                  )}
                </div>
              )}

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F7F4]">
                {messages.map((msg) => {
                  const isBot = msg.type === 'bot';
                  return (
                    <div key={msg.id} className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}>
                      <div
                        className={`max-w-[88%] px-3.5 py-2.5 text-xs leading-relaxed border ${
                          isBot
                            ? 'bg-[#FFFFFF] border-[#CBD5E1] text-[#0B192C]'
                            : 'bg-[#0B192C] border-[#0B192C] text-[#F8F7F4]'
                        }`}
                      >
                        {isBot ? (
                          msg.content ? (
                            <div className="prose prose-xs max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0.5 prose-strong:text-[#0B192C] prose-a:text-[#1D4ED8]">
                              <ReactMarkdown>{msg.content}</ReactMarkdown>
                            </div>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[#475569] font-mono-tech text-[11px]">
                              <Loader2 size={12} className="animate-spin" />
                              {isFr ? 'Rédaction en cours...' : 'Drafting answer...'}
                            </span>
                          )
                        ) : (
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                        )}

                        <div className="flex items-center justify-between gap-3 mt-1.5 pt-1 border-t border-black/5">
                          {isBot && msg.content && !msg.isStreaming && (
                            <button
                              type="button"
                              onClick={() => handleCopy(msg.id, msg.content)}
                              className="text-[10px] font-mono-tech text-[#64748B] hover:text-[#0B192C] inline-flex items-center gap-1 cursor-pointer"
                            >
                              {copiedId === msg.id ? <Check size={10} /> : <Copy size={10} />}
                              <span>{copiedId === msg.id ? (isFr ? 'Copié' : 'Copied') : (isFr ? 'Copier' : 'Copy')}</span>
                            </button>
                          )}
                          <span className={`text-[9px] font-mono-tech ml-auto ${isBot ? 'text-[#64748B]' : 'text-[#94A3B8]'}`}>
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>

                      {isBot && !msg.isStreaming && msg.actions && msg.actions.length > 0 && (
                        <div className="pt-1.5 flex flex-wrap gap-1.5">
                          {msg.actions.map((action) => (
                            <Link
                              key={`${msg.id}-${action.to}`}
                              to={action.to}
                              onClick={() => setIsOpen(false)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FFFFFF] hover:bg-[#0B192C] hover:text-[#F8F7F4] border border-[#CBD5E1] text-[10px] font-mono-tech text-[#0B192C] transition-colors"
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

                {messages.length <= 2 && !isTyping && (
                  <div className="pt-2 space-y-1.5">
                    <span className="text-[10px] font-mono-tech text-[#64748B] uppercase tracking-wider block">
                      {isFr ? 'Questions fréquentes :' : 'Common questions:'}
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {routeStarters.map((q, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSend(q)}
                          className="text-left text-[11px] p-2.5 bg-[#FFFFFF] hover:border-[#0B192C] text-[#0B192C] border border-[#CBD5E1] transition-colors cursor-pointer flex items-center justify-between"
                        >
                          <span>{q}</span>
                          <ArrowRight size={11} className="text-[#1D4ED8] shrink-0 ml-2" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              <div className="px-3 py-2 bg-[#FFFFFF] border-t border-[#CBD5E1] flex items-center justify-between text-[11px] font-mono-tech">
                <button
                  type="button"
                  onClick={() => setShowCallbackMode(!showCallbackMode)}
                  className="text-[#475569] hover:text-[#0B192C] flex items-center gap-1 cursor-pointer"
                >
                  <Phone size={11} />
                  <span>{isFr ? 'Rappel direct' : 'Callback'}</span>
                </button>
                <Link
                  to="/roadmap"
                  onClick={() => setIsOpen(false)}
                  className="text-[#1D4ED8] hover:text-[#0B192C] flex items-center gap-1 font-semibold"
                >
                  <Calendar size={11} />
                  <span>{isFr ? 'Feuille de route 48 h' : 'Request 48-Hr Roadmap'}</span>
                </Link>
              </div>

              <div className="p-3 bg-[#FFFFFF] border-t border-[#CBD5E1] flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={isFr ? 'Posez votre question...' : 'Ask how our engineers cut weekly hours & grow margin...'}
                  className="flex-1 bg-[#F8F7F4] border border-[#CBD5E1] focus:border-[#0B192C] px-3 py-2 text-xs text-[#0B192C] placeholder-[#64748B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className="p-2.5 bg-[#0B192C] hover:bg-[#1D4ED8] disabled:opacity-40 text-[#F8F7F4] cursor-pointer shrink-0 transition-colors"
                >
                  <Send size={13} />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default LiveChat;
