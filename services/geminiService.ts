import { GoogleGenAI, Type } from "@google/genai";
import { WorkoutPlan } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWorkout = async (durationMinutes: number, intensity: string): Promise<WorkoutPlan> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create a ${intensity} workout routine that takes approximately ${durationMinutes} minutes.`,
      config: {
        systemInstruction: "You are an expert fitness coach. Create structured, clear workout plans. Keep the exercises simple and effective.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            exercises: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  duration: { type: Type.STRING, description: "Duration or rep count" },
                  notes: { type: Type.STRING, description: "Brief form cue or tip" }
                },
                required: ["name", "duration", "notes"]
              }
            }
          },
          required: ["title", "exercises"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as WorkoutPlan;
    }
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};