import { ExternalLink, BookOpen } from 'lucide-react';

interface RelatedTopicsProps {
  topics: string[];
}

export function RelatedTopics({ topics }: RelatedTopicsProps) {
  return (
    <div className="bg-card rounded-2xl border border-border shadow-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-display font-bold text-lg text-foreground">Related Topics</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        Explore related Wikipedia articles:
      </p>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic, idx) => (
          <a
            key={idx}
            href={`https://en.wikipedia.org/wiki/${topic.replace(/\s+/g, '_')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-primary/10 to-primary/5 text-primary border border-primary/20 hover:border-primary/40 hover:from-primary/15 hover:to-primary/10 transition-all duration-200"
          >
            {topic}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ))}
      </div>
    </div>
  );
}
