import { Request, Response } from 'express';
import { extractTextFromImage } from '../services/ocrService';
import { getMedicineInformation, getMedicineDescription } from '../services/geminiService';
import { storage } from '../storage';
import { askQuestionSchema, uploadImageSchema } from '@shared/schema';
import { z } from 'zod';

/**
 * Process uploaded image and extract medicine name
 */
export async function processImage(req: Request, res: Response) {
  try {
    // Validate request body
    const validation = uploadImageSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ 
        message: "Invalid request", 
        errors: validation.error.format() 
      });
    }

    const { image } = validation.data;
    
    // Extract text from image using OCR
    const ocrResult = await extractTextFromImage(image);
    
    if (!ocrResult.medicineName || ocrResult.medicineName === "Unknown medicine") {
      return res.status(422).json({
        message: "Could not identify medicine name from the image. Please try again with a clearer image."
      });
    }

    // Get a description for the medicine
    const description = await getMedicineDescription(ocrResult.medicineName);

    // Create a new conversation in storage
    const conversation = await storage.createConversation({
      medicineName: ocrResult.medicineName
    });

    // Add initial greeting message
    await storage.createMessage({
      conversationId: conversation.id,
      content: `Hello! I can help answer questions about ${ocrResult.medicineName}. What would you like to know?`,
      role: 'assistant'
    });

    return res.status(200).json({
      medicineName: ocrResult.medicineName,
      description,
      conversationId: conversation.id
    });
  } catch (error) {
    console.error('Error processing image:', error);
    return res.status(500).json({ 
      message: "Failed to process image: " + (error instanceof Error ? error.message : String(error))
    });
  }
}

/**
 * Ask a question about the extracted medicine
 */
export async function askQuestion(req: Request, res: Response) {
  try {
    // Validate request body
    const validation = askQuestionSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ 
        message: "Invalid request", 
        errors: validation.error.format() 
      });
    }

    const { medicineName, message } = validation.data;
    
    // Get conversation ID from query parameter or create new conversation
    let conversationId = parseInt(req.query.conversationId as string, 10);
    
    if (isNaN(conversationId)) {
      // Create a new conversation
      const conversation = await storage.createConversation({
        medicineName
      });
      conversationId = conversation.id;
    }
    
    // Store user message
    await storage.createMessage({
      conversationId,
      content: message,
      role: 'user'
    });
    
    // Get AI response
    const aiResponse = await getMedicineInformation(medicineName, message);
    
    // Store AI response
    await storage.createMessage({
      conversationId,
      content: aiResponse,
      role: 'assistant'
    });
    
    return res.status(200).json({
      message: aiResponse,
      medicineName,
      conversationId
    });
  } catch (error) {
    console.error('Error processing question:', error);
    return res.status(500).json({ 
      message: "Failed to get answer: " + (error instanceof Error ? error.message : String(error))
    });
  }
}

/**
 * Get chat history for a conversation
 */
export async function getChatHistory(req: Request, res: Response) {
  try {
    const conversationIdParam = req.params.conversationId;
    const conversationId = parseInt(conversationIdParam, 10);
    
    if (isNaN(conversationId)) {
      return res.status(400).json({ message: "Invalid conversation ID" });
    }
    
    // Get the conversation
    const conversation = await storage.getConversation(conversationId);
    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }
    
    // Get messages for the conversation
    const messages = await storage.getMessagesByConversationId(conversationId);
    
    return res.status(200).json({
      conversation,
      messages
    });
  } catch (error) {
    console.error('Error getting chat history:', error);
    return res.status(500).json({ 
      message: "Failed to get chat history: " + (error instanceof Error ? error.message : String(error))
    });
  }
}
