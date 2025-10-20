
import { GoogleGenAI, Type } from "@google/genai";

export interface FlavorResult {
  productName: string;
  description: string;
  pairings: string[];
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function generateFlavorDescription(flavor: string): Promise<FlavorResult> {
  const prompt = `
    You are a creative food writer for Satvik Dairy, an authentic Indian dairy brand.
    A customer is interested in the flavor: "${flavor}".

    Generate a creative and mouth-watering product description for a Kulfi, Lassi, or Natural Ice Cream based on this flavor.
    The description should be vibrant, appealing, and evoke a sense of tradition and natural goodness.
    Also, suggest 2-3 complementary ingredients or pairings that would go well with this flavor.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productName: {
              type: Type.STRING,
              description: "A creative and appealing product name, e.g., 'Royal Saffron Pistachio Kulfi'"
            },
            description: {
              type: Type.STRING,
              description: "The full, appealing product description."
            },
            pairings: {
              type: Type.ARRAY,
              description: "An array of 2-3 strings representing complementary pairings.",
              items: { type: Type.STRING }
            }
          },
          required: ["productName", "description", "pairings"]
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedResult: FlavorResult = JSON.parse(jsonText);
    return parsedResult;
    
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate flavor description from API.");
  }
}
