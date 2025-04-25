import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize with API key from environment variables
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  throw new Error('GEMINI_API_KEY environment variable is not set');
}
const genAI = new GoogleGenerativeAI(API_KEY);

/**
 * Prompt the Gemini model about medicine information
 * @param medicineName Extracted medicine name
 * @param userMessage User's question
 * @returns Promise with AI response
 */
export async function getMedicineInformation(medicineName: string, userMessage: string): Promise<string> {
  try {
    // Define the safety settings to ensure appropriate responses
    const safetySettings = [
      {
        category: "HARM_CATEGORY_HARASSMENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
      },
      {
        category: "HARM_CATEGORY_HATE_SPEECH",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
      },
      {
        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
      },
      {
        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
      },
    ];

    // Access the model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-pro",
      safetySettings
    });

    // Create context-aware prompt for medicine information
    const prompt = `
You are a helpful medical information assistant. Please provide information about the medicine "${medicineName}" in response to the following question: "${userMessage}".

Important guidelines:
1. Always start your response by clarifying you're providing general information, not medical advice.
2. If you're uncertain about any information, clearly state that and recommend consulting a healthcare professional.
3. Keep responses factual and evidence-based.
4. Include appropriate warnings about side effects, contraindications, and when to seek medical help.
5. For dosage questions, provide standard guidelines but emphasize the importance of following a doctor's specific instructions.
6. If the medicine name is unclear or seems incorrect, politely ask for clarification.
7. Never recommend off-label uses or experimental treatments.
8. If the question is inappropriate or potentially harmful, decline to answer and explain why.

Your response:`;

    // Generate response
    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to get AI response: " + (error instanceof Error ? error.message : String(error)));
  }
}

/**
 * Get general information about a medicine
 * @param medicineName Extracted medicine name
 * @returns Promise with medicine description
 */
export async function getMedicineDescription(medicineName: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const prompt = `
Provide a brief, factual description of the medicine "${medicineName}". 
Include what it's commonly used for, its classification, and any notable characteristics.
Keep it concise (1-2 sentences).
If you're not familiar with this medicine or the name seems incorrect, indicate that.
`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text().trim();
  } catch (error) {
    console.error("Failed to get medicine description:", error);
    return "Information about this medicine is not available. Please consult a healthcare professional.";
  }
}
