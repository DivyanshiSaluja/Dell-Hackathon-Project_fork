import React from 'react';

export type BadgeStatusType = 'clean' | 'duplicate' | 'bias' | 'ai' | 'pending' | 'submitted';

interface StatusBadgeProps {
  status: BadgeStatusType;
  label?: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, className = '' }) => {
  const configs: Record<BadgeStatusType, { styles: string; text: string }> = {
    clean: {
      styles: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-800/40',
      text: '✓ Verified'
    },
    duplicate: {
      styles: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-800/40',
      text: '⚑ Duplicate'
    },
    bias: {
      styles: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-800/40',
      text: '⚠ Bias Warning'
    },
    ai: {
      styles: 'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-950/20 dark:text-violet-400 dark:border-violet-800/40 animate-pulse',
      text: '✦ AI Recommended'
    },
    pending: {
      styles: 'bg-neutral-100 text-neutral-500 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:border-neutral-700',
      text: 'Pending'
    },
    submitted: {
      styles: 'bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-950/20 dark:text-teal-400 dark:border-teal-800/40',
      text: 'Submission Received'
    }
  };

  const config = configs[status];
  const displayText = label || config.text;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.styles} ${className}`}>
      {displayText}
    </span>
  );
};
