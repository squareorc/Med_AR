import { useState, useRef, useEffect } from "react";
import { Bot, User, Send, Info } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { askQuestion } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface Message {
  content: string;
  role: "user" | "assistant";
}

interface ChatInterfaceProps {
  medicineName: string;
  conversationId: number;
  initialMessage?: string;
}

export default function ChatInterface({ 
  medicineName,
  conversationId,
  initialMessage = "Hello! I can help answer questions about your medicine. What would you like to know?"
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    { content: initialMessage, role: "assistant" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  // Focus input field on initial render
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim() || isLoading) return;
    
    const userMessage = inputValue.trim();
    setInputValue("");
    
    // Add user message to chat
    setMessages(prev => [...prev, { content: userMessage, role: "user" }]);
    setIsLoading(true);
    
    try {
      // Send message to API
      const response = await askQuestion(medicineName, userMessage, conversationId);
      
      // Add assistant response to chat
      setMessages(prev => [...prev, { content: response.message, role: "assistant" }]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive"
      });
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-md">
      <CardHeader className="bg-primary text-primary-foreground px-4 py-3">
        <div className="flex items-center space-x-2">
          <Bot className="h-5 w-5" />
          <h2 className="text-lg font-medium">MediScan AI Assistant</h2>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 overflow-y-auto max-h-[60vh] min-h-[300px] space-y-4">
        {messages.map((message, index) => (
          <div 
            key={index} 
            className={`flex items-start ${message.role === "user" ? "justify-end" : ""} mb-4`}
          >
            {message.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-2 flex-shrink-0">
                <Bot className="h-4 w-4 text-primary" />
              </div>
            )}
            
            <div 
              className={`rounded-lg p-3 max-w-[80%] ${
                message.role === "user" 
                  ? "bg-primary/10 text-right" 
                  : "bg-muted"
              }`}
            >
              <p className="text-foreground whitespace-pre-wrap">{message.content}</p>
            </div>
            
            {message.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center ml-2 flex-shrink-0">
                <User className="h-4 w-4 text-secondary" />
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex items-start mb-4">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-2 flex-shrink-0">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <div className="bg-muted rounded-lg p-3">
              <div className="flex space-x-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-100"></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </CardContent>
      
      <CardFooter className="border-t p-4">
        <form onSubmit={handleSubmit} className="flex space-x-2 w-full">
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your question about the medicine..."
            className="flex-1 py-2 px-4 rounded-full"
            disabled={isLoading}
          />
          <Button 
            type="submit" 
            size="icon" 
            className="rounded-full"
            disabled={isLoading || !inputValue.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
        <p className="text-xs text-muted-foreground mt-2 flex items-center">
          <Info className="h-3 w-3 mr-1 inline-block" />
          For medical emergencies, please contact a healthcare professional immediately.
        </p>
      </CardFooter>
    </Card>
  );
}
