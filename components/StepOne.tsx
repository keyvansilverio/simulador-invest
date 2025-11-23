import React from 'react';
import { InvestmentData } from '../types';
import { Minus, Plus } from 'lucide-react';

interface StepOneProps {
  data: InvestmentData;
  updateData: (key: keyof InvestmentData, value: any) => void;
  onNext: () => void;
}

export const StepOne: React.FC<StepOneProps> = ({ data, updateData, onNext }) => {
  
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Strip non-numeric and convert to number
    const val = parseFloat(e.target.value.replace(/[^0-9]/g, '')) / 100;
    updateData('initialAmount', isNaN(val) ? 0 : val);
  };

  const adjustYears = (delta: number) => {
    const newVal = Math.max(1, Math.min(50, data.years + delta));
    updateData('years', newVal);
  };

  const isValid = data.initialAmount >= 100;

  return (
    <div className="animate-fade-in-up w-full max-w-4xl mx-auto px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-xp-yellow mb-4 leading-tight">
        Por quanto tempo e qual o valor<br /> que você quer investir?
      </h1>
      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto font-light text-sm md:text-base">
        Pense nos seus objetivos. Uma viagem, aposentadoria, comprar um imóvel. 
        Em quanto tempo você gostaria de realizar esse sonho? E com quanto você gostaria de começar?
      </p>

      {/* Amount Input */}
      <div className="mb-12">
        <label className="block text-center text-white font-semibold mb-4 text-lg">
          Qual valor você gostaria de investir?
        </label>
        <div className="max-w-xl mx-auto relative group">
          <input
            type="text"
            value={data.initialAmount === 0 ? '' : formatCurrency(data.initialAmount)}
            onChange={handleAmountChange}
            placeholder="R$ 0,00"
            className="w-full bg-gray-200 text-gray-900 px-6 py-4 text-lg rounded-sm focus:outline-none focus:ring-2 focus:ring-xp-yellow transition-all text-left"
          />
          <div className="text-xs text-gray-500 mt-2 ml-1 h-4">
            {data.initialAmount > 0 && data.initialAmount < 100 ? (
              <span className="text-red-500">O valor mínimo é de R$ 100,00</span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Years Input */}
      <div className="mb-12">
        <label className="block text-center text-white font-semibold mb-4 text-lg">
          Por quantos anos você pretende deixar esse dinheiro investido?
        </label>
        
        <div className="max-w-xl mx-auto bg-xp-card p-2 rounded-sm flex items-center justify-between mb-6 border border-zinc-800">
          <button 
            onClick={() => adjustYears(-1)}
            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <Minus size={20} />
          </button>
          
          <span className="text-gray-400 font-medium">
            {data.years} {data.years === 1 ? 'ano' : 'anos'}
          </span>

          <button 
            onClick={() => adjustYears(1)}
            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Quick Select Buttons */}
        <div className="max-w-xl mx-auto grid grid-cols-5 gap-2">
          {[1, 3, 5, 10, 15].map((y) => (
            <button
              key={y}
              onClick={() => updateData('years', y)}
              className={`
                py-2 text-xs md:text-sm font-bold border transition-all duration-200
                ${data.years === y 
                  ? 'bg-transparent text-white border-white' 
                  : 'bg-transparent text-white border-zinc-600 hover:border-gray-400'}
              `}
            >
              {y} {y === 1 ? 'ano' : 'anos'}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center mt-12">
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`
            px-12 py-3 font-bold text-gray-900 transition-colors duration-300 rounded-sm
            ${isValid ? 'bg-gray-300 hover:bg-white cursor-pointer' : 'bg-gray-600 cursor-not-allowed text-gray-400'}
          `}
        >
          Próximo
        </button>
      </div>
    </div>
  );
};
