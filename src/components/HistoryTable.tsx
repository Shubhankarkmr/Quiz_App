import { useState } from 'react';
import { QuizData } from '@/types/quiz';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { QuizDisplay } from './QuizDisplay';
import { Eye, ExternalLink, Calendar, HelpCircle, FileQuestion, Hash } from 'lucide-react';
import { format } from 'date-fns';

interface HistoryTableProps {
  quizzes: QuizData[];
}

export function HistoryTable({ quizzes }: HistoryTableProps) {
  const [selectedQuiz, setSelectedQuiz] = useState<QuizData | null>(null);

  if (quizzes.length === 0) {
    return (
      <div className="bg-card rounded-2xl border border-border shadow-card p-16 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-secondary flex items-center justify-center">
          <HelpCircle className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="font-display font-bold text-xl text-foreground mb-3">
          No Quizzes Yet
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Generate your first quiz from the "Generate Quiz" tab to see your history here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/30 hover:bg-secondary/30">
              <TableHead className="font-bold text-foreground">
                <div className="flex items-center gap-2">
                  <Hash className="w-4 h-4" />
                  ID
                </div>
              </TableHead>
              <TableHead className="font-bold text-foreground">Title</TableHead>
              <TableHead className="font-bold text-foreground">
                <div className="flex items-center gap-2">
                  <FileQuestion className="w-4 h-4" />
                  Questions
                </div>
              </TableHead>
              <TableHead className="font-bold text-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Created
                </div>
              </TableHead>
              <TableHead className="font-bold text-foreground">Source</TableHead>
              <TableHead className="font-bold text-foreground text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {quizzes.map((quiz, idx) => (
              <TableRow 
                key={quiz.id} 
                className="animate-fade-in hover:bg-secondary/20 transition-colors"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <TableCell>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">
                    {quiz.id}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="font-semibold text-foreground">
                    {quiz.title}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                    {quiz.quiz.length} questions
                  </span>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {format(new Date(quiz.createdAt), 'MMM d, yyyy')}
                </TableCell>
                <TableCell>
                  <a
                    href={quiz.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80 hover:underline text-sm font-medium transition-colors"
                  >
                    Wikipedia
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedQuiz(quiz)}
                    className="gap-2 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={selectedQuiz !== null} onOpenChange={() => setSelectedQuiz(null)}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-bold">
              Quiz Details: {selectedQuiz?.title}
            </DialogTitle>
          </DialogHeader>
          {selectedQuiz && <QuizDisplay quizData={selectedQuiz} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
