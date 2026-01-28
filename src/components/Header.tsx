import { Brain, Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-border bg-card/95 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo with accent color matching DeepKlarity style */}
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent animate-pulse-soft" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-foreground tracking-tight">
                Wiki<span className="text-primary">Quiz</span>
              </h1>
              <p className="text-xs text-muted-foreground font-medium">
                AI-Powered Learning
              </p>
            </div>
          </div>
          
          {/* Branding badge */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/80 border border-border">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span className="text-xs font-medium text-muted-foreground">
              DeepKlarity Technologies
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
