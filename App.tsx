import React, { useState } from 'react';
import { InvestmentData } from './types';
import { StepIndicator } from './components/StepIndicator';
import { StepOne } from './components/StepOne';
import { StepTwo } from './components/StepTwo';
import { StepThree } from './components/StepThree';
import { Result } from './components/Result';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<InvestmentData>({
    initialAmount: 0,
    years: 5,
    profileId: '',
    user: {
      name: '',
      email: '',
      cpf: '',
      phone: '',
      agreed: false
    }
  });

  const updateData = (key: keyof InvestmentData, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);
  const resetApp = () => {
    setCurrentStep(1);
    setFormData({
      initialAmount: 0,
      years: 5,
      profileId: '',
      user: {
        name: '',
        email: '',
        cpf: '',
        phone: '',
        agreed: false
      }
    });
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-xp-yellow selection:text-black flex flex-col">
      
      {/* Header/Nav Spacer */}
      <nav className="h-16 border-b border-zinc-900 flex items-center justify-center mb-8">
        <span className="text-xl font-bold tracking-tighter uppercase">
          KEY INVEST <span className="text-xp-yellow">SIMULATOR</span>
        </span>
      </nav>

      <main className="flex-grow flex flex-col items-center justify-start pt-4 pb-12 w-full">
        
        {currentStep <= 3 && (
          <StepIndicator currentStep={currentStep} totalSteps={3} />
        )}

        {currentStep === 1 && (
          <StepOne 
            data={formData} 
            updateData={updateData} 
            onNext={nextStep} 
          />
        )}

        {currentStep === 2 && (
          <StepTwo 
            data={formData} 
            updateData={updateData} 
            onNext={nextStep}
            onBack={prevStep}
          />
        )}

        {currentStep === 3 && (
          <StepThree 
            data={formData} 
            updateData={updateData} 
            onNext={nextStep}
            onBack={prevStep}
          />
        )}

        {currentStep === 4 && (
          <Result 
            data={formData} 
            onReset={resetApp}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-700 text-xs">
        <p>&copy; 2024 Key Investimentos. All rights reserved.</p>
        <p className="mt-2">This is a concept demo.</p>
      </footer>
    </div>
  );
}

export default App;