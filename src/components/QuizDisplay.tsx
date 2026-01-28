import { useState } from 'react';
import { QuizData, QuizAttempt } from '@/types/quiz';
import { QuizCard } from './QuizCard';
import { EntityCard } from './EntityCard';
import { RelatedTopics } from './RelatedTopics';
import { QuizResults } from './QuizResults';
import { Button } from '@/components/ui/button';
import { ExternalLink, PlayCircle, Eye, FileText, List, CheckCircle2 } from 'lucide-react';

interface QuizDisplayProps {
  quizData: QuizData;
}

export function QuizDisplay({ quizData }: QuizDisplayProps) {
  const [mode, setMode] = useState<'view' | 'quiz'>('view');
  const [attempts, setAttempts] = useState<QuizAttempt[]>(() =>
    quizData.quiz.map(q => ({ questionId: q.id, selectedAnswer: null, isCorrect: null }))
  );
  const [showResults, setShowResults] = useState(false);

  const handleSelectAnswer = (questionId: number, answer: string) => {
    setAttempts(prev =>
      prev.map(a =>
        a.questionId === questionId
          ? { ...a, selectedAnswer: answer }
          : a
      )
    );
  };

  const handleSubmitQuiz = () => {
    const gradedAttempts = attempts.map(attempt => {
      const question = quizData.quiz.find(q => q.id === attempt.questionId);
      return {
        ...attempt,
        isCorrect: question?.correctAnswer === attempt.selectedAnswer,
      };
    });
    setAttempts(gradedAttempts);
    setShowResults(true);
  };

  const handleRetry = () => {
    setAttempts(quizData.quiz.map(q => ({ questionId: q.id, selectedAnswer: null, isCorrect: null })));
    setShowResults(false);
    setMode('quiz');
  };

  const answeredCount = attempts.filter(a => a.selectedAnswer !== null).length;
  const allAnswered = answeredCount === quizData.quiz.length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Card */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                Quiz Generated
              </span>
            </div>
            <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-2">
              {quizData.title}
            </h1>
            <a
              href={quizData.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 hover:underline transition-colors"
            >
              View Original Wikipedia Article
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          
          {/* Mode Toggle */}
          <div className="flex gap-2 p-1 bg-secondary/50 rounded-xl">
            <Button
              variant={mode === 'view' ? 'default' : 'ghost'}
              onClick={() => { setMode('view'); setShowResults(false); }}
              className={`gap-2 rounded-lg ${mode === 'view' ? 'shadow-sm' : ''}`}
              size="sm"
            >
              <Eye className="w-4 h-4" />
              View Answers
            </Button>
            <Button
              variant={mode === 'quiz' && !showResults ? 'default' : 'ghost'}
              onClick={() => { setMode('quiz'); setShowResults(false); }}
              className={`gap-2 rounded-lg ${mode === 'quiz' && !showResults ? 'shadow-sm' : ''}`}
              size="sm"
            >
              <PlayCircle className="w-4 h-4" />
              Take Quiz
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display font-bold text-lg text-foreground">Article Summary</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed text-base">{quizData.summary}</p>
        
        <div className="mt-5 pt-5 border-t border-border">
          <div className="flex items-center gap-2 mb-3">
            <List className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">Article Sections</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {quizData.sections.map((section, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1.5 rounded-lg text-sm bg-secondary text-secondary-foreground font-medium"
              >
                {section}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Quiz Results */}
          {showResults && (
            <QuizResults 
              attempts={attempts} 
              totalQuestions={quizData.quiz.length}
              onRetry={handleRetry}
            />
          )}

          {/* Progress Bar */}
          {mode === 'quiz' && !showResults && (
            <div className="bg-card rounded-2xl border border-border shadow-card p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-foreground">
                    Quiz Progress
                  </span>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {answeredCount} of {quizData.quiz.length} answered
                </span>
              </div>
              <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full gradient-primary transition-all duration-500 ease-out rounded-full"
                  style={{ width: `${(answeredCount / quizData.quiz.length) * 100}%` }}
                />
              </div>
              <div className="mt-2 text-right">
                <span className="text-sm font-bold text-primary">
                  {Math.round((answeredCount / quizData.quiz.length) * 100)}%
                </span>
              </div>
            </div>
          )}

          {/* Questions Section Header */}
          <div className="flex items-center gap-2 pt-2">
            <h2 className="font-display text-xl font-bold text-foreground">Questions</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
              {quizData.quiz.length} total
            </span>
          </div>

          {/* Questions */}
          <div className="space-y-4">
            {quizData.quiz.map((question, idx) => (
              <QuizCard
                key={question.id}
                question={question}
                index={idx}
                mode={mode}
                attempt={attempts.find(a => a.questionId === question.id)}
                onSelectAnswer={(answer) => handleSelectAnswer(question.id, answer)}
                showResult={showResults}
              />
            ))}
          </div>

          {/* Submit Button */}
          {mode === 'quiz' && !showResults && (
            <div className="flex justify-center pt-6">
              <Button
                onClick={handleSubmitQuiz}
                disabled={!allAnswered}
                size="lg"
                className="h-14 px-10 text-lg font-bold rounded-xl gradient-primary hover:opacity-90 transition-all duration-200 gap-3 shadow-lg"
              >
                <CheckCircle2 className="w-5 h-5" />
                Submit Quiz
                {!allAnswered && (
                  <span className="text-primary-foreground/70 font-normal">
                    ({quizData.quiz.length - answeredCount} remaining)
                  </span>
                )}
              </Button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <EntityCard entities={quizData.keyEntities} />
          <RelatedTopics topics={quizData.relatedTopics} />
        </div>
      </div>
    </div>
  );
}
