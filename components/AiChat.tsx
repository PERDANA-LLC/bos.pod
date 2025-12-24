"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send } from "lucide-react";

export default function AiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: "Hello! I'm your Bos.Pod AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user' as const, content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/routeway", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })) })
      });
      
      const data = await res.json();
      
      if (data.choices && data.choices[0]?.message) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.choices[0].message.content }]);
      } else {
         setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error." }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Network error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-primary"
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          padding: 0,
          boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
          zIndex: 50
        }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="glass" style={{
          position: "fixed",
          bottom: "7rem",
          right: "2rem",
          width: "350px",
          height: "500px",
          borderRadius: "var(--radius)",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          zIndex: 50,
          overflow: "hidden"
        }}>
          <div style={{ padding: "1rem", borderBottom: "1px solid var(--border)", background: "rgba(var(--primary), 0.1)" }}>
            <h3 style={{ fontSize: "1rem", margin: 0 }}>Bos.Pod Assistant</h3>
          </div>
          
          <div style={{ flex: 1, padding: "1rem", overflowY: "auto", display: "flex", flexDirection: "column", gap: "1rem" }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ 
                alignSelf: msg.role === 'user' ? "flex-end" : "flex-start",
                background: msg.role === 'user' ? "var(--primary)" : "var(--border)",
                color: msg.role === 'user' ? "var(--primary-foreground)" : "var(--foreground)",
                padding: "0.75rem",
                borderRadius: "1rem",
                maxWidth: "80%",
                fontSize: "0.9rem"
              }}>
                {msg.content}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} style={{ padding: "1rem", borderTop: "1px solid var(--border)", display: "flex", gap: "0.5rem" }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              style={{
                flex: 1,
                padding: "0.75rem",
                borderRadius: "var(--radius)",
                border: "1px solid var(--border)",
                background: "var(--background)",
                color: "var(--foreground)"
              }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: "0.75rem" }} disabled={loading}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
