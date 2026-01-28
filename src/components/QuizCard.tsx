import { QuizQuestion, QuizAttempt } from '@/types/quiz';
import { DifficultyBadge } from './DifficultyBadge';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, Lightbulb, Circle } from 'lucide-react';

interface QuizCardProps {
  question: QuizQuestion;
  index: number;
  mode: 'view' | 'quiz';
  attempt?: QuizAttempt;
  onSelectAnswer?: (answer: string) => void;
  showResult?: boolean;
}

export function QuizCard({ 
  question, 
  index, 
  mode, 
  attempt, 
  onSelectAnswer,
  showResult = false 
}: QuizCardProps) {
  const isQuizMode = mode === 'quiz';
  const hasAnswered = attempt?.selectedAnswer !== null;
  const isCorrect = attempt?.isCorrect;

  return (
    <div 
      className={cn(
        "bg-card rounded-2xl border-2 shadow-card p-6 transition-all duration-300 animate-slide-up hover:shadow-card-hover",
        showResult && isCorrect && "border-success/40 bg-success/5",
        showResult && hasAnswered && !isCorrect && "border-destructive/40 bg-destructive/5",
        !showResult && "border-border"
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Question Header */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-start gap-4 flex-1">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md">
            {index + 1}
          </div>
          <h3 className="font-semibold text-foreground text-lg leading-relaxed pt-1.5">
            {question.question}
          </h3>
        </div>
        <DifficultyBadge difficulty={question.difficulty} />
      </div>

      {/* Options Grid */}
      <div className="grid gap-3 mb-5">
        {question.options.map((option, optIndex) => {
          const optionLetter = String.fromCharCode(65 + optIndex);
          const isSelected = attempt?.selectedAnswer === option;
          const isCorrectAnswer = option === question.correctAnswer;
          
          let optionClasses = cn(
            "flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200",
            "border-border bg-secondary/30"
          );
          
          if (showResult) {
            if (isCorrectAnswer) {
              optionClasses = cn(optionClasses, "border-success bg-success/10");
            } else if (isSelected && !isCorrectAnswer) {
              optionClasses = cn(optionClasses, "border-destructive bg-destructive/10");
            }
          } else if (isSelected) {
            optionClasses = cn(optionClasses, "border-primary bg-primary/5 ring-2 ring-primary/20");
          } else if (isQuizMode) {
            optionClasses = cn(optionClasses, "hover:border-primary/40 hover:bg-secondary/50 cursor-pointer");
          }

          return (
            <button
              key={optIndex}
              onClick={() => isQuizMode && !showResult && onSelectAnswer?.(option)}
              disabled={!isQuizMode || showResult}
              className={optionClasses}
            >
              {/* Letter Badge */}
              <span className={cn(
                "flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg text-sm font-bold transition-colors",
                showResult && isCorrectAnswer 
                  ? "bg-success text-success-foreground" 
                  : showResult && isSelected && !isCorrectAnswer 
                  ? "bg-destructive text-destructive-foreground"
                  : isSelected 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted text-muted-foreground"
              )}>
                {showResult && isCorrectAnswer ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : showResult && isSelected && !isCorrectAnswer ? (
                  <XCircle className="w-5 h-5" />
                ) : (
                  optionLetter
                )}
              </span>
              
              {/* Option Text */}
              <span className={cn(
                "flex-1 text-base",
                showResult && isCorrectAnswer && "text-success font-medium",
                showResult && isSelected && !isCorrectAnswer && "text-destructive",
                !showResult && isSelected && "text-primary font-medium"
              )}>
                {option}
              </span>
              
              {/* Selection Indicator */}
              {!showResult && (
                <Circle className={cn(
                  "w-5 h-5 flex-shrink-0 transition-colors",
                  isSelected ? "text-primary fill-primary" : "text-muted-foreground/30"
                )} />
              )}
            </button>
          );
        })}
      </div>

      {/* Answer & Explanation */}
      {(mode === 'view' || showResult) && (
        <div className="pt-5 border-t border-border">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground mb-1">
                Correct Answer: <span className="text-success">{question.correctAnswer}</span>
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {question.explanation}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
