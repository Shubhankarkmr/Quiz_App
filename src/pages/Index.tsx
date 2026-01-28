import { useState } from 'react';
import { Header } from '@/components/Header';
import { UrlInput } from '@/components/UrlInput';
import { QuizDisplay } from '@/components/QuizDisplay';
import { HistoryTable } from '@/components/HistoryTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockQuizzes } from '@/data/mockQuizzes';
import { QuizData } from '@/types/quiz';
import { Sparkles, History, Loader2, Brain, BookOpen } from 'lucide-react';

const Index = () => {
  const [quizzes, setQuizzes] = useState<QuizData[]>(mockQuizzes);
  const [currentQuiz, setCurrentQuiz] = useState<QuizData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('generate');

  const handleGenerateQuiz = async (url: string) => {
    setIsLoading(true);
    
    // Simulate API call - in production, this would call your FastAPI backend
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Check if we have a mock for this URL or generate new mock data
    const existingQuiz = quizzes.find(q => q.url === url);
    
    if (existingQuiz) {
      setCurrentQuiz(existingQuiz);
    } else {
      // Create a new quiz entry with mock data
      const newQuiz: QuizData = {
        id: quizzes.length + 1,
        url,
        title: url.split('/wiki/')[1]?.replace(/_/g, ' ') || 'New Article',
        summary: 'This is a placeholder summary. In production, this would be extracted from the Wikipedia article using BeautifulSoup and processed by the LLM.',
        keyEntities: {
          people: ['Person 1', 'Person 2'],
          organizations: ['Org 1', 'Org 2'],
          locations: ['Location 1'],
        },
        sections: ['Introduction', 'History', 'Legacy'],
        quiz: [
          {
            id: 1,
            question: 'Sample question about the article topic?',
            options: ['Option A', 'Option B', 'Option C', 'Option D'],
            correctAnswer: 'Option A',
            explanation: 'This is a sample explanation from the LLM.',
            difficulty: 'easy',
          },
          {
            id: 2,
            question: 'Another sample question?',
            options: ['Choice 1', 'Choice 2', 'Choice 3', 'Choice 4'],
            correctAnswer: 'Choice 2',
            explanation: 'Another sample explanation.',
            difficulty: 'medium',
          },
        ],
        relatedTopics: ['Related Topic 1', 'Related Topic 2', 'Related Topic 3'],
        createdAt: new Date().toISOString(),
      };
      
      setQuizzes(prev => [newQuiz, ...prev]);
      setCurrentQuiz(newQuiz);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-lg mx-auto grid-cols-2 mb-10 h-14 p-1 bg-secondary/50 rounded-xl">
            <TabsTrigger 
              value="generate" 
              className="gap-2 rounded-lg text-base font-semibold data-[state=active]:bg-card data-[state=active]:shadow-md transition-all"
            >
              <Sparkles className="w-5 h-5" />
              Generate Quiz
            </TabsTrigger>
            <TabsTrigger 
              value="history" 
              className="gap-2 rounded-lg text-base font-semibold data-[state=active]:bg-card data-[state=active]:shadow-md transition-all"
            >
              <History className="w-5 h-5" />
              Quiz History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generate" className="space-y-8 animate-fade-in">
            <div className="max-w-3xl mx-auto">
              {/* Hero Section */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <Brain className="w-4 h-4" />
                  AI-Powered Quiz Generation
                </div>
                <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
                  Learn from <span className="text-primary">Wikipedia</span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Enter any Wikipedia article URL and our AI will automatically create an 
                  interactive quiz with questions, answers, and detailed explanations.
                </p>
              </div>
              
              <UrlInput onSubmit={handleGenerateQuiz} isLoading={isLoading} />
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-lg">
                    <Loader2 className="w-10 h-10 text-primary-foreground animate-spin" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-accent animate-pulse" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                  Generating Your Quiz...
                </h3>
                <p className="text-muted-foreground mt-2">
                  Scraping article content and processing with AI
                </p>
                <div className="flex gap-1 mt-4">
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            {/* Quiz Display */}
            {currentQuiz && !isLoading && (
              <QuizDisplay quizData={currentQuiz} />
            )}
          </TabsContent>

          <TabsContent value="history" className="animate-fade-in">
            {/* History Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <BookOpen className="w-4 h-4" />
                Your Learning Journey
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Quiz History
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                View all previously generated quizzes. Click "Details" to review the full quiz 
                and take it again to test your knowledge.
              </p>
            </div>
            
            <HistoryTable quizzes={quizzes} />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-10 bg-card/50">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground">
              Wiki<span className="text-primary">Quiz</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            AI-Powered Quiz Generator — Built for DeepKlarity Technologies
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
