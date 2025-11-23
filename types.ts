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

export interface ProfileOption {
  id: string;
  label: string;
  riskFactor: number; // For calculation simulation (1.05 = 5% return, etc)
}

export const PROFILE_OPTIONS: ProfileOption[] = [
  { id: 'conservative', label: 'Busco primeiro segurança, não quero perder dinheiro', riskFactor: 1.08 },
  { id: 'moderate_low', label: 'Tolero pequenas oscilações, mas nada que arrisque meu patrimônio', riskFactor: 1.10 },
  { id: 'moderate_high', label: 'Aceito algumas perdas, em busca de ganhos maiores no longo prazo', riskFactor: 1.12 },
  { id: 'aggressive', label: 'Busco a maior rentabilidade no curto prazo, assumindo altos riscos', riskFactor: 1.15 },
];
