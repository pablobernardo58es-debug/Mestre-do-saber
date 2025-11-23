import { GoogleGenAI, Type, Schema } from "@google/genai";
import { WorkoutPlan, DietPlan, RoutinePlan } from "../types";

// Initialize the API client
// Note: process.env.API_KEY is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

// --- Schemas ---

const workoutSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Catchy title for the workout" },
    difficulty: { type: Type.STRING, description: "Beginner, Intermediate, or Advanced" },
    durationMinutes: { type: Type.INTEGER, description: "Total estimated time in minutes" },
    exercises: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Name of the exercise" },
          sets: { type: Type.INTEGER },
          reps: { type: Type.STRING, description: "e.g., '10-12' or '30 secs'" },
          notes: { type: Type.STRING, description: "Form cue or tip" },
        },
        required: ["name", "sets", "reps", "notes"]
      }
    }
  },
  required: ["title", "difficulty", "durationMinutes", "exercises"]
};

const dietSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    goal: { type: Type.STRING, description: "The nutritional goal" },
    totalCalories: { type: Type.INTEGER, description: "Approximate total daily calories" },
    meals: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Meal name (e.g. Café da manhã)" },
          time: { type: Type.STRING, description: "Suggested time" },
          foods: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                quantity: { type: Type.STRING }
              },
              required: ["item", "quantity"]
            }
          },
          calories: { type: Type.INTEGER }
        },
        required: ["name", "time", "foods"]
      }
    }
  },
  required: ["goal", "meals"]
};

const routineSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    date: { type: Type.STRING, description: "Date or 'Dia Típico'" },
    motivationalQuote: { type: Type.STRING },
    tasks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          time: { type: Type.STRING, description: "24h format HH:MM" },
          activity: { type: Type.STRING },
          category: { type: Type.STRING, enum: ["work", "health", "leisure", "chore"] }
        },
        required: ["time", "activity", "category"]
      }
    }
  },
  required: ["tasks", "motivationalQuote"]
};

// --- API Calls ---

export const generateWorkout = async (
  focus: string,
  level: string,
  duration: number,
  equipment: string
): Promise<WorkoutPlan> => {
  const prompt = `Crie um plano de treino em casa.
  Foco: ${focus}
  Nível: ${level}
  Duração Disponível: ${duration} minutos
  Equipamento disponível: ${equipment}
  Idioma: Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: workoutSchema,
        temperature: 0.7,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as WorkoutPlan;
    }
    throw new Error("No content generated");
  } catch (error) {
    console.error("Gemini Workout Error:", error);
    throw error;
  }
};

export const generateDiet = async (
  goal: string,
  preferences: string,
  restrictions: string
): Promise<DietPlan> => {
  const prompt = `Crie um plano alimentar diário (um dia de exemplo).
  Objetivo: ${goal}
  Preferências: ${preferences}
  Restrições Alimentares: ${restrictions}
  Idioma: Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: dietSchema,
        temperature: 0.5,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as DietPlan;
    }
    throw new Error("No content generated");
  } catch (error) {
    console.error("Gemini Diet Error:", error);
    throw error;
  }
};

export const generateRoutine = async (
  wakeUpTime: string,
  bedTime: string,
  tasks: string
): Promise<RoutinePlan> => {
  const prompt = `Organize uma rotina diária otimizada.
  Horário de acordar: ${wakeUpTime}
  Horário de dormir: ${bedTime}
  Tarefas a realizar: ${tasks}
  Certifique-se de incluir pausas, refeições e higiene.
  Idioma: Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: routineSchema,
        temperature: 0.6,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as RoutinePlan;
    }
    throw new Error("No content generated");
  } catch (error) {
    console.error("Gemini Routine Error:", error);
    throw error;
  }
};
