import { Bot, Mic, Send, Sparkles, X, User, Loader2, Lightbulb, Target } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import aiService, { AIResponse } from "@/services/aiService";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  confidence?: number;
  sources?: string[];
}

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Namaste! 🙏 I'm your AI farming assistant. How can I help you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    "When should I irrigate my wheat crop?",
    "What's the best time to harvest rice?",
    "Current cotton market prices and trends",
    "How to prevent pest attacks naturally?",
    "Best fertilizers for sugarcane growth",
    "Weather forecast for farming operations"
  ];

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: message,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    try {
      // Get AI response using the enhanced service
      const aiResponse: AIResponse = await aiService.getFarmingAdvice(message);
      
      // Simulate processing time
      await aiService.simulateProcessing(1500);
      
      const aiMessage: Message = {
        id: messages.length + 2,
        text: aiResponse.response,
        sender: 'ai',
        timestamp: new Date(),
        confidence: aiResponse.confidence,
        sources: aiResponse.sources
      };
      
      setMessages(prev => [...prev, aiMessage]);
      
      // Add suggested actions if available
      if (aiResponse.suggestedActions && aiResponse.suggestedActions.length > 0) {
        setTimeout(() => {
          const actionMessage: Message = {
            id: messages.length + 3,
            text: `💡 **Recommended Actions:**\n${aiResponse.suggestedActions?.map((action, i) => `${i + 1}. ${action}`).join('\n')}`,
            sender: 'ai',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, actionMessage]);
        }, 1000);
      }
      
    } catch (error) {
      const errorMessage: Message = {
        id: messages.length + 2,
        text: "Sorry, I'm having trouble processing your request right now. Please try again in a moment.",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setMessage(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Simulate voice recognition toggle
  const toggleVoiceRecognition = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // In a real app, this would start speech recognition
      setTimeout(() => {
        setMessage("What's the weather forecast for this week?");
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 right-4 lg:bottom-8 lg:right-8 z-40 w-14 h-14 rounded-2xl bg-gradient-to-br from-forest via-growth to-sunlight text-white shadow-glow flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <Bot className="w-6 h-6" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-coral rounded-full flex items-center justify-center animate-pulse">
          <Sparkles className="w-2.5 h-2.5" />
        </div>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 lg:bottom-8 lg:right-8 z-40 w-[calc(100%-2rem)] max-w-md animate-scale-in">
          <div className="glass-card rounded-3xl overflow-hidden shadow-glass flex flex-col h-[600px]">
            {/* Header */}
            <div className="bg-gradient-to-r from-forest to-growth p-4 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center relative">
                  <Bot className="w-5 h-5 text-white" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white">CropSync AI</h3>
                  <p className="text-xs text-white/70">Your farming companion</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-growth to-forest flex items-center justify-center flex-shrink-0 relative">
                      <Bot className="w-4 h-4 text-white" />
                      {msg.confidence && msg.confidence > 0.8 && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full border border-white"></div>
                      )}
                    </div>
                  )}
                  
                  <div className={`max-w-[85%] rounded-2xl ${
                    msg.sender === 'user' 
                      ? 'bg-gradient-to-r from-forest to-growth text-white rounded-br-sm' 
                      : 'bg-secondary/50 text-foreground rounded-bl-sm'
                  } p-3`}>
                    <div className="prose prose-sm max-w-none">
                      <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className={`text-xs ${
                        msg.sender === 'user' ? 'text-white/70' : 'text-muted-foreground'
                      }`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      {msg.confidence && msg.sender === 'ai' && (
                        <div className="flex items-center gap-1">
                          <Target className="w-3 h-3 text-blue-500" />
                          <span className="text-xs text-blue-500">{Math.round(msg.confidence * 100)}%</span>
                        </div>
                      )}
                    </div>
                    {msg.sources && msg.sources.length > 0 && msg.sender === 'ai' && (
                      <div className="mt-2 pt-2 border-t border-border/30">
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Lightbulb className="w-3 h-3" />
                          Sources: {msg.sources.join(', ')}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {msg.sender === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-blue to-blue-500 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-growth to-forest flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-secondary/50 rounded-2xl rounded-tl-sm p-3 max-w-[80%]">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-growth" />
                      <span className="text-sm text-foreground">Analyzing your query...</span>
                    </div>
                    <div className="flex gap-1 mt-2">
                      <div className="w-2 h-2 bg-growth rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-sunlight rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-sky-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Suggestions - only show when no user messages */}
              {messages.length === 1 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-growth" />
                    <p className="text-xs text-muted-foreground">Quick suggestions:</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-xs px-3 py-1.5 rounded-full bg-growth/10 text-growth hover:bg-growth/20 transition-colors border border-growth/20"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border/50 flex-shrink-0">
              <div className="flex items-center gap-2">
                <button 
                  onClick={toggleVoiceRecognition}
                  className={`p-2.5 rounded-xl transition-colors ${
                    isListening 
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'bg-secondary/50 hover:bg-secondary text-muted-foreground'
                  }`}
                  title={isListening ? "Stop listening" : "Voice input"}
                >
                  <Mic className="w-5 h-5" />
                </button>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask anything about farming..."
                    className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 focus:border-growth/50 outline-none text-sm text-foreground placeholder:text-muted-foreground pr-12"
                  />
                  {isListening && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  )}
                </div>
                <button 
                  onClick={handleSendMessage}
                  disabled={!message.trim() || isTyping}
                  className="p-2.5 rounded-xl bg-gradient-to-r from-forest to-growth text-white hover:shadow-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Send message"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              
              {isListening && (
                <p className="text-xs text-center text-muted-foreground mt-2 animate-pulse">
                  🎤 Listening... Speak now
                </p>
              )}
              
              {!isListening && message.trim() && (
                <p className="text-xs text-center text-muted-foreground mt-1">
                  Press Enter or click send ⬆️
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;