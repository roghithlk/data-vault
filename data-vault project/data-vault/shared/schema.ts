export * from "./models/auth";
import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const secrets = pgTable("secrets", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(), // Links to Replit Auth user ID
  title: text("title").notNull(),
  encryptedContent: text("encrypted_content").notNull(),
  fileName: text("file_name"),
  fileType: text("file_type"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSecretSchema = createInsertSchema(secrets).pick({
  title: true,
  encryptedContent: true,
  fileName: true,
  fileType: true,
});

export type Secret = typeof secrets.$inferSelect;
export type InsertSecret = z.infer<typeof insertSecretSchema>;
