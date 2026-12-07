"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles } from "lucide-react";
import { DesktopSpline } from "../visual/DesktopSpline";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const WELCOME_MESSAGE: Message = {
  role: "assistant",
  content:
    "I'm Cyclops. Ask me about Claude set-up, the fixed prices, or the trade bots.",
};

function CyclopsEyeSVG({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M2 16 C6 8, 26 8, 30 16 C26 24, 6 24, 2 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
      <circle cx="16" cy="16" r="5.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="16" cy="16" r="2.5" fill="currentColor" />
      <circle cx="17.5" cy="14.5" r="1" fill="white" opacity="0.6" />
      <line x1="16" y1="8" x2="16" y2="10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="10" y1="9.5" x2="11" y2="11.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="22" y1="9.5" x2="21" y2="11.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function CyclopsChat() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [robotLoaded, setRobotLoaded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Nuke the Spline watermark — by href, by text, and by polling
  useEffect(() => {
    const kill = () => {
      // By href
      document.querySelectorAll('a[href*="spline"]').forEach((el) => el.remove());
      // By any link containing the word "Spline"
      document.querySelectorAll("a").forEach((el) => {
        if (el.textContent?.toLowerCase().includes("spline")) el.remove();
      });
      // By inline style position (Spline watermark is always position:absolute bottom-right)
      document.querySelectorAll('a[style*="position"]').forEach((el) => {
        if (el.textContent?.toLowerCase().includes("spline")) el.remove();
      });
    };
    kill();
    // Poll every 100ms for 10 seconds to catch late injection
    const interval = setInterval(kill, 100);
    setTimeout(() => clearInterval(interval), 10000);
    // Also watch DOM mutations
    const observer = new MutationObserver(kill);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 350);
  }, [isOpen]);

  async function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;

    const userMessage: Message = { role: "user", content: trimmed };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsStreaming(true);
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/cyclops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages
            .filter((m) => m !== WELCOME_MESSAGE)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok || !res.body) throw new Error("Request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        setMessages((prev) => {
          const updated = [...prev];
          const last = updated[updated.length - 1];
          if (last.role === "assistant") {
            updated[updated.length - 1] = { ...last, content: last.content + chunk };
          }
          return updated;
        });
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "Something went wrong. Please try again.",
        };
        return updated;
      });
    } finally {
      setIsStreaming(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  if (pathname === "/") return null;

  return (
    <>
      {/* ── Robot Toggle Button ── */}
      <div className="fixed bottom-4 right-4 z-50 md:bottom-6 md:right-6">
        <motion.div
          className="relative cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen((p) => !p)}
        >
          {/* Gradient border ring */}
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent p-[1.5px] shadow-[0_0_32px_rgba(0,240,255,0.3),0_0_64px_rgba(112,0,255,0.15)] md:h-24 md:w-24">
            <div className="w-full h-full rounded-[14px] bg-[#06080f] overflow-hidden relative">

              {/* Spline robot — pointer-events none so button captures clicks */}
              <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
                <DesktopSpline
                  scene="https://prod.spline.design/51O2kaPJPl5FeZEr/scene.splinecode"
                  onLoad={() => setRobotLoaded(true)}
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
              {/* Brute force watermark cover */}
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#06080f] z-[99] pointer-events-none" />

              {/* Fallback eye while robot loads */}
              <AnimatePresence>
                {!robotLoaded && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-[#06080f]"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <CyclopsEyeSVG size={32} className="text-primary animate-pulse" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* X badge when open */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-black/70 backdrop-blur-sm border border-white/20 flex items-center justify-center z-10"
                  >
                    <X className="w-2.5 h-2.5 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Pulse rings (only when closed) */}
          {!isOpen && (
            <>
              <motion.div
                className="absolute inset-0 rounded-2xl border border-primary/30"
                animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-2xl border border-secondary/20"
                animate={{ scale: [1, 1.65], opacity: [0.3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.7 }}
              />
            </>
          )}
        </motion.div>
      </div>

      {/* ── Chat Panel ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="cyclops-panel"
            initial={{ opacity: 0, y: 32, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-36 right-6 z-50 w-[400px] max-w-[calc(100vw-24px)]"
            style={{ maxHeight: "560px" }}
          >
            {/* Gradient border wrapper */}
            <div className="rounded-[28px] bg-gradient-to-br from-primary/25 via-secondary/15 to-accent/10 p-[1px] shadow-[0_0_80px_rgba(0,240,255,0.12),0_0_40px_rgba(112,0,255,0.1),0_32px_64px_rgba(0,0,0,0.85)]">
              <div className="rounded-[27px] bg-[#060810]/95 backdrop-blur-2xl flex flex-col overflow-hidden relative" style={{ maxHeight: "558px" }}>

                {/* Ambient background glows */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[27px]">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-primary/8 rounded-full blur-[60px]" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/8 rounded-full blur-[60px]" />
                </div>

                {/* ── Header ── */}
                <div className="relative flex items-center gap-4 px-6 py-5 border-b border-white/[0.06]">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/3 to-transparent pointer-events-none" />

                  <div className="relative shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                      <CyclopsEyeSVG size={24} className="text-primary" />
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#060810] border-2 border-[#060810] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    </span>
                  </div>

                  <div className="relative">
                    <p className="text-base font-display font-bold text-white tracking-widest uppercase">Cyclops</p>
                    <p className="text-[11px] text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-mono tracking-[0.15em] uppercase font-bold">
                      AdvertsGPT Intelligence
                    </p>
                  </div>

                  <div className="ml-auto flex gap-1.5 relative">
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                  </div>
                </div>

                {/* ── Messages ── */}
                <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4 min-h-0 relative" style={{ maxHeight: "380px" }}>
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {msg.role === "assistant" && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_12px_rgba(0,240,255,0.2)]">
                          <CyclopsEyeSVG size={16} className="text-primary" />
                        </div>
                      )}
                      <div
                        className={`max-w-[78%] px-4 py-3 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-gradient-to-br from-primary/15 to-secondary/10 border border-primary/20 text-white rounded-2xl rounded-tr-sm"
                            : "bg-white/[0.04] border border-white/[0.08] text-gray-200 rounded-2xl rounded-tl-sm backdrop-blur-sm"
                        }`}
                      >
                        {msg.content || (
                          <span className="flex gap-1.5 items-center py-0.5">
                            <span className="w-2 h-2 rounded-full bg-primary/70 animate-bounce [animation-delay:0ms]" />
                            <span className="w-2 h-2 rounded-full bg-primary/70 animate-bounce [animation-delay:120ms]" />
                            <span className="w-2 h-2 rounded-full bg-primary/70 animate-bounce [animation-delay:240ms]" />
                          </span>
                        )}
                      </div>
                      {msg.role === "user" && (
                        <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-gray-300">U</span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* ── Input ── */}
                <div className="px-5 pb-5 pt-3 border-t border-white/[0.06] relative">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
                  <div className="bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl p-2 flex items-center gap-3 focus-within:border-primary/30 focus-within:shadow-[0_0_20px_rgba(0,240,255,0.08)] transition-all duration-300">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-white/5 flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-primary/60" />
                    </div>
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      disabled={isStreaming}
                      placeholder="Ask about AdvertsGPT..."
                      className="flex-1 bg-transparent text-sm text-white placeholder-gray-600 outline-none disabled:opacity-40 font-light"
                    />
                    <motion.button
                      onClick={sendMessage}
                      disabled={!input.trim() || isStreaming}
                      whileTap={{ scale: 0.92 }}
                      className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-black shadow-[0_0_16px_rgba(0,240,255,0.4)] hover:shadow-[0_0_24px_rgba(0,240,255,0.6)] transition-shadow disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-none shrink-0"
                      aria-label="Send"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                  <p className="text-[10px] text-white/15 text-center mt-2.5 font-mono tracking-[0.1em] uppercase">
                    Cyclops · AdvertsGPT Intelligence
                  </p>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
