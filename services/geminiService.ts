import { GoogleGenAI } from "@google/genai";
import { InvestmentData, PROFILE_OPTIONS } from "../types";

const getProfileLabel = (id: string) => {
  return PROFILE_OPTIONS.find(p => p.id === id)?.label || "Perfil desconhecido";
};

export const getInvestmentAdvice = async (data: InvestmentData): Promise<string> => {
  try {
    // Check if API key is present
    if (!process.env.API_KEY) {
      console.warn("API Key missing for Gemini");
      return "Configure sua chave de API para receber insights personalizados da IA.";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      Você é um consultor financeiro sênior da XP Investimentos.
      
      Analise o seguinte perfil de um potencial cliente que acabou de fazer uma simulação:
      - Nome: ${data.user.name}
      - Valor Investido: R$ ${data.initialAmount.toFixed(2)}
      - Prazo: ${data.years} anos
      - Perfil de Risco: "${getProfileLabel(data.profileId)}"

      Escreva um parágrafo curto (max 40 palavras), motivador e personalizado em Português do Brasil.
      Foque no potencial de realização de sonhos baseado no perfil dele.
      Não use markdown. Seja direto e elegante.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Não foi possível gerar a análise no momento.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Nossos analistas estão revisando seu perfil para trazer as melhores oportunidades.";
  }
};
