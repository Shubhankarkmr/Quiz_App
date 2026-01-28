import { QuizAttempt } from '@/types/quiz';
import { Trophy, Target, RotateCcw, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface QuizResultsProps {
  attempts: QuizAttempt[];
  totalQuestions: number;
  onRetry: () => void;
}

export function QuizResults({ attempts, totalQuestions, onRetry }: QuizResultsProps) {
  const correctAnswers = attempts.filter(a => a.isCorrect).length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  const getPerformanceConfig = () => {
    if (percentage === 100) return { 
      message: "Perfect Score!", 
      emoji: "🎉", 
      color: "text-success",
      bgColor: "from-success/20 to-success/10"
    };
    if (percentage >= 80) return { 
      message: "Excellent Work!", 
      emoji: "🌟", 
      color: "text-success",
      bgColor: "from-success/20 to-success/10"
    };
    if (percentage >= 60) return { 
      message: "Good Job!", 
      emoji: "👍", 
      color: "text-primary",
      bgColor: "from-primary/20 to-primary/10"
    };
    if (percentage >= 40) return { 
      message: "Keep Learning!", 
      emoji: "📚", 
      color: "text-warning",
      bgColor: "from-warning/20 to-warning/10"
    };
    return { 
      message: "Try Again!", 
      emoji: "💪", 
      color: "text-destructive",
      bgColor: "from-destructive/20 to-destructive/10"
    };
  };

  const { message, emoji, color, bgColor } = getPerformanceConfig();

  return (
    <div className={cn(
      "rounded-2xl border border-border shadow-card p-8 text-center animate-scale-in",
      "bg-gradient-to-br bg-card",
      bgColor
    )}>
      {/* Trophy Icon */}
      <div className="relative w-24 h-24 mx-auto mb-6">
        <div className="w-24 h-24 rounded-2xl gradient-primary flex items-center justify-center shadow-lg">
          <Trophy className="w-12 h-12 text-primary-foreground" />
        </div>
        <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-accent flex items-center justify-center text-xl shadow-md">
          {emoji}
        </div>
      </div>
      
      {/* Performance Message */}
      <h2 className={cn("font-display text-3xl font-bold mb-2", color)}>
        {message}
      </h2>
      
      {/* Score Display */}
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="flex items-center gap-2 text-5xl font-bold text-foreground">
          <Target className="w-10 h-10 text-primary" />
          <span>{correctAnswers}</span>
          <span className="text-muted-foreground">/</span>
          <span className="text-muted-foreground">{totalQuestions}</span>
        </div>
      </div>
      
      <p className="text-lg text-muted-foreground mb-6">
        You scored <span className={cn("font-bold", color)}>{percentage}%</span>
      </p>

      {/* Progress Bar */}
      <div className="w-full h-4 bg-secondary rounded-full overflow-hidden mb-6 shadow-inner">
        <div 
          className="h-full gradient-success transition-all duration-1000 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-card border border-border">
          <Award className="w-6 h-6 text-success mx-auto mb-2" />
          <p className="text-2xl font-bold text-success">{correctAnswers}</p>
          <p className="text-sm text-muted-foreground">Correct</p>
        </div>
        <div className="p-4 rounded-xl bg-card border border-border">
          <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-primary">{percentage}%</p>
          <p className="text-sm text-muted-foreground">Score</p>
        </div>
      </div>

      {/* Retry Button */}
      <Button 
        onClick={onRetry} 
        variant="outline" 
        size="lg"
        className="gap-2 rounded-xl font-semibold"
      >
        <RotateCcw className="w-4 h-4" />
        Try Again
      </Button>
    </div>
  );
}
