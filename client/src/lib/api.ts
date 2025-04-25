import { apiRequest } from "./queryClient";
import { OCRResponse, ChatResponse } from "@shared/schema";

/**
 * Process an image to extract medicine information
 * @param imageBase64 Base64 encoded image
 */
export async function processImage(imageBase64: string): Promise<{
  medicineName: string;
  description: string;
  conversationId: number;
}> {
  const response = await apiRequest(
    "POST", 
    "/api/medicine/process-image", 
    { image: imageBase64 }
  );
  return response.json();
}

/**
 * Ask a question about a medicine
 * @param medicineName Name of the medicine
 * @param message User's question
 * @param conversationId Optional conversation ID for continuity
 */
export async function askQuestion(
  medicineName: string, 
  message: string, 
  conversationId?: number
): Promise<ChatResponse> {
  const url = conversationId 
    ? `/api/medicine/ask?conversationId=${conversationId}` 
    : "/api/medicine/ask";
  
  const response = await apiRequest(
    "POST", 
    url, 
    { medicineName, message }
  );
  return response.json();
}

/**
 * Get chat history for a conversation
 * @param conversationId Conversation ID
 */
export async function getChatHistory(conversationId: number): Promise<{
  conversation: { medicineName: string };
  messages: Array<{ content: string; role: string; timestamp: string }>;
}> {
  const response = await apiRequest(
    "GET", 
    `/api/medicine/conversation/${conversationId}`
  );
  return response.json();
}
