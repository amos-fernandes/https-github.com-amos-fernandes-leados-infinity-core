import { GoogleGenAI, Type } from "@google/genai";
import { Lead, LeadStatus, AIInsight } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzePipeline = async (leads: Lead[]): Promise<AIInsight[]> => {
  if (!apiKey) return [{ title: 'Configuração Necessária', description: 'Adicione sua API Key para insights.', type: 'info', actionable: false }];

  // Filter down data to save tokens and focus on active leads
  const activeLeads = leads.filter(l => l.status !== LeadStatus.LOST && l.status !== LeadStatus.WON);
  
  const prompt = `
    Analise os seguintes dados do pipeline de vendas (CRM) anonimizados.
    
    Dados: ${JSON.stringify(activeLeads.map(l => ({ 
      status: l.status, 
      val: l.value, 
      days: Math.floor((Date.now() - new Date(l.createdAt).getTime()) / (1000 * 60 * 60 * 24)) 
    })))}

    Gere 3 insights de negócios estratégicos e curtos (máximo 20 palavras cada) em formato JSON.
    Foque em: Gargalos, Oportunidades de Receita e Velocidade do Pipeline.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['opportunity', 'warning', 'info'] },
              actionable: { type: Type.BOOLEAN }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as AIInsight[];
  } catch (error) {
    console.error("Gemini BI Error:", error);
    return [{ title: 'Erro de Análise', description: 'Não foi possível conectar à IA.', type: 'warning', actionable: false }];
  }
};

export const scoreLeadAI = async (lead: Lead): Promise<{ score: number, summary: string }> => {
  if (!apiKey) return { score: 50, summary: 'IA não configurada.' };

  try {
    const prompt = `
      Avalie este lead B2B e dê uma pontuação de 0 a 100 baseada na probabilidade de fechamento e um resumo de 1 frase.
      Lead: ${lead.company}, Valor: ${lead.value}, Status: ${lead.status}.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            summary: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return { score: 0, summary: 'Erro na análise.' };
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Scoring Error:", error);
    return { score: 0, summary: 'Falha na conexão.' };
  }
};
