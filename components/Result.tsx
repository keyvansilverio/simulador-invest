
import React, { useEffect, useState } from 'react';
import { InvestmentData, PROFILE_OPTIONS } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { getInvestmentAdvice } from '../services/geminiService';
import { Sparkles, RefreshCcw, PieChart as PieChartIcon, TrendingUp, ArrowRight } from 'lucide-react';

interface ResultProps {
  data: InvestmentData;
  onReset: () => void;
}

export const Result: React.FC<ResultProps> = ({ data, onReset }) => {
  const [advice, setAdvice] = useState<string>("");
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  // Get current profile and allocation
  const profile = PROFILE_OPTIONS.find(p => p.id === data.profileId) || PROFILE_OPTIONS[0];

  // Generate chart data
  const generateChartData = () => {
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

  // Compound vs Simple Interest Calculation
  // Rate percentage (e.g., 1.08 -> 0.08)
  const annualRate = profile.riskFactor - 1;
  // Simple Interest Formula: Principal * (1 + (rate * time))
  const simpleInterestValue = data.initialAmount * (1 + (annualRate * data.years));
  const compoundDifference = finalValue - simpleInterestValue;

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
        <h1 className="text-3xl md:text-5xl font-bold text-xp-blue mb-2">
          Resultado da Simulação
        </h1>
        <p className="text-gray-400">Projeção estimada para {data.user.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        
        {/* Left Col: Stats & Gemini */}
        <div className="space-y-6">
          <div className="bg-xp-card border border-zinc-800 p-6 rounded-sm shadow-lg">
            <h3 className="text-gray-400 text-sm uppercase tracking-wide mb-2">Valor Final Estimado</h3>
            <p className="text-4xl font-bold text-white mb-2">{formatCurrency(finalValue)}</p>
            <span className="inline-block bg-green-900/50 border border-green-800 text-green-300 text-xs px-2 py-1 rounded">
              +{growth.toFixed(0)}% de valorização
            </span>
          </div>

          {/* New Compound Interest Comparison Card */}
          <div className="bg-xp-card border border-zinc-800 p-6 rounded-sm shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingUp size={48} className="text-xp-blue" />
            </div>
            
            <h3 className="text-gray-200 font-semibold mb-4 text-sm uppercase tracking-wide flex items-center">
              O Poder dos Juros Compostos
            </h3>

            <div className="space-y-4">
              {/* Comparison Row */}
              <div className="flex justify-between items-end border-b border-zinc-800 pb-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Sem Juros Compostos</p>
                  <p className="text-lg text-gray-400 font-medium decoration-zinc-600">
                    {formatCurrency(simpleInterestValue)}
                  </p>
                </div>
                <div className="mb-2">
                   <ArrowRight size={16} className="text-zinc-600" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-xp-blue mb-1 font-bold">Com Juros Compostos</p>
                  <p className="text-xl text-white font-bold">
                    {formatCurrency(finalValue)}
                  </p>
                </div>
              </div>

              {/* Difference Highlight */}
              <div className="pt-2">
                 <p className="text-xs text-gray-400 leading-relaxed">
                   Graças ao efeito dos juros sobre juros, você ganha um adicional de:
                 </p>
                 <p className="text-green-400 font-bold text-lg mt-1">
                   +{formatCurrency(compoundDifference)}
                 </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 p-6 rounded-sm relative overflow-hidden shadow-lg">
            <div className="flex items-center space-x-2 mb-4 text-xp-blue">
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

           <div className="bg-xp-card border border-zinc-800 p-6 rounded-sm shadow-lg">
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
                <span className="text-white capitalize">{profile.label.substring(0, 20)}...</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Col: Charts Container */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Area Chart */}
          <div className="bg-xp-card border border-zinc-800 p-6 rounded-sm min-h-[400px] flex flex-col shadow-lg">
            <h3 className="text-white font-semibold mb-6 flex items-center">
              <span className="w-2 h-6 bg-xp-blue mr-3 rounded-sm"></span>
              Evolução Patrimonial
            </h3>
            <div className="flex-1 w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#38BDF8" stopOpacity={0}/>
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
                    stroke="#38BDF8" 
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
                  <div className="w-3 h-3 bg-xp-blue rounded-full mr-2"></div>
                  <span className="text-gray-300">Seu Investimento</span>
               </div>
               <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-600 rounded-full mr-2"></div>
                  <span className="text-gray-500">Poupança (Comparativo)</span>
               </div>
            </div>
          </div>
          
          {/* Allocation Pie Chart */}
          <div className="bg-xp-card border border-zinc-800 p-6 rounded-sm shadow-lg">
            <h3 className="text-white font-semibold mb-6 flex items-center">
               <PieChartIcon size={20} className="text-xp-blue mr-3" />
               Recomendação de Alocação
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-around">
               <div className="w-full md:w-1/2 h-[250px]">
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie
                       data={profile.allocation}
                       cx="50%"
                       cy="50%"
                       innerRadius={60}
                       outerRadius={80}
                       paddingAngle={5}
                       dataKey="value"
                     >
                       {profile.allocation.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0.5)" />
                       ))}
                     </Pie>
                     <Tooltip 
                        contentStyle={{ backgroundColor: '#1E1E1E', borderColor: '#333', color: '#fff' }}
                        formatter={(val: number) => `${val}%`}
                     />
                   </PieChart>
                 </ResponsiveContainer>
               </div>
               
               <div className="w-full md:w-1/2 space-y-4 px-4">
                  <h4 className="text-gray-400 text-sm mb-4">Composição sugerida para o perfil <strong>{profile.id === 'aggressive' ? 'Agressivo' : profile.id.includes('moderate') ? 'Moderado' : 'Conservador'}</strong>:</h4>
                  {profile.allocation.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between group">
                       <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full mr-3 shadow-[0_0_10px_rgba(56,189,248,0.2)]" style={{ backgroundColor: item.color }}></div>
                          <span className="text-gray-300 text-sm group-hover:text-white transition-colors">{item.name}</span>
                       </div>
                       <span className="text-white font-bold text-sm">{item.value}%</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>

        </div>
      </div>

      <div className="flex justify-center mt-12">
        <button
          onClick={onReset}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors border border-zinc-800 px-6 py-2 rounded-full hover:border-zinc-600 hover:bg-zinc-900"
        >
          <RefreshCcw size={18} />
          <span>Simular Novamente</span>
        </button>
      </div>
    </div>
  );
};
