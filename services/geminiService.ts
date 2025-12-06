
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SwingAnalysisResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    score: {
      type: Type.INTEGER,
      description: "An overall swing score from 0 to 100 based on mechanics.",
    },
    summary: {
      type: Type.STRING,
      description: "A 2-3 sentence summary of the swing analysis in the voice of the coach.",
    },
    faults: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Name of the swing fault." },
          description: { type: Type.STRING, description: "Brief explanation of what is wrong." },
          severity: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
        },
        required: ["name", "description", "severity"]
      },
    },
    corrections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Name of the drill or correction." },
          drill: { type: Type.STRING, description: "Step-by-step instruction for the drill." },
          youtubeSearchQuery: { type: Type.STRING, description: "A specific search query to find a YouTube video for this drill (e.g. 'Rick Shiels Slice Fix Drill')." },
        },
        required: ["title", "drill", "youtubeSearchQuery"]
      },
    },
    comparison: {
      type: Type.STRING,
      description: "A comparison to a famous pro golfer with a similar style.",
    }
  },
  required: ["score", "summary", "faults", "corrections", "comparison"],
};

export const analyzeSwingImage = async (
  imageBase64: string,
  coachInstruction: string,
  userContext: string
): Promise<SwingAnalysisResult> => {
  try {
    // Determine model - using flash for speed and vision capabilities as per guidelines
    const modelId = "gemini-2.5-flash";

    const prompt = `
      ${coachInstruction}
      
      Analyze this image of a golf swing. 
      Context about the user: ${userContext}.
      
      Identify key mechanical flaws such as early extension, sway, chicken wing, or grip issues.
      Provide specific, actionable advice.
      Be critical but helpful.
      Compare the swing position to an ideal skeletal structure.

      IMPORTANT: Respond in KOREAN (한국어). 
      However, for specific technical golf terms (like 'Sway', 'Chicken Wing', 'Slice'), please provide the English term in parentheses after the Korean term.
      Example: "상체가 뒤로 젖혀지는 리버스 피봇 (Reverse Pivot) 현상이 보입니다."

      For the 'youtubeSearchQuery' field, provide a specific, English search term that would find a good tutorial video for the suggested drill on YouTube. 
      Example: "Golf drill for early extension", "Tiger Woods tempo drill".
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: imageBase64 } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.4, // Lower temperature for more analytical/consistent results
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as SwingAnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Return a fallback mock in case of error to prevent app crash during demo
    return {
      score: 0,
      summary: "이미지를 분석하는 중 오류가 발생했습니다. (System Error)",
      faults: [{ name: "분석 오류 (Analysis Error)", description: "이미지를 처리할 수 없습니다.", severity: "Low" }],
      corrections: [{ 
        title: "다시 시도 (Retry)", 
        drill: "다시 촬영해 주세요.", 
        youtubeSearchQuery: "golf swing basics" 
      }],
      comparison: "알 수 없음 (Unknown)"
    };
  }
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};
