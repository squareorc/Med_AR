import Tesseract from 'tesseract.js';
import { OCRResponse } from '@shared/schema';

/**
 * Extract text from an image using Tesseract OCR
 * @param imageBase64 Base64 encoded image
 * @returns Promise with medicine name and confidence
 */
export async function extractTextFromImage(imageBase64: string): Promise<OCRResponse> {
  try {
    // Remove data URL prefix if present
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');
    
    // Process image with Tesseract
    const result = await Tesseract.recognize(
      Buffer.from(base64Data, 'base64'),
      'eng', // English language
      { 
        logger: m => console.log(m), 
        errorHandler: err => console.error(err)
      }
    );
    
    // Extract text and confidence
    const text = result.data.text.trim();
    const confidence = result.data.confidence;
    
    // Extract medicine name (first line or first significant text)
    const lines = text.split('\n').filter(line => line.trim().length > 0);
    
    // Find potential medicine name (typically on first line or with keywords)
    let medicineName = lines.length > 0 ? lines[0] : text;
    
    if (!medicineName || medicineName.length === 0) {
      return {
        medicineName: "Unknown medicine",
        confidence: 0
      };
    }
    
    // Clean up the medicine name
    // Remove dosage info and common words that wouldn't be part of name
    medicineName = medicineName
      .replace(/\d+\s*mg/gi, '') // Remove dosage
      .replace(/tablet(s)?|capsule(s)?|pill(s)?/gi, '') // Remove common form words
      .trim();
    
    return {
      medicineName: medicineName.length > 0 ? medicineName : "Unknown medicine",
      confidence: confidence
    };
  } catch (error) {
    console.error("OCR processing error:", error);
    throw new Error("Failed to process image: " + (error instanceof Error ? error.message : String(error)));
  }
}
