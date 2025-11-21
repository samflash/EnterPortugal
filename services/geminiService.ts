import { GoogleGenAI, Type } from "@google/genai";
import { NameOriginResult, Language } from "../types";

const MODEL_NAME = "gemini-2.5-flash";

export const fetchNameOrigin = async (
  surname: string,
  lang: Language
): Promise<NameOriginResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Analyze the Portuguese surname "${surname}". 
    Identify its deep historical roots, specifically looking for connections to these lineages/eras:
    
    1. **Roman / Latin** (Toponymic, Descriptive)
    2. **Celtic / Lusitanian** (Pre-Roman)
    3. **Germanic** (Visigothic / Suebi - e.g., patronymics ending in -iz, -ez, -es or names of Germanic origin)
    4. **Arabic** (Moorish / Al-Andalus period - e.g., names starting with Al- or specific regional toponyms)
    5. **Sephardic Jewish** (New Christians / Conversos) - *Important*: Check for dual origins. Many nature-based names (Oliveira, Moreira, Pereira) were adopted by Sephardic families for concealment.
    6. **Religious / Devotional** (Christian origins).

    Output Language: ${lang === 'pt' ? 'Portuguese' : 'English'}.
    
    Return a JSON object with the following fields:
    - emoji: A single emoji representing the name's essence (e.g., 🌿 for nature, ⚔️ for warrior, 🕌 for moorish, 📜 for ancient).
    - name: The surname itself (capitalized).
    - mainInfluence: The specific lineage(s). IF DUAL ORIGIN, LIST BOTH clearly (e.g., "Roman (Latin) & Sephardic Jewish", or "Germanic (Visigothic)").
    - meaning: The literal definition of the word (e.g., "Mulberry tree", "Son of Rodrigo").
    - origin: A concise etymological explanation (e.g., "Derived from the Latin word...").
    - inContext: A historical note about the name. Mention the era (Medieval, Age of Discovery), and explicitly mention if it has connections to New Christians, Nobility, or specific regions.
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          emoji: { type: Type.STRING },
          name: { type: Type.STRING },
          mainInfluence: { type: Type.STRING },
          meaning: { type: Type.STRING },
          origin: { type: Type.STRING },
          inContext: { type: Type.STRING },
        },
        required: ["emoji", "name", "mainInfluence", "meaning", "origin", "inContext"],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response from Gemini.");
  }

  try {
    return JSON.parse(text) as NameOriginResult;
  } catch (e) {
    console.error("Failed to parse JSON", e);
    throw new Error("Invalid data format received.");
  }
};