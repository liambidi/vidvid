import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini AI client
// Since we are running in the browser for this prototype, we'll initialize it safely.
// Note: In a real production app, this should be a server endpoint to protect the API key.
// But we are building a prototype in AI Studio right now.

let ai: GoogleGenAI | null = null;

try {
  // @ts-ignore
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
     ai = new GoogleGenAI({ apiKey });
  }
} catch(e) {
  console.warn("Failed to initialize Gemini. Ensure GEMINI_API_KEY is set.");
}


export async function enhancePrompt(basicPrompt: string, styleModifiers?: string): Promise<string> {
  if (!ai) {
    // Fallback if no API key is provided
    return `Cinematic shot, ${basicPrompt}, highly detailed, 8k resolution, ${styleModifiers || 'dramatic lighting'}, award-winning photography, photorealistic, intricate detail, dynamic composition.`;
  }

  const systemInstruction = `You are a world-class AI Video Prompt Engineer and Director of Photography. 
Your task is to transform a simple user idea into a rich, highly detailed cinematic prompt optimized for generative AI video models (like Sora, Kling, Runway Gen-3).
Rules:
1. Output ONLY the raw prompt text. No explanations. No quotes around it.
2. Incorporate cinematic language (shot type, lighting, camera motion, lens type).
3. If style modifiers are provided, integrate them naturally.
4. Keep the final prompt under 60 words. Make it punchy and visually evocative.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Transform this idea: "${basicPrompt}"\n${styleModifiers ? `Include these elements: ${styleModifiers}` : ''}`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || basicPrompt;
  } catch (error) {
    console.error("Gemini enhancement failed:", error);
    return basicPrompt; // Fallback
  }
}
