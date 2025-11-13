
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateThumbnail = async (prompt: string, overlayText: string): Promise<string> => {
  const fullPrompt = `
    Create an ultra-realistic, high-contrast YouTube thumbnail with a 16:9 aspect ratio.
    Subject: "${prompt}".
    Overlay Text: "${overlayText}".

    Style requirements:
    - Subject: Bold, eye-catching, and expressive with an emotion-rich reaction. Large and centered in the frame.
    - Lighting: Dramatic lighting with strong, deep shadows and cinematic highlights.
    - Details: Extremely sharp and detailed.
    - Text: The overlay text "${overlayText}" must be BIG, BOLD, and highly readable, even at small thumbnail sizes. Use high-contrast colors like yellow, red, or white text with a black outline/shadow for maximum click-through rate.
    - Background: Clean, professional, with a sense of depth (bokeh/blur is good).
    - Overall Vibe: Professional, viral-worthy, clickable.
    - IMPORTANT: No watermarks. No strange hands, distorted fingers, or malformed body parts. Ensure all anatomy is correct.
  `;

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: fullPrompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '16:9',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("No images were generated.");
    }
  } catch (error) {
    console.error("Error generating thumbnail with Gemini:", error);
    throw new Error("Failed to communicate with the image generation API.");
  }
};
