

export interface InvestmentData {
  initialAmount: number;
  years: number;
  profileId: string;
  user: {
    name: string;
    email: string;
    cpf: string;
    phone: string;
    agreed: boolean;
  };
}

export enum StepStatus {
  CURRENT = 'current',
  COMPLETED = 'completed',
  UPCOMING = 'upcoming',
}

export interface AssetAllocation {
  name: string;
  value: number;
  color: string;
  [key: string]: any;
}

export interface ProfileOption {
  id: string;
  label: string;
  riskFactor: number; // For calculation simulation (1.05 = 5% return, etc)
  allocation: AssetAllocation[];
}

export const PROFILE_OPTIONS: ProfileOption[] = [
  { 
    id: 'conservative', 
    label: 'Busco primeiro segurança, não quero perder dinheiro', 
    riskFactor: 1.08,
    allocation: [
      { name: 'Renda Fixa Pós', value: 80, color: '#38BDF8' }, // Main Blue
      { name: 'Renda Fixa Pré', value: 15, color: '#0EA5E9' }, // Darker Blue
      { name: 'Multimercado', value: 5, color: '#52525b' },   // Zinc 600
    ]
  },
  { 
    id: 'moderate_low', 
    label: 'Tolero pequenas oscilações, mas nada que arrisque meu patrimônio', 
    riskFactor: 1.10,
    allocation: [
      { name: 'Renda Fixa', value: 60, color: '#0EA5E9' },
      { name: 'Multimercado', value: 25, color: '#38BDF8' },
      { name: 'Ações', value: 15, color: '#52525b' },
    ]
  },
  { 
    id: 'moderate_high', 
    label: 'Aceito algumas perdas, em busca de ganhos maiores no longo prazo', 
    riskFactor: 1.12,
    allocation: [
      { name: 'Renda Fixa', value: 40, color: '#52525b' },
      { name: 'Multimercado', value: 30, color: '#0EA5E9' },
      { name: 'Ações', value: 30, color: '#38BDF8' },
    ]
  },
  { 
    id: 'aggressive', 
    label: 'Busco a maior rentabilidade no curto prazo, assumindo altos riscos', 
    riskFactor: 1.15,
    allocation: [
      { name: 'Renda Fixa', value: 15, color: '#52525b' },
      { name: 'Multimercado', value: 25, color: '#0EA5E9' },
      { name: 'Ações', value: 60, color: '#38BDF8' },
    ]
  },
];