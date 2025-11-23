import React, { useEffect, useState } from 'react';
import { InvestmentData, PROFILE_OPTIONS } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getInvestmentAdvice } from '../services/geminiService';
import { Sparkles, RefreshCcw } from 'lucide-react';

interface ResultProps {
  data: InvestmentData;
  onReset: () => void;
}

export const Result: React.FC<ResultProps> = ({ data, onReset }) => {
  const [advice, setAdvice] = useState<string>("");
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  // Generate chart data
  const generateChartData = () => {
    const profile = PROFILE_OPTIONS.find(p => p.id === data.profileId) || PROFILE_OPTIONS[0];
    const rate = profile.riskFactor; 
    const cdiRate = 1.09; // Baseline comparison (Savings/CDI approx)

    let currentAmount = data.initialAmount;
    let currentBenchmark = data.initialAmount;
    const chartData = [];

    for (let year = 0; year <= data.years; year++) {
      chartData.push({
        name: `Ano ${year}`,
        Portfolio: Math.round(currentAmount),
        Poupança: Math.round(currentBenchmark),
      });
      currentAmount = currentAmount * rate;
      currentBenchmark = currentBenchmark * cdiRate;
    }
    return chartData;
  };

  const chartData = generateChartData();
  const finalValue = chartData[chartData.length - 1].Portfolio;
  const growth = ((finalValue - data.initialAmount) / data.initialAmount) * 100;

  useEffect(() => {
    const fetchAdvice = async () => {
      setLoadingAdvice(true);
      const text = await getInvestmentAdvice(data);
      setAdvice(text);
      setLoadingAdvice(false);
    };
    fetchAdvice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  return (
    <div className="animate-fade-in-up w-full max-w-6xl mx-auto px-4 pb-20">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold text-xp-yellow mb-2">
          Resultado da Simulação
        </h1>
        <p className="text-gray-400">Projeção estimada para {data.user.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Stats & Gemini */}
        <div className="space-y-6">
          <div className="bg-xp-card border border-zinc-800 p-6 rounded-sm">
            <h3 className="text-gray-400 text-sm uppercase tracking-wide mb-2">Valor Final Estimado</h3>
            <p className="text-4xl font-bold text-white mb-2">{formatCurrency(finalValue)}</p>
            <span className="inline-block bg-green-900 text-green-300 text-xs px-2 py-1 rounded">
              +{growth.toFixed(0)}% de valorização
            </span>
          </div>

          <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 p-6 rounded-sm relative overflow-hidden">
            <div className="flex items-center space-x-2 mb-4 text-xp-yellow">
              <Sparkles size={20} />
              <h3 className="font-bold uppercase tracking-wide text-sm">Análise IA</h3>
            </div>
            
            {loadingAdvice ? (
              <div className="animate-pulse space-y-3">
                <div className="h-2 bg-zinc-600 rounded w-3/4"></div>
                <div className="h-2 bg-zinc-600 rounded w-full"></div>
                <div className="h-2 bg-zinc-600 rounded w-5/6"></div>
              </div>
            ) : (
              <p className="text-gray-300 italic text-sm leading-relaxed">
                "{advice}"
              </p>
            )}
          </div>

           <div className="bg-xp-card border border-zinc-800 p-6 rounded-sm">
            <h3 className="text-gray-400 text-sm uppercase tracking-wide mb-4">Parâmetros Utilizados</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex justify-between border-b border-zinc-800 pb-2">
                <span>Aporte Inicial</span>
                <span className="text-white">{formatCurrency(data.initialAmount)}</span>
              </li>
              <li className="flex justify-between border-b border-zinc-800 pb-2">
                <span>Tempo</span>
                <span className="text-white">{data.years} anos</span>
              </li>
              <li className="flex justify-between pt-1">
                <span>Perfil</span>
                <span className="text-white capitalize">{PROFILE_OPTIONS.find(p => p.id === data.profileId)?.label.substring(0, 20)}...</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Col: Chart */}
        <div className="lg:col-span-2 bg-xp-card border border-zinc-800 p-6 rounded-sm min-h-[400px] flex flex-col">
          <h3 className="text-white font-semibold mb-6">Evolução Patrimonial</h3>
          <div className="flex-1 w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FACC15" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FACC15" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#666" 
                  tick={{fill: '#666', fontSize: 12}} 
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#666" 
                  tick={{fill: '#666', fontSize: 12}} 
                  tickFormatter={(val) => `R$ ${val/1000}k`}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E1E1E', borderColor: '#333', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(val: number) => formatCurrency(val)}
                />
                <Area 
                  type="monotone" 
                  dataKey="Portfolio" 
                  stroke="#FACC15" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPortfolio)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="Poupança" 
                  stroke="#4b5563" 
                  strokeDasharray="5 5"
                  fill="transparent" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center items-center mt-4 space-x-6 text-sm">
             <div className="flex items-center">
                <div className="w-3 h-3 bg-xp-yellow rounded-full mr-2"></div>
                <span className="text-gray-300">Seu Investimento</span>
             </div>
             <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-600 rounded-full mr-2"></div>
                <span className="text-gray-500">Poupança (Comparativo)</span>
             </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-12">
        <button
          onClick={onReset}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
        >
          <RefreshCcw size={18} />
          <span>Simular Novamente</span>
        </button>
      </div>
    </div>
  );
};
