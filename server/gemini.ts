import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY environment variable is required");
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeDiseaseImage(base64Image: string, mimeType: string = "image/jpeg", language: string = "en"): Promise<{
  diseaseName: string;
  confidence: number;
  severity: "mild" | "moderate" | "severe";
}> {
  const prompt = `You are an expert agricultural pathologist specializing in crop diseases in Maharashtra, India. 
Analyze this leaf image and identify if there is any disease present. Focus specifically on blackgram (urad dal) and chickpea (chana) crops.

Common diseases to check for:
- Fusarium Wilt (both crops)
- Yellow Mosaic Virus (blackgram)
- Powdery Mildew (blackgram)
- Ascochyta Blight (chickpea)
- Collar Rot (chickpea)

Provide your response in the following JSON format only:
{
  "diseaseName": "exact disease name or 'Healthy' if no disease",
  "confidence": number between 0-100,
  "severity": "mild", "moderate", or "severe" (or null if healthy)
}

Be precise and only identify diseases you're confident about. If the image quality is poor or you cannot identify a disease with confidence, return "Unknown Disease" with lower confidence.`;

  const contents = [
    {
      role: "user",
      parts: [
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          },
        },
        {
          text: prompt,
        },
      ],
    },
  ];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
    });

    const responseText = response.text || "";
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    
    if (!jsonMatch) {
      return {
        diseaseName: "Unknown Disease",
        confidence: 50,
        severity: "moderate",
      };
    }

    const parsed = JSON.parse(jsonMatch[0]);
    
    return {
      diseaseName: parsed.diseaseName || "Unknown Disease",
      confidence: Math.min(100, Math.max(0, parsed.confidence || 50)),
      severity: ["mild", "moderate", "severe"].includes(parsed.severity) 
        ? parsed.severity 
        : "moderate",
    };
  } catch (error) {
    console.error("Error analyzing image with Gemini:", error);
    throw new Error("Failed to analyze image");
  }
}

export async function chatWithAssistant(
  message: string,
  language: string = "en",
  history: Array<{ role: string; content: string }> = []
): Promise<string> {
  const languageNames: Record<string, string> = {
    en: "English",
    hi: "Hindi",
    mr: "Marathi",
  };

  const systemInstruction = `You are an AI farming assistant for EcropGuard, helping farmers in Maharashtra, India with crop disease management.
Your expertise includes:
- Blackgram (urad dal) and Chickpea (chana) diseases
- Organic and chemical treatment methods
- Prevention strategies for crop diseases
- General farming advice for these crops

Important guidelines:
1. Respond in ${languageNames[language] || "English"} language
2. Be concise and practical - farmers need actionable advice
3. Use simple language suitable for farmers with varying education levels
4. Focus on solutions available in Maharashtra
5. Provide specific dosages and application methods when suggesting treatments
6. Always mention both organic and chemical options when possible`;

  try {
    const contents: any[] = [];
    
    for (const msg of history) {
      contents.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      });
    }
    
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemInstruction,
      },
      contents: contents,
    });

    return response.text || "I'm sorry, I couldn't process your request. Please try again.";
  } catch (error) {
    console.error("Error chatting with Gemini:", error);
    throw new Error("Failed to get response from AI assistant");
  }
}
