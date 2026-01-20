"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import ReactMarkdown from 'react-markdown';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  // NEW: State for clickable suggestions
  const [quickReplies, setQuickReplies] = useState([]);
  const messagesEndRef = useRef(null);

  const getSessionId = useCallback(() => {
    if (typeof window === "undefined") return null;
    let sessionId = localStorage.getItem("chat_session_id");
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      localStorage.setItem("chat_session_id", sessionId);
    }
    return sessionId;
  }, []);

  // --- Updated Logic for Welcome Message & Quick Replies ---
  useEffect(() => {
    if (isOpen && !hasGreeted) {
      const welcomeMessages = [
        { role: "bot", content: "Welcome to our website!" },
        { role: "bot", content: "What brought you to our website today?" }
      ];
      
      setMessages(welcomeMessages);
      // Set the clickable options
      setQuickReplies(["I am looking for a group discount", "I'm looking for CPR/ First Aid Courses", "I'm looking for PALS/ACLS Courses", "Others"]);
      setHasGreeted(true);
    }
  }, [isOpen, hasGreeted]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, loading, isOpen]);

  // Modified sendMessage to accept an optional text parameter for quick replies
  const sendMessage = async (textToSend) => {
    const finalInput = textToSend || input;
    if (!finalInput.trim() || loading) return;

    const userMsg = { role: "user", content: finalInput };
    setMessages((prev) => [...prev, userMsg]);
    setQuickReplies([]); // Clear suggestions after any message is sent
    setInput("");
    setLoading(true);

    try {
      const sessionId = getSessionId();
      const res = await fetch(process.env.NEXT_PUBLIC_N8N_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: finalInput,
          session_id: sessionId,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "bot", content: data.reply || "No response." }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: "bot", content: "Connection error." }]);
    }
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {isOpen && (
        <div className="mb-4 w-[350px] md:w-[400px] h-[550px] bg-white rounded-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden border border-gray-100 animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="p-5 bg-white border-b border-gray-50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-lg font-bold">L</div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">LifeSaver Support</h3>
                <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Online Now</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors p-1">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"></path></svg>
            </button>
          </div>

          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-5 bg-slate-50/30 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`p-4 rounded-[22px] text-[14px] leading-relaxed max-w-[85%] shadow-sm ${
                  msg.role === "user" 
                    ? "bg-slate-900 text-white rounded-br-none" 
                    : "bg-white text-slate-700 border border-gray-100 rounded-bl-none"
                }`}>
                  {msg.role === "bot" ? (
                    <ReactMarkdown 
                      components={{
                        a: ({ node, ...props }) => (
                          <a {...props} className="text-blue-600 underline font-bold hover:text-blue-800" target="_blank" rel="noopener noreferrer" />
                        ),
                        table: ({node, ...props}) => (
                          <div className="overflow-x-auto my-3 border rounded-lg">
                            <table {...props} className="min-w-full divide-y divide-gray-200" />
                          </div>
                        ),
                        p: ({node, ...props}) => <p {...props} className="mb-2 last:mb-0" />
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {/* NEW: Quick Reply Buttons Rendering */}
            {!loading && quickReplies.length > 0 && (
              <div className="flex flex-col items-end gap-2 mt-2">
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => sendMessage(reply)}
                    className="px-4 py-2 border border-blue-400 text-blue-500 bg-white rounded-full text-[13px] font-medium hover:bg-blue-50 transition-all shadow-sm active:scale-95 animate-in fade-in slide-in-from-bottom-2"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 p-4 rounded-[22px] rounded-bl-none flex gap-1.5 shadow-sm">
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-50">
            <div className="relative flex items-center bg-gray-100 rounded-2xl px-4 py-1 border border-transparent focus-within:border-blue-500 focus-within:bg-white transition-all">
              <input 
                className="flex-1 text-sm bg-transparent p-3 outline-none text-slate-700 placeholder:text-gray-400" 
                value={input} 
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask a question..."
              />
              <button 
                onClick={() => sendMessage()} 
                disabled={!input.trim() || loading}
                className={`p-2 rounded-full transition-all ${
                  input.trim() && !loading ? "text-blue-600 scale-110" : "text-gray-300"
                }`}
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Launcher */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center"
      >
        {isOpen ? (
           <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"></path></svg>
        ) : (
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="m3 21 1.9-1.9a10 10 0 1 1 3.8 3.8z"/>
          </svg>
        )}
      </button>
    </div>
  );
}