'use client';

import { useState, useRef, useEffect } from 'react';
import { Message } from '@/lib/api';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import { ArtifactRenderer } from './artifact-renderer';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
  isLoading: boolean;
}

export function ChatInterface({ messages, onSendMessage, isLoading }: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-background relative overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-6 pb-24">
          {messages.length === 0 ? (
            <div className="h-[50vh] flex flex-col items-center justify-center text-muted-foreground">
              <Bot size={48} className="mb-4 text-primary/50" />
              <h2 className="text-xl font-semibold mb-2">Welcome to Lenny Growth Assistant</h2>
              <p className="text-center max-w-md">
                Ask me anything about product management, startups, growth, leadership, and hiring based on Lenny's podcast. 
                Type &quot;Ship30: &quot; to generate a long-form essay!
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-4 p-4 rounded-xl",
                  message.role === 'user' ? "bg-muted/30 ml-12" : "bg-card border mr-12 shadow-sm"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1",
                  message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                )}>
                  {message.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                
                <div className="flex-1 overflow-hidden prose prose-sm dark:prose-invert max-w-none">
                  {message.role === 'assistant' ? (
                    <ArtifactRenderer content={message.content} />
                  ) : (
                    <div className="whitespace-pre-wrap">{message.content}</div>
                  )}
                </div>
              </div>
            ))
          )}
          
          {isLoading && (
            <div className="flex gap-4 p-4 rounded-xl bg-card border mr-12 shadow-sm">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 bg-secondary text-secondary-foreground">
                <Bot size={16} />
              </div>
              <div className="flex items-center text-muted-foreground gap-2 h-10">
                <Loader2 size={16} className="animate-spin" />
                Thinking...
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
        <form 
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto flex gap-2 relative bg-background shadow-lg rounded-full border p-2 pl-4"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about growth, product strategy, or start with 'Ship30:'..."
            className="flex-1 border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
            disabled={isLoading}
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={!input.trim() || isLoading}
            className="rounded-full shrink-0 h-10 w-10 transition-all hover:scale-105"
          >
            <Send size={18} />
          </Button>
        </form>
      </div>
    </div>
  );
}
