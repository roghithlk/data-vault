import { secrets, type Secret, type InsertSecret } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  getSecrets(userId: string): Promise<Secret[]>;
  createSecret(userId: string, secret: InsertSecret): Promise<Secret>;
  deleteSecret(id: number, userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getSecrets(userId: string): Promise<Secret[]> {
    return await db.select().from(secrets).where(eq(secrets.userId, userId)).orderBy(desc(secrets.createdAt));
  }

  async createSecret(userId: string, secret: InsertSecret): Promise<Secret> {
    const [newSecret] = await db.insert(secrets).values({ ...secret, userId }).returning();
    return newSecret;
  }

  async deleteSecret(id: number, userId: string): Promise<void> {
    await db.delete(secrets).where(and(eq(secrets.id, id), eq(secrets.userId, userId)));
  }
}

export const storage = new DatabaseStorage();
