import { GoogleGenAI } from "@google/genai";
import { HealthScore, LogEntry } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getCoachResponse = async (
  userMessage: string,
  healthScore: HealthScore,
  recentLogs: LogEntry[]
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Construct context
    const logSummary = recentLogs.slice(0, 5).map(l => `${l.type}: ${l.title} (${l.value})`).join(', ');
    const scoreSummary = `Total: ${healthScore.total}, Fitness: ${healthScore.fitness}, Nutrition: ${healthScore.nutrition}, Mental: ${healthScore.mental}`;

    const systemPrompt = `
      You are "Complete U Coach", an empathetic, data-driven corporate wellbeing assistant.
      User's Current Health Scores (0-100): ${scoreSummary}.
      Recent Activities: ${logSummary}.
      
      Your goal is to provide brief, actionable advice to improve their Unified Health Score.
      - If Fitness is low (<50), suggest a 10-minute desk workout or walk.
      - If Mental is low, suggest a breathing exercise.
      - If Nutrition is low, suggest a healthy snack swap.
      - Keep responses under 80 words. Be encouraging but professional.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        maxOutputTokens: 150,
      }
    });

    return response.text || "I'm having trouble connecting to your health data right now. Keep moving!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently offline. Remember: Consistency is key to wellbeing!";
  }
};
