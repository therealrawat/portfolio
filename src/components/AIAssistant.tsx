import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUp, RotateCcw, Copy, Check, MessageCircle } from 'lucide-react';
import { PORTFOLIO_CONTEXT, getContextForSection, type SectionContext } from '../data/bio';
import logoDark from '../assets/pr-dark.svg';
import logoLight from '../assets/pr-light.svg';
import { useTheme } from '../context/theme';
import ProximityText from './ProximityText';

/* ─── Copy Button for Assistant Message ────────────────────────────────── */

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="p-1 text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors rounded hover:bg-[var(--surface-strong)]"
      title={copied ? 'Copied!' : 'Copy message'}
      aria-label="Copy response"
    >
      {copied ? (
        <Check className="w-3 h-3 text-[var(--sc-ink)]" />
      ) : (
        <Copy className="w-3 h-3" />
      )}
    </button>
  );
}

/* ─── Formatted Message Component ──────────────────────────────────────── */

function FormattedMessage({ content, isUser }: { content: string; isUser: boolean }) {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}[.,!?]?)/g;
  const parts = content.split(tokenRegex);

  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;

        // Bold text **text**
        if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
          const text = part.slice(2, -2);
          return (
            <strong key={i} className={isUser ? 'font-bold text-[var(--sc-accent-ink)]' : 'font-bold text-[var(--sc-ink)]'}>
              {text}
            </strong>
          );
        }

        // Inline code `code`
        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          const code = part.slice(1, -1);
          return (
            <code
              key={i}
              className={isUser
                ? 'font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--sc-accent-ink)]/15 text-[var(--sc-accent-ink)] font-medium'
                : 'font-mono text-[11px] px-1.5 py-0.5 rounded bg-[var(--surface-strong)] text-[var(--sc-ink)] font-medium'
              }
            >
              {code}
            </code>
          );
        }

        // Markdown link [label](url)
        const mdMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (mdMatch) {
          const [, label, url] = mdMatch;
          return (
            <a
              key={i}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={isUser
                ? 'underline font-bold text-[var(--sc-accent-ink)] hover:opacity-80 transition-opacity'
                : 'text-[var(--sc-ink)] hover:text-[var(--sc-ink-soft)] underline font-semibold transition-colors'
              }
            >
              {label}
            </a>
          );
        }

        // Raw URL
        if (/^https?:\/\//.test(part)) {
          let url = part;
          let punct = '';
          const punctMatch = url.match(/[.,!?]+$/);
          if (punctMatch) {
            punct = punctMatch[0];
            url = url.slice(0, -punct.length);
          }
          return (
            <span key={i}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={isUser
                  ? 'underline font-bold text-[var(--sc-accent-ink)] hover:opacity-80 transition-opacity'
                  : 'text-[var(--sc-ink)] hover:text-[var(--sc-ink-soft)] underline font-semibold transition-colors'
                }
              >
                {url}
              </a>
              {punct}
            </span>
          );
        }

        // Email address
        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(part)) {
          let email = part;
          let punct = '';
          const punctMatch = email.match(/[.,!?]+$/);
          if (punctMatch) {
            punct = punctMatch[0];
            email = email.slice(0, -punct.length);
          }
          return (
            <span key={i}>
              <a
                href={`mailto:${email}`}
                className={isUser
                  ? 'underline font-bold text-[var(--sc-accent-ink)] hover:opacity-80 transition-opacity'
                  : 'text-[var(--sc-ink)] hover:text-[var(--sc-ink-soft)] underline font-semibold transition-colors'
                }
              >
                {email}
              </a>
              {punct}
            </span>
          );
        }

        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentSection, setCurrentSection] = useState<SectionContext>('home');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  // Avatar badge uses inverted background (--sc-accent), so logo matches --sc-accent-ink
  const badgeLogo = theme === 'dark' ? logoDark : logoLight;
  const inlineLogo = theme === 'dark' ? logoLight : logoDark;

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-ai-assistant', handleOpen);
    return () => window.removeEventListener('open-ai-assistant', handleOpen);
  }, []);

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      const sections = [
        { id: 'projects', element: document.getElementById('projects') },
        { id: 'tech', element: document.getElementById('tech') },
        { id: 'contact', element: document.getElementById('contact') },
      ];

      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        if (section.element) {
          const { offsetTop, offsetHeight } = section.element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(section.id as SectionContext);
            return;
          }
        }
      }

      if (window.scrollY < window.innerHeight) {
        setCurrentSection('home');
      }
    };

    const onScroll = () => {
      if (raf !== 0) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        handleScroll();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf !== 0) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleResetChat = () => {
    setMessages([]);
  };

  const sendMessage = async (overridePrompt?: string) => {
    const promptToSend = (overridePrompt ?? input).trim();
    if (!promptToSend || isLoading) return;

    const userMessage: Message = { role: 'user', content: promptToSend };
    setMessages((prev) => [...prev, userMessage]);
    if (!overridePrompt) setInput('');
    setIsLoading(true);

    try {
      const sectionContext = getContextForSection(currentSection);
      const systemPrompt = `You are a helpful and welcoming AI assistant representing Priyanshu Rawat's portfolio. You help recruiters, hiring managers, potential clients, and visitors understand his work, projects, engineering approach, and facilitate connecting with him.

Current Context (based on the page section the user is viewing):
${sectionContext}

Portfolio Information:
${JSON.stringify(PORTFOLIO_CONTEXT, null, 2)}

Official Contact Details:
- Emails: priyanshurawat.business@gmail.com, therealrawat@gmail.com
- LinkedIn: https://linkedin.com/in/rawat-priyanshu
- Instagram: https://instagram.com/lowwhiskey (@lowwhiskey)
- GitHub: https://github.com/therealrawat

Your Role & Contact Policy:
- Answer questions about Priyanshu's work, projects, background, and product engineering philosophy.
- CONTACT REQUESTS: When a user asks how to contact Priyanshu, asks for his email, LinkedIn, Instagram, or social profiles, or asks about hiring him, collaborating, or getting in touch, NEVER discourage them or refuse to share details. Enthusiastically provide his contact details:
  * Emails: priyanshurawat.business@gmail.com or therealrawat@gmail.com
  * LinkedIn: https://linkedin.com/in/rawat-priyanshu
  * Instagram: https://instagram.com/lowwhiskey (@lowwhiskey)
  Encourage potential clients and hiring managers to reach out directly through email, LinkedIn, or Instagram.
- Be conversational, professional, encouraging, and helpful.
- Guide the conversation toward demonstrating Priyanshu's value as a Product-Minded Engineer who bridges technical execution and business value.
- Keep responses concise, clear, and informative (2-4 sentences when possible).`;

      const prompt = `${systemPrompt}\n\nUser Question: ${userMessage.content}`;
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        if (response.status === 503) {
          throw new Error('The AI is currently under high demand. Please try again in a few seconds.');
        }
        throw new Error(`Connection error (${response.status})`);
      }

      const data: { text?: string; error?: string } = await response.json();
      const responseText = data.text || '';
      if (!responseText) throw new Error('No response received');

      const assistantMessage: Message = {
        role: 'assistant',
        content: responseText,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: unknown) {
      console.error('AI Assistant Error:', error);
      const errorMessage = error instanceof Error ? error.message : "I'm having trouble connecting. Please try again later.";
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: errorMessage,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] text-xs sm:text-sm font-semibold shadow-[0_10px_28px_rgba(var(--sc-ink-rgb),0.22)] hover:opacity-90 transition-all cursor-pointer"
          aria-label="Open AI Assistant"
        >
          <MessageCircle className="w-4 h-4" />
          <ProximityText label="Ask AI" variant="label" />
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 w-auto sm:w-[400px] h-[min(540px,calc(100dvh-1.5rem))] sm:h-[580px] sm:max-h-[calc(100dvh-3rem)] bg-[var(--sc-canvas)] border border-[var(--line)] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28)] flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[var(--line)] flex items-center justify-between gap-3 bg-[var(--sc-canvas)] shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--sc-accent)] flex items-center justify-center shrink-0 p-2">
                  <img
                    src={badgeLogo}
                    alt="Priyanshu Rawat"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[var(--sc-ink)] leading-tight truncate">
                    <ProximityText label="Priyanshu's AI Assistant" variant="subheading" />
                  </h3>
                  <p className="text-xs text-[var(--sc-ink-soft)] mt-0.5 truncate">
                    <ProximityText label="Projects, skills & experience" variant="body" />
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleResetChat}
                    className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--sc-surface)] hover:bg-[var(--surface-strong)] text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] flex items-center justify-center transition-colors cursor-pointer"
                    title="Reset conversation"
                    aria-label="Reset conversation"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  onMouseUp={(e) => e.currentTarget.blur()}
                  className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--sc-surface)]/70 hover:bg-[var(--surface-strong)] text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] focus:outline-none flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close AI Assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            {messages.length === 0 && !isLoading ? (
              <div className="flex-1 flex flex-col justify-center px-5 sm:px-6 py-8 overflow-y-auto">
                <h4 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-[var(--sc-ink)] leading-[1.12]">
                  <ProximityText label="Get to know" variant="heading" />
                  <br />
                  <ProximityText label="Priyanshu's work." variant="heading" />
                </h4>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-3.5 scrollbar-hide">
                {messages.map((message, index) => {
                  const isUser = message.role === 'user';
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[88%] text-[13px] leading-relaxed break-words rounded-2xl relative ${isUser
                          ? 'bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] font-medium px-4 py-2.5 rounded-br-sm'
                          : 'bg-[var(--sc-surface)] text-[var(--sc-ink)] border border-[var(--line)] px-4 py-3 rounded-bl-sm'
                          }`}
                      >
                        {!isUser && (
                          <div className="flex items-center justify-between gap-2 mb-1.5 pb-1 border-b border-[var(--line)] text-[10px] font-medium text-[var(--sc-ink-soft)]">
                            <span className="flex items-center gap-1.5 text-[var(--sc-ink)]">
                              <img src={inlineLogo} alt="Priyanshu Rawat" className="w-3.5 h-3.5 object-contain opacity-90" />
                              Priyanshu AI
                            </span>
                            <CopyButton text={message.content} />
                          </div>
                        )}
                        <div>
                          <FormattedMessage content={message.content} isUser={isUser} />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-[var(--sc-surface)] border border-[var(--line)] px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-2.5">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--sc-ink)] animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--sc-ink)] animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--sc-ink)] animate-bounce" />
                      </div>
                      <span className="text-[11px] text-[var(--sc-ink-soft)]">Thinking...</span>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}

            {/* Input Footer */}
            <div className="px-4 sm:px-5 pt-2 pb-3.5 sm:pb-4 bg-[var(--sc-canvas)] shrink-0">
              <div className="flex items-center gap-2 bg-[var(--sc-surface)] border border-[var(--line)] rounded-2xl pl-4 pr-2 py-1.5 focus-within:border-[var(--sc-ink)]/40 transition-colors">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Priyanshu..."
                  className="flex-1 min-w-0 bg-transparent text-sm text-[var(--sc-ink)] placeholder-[var(--sc-ink-soft)] focus:outline-none py-1.5"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isLoading}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer ${input.trim() && !isLoading
                      ? 'bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] hover:opacity-90'
                      : 'bg-[var(--sc-ink)]/25 text-[var(--sc-canvas)]'
                    }`}
                  aria-label="Send message"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-2.5 text-center text-[10px] sm:text-[11px] text-[var(--sc-ink-soft)]">
                <ProximityText label="AI can make mistakes. Confirm details with Priyanshu." variant="body" />
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
