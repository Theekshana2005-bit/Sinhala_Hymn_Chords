
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const analyzeHymn = async (hymnTitle: string, lyrics: string) => {
  if (!API_KEY) return "AI Insights are unavailable without an API Key.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a musicology expert specializing in Sinhalese hymns. Provide a brief 2-sentence spiritual meaning and a recommendation on how to play the following hymn on guitar/piano (suggest rhythm or strumming pattern) in Sinhala language if possible, otherwise in simple English.
      
      Hymn: ${hymnTitle}
      Lyrics: ${lyrics.substring(0, 500)}`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 200,
      }
    });

    return response.text || "No insights available.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI insights.";
  }
};
