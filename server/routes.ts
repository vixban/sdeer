import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.providers.list.path, async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const providers = await storage.getProviders(category);
      res.status(200).json(providers);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch providers" });
    }
  });

  app.get(api.providers.get.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
      }
      const provider = await storage.getProvider(id);
      if (!provider) {
        return res.status(404).json({ message: "Provider not found" });
      }
      res.status(200).json(provider);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch provider" });
    }
  });

  app.post(api.providers.create.path, async (req, res) => {
    try {
      const input = api.providers.create.input.parse(req.body);
      const newProvider = await storage.createProvider(input);
      res.status(201).json(newProvider);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to create provider" });
    }
  });

  app.put(api.providers.update.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
      }
      const input = api.providers.update.input.parse(req.body);
      const updated = await storage.updateProvider(id, input);
      if (!updated) {
        return res.status(404).json({ message: "Provider not found" });
      }
      res.status(200).json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to update provider" });
    }
  });

  app.delete(api.providers.delete.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
      }
      await storage.deleteProvider(id);
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ message: "Failed to delete provider" });
    }
  });

  // Seed the database with some example data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  try {
    const existing = await storage.getProviders();
    if (existing.length === 0) {
      await storage.createProvider({
        name: "John Doe",
        specialty: "Plumber",
        contactNumber: "555-0101",
        description: "Expert in pipe repairs, installations, and emergency plumbing services. 10+ years of experience.",
        isVerified: true
      });
      await storage.createProvider({
        name: "Jane Smith",
        specialty: "Electrician",
        contactNumber: "555-0102",
        description: "Licensed electrician for residential wiring, panel upgrades, and lighting installations.",
        isVerified: true
      });
      await storage.createProvider({
        name: "Mike Johnson",
        specialty: "Carpenter",
        contactNumber: "555-0103",
        description: "Custom cabinetry, furniture repair, and framing. Quick and reliable service.",
        isVerified: true
      });
      await storage.createProvider({
        name: "Sarah Williams",
        specialty: "Cleaner",
        contactNumber: "555-0104",
        description: "Deep cleaning, move-in/move-out cleaning, and regular housekeeping.",
        isVerified: true
      });
      await storage.createProvider({
        name: "David Brown",
        specialty: "Handyman",
        contactNumber: "555-0105",
        description: "General home maintenance, small repairs, and assembling furniture.",
        isVerified: false
      });
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
