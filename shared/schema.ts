import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Import Auth schemas
export * from "./models/auth";
import { users } from "./models/auth";

// Import Chat schemas
export * from "./models/chat";

// We have users and sessions from auth.ts
// We have conversations and messages from chat.ts

// Let's add models for the DoubtSnap AI features
export const subjects = pgTable("subjects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  class: integer("class").notNull(), // e.g., 8, 9, 10, 11, 12
});

export const chapters = pgTable("chapters", {
  id: serial("id").primaryKey(),
  subjectId: integer("subject_id").notNull().references(() => subjects.id),
  title: text("title").notNull(),
  importantQuestions: text("important_questions"),
  shortAnswers: text("short_answers"),
  longAnswers: text("long_answers"),
  mcqs: text("mcqs"), // JSON string
  importantFormulas: text("important_formulas"),
});

export const doubtHistory = pgTable("doubt_history", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  imageUrl: text("image_url"),
  questionText: text("question_text"),
  answerText: text("answer_text").notNull(),
  formulasUsed: text("formulas_used"),
  subjectTag: text("subject_tag"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const mockTests = pgTable("mock_tests", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  chapterId: integer("chapter_id").notNull().references(() => chapters.id),
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  weakTopics: text("weak_topics"),
  mistakes: text("mistakes"), // Detailed JSON of mistakes for AI analysis
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userProfiles = pgTable("user_profiles", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique().references(() => users.id),
  streak: integer("streak").default(0).notNull(),
  totalQuestionsSolved: integer("total_questions_solved").default(0).notNull(),
  totalMockTestsGiven: integer("total_mock_tests_given").default(0).notNull(),
  badge: text("badge").default("Beginner").notNull(), // Beginner, Learner, Topper, Champion
  lastActive: timestamp("last_active").defaultNow().notNull(),
  dailyGoal: integer("daily_goal").default(5).notNull(), // e.g., 5 questions per day
  todayProgress: integer("today_progress").default(0).notNull(),
});

// Zod schemas
export const insertDoubtSchema = createInsertSchema(doubtHistory).omit({ id: true, createdAt: true });
export const insertMockTestSchema = createInsertSchema(mockTests).omit({ id: true, createdAt: true });
export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({ id: true });
export const updateUserProfileSchema = insertUserProfileSchema.partial();

export type Subject = typeof subjects.$inferSelect;
export type Chapter = typeof chapters.$inferSelect;
export type DoubtHistory = typeof doubtHistory.$inferSelect;
export type MockTest = typeof mockTests.$inferSelect;
export type UserProfile = typeof userProfiles.$inferSelect;

export type InsertDoubtRequest = z.infer<typeof insertDoubtSchema>;
export type InsertMockTestRequest = z.infer<typeof insertMockTestSchema>;
export type UpdateUserProfileRequest = z.infer<typeof updateUserProfileSchema>;

// API request/response types
export interface AskQuestionRequest {
  image?: string; // base64
  text?: string;
  simpleLanguage?: boolean;
}

export interface AskQuestionResponse {
  solution: string;
  formulas: string;
  historyId: number;
}
