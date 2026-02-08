
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const parseVoiceAttendance = async (transcript: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `حول هذا النص المسموع لتسجيل الحضور إلى تنسيق JSON: "${transcript}". 
      الأفعال المتاحة: حاضر، غائب، مجاز، متاخر، طرد.
      يجب أن يكون الرد مصفوفة من الكائنات تحتوي على name و status.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              status: { type: Type.STRING, description: "واحد من: حاضر، غائب، مجاز، متاخر، طرد" }
            },
            required: ["name", "status"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const getAttendanceInsights = async (stats: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `بناءً على إحصائيات الغياب التالية: ${JSON.stringify(stats)}، قدم تقريراً مختصراً باللغة العربية يشمل التوقعات والتوصيات لتحسين معدل الحضور.`,
    });
    return response.text;
  } catch (error) {
    return "تعذر الحصول على التحليلات حالياً.";
  }
};
