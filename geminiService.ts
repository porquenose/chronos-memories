
import { GoogleGenAI, Type } from "@google/genai";
import { MemoryEvent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateDailyInsight(memories: MemoryEvent[], dateStr: string) {
  const model = 'gemini-3-flash-preview';
  
  const memoriesContext = memories.map(m => `- ${m.title}: ${m.description} (Location: ${m.location})`).join('\n');
  
  const prompt = `
    Today's date is ${dateStr}. 
    Based on the following historical local memories from this specific day in previous years:
    ${memoriesContext}
    
    Please provide a warm, nostalgic summary (2-3 sentences) of the "mood" of this day across history, 
    and a short inspiring quote or reflection that connects these past events.
    Return the response in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            quote: { type: Type.STRING }
          },
          required: ["summary", "quote"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      summary: "A day filled with local milestones and community growth. Every memory adds a thread to the tapestry of our shared history.",
      quote: "The past is a place of reference, not a place of residence."
    };
  }
}
