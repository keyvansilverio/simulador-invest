import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="flex items-center justify-center space-x-4 mb-12">
      {[1, 2, 3].map((step) => {
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;

        return (
          <div key={step} className="flex items-center">
            {/* Circle */}
            <div
              className={`
                flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold border transition-colors duration-300
                ${isActive || isCompleted 
                  ? 'bg-zinc-800 border-zinc-600 text-white' 
                  : 'bg-transparent border-zinc-700 text-zinc-500'}
              `}
            >
              {step}
            </div>
            
            {/* Line connector (except for last item) */}
            {step < totalSteps && (
              <div 
                className={`w-16 h-[1px] ml-4 ${step < currentStep ? 'bg-zinc-600' : 'bg-zinc-800'}`} 
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
