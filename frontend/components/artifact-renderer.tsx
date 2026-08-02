'use client';

import ReactMarkdown from 'react-markdown';
import { useState, useEffect } from 'react';
import { Maximize2, Minimize2, Code } from 'lucide-react';
import { Button } from './ui/button';

interface ArtifactRendererProps {
  content: string;
}

export function ArtifactRenderer({ content }: ArtifactRendererProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [htmlContent, setHtmlContent] = useState<string | null>(null);

  useEffect(() => {
    // Detect if content contains an HTML block
    const htmlRegex = /```html\s*([\s\S]*?)```/;
    const match = content.match(htmlRegex);
    
    if (match && match[1]) {
      setHtmlContent(match[1]);
    } else {
      setHtmlContent(null);
    }
  }, [content]);

  if (htmlContent) {
    // We have HTML, split the content to show text before/after the artifact
    const parts = content.split(/```html\s*[\s\S]*?```/);
    
    return (
      <div className="space-y-4">
        {parts[0] && <div className="prose dark:prose-invert max-w-none"><ReactMarkdown>{parts[0]}</ReactMarkdown></div>}
        
        <div className={`relative border rounded-xl overflow-hidden bg-white ${isExpanded ? 'fixed inset-4 z-50 shadow-2xl flex flex-col' : 'h-[400px]'}`}>
          <div className="bg-muted px-4 py-2 flex items-center justify-between border-b shrink-0">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Code size={16} />
              HTML Artifact
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsExpanded(!isExpanded)}
              className="h-8 hover:bg-background"
            >
              {isExpanded ? <Minimize2 size={16} className="mr-2" /> : <Maximize2 size={16} className="mr-2" />}
              {isExpanded ? 'Collapse' : 'Expand'}
            </Button>
          </div>
          <iframe 
            srcDoc={htmlContent}
            className="w-full h-full bg-white flex-1"
            sandbox="allow-scripts"
            title="Artifact Preview"
          />
        </div>
        
        {parts[1] && <div className="prose dark:prose-invert max-w-none"><ReactMarkdown>{parts[1]}</ReactMarkdown></div>}
      </div>
    );
  }

  return (
    <div className="prose dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-primary hover:prose-a:text-primary/80">
      <ReactMarkdown>
        {content}
      </ReactMarkdown>
    </div>
  );
}
