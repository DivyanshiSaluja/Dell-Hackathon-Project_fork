import React from 'react';
import * as Icons from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: keyof typeof Icons;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
  color?: 'violet' | 'teal' | 'amber' | 'neutral';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  trend,
  trendType = 'neutral',
  color = 'neutral',
  className = ''
}) => {
  const IconComponent = Icons[icon] as React.ComponentType<any>;

  const colors = {
    violet: {
      card: 'border-violet-100 hover:border-violet-300 hover:shadow-violet-100/50 dark:border-violet-950/40 dark:hover:border-violet-850',
      icon: 'text-violet-600 bg-violet-50 dark:text-violet-400 dark:bg-violet-950/20'
    },
    teal: {
      card: 'border-teal-100 hover:border-teal-300 hover:shadow-teal-100/50 dark:border-teal-950/40 dark:hover:border-teal-850',
      icon: 'text-teal-600 bg-teal-50 dark:text-teal-400 dark:bg-teal-950/20'
    },
    amber: {
      card: 'border-amber-100 hover:border-amber-300 hover:shadow-amber-100/50 dark:border-amber-950/40 dark:hover:border-amber-850',
      icon: 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/20'
    },
    neutral: {
      card: 'border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700',
      icon: 'text-neutral-600 bg-neutral-100 dark:text-neutral-400 dark:bg-neutral-800'
    }
  };

  const trendColors = {
    up: 'text-emerald-600 dark:text-emerald-400',
    down: 'text-rose-600 dark:text-rose-400',
    neutral: 'text-neutral-400 dark:text-neutral-500'
  };

  return (
    <div className={`p-6 bg-white dark:bg-neutral-850 border rounded-2xl shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${colors[color].card} ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-neutral-400 dark:text-neutral-400">
          {label}
        </span>
        <div className={`p-2.5 rounded-xl ${colors[color].icon}`}>
          {IconComponent && <IconComponent className="w-5 h-5" />}
        </div>
      </div>
      
      <div className="flex items-end justify-between">
        <h3 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
          {value}
        </h3>
        
        {trend && (
          <span className={`text-xs font-semibold ${trendColors[trendType]}`}>
            {trend}
          </span>
        )}
      </div>
    </div>
  );
};
