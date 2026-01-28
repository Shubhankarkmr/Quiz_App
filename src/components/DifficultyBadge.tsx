import { Difficulty } from '@/types/quiz';
import { cn } from '@/lib/utils';
import { Zap, Flame, Target } from 'lucide-react';

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  className?: string;
}

export function DifficultyBadge({ difficulty, className }: DifficultyBadgeProps) {
  const config = {
    easy: {
      styles: 'bg-success/10 text-success border-success/30',
      icon: Target,
      label: 'Easy'
    },
    medium: {
      styles: 'bg-warning/10 text-warning border-warning/30',
      icon: Zap,
      label: 'Medium'
    },
    hard: {
      styles: 'bg-destructive/10 text-destructive border-destructive/30',
      icon: Flame,
      label: 'Hard'
    },
  };

  const { styles, icon: Icon, label } = config[difficulty];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border',
        styles,
        className
      )}
    >
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}
