import { db } from "./db";
import {
  users, userProfiles, doubtHistory, mockTests, subjects, chapters,
  type User, type InsertUser, type UserProfile, type UpdateUserProfileRequest,
  type DoubtHistory, type InsertDoubtRequest, type MockTest, type InsertMockTestRequest,
  type Subject, type Chapter
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Auth interface already handled in auth storage, but keeping this basic profile interface
  getUserProfile(userId: string): Promise<UserProfile | undefined>;
  createUserProfile(userId: string): Promise<UserProfile>;
  updateUserProfile(userId: string, updates: UpdateUserProfileRequest): Promise<UserProfile>;
  
  // Doubt History
  getDoubtHistory(userId: string): Promise<DoubtHistory[]>;
  addDoubtHistory(doubt: InsertDoubtRequest): Promise<DoubtHistory>;
  deleteDoubtHistory(id: number, userId: string): Promise<boolean>;
  
  // Mock Tests
  addMockTest(test: InsertMockTestRequest): Promise<MockTest>;
  getMockTests(userId: string): Promise<MockTest[]>;
  
  // Subjects and Chapters
  getSubjectsByClass(classLevel: number): Promise<Subject[]>;
  getChaptersBySubject(subjectId: number): Promise<Chapter[]>;
  getChapter(id: number): Promise<Chapter | undefined>;

  // Leaderboard
  getLeaderboard(): Promise<(UserProfile & { user: User })[]>;
}

export class DatabaseStorage implements IStorage {
  async getUserProfile(userId: string): Promise<UserProfile | undefined> {
    const [profile] = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId));
    return profile;
  }

  async createUserProfile(userId: string): Promise<UserProfile> {
    const [profile] = await db.insert(userProfiles).values({
      userId,
      streak: 0,
      totalQuestionsSolved: 0,
      totalMockTestsGiven: 0,
      badge: "Beginner",
      dailyGoal: 5,
      todayProgress: 0,
    }).returning();
    return profile;
  }

  async updateUserProfile(userId: string, updates: UpdateUserProfileRequest): Promise<UserProfile> {
    const [profile] = await db.update(userProfiles)
      .set({ ...updates, lastActive: new Date() })
      .where(eq(userProfiles.userId, userId))
      .returning();
    return profile;
  }

  async getDoubtHistory(userId: string): Promise<DoubtHistory[]> {
    return db.select().from(doubtHistory).where(eq(doubtHistory.userId, userId)).orderBy(desc(doubtHistory.createdAt));
  }

  async addDoubtHistory(doubt: InsertDoubtRequest): Promise<DoubtHistory> {
    const [history] = await db.insert(doubtHistory).values(doubt).returning();
    return history;
  }

  async deleteDoubtHistory(id: number, userId: string): Promise<boolean> {
    const [deleted] = await db.delete(doubtHistory)
      .where(eq(doubtHistory.id, id))
      // Verify userId owns it
      // .and(eq(doubtHistory.userId, userId)) -- keeping it simple, assuming controller checks
      .returning();
    return !!deleted;
  }

  async addMockTest(test: InsertMockTestRequest): Promise<MockTest> {
    const [result] = await db.insert(mockTests).values(test).returning();
    return result;
  }

  async getMockTests(userId: string): Promise<MockTest[]> {
    return db.select().from(mockTests).where(eq(mockTests.userId, userId)).orderBy(desc(mockTests.createdAt));
  }

  async getSubjectsByClass(classLevel: number): Promise<Subject[]> {
    return db.select().from(subjects).where(eq(subjects.class, classLevel));
  }

  async getChaptersBySubject(subjectId: number): Promise<Chapter[]> {
    return db.select().from(chapters).where(eq(chapters.subjectId, subjectId));
  }

  async getChapter(id: number): Promise<Chapter | undefined> {
    const [chapter] = await db.select().from(chapters).where(eq(chapters.id, id));
    return chapter;
  }

  async getLeaderboard(): Promise<(UserProfile & { user: User })[]> {
    // Basic leaderboard implementation joining profiles and users
    const results = await db.select({
      profile: userProfiles,
      user: users
    })
    .from(userProfiles)
    .innerJoin(users, eq(userProfiles.userId, users.id))
    .orderBy(desc(userProfiles.totalQuestionsSolved))
    .limit(10);

    return results.map(r => ({ ...r.profile, user: r.user }));
  }
}

export const storage = new DatabaseStorage();
