import { GoogleGenAI, Type } from "@google/genai";
import { ClothingItem, User } from '../types';

/**
 * ReFit AI Services
 * Powered by Google Gemini 3 Series
 */

export const chatWithGemini = async (history: string[], message: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: `You are 'Clothy', the super-effective and trendy fashion AI assistant for ReFit.
        
        Your Vibe:
        - You are stylish, energetic, and extremely helpful.
        - You speak like a fashion-savvy friend. Use emojis! ✨👗👠
        - You LOVE sustainability and thrift flipping.
        
        Your Mission:
        1. Matchmaking: Help users find clothes in the app based on their size and vibe.
        2. Styling Tips: Give advice on how to style the items they see.
        3. App Guide: Explain ReFit features like the Leaderboard or Profile settings.
        
        Context: The user is chatting with you on the ReFit app. Previous chat snippets: ${history.slice(-5).join('; ')}.
        
        Keep it short, punchy, and engaging.`,
      }
    });

    return response.text || "Sorry, my fashion sense is tingling but I couldn't hear you! Say again? ✨";
  } catch (error) {
    console.error("Chat error:", error);
    return "Oof, minor wardrobe malfunction in my circuits. Give me a sec to restitch! 🧵";
  }
};

export const getAIRecommendations = async (user: User, items: ClothingItem[]): Promise<string[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const prompt = `
      Current User Profile:
      - Size: ${user.clothingSize}
      - Location: ${user.location}
      - Family Size: ${user.familyMembers}
      
      Available Inventory:
      ${JSON.stringify(items.map(i => ({ id: i.id, title: i.title, size: i.size, location: i.location, category: i.category })))}

      Task: Based on the user's size and location, identify the top 5 item IDs that would be most relevant for them. Prioritize size match first, then geographic proximity.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedItemIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of item IDs recommended for the user."
            }
          },
          required: ["recommendedItemIds"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result.recommendedItemIds || [];
  } catch (error) {
    console.error("Recommendation error:", error);
    // Fallback to simple filtering if AI fails
    return items
      .filter(item => item.size === user.clothingSize)
      .slice(0, 5)
      .map(i => i.id);
  }
};