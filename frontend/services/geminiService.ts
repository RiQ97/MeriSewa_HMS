import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Initialize securely - in a real app, strict checks would be here.
// We handle the missing key gracefully in the UI.
const ai = new GoogleGenAI({ apiKey });

export const generateExecutiveSummary = async (
  stats: any, 
  recentPatients: any
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please provide a valid API key to generate AI insights.";
  }

  try {
    const prompt = `
      Act as a Chief Medical Officer's AI Assistant. 
      Analyze the following hospital dashboard data and provide a concise, professional executive summary (max 150 words).
      Highlight critical trends, resource utilization (bed availability), and suggest one operational focus area.
      
      Data:
      ${JSON.stringify(stats)}
      
      Recent Admissions Snapshot:
      ${JSON.stringify(recentPatients)}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Unable to generate summary.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while generating the insights. Please try again later.";
  }
};

export const askMedicalAssistant = async (question: string, contextData: string): Promise<string> => {
  if (!apiKey) return "API Key missing.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        Context: You are an AI assistant in a Hospital Management System called MeriSewa.
        Current Dashboard Context: ${contextData}
        
        User Question: ${question}
        
        Answer concisely and professionally.
      `,
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error(error);
    return "Service temporarily unavailable.";
  }
};