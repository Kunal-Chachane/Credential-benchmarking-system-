
import { GoogleGenAI, Type } from "@google/genai";
import { Credential } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function analyzeCredentialAI(credential: Credential) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this credential for benchmarking: ${JSON.stringify(credential)}`,
      config: {
        systemInstruction: "You are an expert academic credential evaluator. Provide an analysis including equivalency mapping, industry relevance, and key strengths in JSON format.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            equivalencyIndex: { type: Type.NUMBER, description: "A score from 0-100 representing global standing" },
            mappingLevel: { type: Type.STRING, description: "Standardized level mapping (e.g. Level 6 Bachelor)" },
            topCompetencies: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "The most robust areas of this program"
            },
            gaps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Potential weaknesses compared to elite standards"
            }
          },
          required: ["equivalencyIndex", "mappingLevel", "topCompetencies", "gaps"]
        }
      }
    });

    if (!response.text) throw new Error("No response from AI");
    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return null;
  }
}

export async function compareCredentialsAI(creds: Credential[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Compare these credentials side-by-side: ${JSON.stringify(creds)}`,
      config: {
        systemInstruction: "Perform a deep side-by-side comparison. Identify core curriculum overlaps, credit weight differences, and institution prestige impact.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            comparisonSummary: { type: Type.STRING },
            winner: { type: Type.STRING, description: "The credential with highest overall rigor" },
            keyDifferences: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["comparisonSummary", "winner", "keyDifferences"]
        }
      }
    });

    if (!response.text) throw new Error("No response from AI");
    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Comparison Error:", error);
    return null;
  }
}
