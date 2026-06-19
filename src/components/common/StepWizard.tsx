import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  label: string;
  description?: string;
}

interface StepWizardProps {
  steps: Step[];
  currentStep: number; // 1-indexed
  roleColor?: 'violet' | 'teal' | 'amber';
}

export const StepWizard: React.FC<StepWizardProps> = ({ 
  steps, 
  currentStep,
  roleColor = 'violet' 
}) => {
  
  const colors = {
    violet: {
      bg: 'bg-violet-600',
      text: 'text-violet-600 dark:text-violet-400',
      border: 'border-violet-600',
      line: 'bg-violet-600',
      tint: 'bg-violet-50 text-violet-600 border-violet-200 dark:bg-violet-950/20 dark:text-violet-400 dark:border-violet-800'
    },
    teal: {
      bg: 'bg-teal-600',
      text: 'text-teal-600 dark:text-teal-400',
      border: 'border-teal-600',
      line: 'bg-teal-600',
      tint: 'bg-teal-50 text-teal-600 border-teal-200 dark:bg-teal-950/20 dark:text-teal-400 dark:border-teal-800'
    },
    amber: {
      bg: 'bg-amber-600',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-600',
      line: 'bg-amber-600',
      tint: 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-800'
    }
  };

  const activeStyles = colors[roleColor];

  return (
    <div className="w-full py-4">
      <div className="flex items-center">
        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isCompleted = currentStep > stepNum;
          const isActive = currentStep === stepNum;
          const isLast = idx === steps.length - 1;

          return (
            <React.Fragment key={idx}>
              {/* Step Circle */}
              <div className="flex flex-col items-center relative flex-shrink-0">
                <div 
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center border-2 text-sm font-semibold transition-all duration-300
                    ${isCompleted 
                      ? `${activeStyles.bg} border-transparent text-white` 
                      : isActive 
                        ? `${activeStyles.border} ${activeStyles.text} bg-white dark:bg-neutral-800 ring-4 ring-neutral-100 dark:ring-neutral-900`
                        : 'border-neutral-200 text-neutral-400 bg-white dark:bg-neutral-800 dark:border-neutral-700'
                    }
                  `}
                >
                  {isCompleted ? <Check className="w-5 h-5" /> : stepNum}
                </div>
                
                <span 
                  className={`
                    absolute top-12 text-center text-xs font-semibold whitespace-nowrap hidden md:block
                    ${isActive ? 'text-neutral-800 dark:text-white font-bold' : 'text-neutral-400'}
                  `}
                >
                  {step.label}
                </span>
              </div>

              {/* Connecting Bar */}
              {!isLast && (
                <div className="flex-1 mx-4 h-0.5 bg-neutral-200 dark:bg-neutral-800 relative">
                  <div 
                    className={`absolute inset-y-0 left-0 transition-all duration-500 ${activeStyles.line}`}
                    style={{ width: isCompleted ? '100%' : '0%' }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
      
      {/* Mobile Title View */}
      <div className="text-center mt-8 md:hidden">
        <span className={`text-xs font-bold uppercase tracking-wider ${activeStyles.text}`}>
          Step {currentStep} of {steps.length}
        </span>
        <h4 className="text-sm font-bold text-neutral-800 dark:text-white">
          {steps[currentStep - 1].label}
        </h4>
        {steps[currentStep - 1].description && (
          <p className="text-xs text-neutral-400">
            {steps[currentStep - 1].description}
          </p>
        )}
      </div>
    </div>
  );
};
