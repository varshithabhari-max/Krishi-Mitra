import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Trash2,
  Volume2,
  VolumeX,
  MapPin,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { ChatMessage, LanguageCode } from '../types';
import { STARTER_PROMPTS, TRANSLATIONS } from '../data/translations';

interface ChatbotSectionProps {
  language: LanguageCode;
  pendingPrompt: string | null;
  onConsumePendingPrompt: () => void;
}

const STORAGE_KEY = 'krishi_mitra_chat_history_v1';

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

function getSpeechLang(lang: LanguageCode): string {
  if (lang === 'kn') return 'kn-IN';
  if (lang === 'hi') return 'hi-IN';
  return 'en-IN';
}

export const ChatbotSection: React.FC<ChatbotSectionProps> = ({
  language,
  pendingPrompt,
  onConsumePendingPrompt,
}) => {
  const t = TRANSLATIONS[language];
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read error
    }
    return [];
  });

  const [input, setInput] = useState('');
  const [farmerLocation, setFarmerLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // Ignore storage write error
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.stop();
    };
  }, []);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setError(null);
    setVoiceError(null);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages.slice(-10).map((m) => ({ role: m.role, text: m.text })),
          language,
          location: farmerLocation.trim(),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Could not get a reply from Krishi Mitra.');
      }

      const botMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (pendingPrompt && !isLoading) {
      const promptText = pendingPrompt;
      onConsumePendingPrompt();
      void sendMessage(promptText);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt]);

  const handleToggleVoiceInput = () => {
    setVoiceError(null);

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceError(t.voiceUnsupported);
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = getSpeechLang(language);
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };

      recognition.onerror = () => {
        setVoiceError('Could not capture voice clearly. Please check microphone permission and try again.');
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setVoiceError(t.voiceUnsupported);
      setIsListening(false);
    }
  };

  const handleSpeakMessage = (msg: ChatMessage) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceError('Text-to-speech is not supported in this browser.');
      return;
    }

    if (speakingMsgId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(msg.text.replace(/[*#_`]/g, ''));
    utterance.lang = getSpeechLang(msg.language || language);
    utterance.rate = 0.95;
    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);

    setSpeakingMsgId(msg.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleClearHistory = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMsgId(null);
    setMessages([]);
    setError(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const renderMessageLines = (text: string) => {
    return text.split('\n').map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-2" />;
      return (
        <p key={idx} className="leading-relaxed">
          {line}
        </p>
      );
    });
  };

  const starters = STARTER_PROMPTS[language];

  return (
    <div className="space-y-6">
      {/* Header & Farmer Context Strip */}
      <div className="bg-white border border-[#DCE4D5] rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src="/src/assets/images/krishi_mitra_emblem_1795842857234.jpg"
            alt="Krishi Mitra botanical emblem"
            referrerPolicy="no-referrer"
            className="w-14 h-14 rounded-xl object-cover border border-[#DCE4D5] shrink-0"
          />
          <div>
            <h2 className="text-2xl font-bold text-[#142619]">{t.nav.chat}</h2>
            <p className="text-sm text-[#3D5242]">
              Ask in simple English, Kannada (ಕನ್ನಡ), or Hindi (हिन्दी). For serious crop diseases, verify locally with your KVK.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:flex-initial min-w-[210px]">
            <MapPin className="w-4 h-4 text-[#3D5242] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={farmerLocation}
              onChange={(e) => setFarmerLocation(e.target.value)}
              placeholder="Your district/state (optional)"
              aria-label="Your district or state"
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#FAFBF7] border border-[#DCE4D5] rounded-xl text-[#142619] placeholder:text-[#5B6F60] focus:outline-none focus:ring-2 focus:ring-[#166534]"
            />
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FAFBF7] hover:bg-[#FEE2E2] text-[#3D5242] hover:text-[#991B1B] border border-[#DCE4D5] text-sm font-medium transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.clearChatBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Conversation Canvas */}
      <div className="bg-white border border-[#DCE4D5] rounded-2xl flex flex-col min-h-[520px] max-h-[680px]">
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {messages.length === 0 ? (
            <div className="py-6 space-y-6">
              <div className="bg-[#FEF9E7] border border-[#EAB308]/35 rounded-2xl p-5 sm:p-6 space-y-2 max-w-2xl">
                <p className="text-sm font-semibold text-[#854D0E]">Namaskara! Welcome to Krishi Mitra</p>
                <p className="text-base text-[#142619] leading-relaxed">
                  I am here to help you with crop selection, soil health, fertilizers, irrigation, pest care, and Indian government schemes. Type your question below, tap the microphone to speak, or select a common question:
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#3D5242]">{t.starterPromptsTitle}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {starters.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="text-left p-4 rounded-xl bg-[#F2F6EE] hover:bg-[#E4EDE0] border border-[#DCE4D5] text-sm sm:text-base font-medium text-[#142619] transition-colors cursor-pointer min-h-[48px]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              const isSpeaking = speakingMsgId === msg.id;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[78%] rounded-2xl px-5 py-4 text-sm sm:text-base space-y-2 ${
                      isUser
                        ? 'bg-[#166534] text-white'
                        : 'bg-[#FAFBF7] text-[#142619] border border-[#DCE4D5]'
                    }`}
                  >
                    <div className="space-y-1.5">{renderMessageLines(msg.text)}</div>
                  </div>

                  <div className="flex items-center gap-3 mt-1.5 px-1 text-xs text-[#5B6F60]">
                    <span>{isUser ? 'You' : t.appName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{msg.timestamp}</span>
                    {!isUser && (
                      <>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => handleSpeakMessage(msg)}
                          className="inline-flex items-center gap-1 text-[#166534] font-semibold hover:underline cursor-pointer py-1"
                        >
                          {isSpeaking ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.stopListenBtn}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.listenBtn}</span>
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })
          )}

          {isLoading && (
            <div className="flex items-start">
              <div className="bg-[#FAFBF7] border border-[#DCE4D5] rounded-2xl px-5 py-4 inline-flex items-center gap-3 text-sm text-[#3D5242]">
                <Loader2 className="w-4 h-4 animate-spin text-[#166534]" aria-hidden="true" />
                <span>Krishi Mitra is preparing a clear answer...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Error Alerts */}
        {(error || voiceError) && (
          <div className="mx-5 mb-3 p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] text-sm flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error || voiceError}</span>
          </div>
        )}

        {/* Composer Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="p-4 sm:p-5 border-t border-[#DCE4D5] bg-[#FAFBF7] rounded-b-2xl"
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chatPlaceholder}
              aria-label={t.chatPlaceholder}
              disabled={isLoading}
              className="flex-1 px-4 py-3.5 rounded-xl bg-white border border-[#DCE4D5] text-base text-[#142619] placeholder:text-[#5B6F60] focus:outline-none focus:ring-2 focus:ring-[#166534] min-h-[48px]"
            />

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleToggleVoiceInput}
                disabled={isLoading}
                className={`inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border font-semibold text-sm transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0 ${
                  isListening
                    ? 'bg-[#FEF08A] border-[#CA8A04] text-[#713F12]'
                    : 'bg-white hover:bg-[#F2F6EE] border-[#DCE4D5] text-[#142619]'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Mic className="w-5 h-5 text-[#166534]" aria-hidden="true" />
                )}
                <span>{isListening ? t.voiceListening : t.voiceStart}</span>
              </button>

              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#166534] hover:bg-[#14532D] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-base transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{t.sendBtn}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
