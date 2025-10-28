import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { analyzeDiseaseImage, chatWithAssistant } from "./gemini";
import {
  insertDiseaseDetectionSchema,
  insertExpertQuerySchema,
  insertChatMessageSchema,
} from "@shared/schema";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Disease detection endpoint
  app.post("/api/detect-disease", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      const language = req.body.language || "en";
      const base64Image = req.file.buffer.toString("base64");
      const mimeType = req.file.mimetype;
      
      console.log(`Analyzing image for disease detection (${mimeType}, ${base64Image.length} bytes)`);

      const analysis = await analyzeDiseaseImage(base64Image, mimeType, language);
      
      const diseaseInfo = await storage.getDiseaseInfo(analysis.diseaseName);
      
      const detection = await storage.saveDiseaseDetection({
        imagePath: `data:${req.file.mimetype};base64,${base64Image.substring(0, 100)}...`,
        diseaseName: analysis.diseaseName,
        confidence: analysis.confidence,
        severity: analysis.severity,
        feedback: null,
      });

      res.json({
        detectionId: detection.id,
        diseaseName: analysis.diseaseName,
        confidence: analysis.confidence,
        severity: analysis.severity,
        diseaseInfo: diseaseInfo || null,
        uploadedImage: `data:${req.file.mimetype};base64,${base64Image}`,
      });
    } catch (error) {
      console.error("Error detecting disease:", error);
      res.status(500).json({ error: "Failed to analyze image" });
    }
  });

  // Feedback endpoint
  app.post("/api/feedback/:detectionId", async (req, res) => {
    try {
      const { detectionId } = req.params;
      const { feedback } = req.body;

      if (!["correct", "unsure", "incorrect"].includes(feedback)) {
        return res.status(400).json({ error: "Invalid feedback value" });
      }

      await storage.updateDetectionFeedback(detectionId, feedback);
      res.json({ success: true });
    } catch (error) {
      console.error("Error saving feedback:", error);
      res.status(500).json({ error: "Failed to save feedback" });
    }
  });

  // Expert connect endpoint
  app.post("/api/expert-connect", async (req, res) => {
    try {
      const validated = insertExpertQuerySchema.parse(req.body);
      const query = await storage.createExpertQuery(validated);
      res.json({ success: true, queryId: query.id });
    } catch (error) {
      console.error("Error creating expert query:", error);
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  // Chat endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, sessionId, language = "en" } = req.body;

      if (!message || !sessionId) {
        return res.status(400).json({ error: "Message and sessionId are required" });
      }

      await storage.saveChatMessage({
        sessionId,
        role: "user",
        content: message,
        language,
      });

      const history = await storage.getChatHistory(sessionId);
      const historyForAI = history.slice(-10).map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await chatWithAssistant(message, language, historyForAI);

      await storage.saveChatMessage({
        sessionId,
        role: "assistant",
        content: response,
        language,
      });

      res.json({ response });
    } catch (error) {
      console.error("Error in chat:", error);
      res.status(500).json({ error: "Failed to get chat response" });
    }
  });

  // Get all diseases
  app.get("/api/diseases", async (req, res) => {
    try {
      const diseases = await storage.getAllDiseases();
      res.json(diseases);
    } catch (error) {
      console.error("Error fetching diseases:", error);
      res.status(500).json({ error: "Failed to fetch diseases" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
