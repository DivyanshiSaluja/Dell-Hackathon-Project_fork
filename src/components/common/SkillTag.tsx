import React from 'react';

interface SkillTagProps {
  label: string;
  roleColor?: 'violet' | 'teal' | 'amber';
  onDelete?: () => void;
  className?: string;
}

export const SkillTag: React.FC<SkillTagProps> = ({ 
  label, 
  roleColor = 'violet',
  onDelete,
  className = '' 
}) => {
  const styles = {
    violet: 'bg-violet-50 text-violet-700 border-violet-100 hover:bg-violet-100 dark:bg-violet-950/20 dark:text-violet-300 dark:border-violet-900',
    teal: 'bg-teal-50 text-teal-700 border-teal-100 hover:bg-teal-100 dark:bg-teal-950/20 dark:text-teal-300 dark:border-teal-900',
    amber: 'bg-amber-50 text-amber-700 border-amber-100 hover:bg-amber-100 dark:bg-amber-950/20 dark:text-amber-300 dark:border-amber-900'
  };

  return (
    <span 
      className={`
        inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full border transition-all select-none
        ${styles[roleColor]} 
        ${className}
      `}
    >
      {label}
      {onDelete && (
        <button 
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="ml-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"
        >
          &times;
        </button>
      )}
    </span>
  );
};
