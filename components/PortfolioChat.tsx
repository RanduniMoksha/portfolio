"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowUp,
  Mic,
  X,
} from "lucide-react";
import AiOrb from "./AiOrb";

const QUICK_QUESTIONS = [
  "Tell me about Nexora",
  "What is her AI/ML stack?",
  "Is she open to internships?",
];

const ROUND =
  "flex shrink-0 items-center justify-center rounded-full border border-indigo-300/20 bg-gradient-to-br from-indigo-500/35 to-[#1a1438] text-white transition hover:brightness-125 focus-visible:outline focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-purple-300 disabled:opacity-40";

const MORPH = { type: "spring", stiffness: 360, damping: 30 } as const;

const GREETING: Message = {
  role: "assistant",
  content: "Hi! Ask me anything about Randuni's projects, skills or experience.",
};

type Message = { role: "user" | "assistant"; content: string };

// Shows **bold** text without the asterisks.
function renderBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-indigo-200">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

// Turns a reply into spaced paragraphs and bullet points.
function FormattedReply({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((raw, i) => {
        const line = raw.trim();
        if (!line) return <div key={i} className="h-2.5" />;

        const bullet = line.match(/^[-*•]\s+(.*)/);
        if (bullet) {
          return (
            <div key={i} className="mt-1 flex gap-2.5">
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
              <span>{renderBold(bullet[1])}</span>
            </div>
          );
        }

        return <p key={i}>{renderBold(line)}</p>;
      })}
    </>
  );
}

export default function PortfolioChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [isListening, setIsListening] = useState(false);
  const [notice, setNotice] = useState("");
  const [showTip, setShowTip] = useState(false);

  const tipTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const recognitionRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);

  // New replies scroll to their first line; everything else scrolls to the bottom.
  useEffect(() => {
    const box = scrollRef.current;
    if (!isOpen || !box) return;

    const last = messages[messages.length - 1];
    const isReply = !isLoading && messages.length > 1 && last.role === "assistant";
    const top =
      isReply && lastMessageRef.current
        ? lastMessageRef.current.offsetTop - 16
        : box.scrollHeight;

    box.scrollTo({ top, behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    tipTimer.current = setTimeout(() => setShowTip(true), 3000);
    return () => {
      clearTimeout(tipTimer.current);
      recognitionRef.current?.abort();
    };
  }, []);

  const dismissTip = () => {
    clearTimeout(tipTimer.current);
    setShowTip(false);
  };

  const closeChat = () => {
    recognitionRef.current?.abort();
    setIsOpen(false);
  };

  const openChat = () => {
    dismissTip();
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !e.defaultPrevented && closeChat();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const addReply = (content: string) =>
    setMessages((prev) => [...prev, { role: "assistant", content }]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    recognitionRef.current?.abort();
    const updatedMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(updatedMessages);
    setInput("");
    setNotice("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      const data = await res.json();
      addReply(data.reply || "I couldn't answer that. Please try asking again.");
    } catch {
      addReply("Couldn't connect. Check your internet and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Voice input uses the browser's built-in speech recognition.
  const toggleMic = () => {
    if (isListening) return recognitionRef.current?.stop();

    const w = window as any;
    const Recognition = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Recognition) {
      setNotice("Voice input isn't supported here. Please type instead.");
      return;
    }

    const recognition = new Recognition();
    recognition.lang = "en-US";
    recognition.onresult = (e: any) => sendMessage(e.results[0][0].transcript);
    recognition.onerror = (e: any) => {
      if (e.error !== "aborted") setNotice("I couldn't hear you. Check mic access and try again.");
    };
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    setNotice("");
    setIsListening(true);
    recognition.start();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999] flex flex-col items-end">
        <AnimatePresence mode="popLayout" initial={false}>
          {isOpen ? (
            <motion.div
              key="window"
              role="dialog"
              aria-label="Chat with Randuni's AI assistant"
              exit={{ scale: 0.9, opacity: 0, y: 16 }}
              transition={MORPH}
              style={{ borderRadius: 24, boxShadow: "0 24px 70px -10px rgba(79,70,229,0.55)", transformOrigin: "bottom right" }}
              className="flex h-[min(600px,calc(100dvh-3rem))] [color-scheme:dark] w-[calc(100vw-2rem)] sm:w-[390px] flex-col overflow-hidden border border-indigo-300/20 bg-[radial-gradient(ellipse_at_50%_30%,#2a1a6b_0%,#171138_45%,#0b0918_80%)]"
            >
              {/* Content fades in after the shape has mostly grown */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="flex min-h-0 flex-1 flex-col"
              >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4">
                <motion.div layoutId="ai-orb-shared" layoutDependency={isOpen} transition={MORPH}>
                  <AiOrb size={36} isThinking={isLoading || isListening} />
                </motion.div>
                <h4 className="mr-auto pl-3 text-base font-medium text-white">Ask My AI Assistant</h4>
                <button type="button" onClick={closeChat} aria-label="Close chat" className={`${ROUND} h-10 w-10 outline-none focus:outline-none focus:ring-0`}>
                  <X size={18} />
                </button>
              </div>

                <div
                  ref={scrollRef}
                  aria-live="polite"
                  className="relative min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-sm [scrollbar-width:thin] [scrollbar-color:rgba(129,140,248,0.35)_transparent]"
                >
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      ref={i === messages.length - 1 ? lastMessageRef : null}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`break-words rounded-3xl px-4 py-3 leading-6 ${
                          msg.role === "user"
                            ? "max-w-[85%] rounded-br-md bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                            : "max-w-[95%] rounded-bl-md border border-indigo-300/15 bg-white/[0.07] text-gray-200"
                        }`}
                      >
                        {msg.role === "assistant" ? <FormattedReply text={msg.content} /> : msg.content}
                      </div>
                    </motion.div>
                  ))}
                  {isLoading && (
                    <div role="status" className="flex flex-col items-center gap-3 py-3">
                      <AiOrb size={52} isThinking />
                      <p className="animate-pulse text-xs text-indigo-200">Thinking...</p>
                    </div>
                  )}
                  {messages.length === 1 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {QUICK_QUESTIONS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => sendMessage(q)}
                          className="rounded-full border border-indigo-300/30 px-3 py-1.5 text-xs text-indigo-100 hover:bg-indigo-500/25"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

              {notice && (
                <p role="alert" className="px-5 pb-2 text-center text-xs text-amber-200">
                  {notice}
                </p>
              )}

              {/* Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(input);
                  }}
                  className="flex items-center gap-2 p-3"
                >
                  <input
                    type="text"
                    autoFocus
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={isListening ? "Listening..." : "Type your question"}
                    aria-label="Your question"
                    className="min-w-0 flex-1 rounded-full border border-indigo-300/20 bg-white/[0.07] px-4 py-3 text-base sm:text-sm text-white placeholder-gray-400 outline-none focus:outline-none focus:ring-0"
                  />
                  <button type="button" onClick={toggleMic} disabled={isLoading} aria-label={isListening ? "Stop listening" : "Ask by voice"} className={`${ROUND} h-11 w-11 outline-none focus:outline-none focus:ring-0 ${isListening ? "animate-pulse" : ""}`}>
                    <Mic size={18} />
                  </button>
                  <button type="submit" disabled={isLoading || !input.trim()} aria-label="Send message" className={`${ROUND} h-11 w-11 outline-none focus:outline-none focus:ring-0`}>
                    <ArrowUp size={18} />
                  </button>
                </form>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div key="launcher" exit={{ opacity: 0 }} className="flex flex-col items-end">
              {/* Greeting bubble */}
        <AnimatePresence>
          {showTip && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              style={{ transformOrigin: "bottom right" }}
              className="mb-3 flex items-center gap-1 rounded-2xl rounded-br-md border border-indigo-400/30 bg-[#171138] py-1.5 pl-4 pr-1.5 shadow-xl shadow-black/40"
            >
              <button type="button" onClick={openChat} className="py-1 text-sm text-gray-100">
                Curious about my work? Ask my AI assistant!
              </button>
              <button
                type="button"
                onClick={dismissTip}
                aria-label="Dismiss greeting"
                className="flex h-7 w-7 items-center justify-center rounded-full text-xs text-gray-400 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

              <div className="relative">
                <motion.span
                  animate={{ scale: [1, 1.25, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0 rounded-full bg-purple-500/50 blur-sm"
                />
                <motion.button
                  type="button"
                  onClick={openChat}
                  aria-expanded={false}
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                  whileTap={{ scale: 0.92 }}
                  transition={MORPH}
                  className="relative flex h-12 shrink-0 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/40 outline-none focus:outline-none focus:ring-0 focus-visible:outline focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
                >
                  {/* Shine sweep on hover */}
                  <motion.span
                    aria-hidden="true"
                    variants={{ rest: { x: "-150%" }, hover: { x: "250%" } }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    style={{ skewX: -15 }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                  <motion.div layoutId="ai-orb-shared" layoutDependency={isOpen} transition={MORPH} className="flex h-6 w-6 shrink-0 items-center justify-center">
                    <AiOrb size={24} />
                  </motion.div>
                  <span>Ask AI</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}