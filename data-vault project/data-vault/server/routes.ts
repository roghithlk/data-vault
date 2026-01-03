import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  await setupAuth(app);
  registerAuthRoutes(app);

  app.get(api.secrets.list.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const secrets = await storage.getSecrets(userId);
    res.json(secrets);
  });

  app.post(api.secrets.create.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.secrets.create.input.parse(req.body);
      const userId = (req.user as any).claims.sub;
      const secret = await storage.createSecret(userId, input);
      res.status(201).json(secret);
    } catch (err) {
       res.status(400).json({ message: "Invalid input" });
    }
  });

  app.delete(api.secrets.delete.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const id = Number(req.params.id);
    await storage.deleteSecret(id, userId);
    res.status(204).send();
  });

  return httpServer;
}
