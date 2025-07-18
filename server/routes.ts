import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertUserProfileSchema, insertAiModelSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid user data", details: error.errors });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // User Profile routes
  app.get("/api/users/:id/profile", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const profile = await storage.getUserProfile(userId);
      if (!profile) {
        return res.status(404).json({ error: "Profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/users/:id/profile", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const profileData = insertUserProfileSchema.parse({ 
        ...req.body, 
        userId 
      });
      const profile = await storage.createUserProfile(profileData);
      res.status(201).json(profile);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid profile data", details: error.errors });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // AI Models routes (for CycleCompass project)
  app.get("/api/ai-models", async (req, res) => {
    try {
      const models = await storage.getAiModels();
      res.json(models);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/ai-models/active", async (req, res) => {
    try {
      const model = await storage.getActiveAiModel();
      if (!model) {
        return res.status(404).json({ error: "No active AI model found" });
      }
      res.json(model);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/ai-models", async (req, res) => {
    try {
      const modelData = insertAiModelSchema.parse(req.body);
      const model = await storage.createAiModel(modelData);
      res.status(201).json(model);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid model data", details: error.errors });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Demo data route based on Firebase structure
  app.post("/api/demo-data", async (req, res) => {
    try {
      // Create demo user based on Firebase example from screenshot
      const demoUser = await storage.createUser({
        uid: "wjhaJWwwkRYBZxapNyeVbuZ5jf12",
        email: "456456@gmail.com",
        displayName: null,
        photoURL: null,
        isGuest: false,
        subscriptionTier: "free"
      });

      // Create demo profile matching Firebase preferences structure
      const demoProfile = await storage.createUserProfile({
        userId: demoUser.id,
        preferences: {
          dataSharing: false,
          notifications: true,
          privacyLevel: "basic",
          theme: "light"
        },
        privacyLevel: "basic",
        theme: "light",
        dataSharing: false,
        notifications: true
      });

      // Create demo AI model for CycleCompass project
      const demoAiModel = await storage.createAiModel({
        name: "CycleCompass Prediction Engine",
        version: "1.0.0",
        accuracy: 87,
        trainingData: {
          cycleCount: 1500,
          features: ["cycle_length", "symptoms", "mood", "temperature", "flow_intensity"]
        },
        parameters: {
          algorithm: "lstm_neural_network",
          epochs: 150,
          learningRate: 0.001,
          regularization: 0.01
        },
        isActive: true
      });

      res.json({
        message: "Demo data created successfully",
        user: demoUser,
        profile: demoProfile,
        aiModel: demoAiModel
      });
    } catch (error) {
      console.error("Demo data creation error:", error);
      res.status(500).json({ error: "Failed to create demo data", details: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
