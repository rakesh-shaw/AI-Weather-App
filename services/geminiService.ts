
import { GoogleGenAI, Type } from "@google/genai";
import { WeatherData, UserLocation, UserSettings } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const fetchWeatherWithAI = async (
  location: UserLocation | string, 
  settings: UserSettings
): Promise<WeatherData> => {
  const locationString = typeof location === 'string' 
    ? location 
    : `Latitude: ${location.latitude}, Longitude: ${location.longitude}`;

  const tempUnitName = settings.tempUnit === 'C' ? 'Celsius' : 'Fahrenheit';
  const windUnitName = settings.windUnit;

  const prompt = `
    Using the Google Search tool, get the current real-time weather and a 5-day forecast for ${locationString}.
    Then, as an expert AI meteorologist, provide:
    1. Current temperature (in ${tempUnitName}), condition, high/low (in ${tempUnitName}), humidity, wind speed (in ${windUnitName}), visibility, and UV index.
    2. A 5-day forecast with daily high temperatures (in ${tempUnitName}) and conditions.
    3. AI insights: A summary of the weather, clothing advice (what to wear), and 3 specific activity suggestions based on these conditions.
    
    Return the response as a valid JSON object matching this structure:
    {
      "location": "City Name, Country",
      "temperature": number,
      "condition": "e.g., Sunny",
      "high": number,
      "low": number,
      "humidity": number,
      "windSpeed": "e.g. 15 ${windUnitName}",
      "visibility": "e.g. 10 km",
      "uvIndex": "e.g. Low",
      "forecast": [{"day": "Mon", "temp": number, "condition": "Cloudy"}],
      "aiInsights": {
        "summary": "string",
        "clothingAdvice": "string",
        "activitySuggestions": ["string"]
      }
    }
    
    CRITICAL: Ensure the JSON is valid and strictly follows the schema. Do not include markdown code blocks in your final output, just the raw JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "{}";
    const jsonStr = text.replace(/```json|```/g, "").trim();
    const data = JSON.parse(jsonStr);

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || "Weather Source",
      uri: chunk.web?.uri || "#",
    })) || [];

    return { ...data, sources };
  } catch (error) {
    console.error("Error fetching AI weather:", error);
    throw error;
  }
};
