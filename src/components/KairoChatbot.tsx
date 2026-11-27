import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Minus, Send, Sparkles, X } from 'lucide-react';
import { EDITORIAL_EASE } from '../utils/motion';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  notice?: string;
}

const INITIAL_GREETING =
  "Hi! I'm Kairo, your intelligent guide to Pawan Kumar Verma's portfolio. Ask me about his education, skills, projects and professional background.";

const SUGGESTED_QUESTIONS = [
  'Tell me about Pawan.',
  'What are his strongest skills?',
  'Explain his academic projects.',
  'What did he study at Manipal?',
  'Tell me about his event coordination experience.'
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const cleanLine = /^\*\s+/.test(line) ? `• ${line.replace(/^\*\s+/, '')}` : line;
    const parts = cleanLine.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx} className="block min-h-[1em]">
        {parts.map((part, idx) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={idx} className="font-semibold text-[#252321]">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={idx}>{part}</span>
          )
        )}
      </span>
    );
  });
}

export function KairoChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'greeting', role: 'assistant', content: INITIAL_GREETING }
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming, isOpen]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sendMessage = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isStreaming) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: question
    };

    const assistantId = `assistant-${Date.now() + 1}`;
    const historyPayload = messages
      .filter((m) => m.id !== 'greeting')
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg, { id: assistantId, role: 'assistant', content: '' }]);
    setInput('');
    setIsStreaming(true);

    try {
      const response = await fetch('/api/kairo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: question,
          history: historyPayload
        })
      });

      if (!response.ok) {
        let errText = 'Unable to reach Kairo right now.';
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson.error) errText = errJson.error;
        } catch {
          // ignore parse failure
        }
        throw new Error(errText);
      }

      if (!response.body) {
        throw new Error('Streaming is not supported by this browser response.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let receivedAnyText = false;

      const processSseBlock = (block: string) => {
        for (const rawLine of block.split(/\r?\n/)) {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === '[DONE]') continue;
          try {
            const parsed = JSON.parse(payload) as { text?: string; notice?: string; error?: string };
            if (parsed.error) {
              setErrorMsg(parsed.error);
            }
            if (parsed.text) {
              receivedAnyText = true;
            }
            if (parsed.text || parsed.notice) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        content: parsed.text ? m.content + parsed.text : m.content,
                        notice: parsed.notice ?? m.notice
                      }
                    : m
                )
              );
            }
          } catch {
            // ignore partial SSE fragment
          }
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() ?? '';

        for (const evt of events) {
          processSseBlock(evt);
        }
      }

      const trailing = buffer + decoder.decode();
      if (trailing.trim()) {
        processSseBlock(trailing);
      }

      if (!receivedAnyText) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId && !m.content
              ? {
                  ...m,
                  content: 'I ran into an empty response stream. Please ask your question again.'
                }
              : m
          )
        );
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      const fallbackText =
        err instanceof Error ? err.message : 'Something went wrong while contacting Kairo.';
      setErrorMsg(fallbackText);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId && !m.content
            ? {
                ...m,
                content:
                  'I ran into a temporary connection issue. Please try asking again in a moment.'
              }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end max-w-[calc(100vw-2rem)]">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="KAIRO Portfolio Intelligence Assistant"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[376px] overflow-hidden rounded-2xl border border-[#252321]/15 bg-[#FFFFFF] shadow-[0_20px_50px_rgba(37,35,33,0.18)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-[#252321] px-4 py-3 text-[#F4F0E8]">
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg bg-[#B85C38] flex items-center justify-center text-white">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold tracking-wide leading-none">
                    KAIRO
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#D9A477] tracking-wide">
                    Portfolio Intelligence
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsMinimized((prev) => !prev)}
                  className="rounded-md p-1.5 text-[#F4F0E8]/75 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                  aria-label={isMinimized ? 'Expand Kairo chat' : 'Minimize Kairo chat'}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    abortRef.current?.abort();
                    setIsOpen(false);
                    setIsMinimized(false);
                  }}
                  className="rounded-md p-1.5 text-[#F4F0E8]/75 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close Kairo chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div
                  ref={scrollRef}
                  className="max-h-[300px] sm:max-h-[320px] min-h-[220px] overflow-y-auto px-4 py-4 space-y-3 bg-[#F4F0E8]/55"
                >
                  {messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    const isEmptyAssistant = !isUser && !msg.content && isStreaming;

                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                            isUser
                              ? 'bg-[#B85C38] text-white rounded-br-sm'
                              : 'bg-white text-[#252321] border border-[#252321]/10 rounded-bl-sm shadow-xs'
                          }`}
                        >
                          {isEmptyAssistant ? (
                            <span
                              className="inline-flex items-center gap-1 py-1"
                              aria-label="Kairo is typing"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#B85C38] animate-pulse" />
                              <span className="h-1.5 w-1.5 rounded-full bg-[#B85C38] animate-pulse [animation-delay:160ms]" />
                              <span className="h-1.5 w-1.5 rounded-full bg-[#B85C38] animate-pulse [animation-delay:320ms]" />
                            </span>
                          ) : isUser ? (
                            msg.content
                          ) : (
                            <div className="space-y-1">
                              {renderFormattedText(msg.content)}
                              {msg.notice && (
                                <p className="mt-1.5 pt-1.5 border-t border-[#252321]/10 text-[10.5px] text-[#252321]/60 italic">
                                  {msg.notice}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}

                  {messages.length <= 1 && !isStreaming && (
                    <div className="pt-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#252321]/65 mb-2">
                        Suggested Questions
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SUGGESTED_QUESTIONS.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => void sendMessage(q)}
                            className="rounded-full border border-[#B85C38]/30 bg-white px-3 py-1.5 text-left text-[11.5px] font-medium text-[#252321] hover:border-[#B85C38] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {errorMsg && (
                  <p className="px-4 py-1.5 text-[11px] text-[#B85C38] bg-[#B85C38]/10">
                    {errorMsg}
                  </p>
                )}

                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2 border-t border-[#252321]/10 bg-white px-3 py-2.5"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    maxLength={500}
                    placeholder="Ask Kairo about Pawan..."
                    aria-label="Ask Kairo a question"
                    className="flex-1 bg-transparent px-2 py-1.5 text-[13px] text-[#252321] placeholder:text-[#252321]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isStreaming}
                    aria-label="Send message to Kairo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#B85C38] text-white disabled:opacity-40 hover:bg-[#252321] transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => {
          setIsOpen((prev) => !prev);
          setIsMinimized(false);
        }}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Kairo assistant' : 'Open Kairo portfolio assistant'}
        className={`group relative inline-flex items-center gap-2.5 rounded-full bg-[#252321] px-4 py-2.5 sm:py-3 text-[#F4F0E8] shadow-[0_12px_30px_rgba(37,35,33,0.26)] border border-[#D9A477]/40 hover:bg-[#B85C38] transition-colors cursor-pointer ${
          !isOpen ? 'kairo-float' : ''
        }`}
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#B85C38] group-hover:bg-[#252321] transition-colors">
          {isOpen ? (
            <X className="h-3.5 w-3.5 text-white" aria-hidden="true" />
          ) : (
            <MessageSquare className="h-3.5 w-3.5 text-white" aria-hidden="true" />
          )}
        </span>
        <span className="text-left leading-tight pr-1">
          <span className="block font-display text-xs font-bold tracking-wider">KAIRO</span>
          <span className="block text-[10px] text-[#D9A477] group-hover:text-white">
            Portfolio AI
          </span>
        </span>
      </motion.button>
    </div>
  );
}
