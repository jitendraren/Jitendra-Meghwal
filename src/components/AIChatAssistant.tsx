import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Sparkles, Loader } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_QUESTIONS = [
  "What is the warranty period?",
  "What sliding options are available?",
  "Why choose JAMEX PEARL?",
  "Book a free site measurement",
];

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Namaste! Welcome to SUJLA uPVC Windows & Doors. I am your specialized AI Assistant.\n\nHow can I help you choose the perfect sliding windows, soundproof systems, or luxury doors today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg = textToSend.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMsg }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.text }]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I am having trouble connecting to the network. Please feel free to call our executive directly at +91 9928910840 for instant priority guidance!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Chat Trigger Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            id="ai-chat-trigger"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="flex h-14 w-14 items-center justify-center rounded-none bg-brand-blue text-white shadow-xl hover:bg-brand-blue/95 hover:shadow-brand-blue/40 transition-all duration-300 cursor-pointer border-2 border-white"
          >
            <MessageSquare className="h-6 w-6 animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-chat-window"
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="flex h-[550px] w-[380px] max-w-[calc(100vw-32px)] flex-col rounded-none bg-white shadow-2xl overflow-hidden border-2 border-slate-950"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-brand-blue p-4 text-white">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-none bg-white/10 border border-white/20">
                  <Sparkles className="h-5 w-5 text-brand-green" />
                </div>
                <div className="text-left">
                  <h3 className="font-black text-sm tracking-wide uppercase">SUJLA AI EXPERT</h3>
                  <p className="text-[10px] text-brand-green/90 font-bold tracking-widest uppercase">JAMEX PEARL Partner</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-none p-1.5 hover:bg-white/10 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-none px-4 py-2.5 text-xs font-medium leading-relaxed text-left ${
                      msg.role === "user"
                        ? "bg-brand-blue text-white border-2 border-brand-blue shadow-sm"
                        : "bg-white text-slate-800 shadow-sm border-2 border-slate-100"
                    } whitespace-pre-line`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-none bg-white px-4 py-2.5 text-slate-500 shadow-sm border-2 border-slate-100">
                    <Loader className="h-4 w-4 animate-spin text-brand-blue" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Analyzing profile specs...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions Pills */}
            <div className="border-t border-slate-200 bg-white p-3 text-left">
              <p className="text-[9px] text-slate-400 font-black uppercase mb-2 px-1 tracking-wider">Suggested Questions</p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_QUESTIONS.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(q)}
                    className="rounded-none border-2 border-slate-100 bg-slate-50 px-3 py-1 text-[10px] font-black uppercase text-slate-600 hover:border-brand-blue hover:bg-brand-blue/5 transition-all cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about soundproofing, pricing, or sizes..."
                className="flex-1 rounded-none border-2 border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-blue focus:bg-white focus:outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="flex h-10 w-10 items-center justify-center rounded-none bg-brand-blue text-white shadow hover:bg-brand-blue/95 disabled:bg-slate-100 disabled:text-slate-400 border border-brand-blue transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
