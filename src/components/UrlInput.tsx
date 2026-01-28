import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Sparkles, Link as LinkIcon, Globe, ArrowRight } from 'lucide-react';

interface UrlInputProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

export function UrlInput({ onSubmit, isLoading }: UrlInputProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const validateUrl = (inputUrl: string): boolean => {
    if (!inputUrl.trim()) {
      setError('Please enter a URL');
      return false;
    }
    
    const wikipediaRegex = /^https?:\/\/([\w-]+\.)?wikipedia\.org\/wiki\/.+$/;
    if (!wikipediaRegex.test(inputUrl)) {
      setError('Please enter a valid Wikipedia URL (e.g., https://en.wikipedia.org/wiki/Alan_Turing)');
      return false;
    }
    
    setError('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateUrl(url)) {
      onSubmit(url);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-shadow duration-300 p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Globe className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-foreground">
              Enter Wikipedia URL
            </h2>
          </div>
        </div>
        
        <p className="text-muted-foreground mb-6 ml-[52px]">
          Paste any Wikipedia article URL to automatically generate an interactive quiz with questions, answers, and explanations.
        </p>
        
        {/* Input Section */}
        <div className="space-y-4">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <LinkIcon className="w-5 h-5 text-muted-foreground" />
            </div>
            <Input
              type="url"
              placeholder="https://en.wikipedia.org/wiki/Alan_Turing"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError('');
              }}
              className={`h-14 pl-12 pr-4 text-base rounded-xl border-2 transition-colors ${
                error 
                  ? 'border-destructive focus-visible:ring-destructive' 
                  : 'border-border hover:border-primary/30 focus-visible:border-primary'
              }`}
              disabled={isLoading}
            />
          </div>
          
          {error && (
            <p className="text-destructive text-sm flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-destructive" />
              {error}
            </p>
          )}
          
          <Button 
            type="submit" 
            disabled={isLoading}
            size="lg"
            className="w-full h-12 text-base font-semibold rounded-xl gradient-primary hover:opacity-90 transition-all duration-200 gap-2 group"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Quiz...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Quiz
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </Button>
        </div>
        
        {/* Quick Tips */}
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Tip:</span> Try articles about famous people, historical events, or scientific concepts for the best quiz experience.
          </p>
        </div>
      </div>
    </form>
  );
}
