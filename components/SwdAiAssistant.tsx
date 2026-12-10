'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  SparkAiSymbol,
  MicSymbol,
  SendPlaneSymbol,
  CloseXSymbol,
  ArrowRightSymbol,
} from '@/components/ui/StudioSymbols';
import { useScrollLock } from '@/hooks/useScrollLock';

interface UiMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  spokenReply?: string;
  links?: { label: string; href: string }[];
  refused?: boolean;
}

type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike extends Event {
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike extends Event {
  error?: string;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

const QUICK_PROMPTS = [
  'Compare packages',
  'What services do you offer?',
  'How do 20% & 10% vouchers work?',
  'Tell me about AnimeSenpai',
  'How do I start a project?',
];

const SOFT_VOICE_NAME =
  /\b(?:female|samantha|ava|allison|aria|jenny|jessa|susan|siri|zira|veena|lekha|madhurima|aditi|hazel|sonia|karen|moira|tessa|fiona|tina|victoria)\b|^google us english$/i;

const INITIAL_MESSAGE: UiMessage = {
  id: 'swd-ai-welcome',
  role: 'assistant',
  content:
    'Hello! I am ShivamWebDesigns AI. Ask me anything about ShivamWebDesigns—website packages starting at ₹999, modular add-ons, services, live projects, promo vouchers, or starting your build.',
  spokenReply:
    'Hello! I am ShivamWebDesigns AI. Ask me anything about ShivamWebDesigns packages, services, projects, or starting your build.',
  links: [
    { label: 'View Packages', href: '/packages' },
    { label: 'Start a Project', href: '/start-project' },
  ],
};

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function selectPlaybackVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const matching = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const sorted = [...matching].sort(
    (a, b) =>
      Number(b.lang === 'en-IN') - Number(a.lang === 'en-IN') ||
      Number(b.localService) - Number(a.localService)
  );
  return sorted.find((v) => SOFT_VOICE_NAME.test(v.name)) || sorted[0];
}

export function SwdAiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const [speechSupported, setSpeechSupported] = useState(false);
  const [ttsSupported, setTtsSupported] = useState(false);
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [interimTranscript, setInterimTranscript] = useState('');

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const messagesRef = useRef<UiMessage[]>(messages);
  const sendQueryRef = useRef<(text: string, source: 'chat' | 'voice') => Promise<void>>(
    async () => {}
  );

  useScrollLock(open);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    const onOpenAi = () => setOpen(true);
    window.addEventListener('swd-open-ai', onOpenAi);
    return () => window.removeEventListener('swd-open-ai', onOpenAi);
  }, []);

  useEffect(() => {
    setSpeechSupported(Boolean(getSpeechRecognitionCtor()));
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setTtsSupported(true);
      window.speechSynthesis.getVoices();
    }
  }, []);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, loading, open]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setVoiceState((prev) => (prev === 'speaking' ? 'idle' : prev));
  }, []);

  const stopListening = useCallback(() => {
    setInterimTranscript('');
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore stop error
      }
      recognitionRef.current = null;
    }
    setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
  }, []);

  const startListening = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setErrorBanner('Voice recognition is not supported in this browser. You can type your question below.');
      return;
    }

    stopSpeaking();
    setErrorBanner(null);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore
      }
    }

    const recognition = new Ctor();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    let finalText = '';

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let interim = '';
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        const piece = res?.[0]?.transcript || '';
        if (res.isFinal) {
          finalText += piece + ' ';
        } else {
          interim += piece;
        }
      }
      setInterimTranscript((finalText + interim).trim());
    };

    recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      const err = event?.error || '';
      recognitionRef.current = null;
      setVoiceState('idle');
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        setErrorBanner('Microphone permission was blocked. Allow microphone access in browser settings.');
        return;
      }
      if (err === 'no-speech') {
        setErrorBanner('No speech detected. Tap the microphone and speak clearly.');
        return;
      }
      setErrorBanner('Could not capture voice input. Try again or type your message.');
    };

    recognition.onend = () => {
      recognitionRef.current = null;
      const transcript = finalText.trim();
      setInterimTranscript('');

      if (transcript) {
        void sendQueryRef.current(transcript, 'voice');
      } else {
        setVoiceState('idle');
      }
    };

    try {
      recognitionRef.current = recognition;
      setVoiceState('listening');
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setVoiceState('idle');
      setErrorBanner('Could not start the microphone in this browser.');
    }
  }, [stopSpeaking]);

  const speakText = useCallback(
    (text: string) => {
      if (!ttsSupported || !text.trim() || typeof window === 'undefined') {
        setVoiceState('idle');
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const chosen = selectPlaybackVoice(window.speechSynthesis.getVoices());
      utterance.lang = chosen?.lang || 'en-IN';
      if (chosen) utterance.voice = chosen;
      utterance.rate = 0.96;
      utterance.pitch = 1.03;

      utterance.onstart = () => setVoiceState('speaking');
      utterance.onend = () => setVoiceState('idle');
      utterance.onerror = () => setVoiceState('idle');

      setVoiceState('speaking');
      window.speechSynthesis.speak(utterance);
    },
    [ttsSupported]
  );

  const sendQuery = useCallback(
    async (rawText: string, source: 'chat' | 'voice' = 'chat') => {
      const trimmed = rawText.trim();
      if (!trimmed || loading) return;

      setErrorBanner(null);
      const userMsg: UiMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: trimmed,
      };
      const nextMessages = [...messagesRef.current, userMsg];
      setMessages(nextMessages);
      if (source === 'chat') setInput('');
      setLoading(true);
      if (source === 'voice') setVoiceState('thinking');

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: source,
            messages: nextMessages.slice(-8).map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        const data = await res.json().catch(() => ({}));

        if (res.status === 429) {
          setErrorBanner(
            data?.error || 'Rate limit reached (15 requests per 5 hours). Please try again later.'
          );
          setVoiceState('idle');
          return;
        }

        if (!res.ok) {
          throw new Error(data?.error || 'Could not reach ShivamWebDesigns AI right now.');
        }

        const assistantMsg: UiMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: String(data.reply || ''),
          spokenReply: String(data.spokenReply || data.reply || ''),
          links: Array.isArray(data.links) ? data.links : [],
          refused: Boolean(data.refused),
        };

        setMessages((prev) => [...prev, assistantMsg]);

        if (source === 'voice') {
          speakText(assistantMsg.spokenReply || assistantMsg.content);
        } else {
          setVoiceState('idle');
        }
      } catch (err) {
        setVoiceState('idle');
        setErrorBanner(
          err instanceof Error ? err.message : 'Something went wrong. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    },
    [loading, speakText]
  );

  useEffect(() => {
    sendQueryRef.current = sendQuery;
  }, [sendQuery]);

  useEffect(() => {
    if (!open) {
      stopListening();
      stopSpeaking();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, stopListening, stopSpeaking]);

  useEffect(() => {
    return () => {
      stopListening();
      stopSpeaking();
    };
  }, [stopListening, stopSpeaking]);

  const handleMicToggle = () => {
    if (voiceState === 'listening') {
      stopListening();
      return;
    }
    if (voiceState === 'speaking') {
      stopSpeaking();
      return;
    }
    startListening();
  };

  return (
    <>
      {/* Desktop Floating ShivamWebDesigns AI Launcher (mobile uses MobileDock slot) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open ShivamWebDesigns AI Assistant"
          className="hidden md:inline-flex fixed z-40 bottom-8 left-8 min-h-[44px] px-3.5 rounded-full bg-[#111111]/95 hover:bg-[#1C1C1C] text-white border border-white/15 hover:border-white/35 shadow-2xl shadow-black/80 backdrop-blur-xl items-center gap-2 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <SparkAiSymbol className="w-4 h-4 text-white" />
          <span className="text-xs font-medium tracking-tight">ShivamWebDesigns AI</span>
        </button>
      )}

      {/* ShivamWebDesigns AI Chat & Voice Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-end sm:justify-start p-0 sm:p-6 bg-black/65 backdrop-blur-sm animate-fade-in"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="ShivamWebDesigns AI"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-[420px] h-[82dvh] sm:h-[620px] max-h-[92dvh] rounded-t-3xl sm:rounded-2xl bg-[#080808] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden animate-slide-up"
          >
            {/* Header */}
            <header className="px-4 py-3.5 border-b border-white/10 bg-[#080808] flex items-center justify-between gap-2 flex-shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#111111] border border-white/15 flex items-center justify-center flex-shrink-0">
                  <SparkAiSymbol className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-medium text-white tracking-tight">
                    ShivamWebDesigns AI
                  </h2>
                  {voiceState !== 'idle' && (
                    <p className="text-[11px] font-mono text-[#8A8A8A] truncate">
                      {voiceState === 'listening'
                        ? 'Listening…'
                        : voiceState === 'thinking'
                        ? 'Thinking…'
                        : 'Speaking reply…'}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close ShivamWebDesigns AI"
                className="w-9 h-9 min-h-[36px] rounded-lg text-[#8A8A8A] hover:text-white hover:bg-[#111111] inline-flex items-center justify-center transition-colors flex-shrink-0"
              >
                <CloseXSymbol className="w-4 h-4" />
              </button>
            </header>

            {/* Chat Feed */}
            <div
              className="flex-1 overflow-y-auto drawer-scrollbar px-4 py-4 space-y-3.5"
              data-lenis-prevent
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                        isUser
                          ? 'bg-white text-[#080808] font-medium rounded-br-sm'
                          : 'bg-[#111111] border border-white/10 text-[#EDEDED] rounded-bl-sm'
                      }`}
                    >
                      {msg.content}
                    </div>

                    {!isUser && msg.links && msg.links.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                        {msg.links.map((link) => (
                          <Link
                            key={`${msg.id}-${link.href}`}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center gap-1 min-h-[30px] px-2.5 py-1 rounded-lg bg-[#111111] hover:bg-[#1C1C1C] border border-white/15 text-[11px] font-medium text-white transition-colors"
                          >
                            <span>{link.label}</span>
                            <ArrowRightSymbol className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {messages.length === 1 && !loading && (
                <div className="pt-1 flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendQuery(prompt, 'chat')}
                      className="min-h-[34px] px-3 py-1.5 rounded-full bg-[#111111] hover:bg-[#1C1C1C] border border-white/15 hover:border-white/35 text-[11px] text-[#D0D0D0] hover:text-white transition-colors text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {interimTranscript && (
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2 bg-white/15 border border-white/20 text-xs text-white/90 italic">
                    {interimTranscript}…
                  </div>
                </div>
              )}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5 bg-[#111111] border border-white/10 text-xs font-mono text-[#8A8A8A]">
                    ShivamWebDesigns AI is replying…
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Error / Rate-limit Alert */}
            {errorBanner && (
              <div
                role="status"
                className="mx-4 mb-2 px-3 py-2 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-[11px] leading-snug flex-shrink-0"
              >
                {errorBanner}
              </div>
            )}

            {/* Live Voice Control Strip when active */}
            {voiceState !== 'idle' && (
              <div className="mx-4 mb-2 px-3 py-2 rounded-xl bg-[#111111] border border-white/15 flex items-center justify-between gap-2 text-[11px] font-mono text-white flex-shrink-0">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span>
                    {voiceState === 'listening'
                      ? 'Listening… tap mic to stop'
                      : voiceState === 'thinking'
                      ? 'Processing voice turn…'
                      : 'Speaking aloud…'}
                  </span>
                </span>
                {voiceState === 'speaking' ? (
                  <button
                    type="button"
                    onClick={stopSpeaking}
                    className="min-h-[28px] px-2.5 rounded-md bg-white text-black font-medium"
                  >
                    Stop
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopListening}
                    className="min-h-[28px] px-2.5 rounded-md border border-white/20 text-[#D0D0D0] hover:text-white"
                  >
                    Stop
                  </button>
                )}
              </div>
            )}

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendQuery(input, 'chat');
              }}
              className="p-3 border-t border-white/10 bg-[#080808] flex-shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={800}
                  placeholder="Ask about packages, services, or work…"
                  aria-label="Message ShivamWebDesigns AI"
                  className="flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-[#111111] border border-white/10 text-white placeholder:text-[#66666d] focus:outline-none focus:border-white text-[16px] sm:text-sm transition-colors"
                />

                <button
                  type="button"
                  onClick={handleMicToggle}
                  disabled={!speechSupported || loading}
                  aria-pressed={voiceState === 'listening'}
                  aria-label={
                    voiceState === 'listening'
                      ? 'Stop voice input'
                      : 'Start voice chat'
                  }
                  title={
                    speechSupported
                      ? 'Voice chat'
                      : 'Voice input unavailable in this browser'
                  }
                  className={`w-11 h-11 min-h-[44px] rounded-xl border inline-flex items-center justify-center flex-shrink-0 transition-all active:scale-95 disabled:opacity-40 ${
                    voiceState === 'listening'
                      ? 'bg-white text-black border-white shadow-[0_0_18px_rgba(255,255,255,0.28)]'
                      : 'bg-[#111111] hover:bg-[#1C1C1C] text-white border-white/15'
                  }`}
                >
                  <MicSymbol className="w-4 h-4" />
                </button>

                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message to ShivamWebDesigns AI"
                  className="w-11 h-11 min-h-[44px] rounded-xl bg-white hover:bg-[#F5F5F5] text-black inline-flex items-center justify-center flex-shrink-0 transition-all active:scale-95 disabled:opacity-40"
                >
                  <SendPlaneSymbol className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
