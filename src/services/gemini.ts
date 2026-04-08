import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function detectBook(base64Image: string, mimeType: string): Promise<string> {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image,
            },
          },
          {
            text: "Identify this book. Specifically, check if it is a CBSE Class 11th textbook. If it is, tell me the subject and title. If it's not a CBSE 11th book, state that clearly. Provide a brief summary of the book if identified.",
          },
        ],
      },
      config: {
        systemInstruction: "You are an expert in Indian education and CBSE curriculum. Your task is to identify textbooks from images, specifically focusing on CBSE Class 11th books. Be precise and professional.",
      }
    });

    return response.text || "Could not identify the book.";
  } catch (error) {
    console.error("Gemini Detection Error:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
}
