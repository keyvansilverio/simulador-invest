import React, { useState } from 'react';
import { InvestmentData } from '../types';
import { Check } from 'lucide-react';

interface StepThreeProps {
  data: InvestmentData;
  updateData: (key: keyof InvestmentData, value: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export const StepThree: React.FC<StepThreeProps> = ({ data, updateData, onNext, onBack }) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string | boolean) => {
    updateData('user', { ...data.user, [field]: value });
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!data.user.name.trim()) newErrors.name = "Nome é obrigatório";
    
    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.user.email || !emailRegex.test(data.user.email)) {
      newErrors.email = "Por favor, digite um e-mail válido.";
    }

    if (!data.user.cpf) newErrors.cpf = "CPF obrigatório"; // In real app, validate algo
    if (!data.user.phone) newErrors.phone = "Celular obrigatório";
    if (!data.user.agreed) newErrors.agreed = "Você precisa aceitar a política.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <div className="animate-fade-in-up w-full max-w-xl mx-auto px-4">
       <h1 className="text-3xl md:text-4xl font-bold text-center text-xp-yellow mb-4 leading-tight">
        Já estamos analisando suas<br /> informações!
      </h1>
      <p className="text-center text-gray-400 mb-10 text-sm md:text-base">
        Para visualizar o resultado da sua simulação, precisamos que você preencha seus dados:
      </p>

      <div className="space-y-6 bg-xp-card p-8 rounded-sm border border-zinc-800 shadow-xl">
        
        {/* Name */}
        <div>
           <label className="block text-xs text-gray-400 mb-1">Nome</label>
           <input 
             type="text" 
             value={data.user.name}
             onChange={(e) => handleChange('name', e.target.value)}
             className={`w-full bg-gray-100 text-gray-900 p-3 rounded-sm focus:outline-none focus:ring-2 ${errors.name ? 'ring-2 ring-red-500' : 'focus:ring-xp-yellow'}`}
             placeholder="Seu nome completo"
           />
        </div>

        {/* Email */}
        <div>
           <label className={`block text-xs mb-1 ${errors.email ? 'text-red-500' : 'text-gray-400'}`}>E-mail de contato</label>
           <input 
             type="email" 
             value={data.user.email}
             onChange={(e) => handleChange('email', e.target.value)}
             className={`w-full bg-gray-100 text-gray-900 p-3 rounded-sm focus:outline-none focus:ring-2 ${errors.email ? 'ring-2 ring-red-800 bg-red-50' : 'focus:ring-xp-yellow'}`}
             placeholder="exemplo@email.com"
           />
           {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        {/* CPF */}
        <div>
           <label className="block text-xs text-gray-400 mb-1">CPF para personalizar sua experiência</label>
           <input 
             type="text" 
             value={data.user.cpf}
             onChange={(e) => handleChange('cpf', e.target.value)}
             className={`w-full bg-gray-100 text-gray-900 p-3 rounded-sm focus:outline-none focus:ring-2 ${errors.cpf ? 'ring-2 ring-red-500' : 'focus:ring-xp-yellow'}`}
             placeholder="000.000.000-00"
           />
        </div>

        {/* Phone */}
        <div>
           <label className="block text-xs text-gray-400 mb-1">Número do seu celular com DDD</label>
           <input 
             type="tel" 
             value={data.user.phone}
             onChange={(e) => handleChange('phone', e.target.value)}
             className={`w-full bg-gray-100 text-gray-900 p-3 rounded-sm focus:outline-none focus:ring-2 ${errors.phone ? 'ring-2 ring-red-500' : 'focus:ring-xp-yellow'}`}
             placeholder="(00) 00000-0000"
           />
        </div>

        {/* Agreement */}
        <div className="flex items-start space-x-3 pt-2">
          <div 
            className={`
              w-6 h-6 min-w-[24px] rounded-sm border flex items-center justify-center cursor-pointer transition-colors
              ${data.user.agreed ? 'bg-white border-white' : 'bg-transparent border-gray-500 hover:border-gray-300'}
              ${errors.agreed ? 'border-red-500' : ''}
            `}
            onClick={() => handleChange('agreed', !data.user.agreed)}
          >
            {data.user.agreed && <Check size={16} className="text-black" />}
          </div>
          <p className="text-xs text-gray-300 leading-tight">
            Ao aceitar, você autoriza que a Key Invest colete seus dados pessoais de acordo com a nossa <a href="#" className="text-xp-yellow underline">Política de Privacidade.</a>
          </p>
        </div>

      </div>

      <div className="flex justify-center space-x-4 mt-8">
        <button
          onClick={onBack}
          className="px-8 py-3 font-bold text-white border border-zinc-700 bg-transparent hover:border-white transition-colors rounded-sm"
        >
          Voltar
        </button>
        <button
          onClick={handleSubmit}
          className="px-8 py-3 font-bold text-gray-900 bg-gray-300 hover:bg-white transition-colors rounded-sm"
        >
          Resultado
        </button>
      </div>
    </div>
  );
};