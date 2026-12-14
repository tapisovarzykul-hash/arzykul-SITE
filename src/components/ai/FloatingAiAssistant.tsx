import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Feather,
  Info,
  Landmark,
  MapPin,
  Send,
  Shield,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { Language } from '../../data/homepageData';
import {
  AI_ASSISTANT_COPY,
  type AiChatMessage,
  type AiPersonaMode,
  type AiRuntimeMode,
  type PortalLink,
} from '../../services/aiAssistantService';

interface FloatingAiAssistantProps {
  language: Language;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  messages: AiChatMessage[];
  aiMode: AiRuntimeMode;
  persona: AiPersonaMode;
  onChangePersona: (next: AiPersonaMode) => void;
  isSending: boolean;
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
  onNavigateLink: (link: PortalLink) => void;
}

function getLinkIcon(type: PortalLink['type']) {
  switch (type) {
    case 'place':
      return Landmark;
    case 'figure':
      return Shield;
    case 'writer':
      return Feather;
    case 'map':
      return MapPin;
  }
}

export default function FloatingAiAssistant({
  language,
  isOpen,
  onOpen,
  onClose,
  messages,
  aiMode,
  persona,
  onChangePersona,
  isSending,
  onSendMessage,
  onClearChat,
  onNavigateLink,
}: FloatingAiAssistantProps) {
  const copy = AI_ASSISTANT_COPY[language];
  const activeCopy = copy.modes[persona];
  const isUniversal = persona === 'universal';

  const [inputValue, setInputValue] = useState('');
  const threadRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [isOpen, messages, isSending, persona]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 160);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isSending) return;
    onSendMessage(trimmed);
    setInputValue('');
  };

  const hasConversation = messages.length > 1;

  return (
    <>
      {/* Floating Launcher Button (Bottom-Right) */}
      <div
        className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 transition-all duration-200 ${
          isOpen
            ? 'opacity-0 scale-90 pointer-events-none'
            : 'opacity-100 scale-100'
        }`}
      >
        <button
          type="button"
          onClick={onOpen}
          aria-label={activeCopy.title}
          className="group inline-flex items-center gap-2.5 p-2 sm:pl-3 sm:pr-4 sm:py-2 rounded-2xl bg-[#211B1D]/92 backdrop-blur-xl text-[#E8DDC8] border border-[#C5A15B]/45 shadow-2xl shadow-black/60 hover:bg-[#3D141B]/90 hover:border-[#E0C58C] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <span
            className={`relative w-10 h-10 rounded-xl border border-[#C5A15B]/45 text-[#E0C58C] flex items-center justify-center shrink-0 shadow-md transition-colors ${
              isUniversal ? 'bg-[#28324B]' : 'bg-[#641D29]'
            }`}
          >
            {isUniversal ? (
              <Sparkles className="w-5 h-5" />
            ) : (
              <Bot className="w-5 h-5" />
            )}
            <span
              className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#211B1D] ${
                aiMode === 'live'
                  ? 'bg-emerald-400'
                  : aiMode === 'demo'
                    ? 'bg-[#E0C58C]'
                    : 'bg-[#A99F94] animate-pulse'
              }`}
            />
          </span>
          <span className="hidden sm:flex flex-col text-left leading-tight">
            <span className="text-xs font-bold tracking-wide text-[#E8DDC8] flex items-center gap-1">
              {activeCopy.floatingLabel}
              <Sparkles className="w-3 h-3 text-[#E0C58C]" />
            </span>
            <span className="text-[10.5px] text-[#A99F94]">
              {aiMode === 'live'
                ? copy.liveBadge
                : aiMode === 'demo'
                  ? copy.demoBadge
                  : copy.checkingBadge}
            </span>
          </span>
        </button>
      </div>

      {/* Expanded Floating Chat Drawer */}
      <section
        aria-label={activeCopy.title}
        aria-hidden={!isOpen}
        className={`fixed bottom-2 right-2 sm:bottom-5 sm:right-5 z-50 w-[calc(100vw-1rem)] sm:w-[440px] h-[min(82dvh,640px)] max-h-[calc(100dvh-1.5rem)] rounded-2xl border border-[#8D6B2B]/30 dark:border-[#C5A15B]/35 bg-[#FFFDF9]/96 dark:bg-[#151416]/96 backdrop-blur-xl shadow-2xl shadow-black/65 flex flex-col overflow-hidden origin-bottom-right transition-all duration-200 ${
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}
      >
        {/* Header */}
        <header
          className={`px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0 transition-colors ${
            isUniversal
              ? 'border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 bg-[#F6F1E7] dark:bg-[#1E2331]'
              : 'border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 bg-[#F6F1E7] dark:bg-[#211B1D]'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl border border-[#C5A15B]/45 text-[#E0C58C] flex items-center justify-center shrink-0 shadow-sm transition-colors ${
                isUniversal ? 'bg-[#28324B]' : 'bg-[#641D29]'
              }`}
            >
              {isUniversal ? <Sparkles className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[#241B19] dark:text-[#E8DDC8] leading-tight truncate">
                {activeCopy.title}
              </h2>
              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    aiMode === 'live'
                      ? 'bg-emerald-500'
                      : aiMode === 'demo'
                        ? 'bg-[#C5A15B]'
                        : 'bg-[#A99F94] animate-pulse'
                  }`}
                />
                <span
                  className={`text-[11px] font-semibold truncate ${
                    aiMode === 'live'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : aiMode === 'demo'
                        ? 'text-[#8D6B2B] dark:text-[#E0C58C]'
                        : 'text-[#645952] dark:text-[#A99F94]'
                  }`}
                >
                  {aiMode === 'live'
                    ? copy.liveBadge
                    : aiMode === 'demo'
                      ? copy.demoBadge
                      : copy.checkingBadge}
                </span>
                <span className="text-[10px] text-[#A99F94]">·</span>
                <span className="text-[10.5px] font-semibold truncate text-[#641D29] dark:text-[#C5A15B]">
                  {activeCopy.badgeText}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onClearChat}
              disabled={!hasConversation || isSending}
              title={copy.clearLabel}
              aria-label={copy.clearLabel}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-medium text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8] hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{copy.clearLabel}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              title={copy.closeLabel}
              aria-label={copy.closeLabel}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Dual Mode Selector */}
        <div
          role="tablist"
          aria-label={copy.activeModePrefix}
          className="px-3.5 py-2 border-b border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 bg-[#F6F1E7]/75 dark:bg-[#151416] grid grid-cols-2 gap-2 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={persona === 'history'}
            onClick={() => onChangePersona('history')}
            className={`min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
              persona === 'history'
                ? 'bg-[#641D29] text-[#E8DDC8] border-[#C5A15B]/55 shadow-sm'
                : 'bg-[#FFFDF9] dark:bg-[#211B1D] text-[#645952] dark:text-[#A99F94] border-[#8D6B2B]/20 dark:border-[#C5A15B]/15 hover:border-[#C5A15B]/45'
            }`}
          >
            <span className="truncate">{copy.modes.history.buttonLabel}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={persona === 'universal'}
            onClick={() => onChangePersona('universal')}
            className={`min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
              persona === 'universal'
                ? 'bg-[#28324B] text-[#E8DDC8] border-[#C5A15B]/55 shadow-sm'
                : 'bg-[#FFFDF9] dark:bg-[#211B1D] text-[#645952] dark:text-[#A99F94] border-[#8D6B2B]/20 dark:border-[#C5A15B]/15 hover:border-[#C5A15B]/45'
            }`}
          >
            <span className="truncate">{copy.modes.universal.buttonLabel}</span>
          </button>
        </div>

        {/* Explicit Demo Mode Banner */}
        {aiMode === 'demo' && (
          <div className="px-3.5 py-2 bg-[#C5A15B]/12 border-b border-[#C5A15B]/25 flex items-center gap-2 text-[11px] text-[#645952] dark:text-[#E0C58C] shrink-0">
            <Info className="w-3.5 h-3.5 shrink-0 text-[#C5A15B]" />
            <span className="leading-snug">
              {isUniversal ? copy.demoNoticeUniversal : copy.demoNoticeHistory}
            </span>
          </div>
        )}

        {/* Scrollable Chat History */}
        <div
          ref={threadRef}
          className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 chat-scroll"
        >
          {messages.map((msg) => {
            const msgIsUniversal = msg.persona === 'universal';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? msgIsUniversal
                        ? 'bg-[#28324B] border border-[#C5A15B]/40 text-[#E8DDC8] rounded-br-sm shadow-sm'
                        : 'bg-[#641D29] border border-[#C5A15B]/45 text-[#E8DDC8] rounded-br-sm shadow-sm'
                      : msg.isError
                        ? 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-500/30 rounded-bl-sm'
                        : msgIsUniversal
                          ? 'bg-[#F6F1E7] dark:bg-[#1E2331] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 rounded-bl-sm'
                          : 'bg-[#F6F1E7] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 rounded-bl-sm'
                  }`}
                >
                  {msg.sender === 'assistant' && !msg.isError && msg.persona && (
                    <div className="mb-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C]">
                      {copy.modes[msg.persona].buttonLabel}
                    </div>
                  )}

                  <p>{msg.text}</p>

                  {msg.epistemicNote && (
                    <div className="mt-2.5 p-2 rounded-lg bg-[#C5A15B]/12 border border-[#C5A15B]/30 text-[11.5px] leading-snug text-[#645952] dark:text-[#E0C58C]">
                      {msg.epistemicNote}
                    </div>
                  )}

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 space-y-1.5">
                      <div className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                        {copy.linksLabel}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.links.map((link) => {
                          const Icon = getLinkIcon(link.type);
                          return (
                            <button
                              key={`${link.type}:${link.id}`}
                              type="button"
                              onClick={() => onNavigateLink(link)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11.5px] font-medium bg-[#FFFDF9] dark:bg-[#151416] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25 hover:border-[#C5A15B] transition-colors cursor-pointer text-left"
                            >
                              <Icon className="w-3.5 h-3.5 text-[#C5A15B] shrink-0" />
                              <span className="truncate max-w-[180px]">{link.label}</span>
                              <ArrowUpRight className="w-3 h-3 opacity-70 shrink-0 text-[#C5A15B]" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2 pt-1.5 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 flex items-start gap-1.5 text-[10.5px] text-[#645952] dark:text-[#A99F94]">
                      <BookOpen className="w-3 h-3 mt-0.5 shrink-0 text-[#C5A15B]" />
                      <span>
                        {copy.sourcesLabel}: {msg.sources.join(' · ')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5 bg-[#F6F1E7] dark:bg-[#211B1D] border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 flex items-center gap-2.5">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:-0.25s] bg-[#C5A15B]" />
                  <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:-0.12s] bg-[#C5A15B]" />
                  <span className="w-1.5 h-1.5 rounded-full animate-bounce bg-[#C5A15B]" />
                </span>
                <span className="text-xs text-[#645952] dark:text-[#A99F94]">
                  {activeCopy.thinkingText}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Topic Suggestions */}
        <div className="px-3.5 py-2 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 bg-[#F6F1E7]/70 dark:bg-[#211B1D]/80 flex items-center gap-1.5 overflow-x-auto shrink-0 chat-scroll">
          {activeCopy.quickTopics.map((topic) => (
            <button
              key={topic}
              type="button"
              disabled={isSending}
              onClick={() => onSendMessage(topic)}
              className="px-2.5 py-1.5 rounded-xl text-[11px] font-medium whitespace-nowrap text-[#241B19] dark:text-[#E8DDC8] bg-[#FFFDF9] dark:bg-[#151416] border border-[#8D6B2B]/20 dark:border-[#C5A15B]/25 hover:border-[#C5A15B] hover:bg-[#641D29]/12 dark:hover:bg-[#641D29]/45 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Input Field & Send Button */}
        <form
          onSubmit={handleSubmit}
          className="px-3.5 py-3 bg-[#FFFDF9] dark:bg-[#211B1D] border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 flex items-center gap-2 shrink-0"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isSending}
            placeholder={activeCopy.inputPlaceholder}
            aria-label={activeCopy.inputPlaceholder}
            className="flex-1 min-w-0 h-10 px-3.5 rounded-xl text-[13px] bg-[#F6F1E7] dark:bg-[#151416] text-[#241B19] dark:text-[#E8DDC8] placeholder:text-[#645952] dark:placeholder:text-[#A99F94] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]/50 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isSending || !inputValue.trim()}
            aria-label={copy.sendLabel}
            className={`w-10 h-10 rounded-xl active:scale-95 disabled:opacity-50 disabled:pointer-events-none text-[#E0C58C] border border-[#C5A15B]/45 flex items-center justify-center shrink-0 shadow-md transition-all duration-150 cursor-pointer ${
              isUniversal
                ? 'bg-[#28324B] hover:bg-[#323F5E]'
                : 'bg-[#641D29] hover:bg-[#7A2433]'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </section>
    </>
  );
}
