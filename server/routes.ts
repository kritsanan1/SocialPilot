import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { createAyrshareService, AyrshareService } from "./services/ayrshare";
import { insertPostSchema, insertUserSettingsSchema, updateUserSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User preferences
  app.patch('/api/user/preferences', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const updates = updateUserSchema.parse(req.body);
      const user = await storage.updateUserPreferences(userId, {
        language: updates.language || undefined,
        theme: updates.theme || undefined,
        timezone: updates.timezone || undefined,
      });
      res.json(user);
    } catch (error) {
      console.error("Error updating user preferences:", error);
      res.status(400).json({ message: "Failed to update preferences" });
    }
  });

  // User settings (Ayrshare API key, etc.)
  app.get('/api/user/settings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const settings = await storage.getUserSettings(userId);
      res.json(settings || {});
    } catch (error) {
      console.error("Error fetching user settings:", error);
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.post('/api/user/settings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const settings = insertUserSettingsSchema.parse(req.body);
      const updatedSettings = await storage.upsertUserSettings(userId, {
        ...settings,
        userId,
        ayrshareApiKey: settings.ayrshareApiKey || undefined,
        defaultProfileKey: settings.defaultProfileKey || undefined,
        defaultPlatforms: settings.defaultPlatforms || undefined,
        notificationsEnabled: settings.notificationsEnabled ?? undefined,
        autoPostingEnabled: settings.autoPostingEnabled ?? undefined,
      });
      res.json(updatedSettings);
    } catch (error) {
      console.error("Error updating user settings:", error);
      res.status(400).json({ message: "Failed to update settings" });
    }
  });

  // Posts routes
  app.post('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const postData = insertPostSchema.parse(req.body);
      
      // Get user's Ayrshare API key
      const userSettings = await storage.getUserSettings(userId);
      const apiKey = userSettings?.ayrshareApiKey || process.env.AYRSHARE_API_KEY;
      
      if (!apiKey) {
        return res.status(400).json({ message: "Ayrshare API key not configured" });
      }

      // Create post in database first
      const post = await storage.createPost({
        ...postData,
        userId,
        status: postData.scheduledAt ? 'scheduled' : 'draft',
      });

      // If posting immediately or scheduling, send to Ayrshare
      if (postData.scheduledAt || req.body.publishNow) {
        try {
          const ayrshare = createAyrshareService(apiKey, postData.profileKey || undefined);
          const ayrshareResponse = await ayrshare.createPost({
            post: postData.content,
            platforms: postData.platforms,
            mediaUrls: postData.mediaUrls || undefined,
            scheduleDate: postData.scheduledAt?.toISOString(),
            profileKey: postData.profileKey || undefined,
          });

          if (ayrshareResponse.status === 'success') {
            // Update post with Ayrshare ID and status
            const updatedPost = await storage.updatePost(post.id, {
              ayrsharePostId: ayrshareResponse.id,
              status: postData.scheduledAt ? 'scheduled' : 'published',
              publishedAt: postData.scheduledAt ? undefined : new Date(),
            });
            res.json(updatedPost);
          } else {
            // Update post status to failed
            await storage.updatePost(post.id, { status: 'failed' });
            res.status(400).json({ message: "Failed to create post in Ayrshare", errors: ayrshareResponse.errors });
          }
        } catch (ayrshareError) {
          console.error("Ayrshare API error:", ayrshareError);
          await storage.updatePost(post.id, { status: 'failed' });
          res.status(500).json({ message: "Failed to publish post" });
        }
      } else {
        res.json(post);
      }
    } catch (error) {
      console.error("Error creating post:", error);
      res.status(400).json({ message: "Failed to create post" });
    }
  });

  app.get('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = req.query.limit ? parseInt(req.query.limit) : 50;
      const posts = await storage.getUserPosts(userId, limit);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching posts:", error);
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  app.get('/api/posts/scheduled', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const posts = await storage.getScheduledPosts(userId);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching scheduled posts:", error);
      res.status(500).json({ message: "Failed to fetch scheduled posts" });
    }
  });

  app.get('/api/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const post = await storage.getPostById(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      // Check if user owns the post
      const userId = req.user.claims.sub;
      if (post.userId !== userId) {
        return res.status(403).json({ message: "Access denied" });
      }
      
      res.json(post);
    } catch (error) {
      console.error("Error fetching post:", error);
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });

  app.delete('/api/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const post = await storage.getPostById(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      // Check if user owns the post
      const userId = req.user.claims.sub;
      if (post.userId !== userId) {
        return res.status(403).json({ message: "Access denied" });
      }

      // If post was published to Ayrshare, try to delete it there too
      if (post.ayrsharePostId) {
        try {
          const userSettings = await storage.getUserSettings(userId);
          const apiKey = userSettings?.ayrshareApiKey || process.env.AYRSHARE_API_KEY;
          
          if (apiKey) {
            const ayrshare = createAyrshareService(apiKey, post.profileKey || undefined);
            await ayrshare.deletePost(post.ayrsharePostId);
          }
        } catch (ayrshareError) {
          console.error("Failed to delete from Ayrshare:", ayrshareError);
          // Continue with local deletion even if Ayrshare deletion fails
        }
      }

      await storage.deletePost(req.params.id);
      res.json({ message: "Post deleted successfully" });
    } catch (error) {
      console.error("Error deleting post:", error);
      res.status(500).json({ message: "Failed to delete post" });
    }
  });

  // Analytics routes
  app.get('/api/analytics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const days = req.query.days ? parseInt(req.query.days) : 30;
      const analytics = await storage.getUserAnalytics(userId, days);
      res.json(analytics);
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  app.get('/api/analytics/dashboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const stats = await storage.getDashboardStats(userId);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Ayrshare history sync
  app.post('/api/sync/history', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userSettings = await storage.getUserSettings(userId);
      const apiKey = userSettings?.ayrshareApiKey || process.env.AYRSHARE_API_KEY;
      
      if (!apiKey) {
        return res.status(400).json({ message: "Ayrshare API key not configured" });
      }

      const ayrshare = createAyrshareService(apiKey, userSettings?.defaultProfileKey || undefined);
      const history = await ayrshare.getHistory();
      
      if (history.status === 'success' && history.posts) {
        // Process and store analytics from history
        for (const post of history.posts) {
          // Create analytics records if they don't exist
          await storage.createAnalytics({
            userId,
            platform: post.platform,
            likes: post.likes || 0,
            shares: post.shares || 0,
            comments: post.comments || 0,
            reach: post.reach || 0,
            impressions: post.impressions || 0,
            clickThroughs: post.clickThroughs || 0,
          });
        }
      }
      
      res.json({ message: "History synced successfully", data: history });
    } catch (error) {
      console.error("Error syncing history:", error);
      res.status(500).json({ message: "Failed to sync history" });
    }
  });

  // WebSocket for real-time updates
  const httpServer = createServer(app);
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws: WebSocket, req) => {
    console.log('WebSocket client connected');
    
    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());
        
        if (data.type === 'subscribe' && data.userId) {
          // Associate the WebSocket with a user for targeted updates
          (ws as any).userId = data.userId;
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });
  });

  // Function to broadcast updates to specific user
  const broadcastToUser = (userId: string, data: any) => {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN && (client as any).userId === userId) {
        client.send(JSON.stringify(data));
      }
    });
  };

  // Store the broadcast function for use in other parts of the app
  (app as any).broadcastToUser = broadcastToUser;

  return httpServer;
}
