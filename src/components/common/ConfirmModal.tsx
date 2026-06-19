import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  roleColor?: 'violet' | 'emerald' | 'amber';
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  roleColor = 'violet'
}) => {
  if (!isOpen) return null;

  const btnColors = {
    violet: 'bg-violet-600 hover:bg-violet-700 focus:ring-violet-500',
    emerald: 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500',
    amber: 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-500'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xl overflow-hidden animate-scaleIn">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
          <div className="flex items-center gap-2 text-rose-500">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-bold text-neutral-800 dark:text-white">
              {title}
            </h3>
          </div>
          <button 
            onClick={onCancel}
            className="p-1 rounded-lg text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-600 dark:hover:text-white transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5">
          <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            {message}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/30">
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-neutral-200 dark:border-neutral-800 rounded-xl text-sm font-semibold text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all"
          >
            {cancelText}
          </button>
          
          <button
            onClick={() => {
              onConfirm();
              onCancel();
            }}
            className={`
              px-5 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2
              ${btnColors[roleColor]}
            `}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};
