
import { GoogleGenAI, Type, Modality } from "@google/genai";
import type { Mistake, AnalysisResult, ShapeType } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeMistakes = async (mistakes: Mistake[]): Promise<AnalysisResult> => {
    const prompt = `
        You are an expert in early childhood development cognitive patterns.
        Based on this list of shape sorting mistakes a child has made, identify the two shapes that are most frequently confused with each other.
        The list shows the target shape the child was supposed to match and the shape the child incorrectly chose.
        Mistakes: ${JSON.stringify(mistakes)}
        Analyze the pairs (e.g., 'hexagon' confused with 'octagon') and find the most common confusion.
        Respond ONLY with a JSON object with the two most confused shapes.
        For example: { "shape1": "hexagon", "shape2": "octagon" }.
        If there is no clear pattern or not enough data, return { "shape1": null, "shape2": null }.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        shape1: { type: Type.STRING, nullable: true },
                        shape2: { type: Type.STRING, nullable: true },
                    }
                }
            }
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);

        // Validate the result
        const validShapes: ShapeType[] = ['circle', 'square', 'triangle', 'rectangle', 'star', 'hexagon', 'octagon', 'pentagon'];
        const isValidShape = (shape: any): shape is ShapeType => validShapes.includes(shape);

        if (result && isValidShape(result.shape1) && isValidShape(result.shape2)) {
            return result as AnalysisResult;
        } else {
            return { shape1: null, shape2: null };
        }
        
    } catch (error) {
        console.error('Error analyzing mistakes with Gemini:', error);
        return { shape1: null, shape2: null };
    }
};

export const generateFeedbackScript = async (shape1: string, shape2: string): Promise<string> => {
    const prompt = `
        Create a very simple, encouraging, and short voice script for a young child (age 3-5) explaining the difference between a ${shape1} and a ${shape2}.
        Focus on one key, easy-to-understand difference, like the number of sides or points.
        Keep it under two sentences. Start with a positive phrase.
        For example, for hexagon and octagon: "Great try! Let's look closer. A hexagon has 6 sides, but an octagon has 8 sides. See the difference?"
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text.trim();
    } catch (error) {
        console.error('Error generating feedback script:', error);
        return `Let's look at the ${shape1} and the ${shape2}. They look similar, but they are different!`;
    }
};

export const generateSpeech = async (text: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: `Say cheerfully: ${text}` }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Kore' },
                    },
                },
            },
        });
        
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!base64Audio) {
            throw new Error("No audio data returned from API");
        }
        return base64Audio;
    } catch (error) {
        console.error('Error generating speech:', error);
        throw error;
    }
};