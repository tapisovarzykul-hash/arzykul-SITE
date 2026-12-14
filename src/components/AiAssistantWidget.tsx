import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowUpRight,
  Bot,
  Maximize2,
  Minus,
  Send,
  Sparkles,
  MessageSquare,
  Trash2,
} from 'lucide-react';
import type { Language } from '../data/homepageData';
import {
  AI_ASSISTANT_COPY,
  type AiChatMessage,
  type AiPersonaMode,
  type AiRuntimeMode,
  type PortalLink,
} from '../services/aiAssistantService';

interface AiAssistantWidgetProps {
  language: Language;
  messages: AiChatMessage[];
  aiMode: AiRuntimeMode;
  persona: AiPersonaMode;
  onChangePersona: (next: AiPersonaMode) => void;
  isSending: boolean;
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
  onNavigateLink: (link: PortalLink) => void;
  onExpandFloating: () => void;
}

export default function AiAssistantWidget({
  language,
  messages,
  aiMode,
  persona,
  onChangePersona,
  isSending,
  onSendMessage,
  onClearChat,
  onNavigateLink,
  onExpandFloating,
}: AiAssistantWidgetProps) {
  const copy = AI_ASSISTANT_COPY[language];
  const activeCopy = copy.modes[persona];
  const isUniversal = persona === 'universal';

  const [minimized, setMinimized] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if ((messages.length > 1 || isSending) && chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isSending, persona]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isSending) return;
    onSendMessage(trimmed);
    setInputValue('');
  };

  const hasConversation = messages.length > 1;
  const quickStarterTopics = activeCopy.quickTopics.slice(0, 4);

  if (minimized) {
    return (
      <div className="flex justify-end items-end h-full">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="royal-glass inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl text-[#241B19] dark:text-[#E8DDC8] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
        >
          <span
            className={`w-8 h-8 rounded-xl text-[#E0C58C] border border-[#C5A15B]/45 flex items-center justify-center shrink-0 ${
              isUniversal ? 'bg-[#28324B]' : 'bg-[#641D29]'
            }`}
          >
            {isUniversal ? <Sparkles className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
          </span>
          <div className="text-left">
            <div className="text-xs font-bold leading-tight">{activeCopy.shortTitle}</div>
            <div
              className={`flex items-center gap-1 text-[11px] ${
                aiMode === 'live'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-[#8D6B2B] dark:text-[#E0C58C]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  aiMode === 'live' ? 'bg-emerald-500' : 'bg-[#C5A15B]'
                }`}
              />
              <span>{aiMode === 'live' ? copy.liveBadge : copy.demoBadge}</span>
            </div>
          </div>
          <MessageSquare className="w-4 h-4 ml-1 text-[#C5A15B]" />
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label={activeCopy.title}
      className={`w-full rounded-2xl border bg-[#FFFDF9]/92 dark:bg-[#211B1D]/88 backdrop-blur-xl shadow-2xl shadow-black/25 dark:shadow-black/60 flex flex-col overflow-hidden transition-colors ${
        isUniversal
          ? 'border-[#8D6B2B]/30 dark:border-[#C5A15B]/35'
          : 'border-[#8D6B2B]/25 dark:border-[#C5A15B]/30'
      }`}
    >
      {/* Header */}
      <div
        className={`px-4 py-2.5 border-b flex items-center justify-between gap-2 transition-colors ${
          isUniversal
            ? 'border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 bg-[#F6F1E7]/90 dark:bg-[#1E2331]/90'
            : 'border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 bg-[#F6F1E7]/90 dark:bg-[#2A191E]/90'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-8 h-8 rounded-xl border border-[#C5A15B]/45 flex items-center justify-center text-[#E0C58C] shrink-0 shadow-sm transition-colors ${
              isUniversal ? 'bg-[#28324B]' : 'bg-[#641D29]'
            }`}
          >
            {isUniversal ? (
              <Sparkles className="w-4 h-4 text-[#E0C58C]" />
            ) : (
              <Bot className="w-4 h-4 text-[#E0C58C]" />
            )}
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-[13px] font-bold text-[#241B19] dark:text-[#E8DDC8] leading-tight truncate">
              {activeCopy.shortTitle}
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  aiMode === 'live'
                    ? 'bg-emerald-500'
                    : aiMode === 'demo'
                      ? 'bg-[#C5A15B]'
                      : 'bg-[#A99F94] animate-pulse'
                }`}
              />
              <span
                className={`text-[10.5px] font-semibold truncate ${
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
            </div>
          </div>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={onExpandFloating}
            aria-label={copy.expandLabel}
            title={copy.expandLabel}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onClearChat}
            disabled={!hasConversation || isSending}
            aria-label={copy.clearLabel}
            title={copy.clearLabel}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8] hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label={language === 'RU' ? 'Свернуть ИИ-ассистента' : language === 'EN' ? 'Minimize AI assistant' : 'ЖИ-жардамчыны жыйыштыруу'}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label={copy.activeModePrefix}
        className="px-3 py-1.5 border-b border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 bg-[#F6F1E7]/65 dark:bg-[#151416]/85 grid grid-cols-2 gap-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={persona === 'history'}
          onClick={() => onChangePersona('history')}
          className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold border transition-all truncate cursor-pointer ${
            persona === 'history'
              ? 'bg-[#641D29] text-[#E8DDC8] border-[#C5A15B]/55 shadow-sm'
              : 'bg-[#FFFDF9] dark:bg-[#211B1D] text-[#645952] dark:text-[#A99F94] border-[#8D6B2B]/20 dark:border-[#C5A15B]/15 hover:border-[#C5A15B]/45'
          }`}
        >
          {copy.modes.history.buttonLabel}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={persona === 'universal'}
          onClick={() => onChangePersona('universal')}
          className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold border transition-all truncate cursor-pointer ${
            persona === 'universal'
              ? 'bg-[#28324B] text-[#E8DDC8] border-[#C5A15B]/55 shadow-sm'
              : 'bg-[#FFFDF9] dark:bg-[#211B1D] text-[#645952] dark:text-[#A99F94] border-[#8D6B2B]/20 dark:border-[#C5A15B]/15 hover:border-[#C5A15B]/45'
          }`}
        >
          {copy.modes.universal.buttonLabel}
        </button>
      </div>

      {/* Chat Thread */}
      <div
        ref={chatContainerRef}
        className="p-3.5 space-y-2.5 h-[142px] overflow-y-auto chat-scroll"
      >
        {messages.map((msg) => {
          const msgIsUniversal = msg.persona === 'universal';
          return (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[94%] rounded-xl px-3 py-2 text-[12px] leading-relaxed whitespace-pre-line ${
                  msg.sender === 'user'
                    ? msgIsUniversal
                      ? 'bg-[#28324B] border border-[#C5A15B]/40 text-[#E8DDC8] rounded-br-sm shadow-sm'
                      : 'bg-[#641D29] border border-[#C5A15B]/45 text-[#E8DDC8] rounded-br-sm shadow-sm'
                    : msg.isError
                      ? 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-500/30 rounded-bl-sm'
                      : msgIsUniversal
                        ? 'bg-[#F6F1E7] dark:bg-[#1E2331] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 rounded-bl-sm'
                        : 'bg-[#F6F1E7] dark:bg-[#151416]/85 text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 rounded-bl-sm'
                }`}
              >
                <span>{msg.text}</span>
                {msg.links && msg.links.length > 0 && (
                  <div className="mt-2 pt-1.5 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 flex flex-wrap gap-1">
                    {msg.links.slice(0, 2).map((link) => (
                      <button
                        key={`${link.type}:${link.id}`}
                        type="button"
                        onClick={() => onNavigateLink(link)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25 hover:border-[#C5A15B] transition-colors cursor-pointer"
                      >
                        <span className="truncate max-w-[140px]">{link.label}</span>
                        <ArrowUpRight className="w-3 h-3 shrink-0 text-[#C5A15B]" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex justify-start">
            <div className="rounded-xl rounded-bl-sm px-3 py-2 bg-[#F6F1E7] dark:bg-[#151416]/85 border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 flex items-center gap-2">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:-0.25s] bg-[#C5A15B]" />
                <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:-0.12s] bg-[#C5A15B]" />
                <span className="w-1.5 h-1.5 rounded-full animate-bounce bg-[#C5A15B]" />
              </span>
              <span className="text-[11px] text-[#645952] dark:text-[#A99F94]">
                {activeCopy.thinkingText}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Question Buttons */}
      <div className="px-3.5 pb-2.5 grid grid-cols-2 gap-1.5">
        {quickStarterTopics.map((topic) => (
          <button
            key={topic}
            type="button"
            disabled={isSending}
            onClick={() => onSendMessage(topic)}
            className="min-h-[34px] px-2 py-1.5 rounded-xl text-[11px] font-medium text-[#241B19] dark:text-[#E8DDC8] bg-[#F6F1E7] dark:bg-[#151416]/75 hover:bg-[#641D29]/12 dark:hover:bg-[#641D29]/45 border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 transition-colors truncate text-center disabled:opacity-50 cursor-pointer"
          >
            {topic}
          </button>
        ))}
      </div>

      {/* Message Input & Send Button */}
      <form
        onSubmit={handleSubmit}
        className="px-3.5 pb-3.5 pt-0.5 flex items-center gap-2"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isSending}
          placeholder={activeCopy.inputPlaceholder}
          aria-label={activeCopy.inputPlaceholder}
          className="flex-1 min-w-0 h-9 px-3.5 rounded-xl text-xs bg-[#F6F1E7] dark:bg-[#151416] text-[#241B19] dark:text-[#E8DDC8] placeholder:text-[#645952] dark:placeholder:text-[#A99F94] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]/50 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isSending || !inputValue.trim()}
          aria-label={copy.sendLabel}
          className={`w-9 h-9 rounded-xl active:scale-95 disabled:opacity-50 disabled:pointer-events-none text-[#E0C58C] border border-[#C5A15B]/45 flex items-center justify-center shrink-0 shadow-md transition-all duration-150 cursor-pointer ${
            isUniversal
              ? 'bg-[#28324B] hover:bg-[#323F5E]'
              : 'bg-[#641D29] hover:bg-[#7A2433]'
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </aside>
  );
}
