import {
  users,
  posts,
  userSettings,
  analytics,
  type User,
  type UpsertUser,
  type Post,
  type InsertPost,
  type UserSettings,
  type InsertUserSettings,
  type Analytics,
  type InsertAnalytics,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lte, count, sum } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserPreferences(userId: string, preferences: { language?: string; theme?: string; timezone?: string }): Promise<User>;
  
  // Posts operations
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: string, updates: Partial<Post>): Promise<Post>;
  getUserPosts(userId: string, limit?: number): Promise<Post[]>;
  getScheduledPosts(userId: string): Promise<Post[]>;
  getPostById(id: string): Promise<Post | undefined>;
  deletePost(id: string): Promise<void>;
  
  // User settings operations
  getUserSettings(userId: string): Promise<UserSettings | undefined>;
  upsertUserSettings(userId: string, settings: InsertUserSettings): Promise<UserSettings>;
  
  // Analytics operations
  createAnalytics(analytics: InsertAnalytics): Promise<Analytics>;
  getUserAnalytics(userId: string, days?: number): Promise<Analytics[]>;
  getPostAnalytics(postId: string): Promise<Analytics[]>;
  
  // Dashboard data
  getDashboardStats(userId: string): Promise<{
    totalPosts: number;
    scheduledPosts: number;
    totalEngagement: number;
    platformBreakdown: Record<string, { posts: number; engagement: number }>;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserPreferences(userId: string, preferences: { language?: string; theme?: string; timezone?: string }): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...preferences, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Posts operations
  async createPost(post: InsertPost): Promise<Post> {
    const [newPost] = await db.insert(posts).values(post).returning();
    return newPost;
  }

  async updatePost(id: string, updates: Partial<Post>): Promise<Post> {
    const [updatedPost] = await db
      .update(posts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(posts.id, id))
      .returning();
    return updatedPost;
  }

  async getUserPosts(userId: string, limit = 50): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(eq(posts.userId, userId))
      .orderBy(desc(posts.createdAt))
      .limit(limit);
  }

  async getScheduledPosts(userId: string): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(and(eq(posts.userId, userId), eq(posts.status, 'scheduled')))
      .orderBy(posts.scheduledAt);
  }

  async getPostById(id: string): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    return post;
  }

  async deletePost(id: string): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }

  // User settings operations
  async getUserSettings(userId: string): Promise<UserSettings | undefined> {
    const [settings] = await db
      .select()
      .from(userSettings)
      .where(eq(userSettings.userId, userId));
    return settings;
  }

  async upsertUserSettings(userId: string, settings: InsertUserSettings): Promise<UserSettings> {
    const [newSettings] = await db
      .insert(userSettings)
      .values({ ...settings, userId })
      .onConflictDoUpdate({
        target: userSettings.userId,
        set: {
          ...settings,
          updatedAt: new Date(),
        },
      })
      .returning();
    return newSettings;
  }

  // Analytics operations
  async createAnalytics(analyticsData: InsertAnalytics): Promise<Analytics> {
    const [newAnalytics] = await db.insert(analytics).values(analyticsData).returning();
    return newAnalytics;
  }

  async getUserAnalytics(userId: string, days = 30): Promise<Analytics[]> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    return await db
      .select()
      .from(analytics)
      .where(and(
        eq(analytics.userId, userId),
        gte(analytics.recordedAt, startDate)
      ))
      .orderBy(desc(analytics.recordedAt));
  }

  async getPostAnalytics(postId: string): Promise<Analytics[]> {
    return await db
      .select()
      .from(analytics)
      .where(eq(analytics.postId, postId))
      .orderBy(desc(analytics.recordedAt));
  }

  // Dashboard data
  async getDashboardStats(userId: string): Promise<{
    totalPosts: number;
    scheduledPosts: number;
    totalEngagement: number;
    platformBreakdown: Record<string, { posts: number; engagement: number }>;
  }> {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    // Get total posts
    const [totalPostsResult] = await db
      .select({ count: count() })
      .from(posts)
      .where(and(
        eq(posts.userId, userId),
        gte(posts.createdAt, thirtyDaysAgo)
      ));

    // Get scheduled posts
    const [scheduledPostsResult] = await db
      .select({ count: count() })
      .from(posts)
      .where(and(
        eq(posts.userId, userId),
        eq(posts.status, 'scheduled')
      ));

    // Get analytics for engagement
    const analyticsData = await db
      .select()
      .from(analytics)
      .where(and(
        eq(analytics.userId, userId),
        gte(analytics.recordedAt, thirtyDaysAgo)
      ));

    const totalEngagement = analyticsData.reduce((sum, record) => 
      sum + (record.likes || 0) + (record.shares || 0) + (record.comments || 0), 0
    );

    // Platform breakdown
    const platformBreakdown: Record<string, { posts: number; engagement: number }> = {};
    
    analyticsData.forEach(record => {
      if (!platformBreakdown[record.platform]) {
        platformBreakdown[record.platform] = { posts: 0, engagement: 0 };
      }
      platformBreakdown[record.platform].posts += 1;
      platformBreakdown[record.platform].engagement += 
        (record.likes || 0) + (record.shares || 0) + (record.comments || 0);
    });

    return {
      totalPosts: totalPostsResult.count,
      scheduledPosts: scheduledPostsResult.count,
      totalEngagement,
      platformBreakdown,
    };
  }
}

export const storage = new DatabaseStorage();
