import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, Sparkles, RefreshCw, ChevronDown, Utensils } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

const QUICK_PROMPTS = [
  "🍛 Popular meals in Gombe",
  "🔥 Best Suya & Masa",
  "🛵 Delivery zones & fees",
  "👩‍🍳 Show top kitchens",
];

const AI_API_BASE_URL = import.meta.env.VITE_PLOKITCH_AI_URL || "http://localhost:8000";

export const AiChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [sessionId, setSessionId] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize or retrieve persistent session ID & messages
  useEffect(() => {
    let savedSession = localStorage.getItem("plokitch_ai_session_id");
    if (!savedSession) {
      savedSession = "web_" + Math.random().toString(36).substring(2, 10);
      localStorage.setItem("plokitch_ai_session_id", savedSession);
    }
    setSessionId(savedSession);

    const savedMessages = localStorage.getItem(`plokitch_ai_msgs_${savedSession}`);
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (e) {
        setMessages([getWelcomeMessage()]);
      }
    } else {
      setMessages([getWelcomeMessage()]);
    }
  }, []);

  // Save messages to local storage whenever they change
  useEffect(() => {
    if (sessionId && messages.length > 0) {
      localStorage.setItem(`plokitch_ai_msgs_${sessionId}`, JSON.stringify(messages));
    }
  }, [messages, sessionId]);

  // Scroll to bottom of chat
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isLoading]);

  function getWelcomeMessage(): ChatMessage {
    return {
      id: "welcome_msg",
      sender: "ai",
      text: "Hello! I'm **Chef Kitch** 🍲, your AI food concierge for **Plokitch**! \n\nWhat are you craving today in Gombe? Ask me to search meals, explore kitchen menus, check prices, or calculate delivery fees!",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
  }

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: "user_" + Date.now(),
      sender: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch(`${AI_API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          session_id: sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error(`API returned status ${response.status}`);
      }

      const data = await response.json();
      const aiReplyText = data.response || "How else can I assist with your food order today?";

      const aiMsg: ChatMessage = {
        id: "ai_" + Date.now(),
        sender: "ai",
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error("AI Chat Error:", error);
      const errorMsg: ChatMessage = {
        id: "err_" + Date.now(),
        sender: "ai",
        text: "I'm having a brief connection delay reaching Chef Kitch server. Please ensure the Plokitch AI backend is running on `" + AI_API_BASE_URL + "` or try again!",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (confirm("Reset conversation with Chef Kitch?")) {
      const welcome = getWelcomeMessage();
      setMessages([welcome]);
      if (sessionId) {
        localStorage.removeItem(`plokitch_ai_msgs_${sessionId}`);
      }
    }
  };

  const formatMarkdownText = (text: string) => {
    // Simple helper to parse bold, bullet points, and newlines
    let formatted = text
      .replace(/\*(.*?)\*/g, "<strong>$1</strong>")
      .replace(/_(.*?)_/g, "<em>$1</em>")
      .replace(/\n/g, "<br/>");
    return { __html: formatted };
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Trigger Button (Closed State) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-amber-500 text-white shadow-2xl hover:scale-105 hover:shadow-purple-500/30 transition-all duration-300 focus:outline-none"
          aria-label="Open Plokitch AI Chat"
        >
          <div className="relative">
            <Bot className="w-7 h-7 sm:w-8 sm:h-8 transition-transform group-hover:rotate-12 duration-300" />
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#150702]"></span>
            </span>
          </div>

          {/* Hover Tooltip Badge */}
          <div className="absolute right-full mr-3 hidden sm:flex items-center px-3 py-1.5 bg-[#150702]/90 backdrop-blur-md text-[#fff6d9] text-xs font-semibold rounded-xl border border-[#642714]/50 shadow-lg whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Sparkles className="w-3.5 h-3.5 text-[#ff9b04] mr-1.5" />
            Chat with Chef Kitch AI
          </div>
        </button>
      )}

      {/* Opened Chat Modal Window */}
      {isOpen && (
        <div className="flex flex-col w-[92vw] sm:w-[410px] h-[540px] max-h-[82vh] bg-[#150702]/98 backdrop-blur-xl border border-[#642714]/60 rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-[#241009] via-[#1a0a04] to-[#150702] border-b border-[#642714]/40">
            <div className="flex items-center space-x-3">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md">
                <Utensils className="w-5 h-5 text-[#150702]" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#150702] rounded-full"></span>
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <h3 className="text-base font-bold text-[#fff6d9]">Chef Kitch AI</h3>
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-[#ff9b04]/20 text-[#ff9b04] rounded-full border border-[#ff9b04]/30">
                    AI Concierge
                  </span>
                </div>
                <p className="text-xs text-amber-200/70">Plokitch Food Assistant • Gombe</p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={handleClearHistory}
                title="Reset Conversation"
                className="p-2 text-amber-200/60 hover:text-[#ff9b04] hover:bg-[#ff9b04]/10 rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close Chat"
                className="p-2 text-amber-200/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Chat Messages List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-[#642714] scrollbar-track-transparent">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} items-end space-x-2`}
              >
                {msg.sender === "ai" && (
                  <div className="w-7 h-7 rounded-full bg-orange-600/30 border border-orange-500/40 flex items-center justify-center shrink-0 mb-1">
                    <Bot className="w-4 h-4 text-[#ff9b04]" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] text-sm px-4 py-3 shadow-md ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-[#ff9b04] to-[#fecb7d] text-[#150702] font-medium rounded-2xl rounded-tr-xs"
                      : "bg-[#241009] border border-[#642714]/50 text-[#fff6d9] rounded-2xl rounded-tl-xs"
                  }`}
                >
                  <div
                    className="leading-relaxed break-words"
                    dangerouslySetInnerHTML={formatMarkdownText(msg.text)}
                  />
                  <div
                    className={`text-[10px] mt-1.5 text-right ${
                      msg.sender === "user" ? "text-[#150702]/70 font-semibold" : "text-amber-200/50"
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start items-end space-x-2">
                <div className="w-7 h-7 rounded-full bg-orange-600/30 border border-orange-500/40 flex items-center justify-center shrink-0 mb-1">
                  <Bot className="w-4 h-4 text-[#ff9b04]" />
                </div>
                <div className="bg-[#241009] border border-[#642714]/50 text-[#fff6d9] rounded-2xl rounded-tl-xs px-4 py-3 shadow-md flex items-center space-x-1.5">
                  <span className="w-2 h-2 bg-[#ff9b04] rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-[#ff9b04] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-[#ff9b04] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          {messages.length <= 3 && !isLoading && (
            <div className="px-4 py-2 bg-[#1a0a04]/60 border-t border-[#642714]/30 flex items-center space-x-2 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="px-3 py-1.5 bg-[#2a130b] hover:bg-[#ff9b04]/20 border border-[#642714]/60 hover:border-[#ff9b04]/40 text-xs text-[#fff6d9] rounded-full whitespace-nowrap transition-all shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-[#180904] border-t border-[#642714]/40 flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask Chef Kitch what to eat..."
              className="flex-1 bg-[#0d0401] border border-[#642714]/60 focus:border-[#ff9b04] text-[#fff6d9] placeholder-amber-200/40 text-sm rounded-xl px-4 py-2.5 focus:outline-none transition-colors"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="p-2.5 bg-gradient-to-r from-[#ff9b04] to-[#fecb7d] text-[#150702] rounded-xl font-bold hover:brightness-110 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AiChatWidget;
