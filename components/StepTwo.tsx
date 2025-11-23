import React from 'react';
import { InvestmentData, PROFILE_OPTIONS } from '../types';

interface StepTwoProps {
  data: InvestmentData;
  updateData: (key: keyof InvestmentData, value: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export const StepTwo: React.FC<StepTwoProps> = ({ data, updateData, onNext, onBack }) => {
  return (
    <div className="animate-fade-in-up w-full max-w-5xl mx-auto px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-xp-blue mb-4 leading-tight">
        Precisamos conhecer um pouco<br /> mais sobre o seu perfil
      </h1>
      <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto font-light text-sm md:text-base leading-relaxed">
        Existem diversos tipos de investimentos. Alguns são mais seguros e com um retorno um pouco menor. 
        Outros podem ser mais arriscados, mas trazem a possibilidade de ganhos maiores.
      </p>

      <h2 className="text-center text-white text-lg font-medium mb-8">
        O que você prioriza ao investir?
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
        {PROFILE_OPTIONS.map((option) => {
          const isSelected = data.profileId === option.id;
          return (
            <div
              key={option.id}
              onClick={() => updateData('profileId', option.id)}
              className={`
                relative p-6 cursor-pointer bg-xp-card min-h-[120px] flex items-center transition-all duration-300 group rounded-sm border border-transparent
                ${isSelected 
                  ? 'bg-zinc-800 border-zinc-700 shadow-[0_0_15px_rgba(56,189,248,0.1)] scale-[1.02]' 
                  : 'hover:bg-zinc-800 hover:border-zinc-700 hover:scale-[1.02] active:scale-[0.98]'
                }
              `}
            >
              {/* Left Border indicator */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${isSelected ? 'bg-xp-blue shadow-[0_0_10px_#38BDF8]' : 'bg-transparent group-hover:bg-zinc-600'}`} />
              
              <p className={`text-sm md:text-base pl-4 transition-colors duration-300 ${isSelected ? 'text-white font-medium' : 'text-gray-300 group-hover:text-white'}`}>
                {option.label}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center space-x-4">
        <button
          onClick={onBack}
          className="px-8 py-3 font-bold text-white border border-zinc-700 bg-transparent hover:border-white hover:bg-zinc-900 transition-all duration-300 rounded-sm active:scale-95"
        >
          Voltar
        </button>
        <button
          onClick={onNext}
          disabled={!data.profileId}
          className={`
            px-8 py-3 font-bold text-gray-900 transition-all duration-300 rounded-sm
            ${data.profileId 
              ? 'bg-gray-300 hover:bg-white hover:scale-105 active:scale-95 cursor-pointer shadow-lg' 
              : 'bg-gray-600 cursor-not-allowed text-gray-400'}
          `}
        >
          Próximo
        </button>
      </div>
    </div>
  );
};