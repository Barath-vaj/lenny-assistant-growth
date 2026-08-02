'use client';

import { ChatSession } from '@/lib/api';
import { Button } from './ui/button';
import { PlusCircle, MessageSquare, Trash2 } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
  onDeleteSession: (id: string) => void;
}

export function Sidebar({ sessions, currentSessionId, onSelectSession, onNewSession, onDeleteSession }: SidebarProps) {
  return (
    <div className="w-64 border-r bg-muted/20 h-full flex flex-col">
      <div className="p-4 border-b">
        <Button onClick={onNewSession} className="w-full justify-start gap-2">
          <PlusCircle size={16} />
          New Chat
        </Button>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {sessions.map((session) => (
            <div
              key={session.id}
              className={cn(
                "flex items-center justify-between group p-2 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors",
                currentSessionId === session.id ? "bg-muted font-medium" : "text-muted-foreground"
              )}
              onClick={() => onSelectSession(session.id)}
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <MessageSquare size={16} className="shrink-0" />
                <span className="truncate text-sm">{session.title}</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteSession(session.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 hover:text-destructive transition-opacity"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            LA
          </div>
          Lenny Growth Assistant
        </div>
      </div>
    </div>
  );
}
