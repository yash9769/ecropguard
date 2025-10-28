import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/components/language-provider";
import { MessageCircle, Send, X, Loader2, Minimize2, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp?: Date;
}

export function Chatbot() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [sessionId] = useState(() => `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: language === "hi" 
        ? "नमस्ते! मैं आपका AI कृषि सहायक हूं। फसल रोगों, उपचारों या खेती के तरीकों के बारे में कुछ भी पूछें।"
        : language === "mr"
        ? "नमस्कार! मी तुमचा AI शेती सहाय्यक आहे. पीक रोग, उपचार किंवा शेती पद्धतींबद्दल काहीही विचारा."
        : "Hello! I'm your AI farming assistant. Ask me anything about crop diseases, treatments, or farming practices. 🌱",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { 
      role: "user", 
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          sessionId,
          language,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();
      const assistantMessage: Message = {
        role: "assistant",
        content: data.response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error chatting:", error);
      const errorMessage: Message = {
        role: "assistant",
        content: language === "hi"
          ? "क्षमा करें, मैं आपके अनुरोध को संसाधित नहीं कर सका। कृपया पुन: प्रयास करें।"
          : language === "mr"
          ? "माफ करा, मी तुमची विनंती पूर्ण करू शकलो नाही. कृपया पुन्हा प्रयत्न करा."
          : "I'm sorry, I couldn't process your request. Please try again. 🤔",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickReplies = language === "hi" 
    ? [
        "फसल रोग कैसे पहचानें?",
        "जैविक उपचार क्या हैं?",
        "मिट्टी की गुणवत्ता कैसे सुधारें?",
        "आधुनिक खेती के तरीके"
      ]
    : language === "mr"
    ? [
        "पीक रोग कसे ओळखावे?",
        "जैविक उपचार काय आहेत?",
        "मातीची गुणवत्ता कशी सुधारावी?",
        "आधुनिक शेती पद्धती"
      ]
    : [
        "How to identify crop diseases?",
        "What are organic treatments?",
        "How to improve soil quality?",
        "Modern farming techniques"
      ];

  const handleQuickReply = (reply: string) => {
    setInput(reply);
    setTimeout(() => handleSend(), 100);
  };

  if (!isOpen) {
    return (
      <Button
        size="icon"
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-strong z-40 bg-gradient-primary hover:shadow-xl transition-all duration-300 group"
        onClick={() => setIsOpen(!isOpen)}
        data-testid="button-chatbot-toggle"
      >
        <div className="relative">
          <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
        </div>
      </Button>
    );
  }

  return (
    <>
      {/* Chat Window */}
      <Card className={`fixed bottom-6 right-6 shadow-strong border-animated z-40 flex flex-col transition-all duration-300 ${
        isMinimized ? 'h-20 w-80' : 'h-[600px] w-96'
      }`}>
        
        {/* Header */}
        <div className="p-4 border-b bg-gradient-primary text-primary-foreground rounded-t-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{t("chatbot.title")}</h3>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Online</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMinimized(!isMinimized)}
                className="w-8 h-8 hover:bg-white/20 text-white"
              >
                <Minimize2 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`flex gap-2 max-w-[85%] ${
                      message.role === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === "user" 
                        ? "bg-primary/20" 
                        : "bg-gradient-primary text-primary-foreground"
                    }`}>
                      {message.role === "user" ? (
                        <User className="w-4 h-4 text-primary" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>
                    
                    {/* Message bubble */}
                    <div
                      className={`px-4 py-3 rounded-2xl relative group ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-md"
                          : "bg-muted text-foreground rounded-bl-md"
                      }`}
                      data-testid={`message-${message.role}-${index}`}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      {message.timestamp && (
                        <div className={`text-xs mt-2 opacity-60 ${
                          message.role === "user" ? 'text-primary-foreground/70' : 'text-muted-foreground'
                        }`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md">
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">Thinking...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies (only show for initial greeting) */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <div className="text-xs text-muted-foreground mb-2">Quick questions:</div>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary px-3 py-1 rounded-full transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder={t("chatbot.placeholder")}
                  className="h-12 text-base border-2 focus:border-primary transition-colors"
                  data-testid="input-chatbot"
                />
                <Button
                  size="icon"
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="h-12 w-12 flex-shrink-0 bg-gradient-primary hover:shadow-lg transition-all"
                  data-testid="button-send-message"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </>
  );
}
