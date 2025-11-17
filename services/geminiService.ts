import { GoogleGenAI } from "@google/genai";

// Fix: Initialize GoogleGenAI directly with process.env.API_KEY as per guidelines.
// The API key is assumed to be available in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateContactReply = async (
  name: string,
  email: string,
  message: string
): Promise<string> => {
  const model = 'gemini-2.5-flash';
  const prompt = `
    A person named "${name}" with the email "${email}" sent the following message through my portfolio contact form:
    ---
    ${message}
    ---
    Draft a friendly, brief, and professional reply. Acknowledge their message, thank them for reaching out, and mention that I will get back to them personally soon. Keep it under 50 words. Sign off as "[Your Name]". Do not include a subject line.
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content with Gemini API:", error);
    throw new Error("Failed to generate AI reply.");
  }
};
