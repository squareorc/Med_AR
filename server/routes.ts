import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { processImage, askQuestion, getChatHistory } from "./controllers/medicineController";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  // Medicine-related endpoints
  app.post("/api/medicine/process-image", processImage);
  app.post("/api/medicine/ask", askQuestion);
  app.get("/api/medicine/conversation/:conversationId", getChatHistory);

  const httpServer = createServer(app);

  return httpServer;
}
