"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Mic } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const initialMessages: Message[] = [
  { id: "1", role: "assistant", content: "Hi Student! I'm your AI Financial Wellness Coach. I noticed you've been saving a lot on transport this month. How can I help you today?" }
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.content }),
      });
      const data = await response.json();
      
      const aiMessage: Message = { id: (Date.now() + 1).toString(), role: "assistant", content: data.reply };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-background">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((message) => (
          <div key={message.id} className={`flex items-start gap-4 max-w-3xl mx-auto ${message.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center border ${message.role === "user" ? "bg-muted border-border" : "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"}`}>
              {message.role === "user" ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
            </div>
            <div className={`p-4 rounded-2xl max-w-[80%] ${message.role === "user" ? "bg-primary text-primary-foreground rounded-tr-sm" : "glass rounded-tl-sm border-border"}`}>
              <p className="text-sm leading-relaxed">{message.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-4 max-w-3xl mx-auto">
            <div className="flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center border bg-cyan-500/10 border-cyan-500/20 text-cyan-400">
              <Bot className="h-5 w-5" />
            </div>
            <div className="glass p-4 rounded-2xl rounded-tl-sm border-border flex items-center gap-1.5 h-[52px]">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-background/80 backdrop-blur border-t border-border">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto relative flex items-center gap-2">
          <button type="button" className="p-3 text-muted-foreground hover:text-cyan-400 transition-colors bg-muted/50 rounded-full shrink-0">
            <Mic className="h-5 w-5" />
          </button>
          <div className="relative flex-1">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your financial health..."
              className="w-full h-12 bg-card border border-input rounded-full px-6 pr-12 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-all placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-1.5 top-1.5 bottom-1.5 w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-cyan-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4 ml-0.5" />
            </button>
          </div>
        </form>
        <p className="text-center text-xs text-muted-foreground mt-3">
          AI can make mistakes. Consider verifying important financial decisions.
        </p>
      </div>
    </div>
  );
}
