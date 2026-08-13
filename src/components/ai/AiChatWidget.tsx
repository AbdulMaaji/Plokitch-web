import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles, RefreshCw } from "lucide-react";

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
     const formatted = text
       .replace(/\*(.*?)\*/g, "<strong>$1</strong>")
       .replace(/_(.*?)_/g, "<em>$1</em>")
       .replace(/\n/g, "<br/>");
     return { __html: formatted };
   };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999] font-sans">
      {/* Floating Trigger Button (Closed State) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-[#150702]/10 bg-[#fff6d9]/90 text-[#150702] shadow-lg hover:scale-105 hover:shadow-[#150702]/10 transition-all duration-300 focus:outline-none"
          aria-label="Open Plokitch AI Chat"
        >
          <div className="relative">
            <img src="/favicon.svg" alt="Plokitch" className="w-7 h-7 sm:w-8 sm:h-8 transition-transform group-hover:rotate-12 duration-300" />
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#642714] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#150702] border-2 border-[#fff6d9]"></span>
            </span>
          </div>

          {/* Hover Tooltip Badge */}
          <div className="absolute right-full mr-3 hidden sm:flex items-center px-3 py-1.5 bg-[#150702]/90 backdrop-blur-md text-[#fff6d9] text-xs font-semibold rounded-xl border border-[#150702]/20 shadow-lg whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Sparkles className="w-3.5 h-3.5 text-[#fff6d9] mr-1.5" />
            Chat with Plokitch AI
          </div>
        </button>
      )}

      {/* Opened Chat Modal Window */}
      {isOpen && (
        <div className="flex flex-col w-[calc(100vw-2rem)] sm:w-[410px] h-[540px] max-h-[calc(100vh-5rem)] sm:max-h-[580px] bg-[#fff6d9]/95 backdrop-blur-xl border border-[#150702]/10 rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-[#150702] border-b border-[#150702]/10">
            <div className="flex items-center space-x-3">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#fff6d9] text-[#150702] shadow-md">
                <img src="/favicon.svg" alt="Plokitch" className="w-6 h-6" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#642714] border-2 border-[#150702] rounded-full"></span>
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <h3 className="text-base font-bold text-[#fff6d9]">Plokitch AI</h3>
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-[#fff6d9]/10 text-[#fff6d9] rounded-full border border-[#fff6d9]/20">
                    AI Concierge
                  </span>
                </div>
                <p className="text-xs text-[#fff6d9]/70">Plokitch Food Assistant • Gombe</p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={handleClearHistory}
                title="Reset Conversation"
                className="p-2 text-[#fff6d9]/80 hover:text-[#fff6d9] hover:bg-[#fff6d9]/10 rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close Chat"
                className="p-2 text-[#fff6d9]/80 hover:text-[#fff6d9] hover:bg-[#fff6d9]/10 rounded-lg transition-colors"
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
                    <img src="/favicon.svg" alt="Plokitch" className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] text-sm px-4 py-3 shadow-md ${
                    msg.sender === "user"
                      ? "bg-[#150702] text-[#fff6d9] font-medium rounded-2xl rounded-tr-xs"
                      : "bg-[#f3e9d9] border border-[#150702]/10 text-[#150702] rounded-2xl rounded-tl-xs"
                  }`}
                >
                  <div
                    className="leading-relaxed break-words"
                    dangerouslySetInnerHTML={formatMarkdownText(msg.text)}
                  />
                  <div
                    className={`text-[10px] mt-1.5 text-right ${
                      msg.sender === "user" ? "text-[#fff6d9]/70 font-semibold" : "text-[#150702]/60"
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
                <div className="w-7 h-7 rounded-full bg-[#150702]/10 border border-[#150702]/10 flex items-center justify-center shrink-0 mb-1">
                  <img src="/favicon.svg" alt="Plokitch" className="w-4 h-4" />
                </div>
                <div className="bg-[#f3e9d9] border border-[#150702]/10 text-[#150702] rounded-2xl rounded-tl-xs px-4 py-3 shadow-md flex items-center space-x-1.5">
                  <span className="w-2 h-2 bg-[#150702] rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-[#150702] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-[#150702] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          {messages.length <= 3 && !isLoading && (
            <div className="px-4 py-2 bg-[#f4ebdc] border-t border-[#150702]/10 flex items-center space-x-2 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="px-3 py-1.5 bg-[#fff6d9] hover:bg-[#150702] border border-[#150702]/10 hover:border-[#150702] text-xs text-[#150702] hover:text-[#fff6d9] rounded-full whitespace-nowrap transition-all shrink-0"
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
            className="p-3 bg-[#f4ebdc] border-t border-[#150702]/10 flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask Chef Kitch what to eat..."
              className="flex-1 bg-[#fff6d9] border border-[#150702]/10 focus:border-[#150702] text-[#150702] placeholder-[#150702]/40 text-sm rounded-xl px-4 py-2.5 focus:outline-none transition-colors"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="p-2.5 bg-[#150702] text-[#fff6d9] rounded-xl font-bold hover:brightness-110 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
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
