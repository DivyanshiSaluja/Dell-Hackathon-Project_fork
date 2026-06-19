import React from 'react';
import type { UserRole } from '../../types';

interface AvatarCircleProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  role?: UserRole;
  className?: string;
}

export const AvatarCircle: React.FC<AvatarCircleProps> = ({ 
  name, 
  size = 'md', 
  role = 'participant',
  className = ''
}) => {
  const getInitials = (n: string) => {
    if (!n) return '?';
    const parts = n.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return n.slice(0, 2).toUpperCase();
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm font-medium',
    lg: 'w-14 h-14 text-lg font-bold'
  };

  const roleBgs = {
    organizer: 'bg-violet-100 text-violet-700 border-violet-300 dark:bg-violet-900/40 dark:text-violet-300 dark:border-violet-800',
    participant: 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-800',
    reviewer: 'bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-800'
  };

  return (
    <div 
      className={`
        inline-flex items-center justify-center rounded-full border shadow-sm select-none
        ${sizeClasses[size]} 
        ${roleBgs[role]} 
        ${className}
      `}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
};
