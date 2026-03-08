"use client";

import { MessageSquare, Send } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Message {
  sender: "bot" | "user";
  text: string;
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hello. I am Veda Core. How can I assist you with your digital footprint or AI Strategy?",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!inputVal.trim()) return;

    // Add user message
    const newMessages: Message[] = [
      ...messages,
      { sender: "user", text: inputVal.trim() },
    ];
    setMessages(newMessages);
    setInputVal("");

    // Simulate AI response delay
    setTimeout(() => {
      let botResponse = "I'm your AI assistant for Veda Digital. I can help answer questions about our premium web development, AI workflow automation, and social media management services.";
      
      const userLower = inputVal.toLowerCase();
      if (userLower.includes("price") || userLower.includes("cost") || userLower.includes("how much")) {
        botResponse = "Our solutions are custom-architected based on your specific requirements. We strongly recommend scheduling an AI Audit with us to properly scope the transition.";
      } else if (userLower.includes("services")) {
        botResponse = "We cover 3 core pillars: AI & Agentic Workflows, Premium Web Development (Next.js/React), and Social Media Management.";
      } else if (userLower.includes("contact") || userLower.includes("phone")) {
        botResponse = "You can reach us directly via WhatsApp or phone at +91 9226204544, or email at vedadigital07@gmail.com. Would you like to request an AI Strategy Audit?";
      }

      setMessages([
        ...newMessages,
        { sender: "bot", text: botResponse }
      ]);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none">
      {isOpen && (
        <div className="bg-[#111] border border-white/10 rounded-2xl shadow-2xl p-6 w-[350px] pointer-events-auto h-[500px] flex flex-col justify-between overflow-hidden shadow-[#0066FF]/20 animate-in fade-in slide-in-from-bottom-8 duration-300">
          <div className="flex border-b border-white/10 pb-4 items-center gap-3">
            <div className="bg-[#0066FF] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
              <MessageSquare className="text-white w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white leading-tight font-space">
                Veda Core
              </h3>
              <p className="text-xs text-white/60">Online • YourGPT</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="ml-auto text-white/50 hover:text-white transition-colors"
              aria-label="Close Chatbot"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-2 custom-scrollbar">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`text-sm rounded-xl p-3 max-w-[85%] leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#CCFF00] text-black rounded-br-sm"
                      : "bg-white/10 text-white rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-white/10 pt-4 flex gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-black/50 border border-white/20 rounded-full px-4 py-2 w-full text-sm text-white focus:outline-none focus:border-[#CCFF00] transition-colors"
            />
            <button 
              onClick={handleSend}
              className="bg-[#CCFF00] text-black rounded-full w-10 h-10 flex shrink-0 items-center justify-center hover:bg-[#b3ff00] transition-transform active:scale-95"
              aria-label="Send Message"
            >
              <Send size={16} className="ml-[-2px] tracking-tight" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto w-14 h-14 bg-[#0066FF] hover:bg-blue-600 flex items-center justify-center transition-all hover:scale-110 active:scale-95 group relative group rounded-full overflow-hidden shadow-[0_0_20px_rgba(0,102,255,0.4)] ring-2 ring-white/10"
        aria-label="Toggle Chatbot"
      >
        <MessageSquare className="text-white w-6 h-6 group-hover:scale-110 transition-transform relative z-10" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4 z-20">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#CCFF00] border-2 border-black"></span>
        </span>
      </button>
    </div>
  );
}
