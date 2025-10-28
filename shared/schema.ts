import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const diseaseDetections = pgTable("disease_detections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  imagePath: text("image_path").notNull(),
  diseaseName: text("disease_name").notNull(),
  confidence: integer("confidence").notNull(),
  severity: text("severity").notNull(),
  feedback: text("feedback"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertDiseaseDetectionSchema = createInsertSchema(diseaseDetections).omit({
  id: true,
  createdAt: true,
});

export type InsertDiseaseDetection = z.infer<typeof insertDiseaseDetectionSchema>;
export type DiseaseDetection = typeof diseaseDetections.$inferSelect;

export const expertQueries = pgTable("expert_queries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  location: text("location").notNull(),
  crop: text("crop").notNull(),
  issue: text("issue").notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertExpertQuerySchema = createInsertSchema(expertQueries).omit({
  id: true,
  createdAt: true,
  status: true,
});

export type InsertExpertQuery = z.infer<typeof insertExpertQuerySchema>;
export type ExpertQuery = typeof expertQueries.$inferSelect;

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: text("session_id").notNull(),
  role: text("role").notNull(),
  content: text("content").notNull(),
  language: text("language").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;

export interface DiseaseInfo {
  name: string;
  crop: "blackgram" | "chickpea";
  symptoms: string[];
  prevention: string[];
  treatment: {
    chemical: string[];
    organic: string[];
    cultural: string[];
  };
  images: {
    healthy: string;
    infected: string;
  };
}
