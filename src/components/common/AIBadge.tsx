import React from 'react';

interface AIBadgeProps {
  score: number;
  className?: string;
}

export const AIBadge: React.FC<AIBadgeProps> = ({ score, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-100 text-violet-700 border border-violet-200 dark:bg-violet-950/20 dark:text-violet-400 dark:border-violet-850 animate-pulse ${className}`}>
      <span className="text-violet-500 font-bold">✦</span>
      AI Match: {score}%
    </span>
  );
};
