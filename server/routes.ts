import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertEmailSignupSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Email signup endpoint
  app.post("/api/email-signup", async (req, res) => {
    try {
      const validatedData = insertEmailSignupSchema.parse(req.body);
      const emailSignup = await storage.createEmailSignup(validatedData);
      
      res.json({ 
        success: true, 
        message: "Thank you for signing up! We'll notify you when we launch.",
        id: emailSignup.id 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Invalid email address", 
          errors: error.errors 
        });
      } else if (error instanceof Error) {
        if (error.message.includes('unique constraint')) {
          res.status(409).json({ 
            message: "This email is already registered for updates" 
          });
        } else {
          res.status(500).json({ 
            message: error.message || "Failed to sign up for updates" 
          });
        }
      } else {
        res.status(500).json({ 
          message: "Internal server error" 
        });
      }
    }
  });

  // Get email signups count (optional endpoint for analytics)
  app.get("/api/email-signups/count", async (req, res) => {
    try {
      const count = await storage.getEmailSignupsCount();
      res.json({ count });
    } catch (error) {
      res.status(500).json({ 
        message: "Failed to get signup count" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
