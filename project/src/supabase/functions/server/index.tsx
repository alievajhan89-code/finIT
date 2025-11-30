import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js@2";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Create Supabase client for auth
const getSupabaseClient = () => {
  return createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );
};

// Helper to verify user
const verifyUser = async (authHeader: string | null) => {
  if (!authHeader) return null;
  const accessToken = authHeader.split(' ')[1];
  const supabase = getSupabaseClient();
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) return null;
  return user;
};

// Health check endpoint
app.get("/make-server-f394e66d/health", (c) => {
  return c.json({ status: "ok" });
});

// Sign up endpoint
app.post("/make-server-f394e66d/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    if (!email || !password || !name) {
      return c.json({ error: "Email, password, and name are required" }, 400);
    }

    const supabase = getSupabaseClient();
    
    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log(`Error creating user during signup: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    // Store user profile in KV store
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      createdAt: new Date().toISOString()
    });

    return c.json({ 
      success: true, 
      user: { id: data.user.id, email, name } 
    });
  } catch (error) {
    console.log(`Error in signup endpoint: ${error}`);
    return c.json({ error: "Signup failed" }, 500);
  }
});

// Get user profile
app.get("/make-server-f394e66d/user", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const profile = await kv.get(`user:${user.id}`);
    return c.json({ user: profile });
  } catch (error) {
    console.log(`Error getting user profile: ${error}`);
    return c.json({ error: "Failed to get user profile" }, 500);
  }
});

// Add transaction
app.post("/make-server-f394e66d/transactions", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { type, amount, category, description, date } = await c.req.json();
    
    const transactionId = crypto.randomUUID();
    const transaction = {
      id: transactionId,
      userId: user.id,
      type,
      amount: parseFloat(amount),
      category,
      description,
      date: date || new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    await kv.set(`transactions:${user.id}:${transactionId}`, transaction);

    return c.json({ success: true, transaction });
  } catch (error) {
    console.log(`Error adding transaction: ${error}`);
    return c.json({ error: "Failed to add transaction" }, 500);
  }
});

// Get transactions
app.get("/make-server-f394e66d/transactions", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const transactions = await kv.getByPrefix(`transactions:${user.id}:`);
    return c.json({ transactions: transactions || [] });
  } catch (error) {
    console.log(`Error getting transactions: ${error}`);
    return c.json({ error: "Failed to get transactions" }, 500);
  }
});

// Delete transaction
app.delete("/make-server-f394e66d/transactions/:id", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const transactionId = c.req.param('id');
    await kv.del(`transactions:${user.id}:${transactionId}`);

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error deleting transaction: ${error}`);
    return c.json({ error: "Failed to delete transaction" }, 500);
  }
});

// Update course progress
app.post("/make-server-f394e66d/course-progress", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { courseId, lessonId, completed } = await c.req.json();
    
    const key = `course-progress:${user.id}:${courseId}`;
    let progress = await kv.get(key) || { 
      userId: user.id, 
      courseId, 
      completedLessons: [],
      lastAccessed: new Date().toISOString()
    };

    if (completed && !progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
    } else if (!completed && progress.completedLessons.includes(lessonId)) {
      progress.completedLessons = progress.completedLessons.filter((id: string) => id !== lessonId);
    }
    
    progress.lastAccessed = new Date().toISOString();
    await kv.set(key, progress);

    return c.json({ success: true, progress });
  } catch (error) {
    console.log(`Error updating course progress: ${error}`);
    return c.json({ error: "Failed to update course progress" }, 500);
  }
});

// Get course progress
app.get("/make-server-f394e66d/course-progress", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const courseId = c.req.query('courseId');
    if (courseId) {
      const progress = await kv.get(`course-progress:${user.id}:${courseId}`);
      return c.json({ progress });
    }

    const allProgress = await kv.getByPrefix(`course-progress:${user.id}:`);
    return c.json({ progress: allProgress || [] });
  } catch (error) {
    console.log(`Error getting course progress: ${error}`);
    return c.json({ error: "Failed to get course progress" }, 500);
  }
});

// Submit quiz result
app.post("/make-server-f394e66d/quiz-results", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { courseId, score, totalQuestions, answers } = await c.req.json();
    
    const resultId = crypto.randomUUID();
    const result = {
      id: resultId,
      userId: user.id,
      courseId,
      score,
      totalQuestions,
      percentage: (score / totalQuestions) * 100,
      answers,
      submittedAt: new Date().toISOString()
    };

    await kv.set(`quiz-results:${user.id}:${courseId}:${resultId}`, result);

    return c.json({ success: true, result });
  } catch (error) {
    console.log(`Error submitting quiz result: ${error}`);
    return c.json({ error: "Failed to submit quiz result" }, 500);
  }
});

// Get quiz results
app.get("/make-server-f394e66d/quiz-results", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const courseId = c.req.query('courseId');
    const prefix = courseId 
      ? `quiz-results:${user.id}:${courseId}:`
      : `quiz-results:${user.id}:`;
    
    const results = await kv.getByPrefix(prefix);
    return c.json({ results: results || [] });
  } catch (error) {
    console.log(`Error getting quiz results: ${error}`);
    return c.json({ error: "Failed to get quiz results" }, 500);
  }
});

// Add goal
app.post("/make-server-f394e66d/goals", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { name, targetAmount, currentAmount, deadline } = await c.req.json();
    
    const goalId = crypto.randomUUID();
    const goal = {
      id: goalId,
      userId: user.id,
      name,
      targetAmount: parseFloat(targetAmount),
      currentAmount: parseFloat(currentAmount),
      deadline,
      createdAt: new Date().toISOString()
    };

    await kv.set(`goals:${user.id}:${goalId}`, goal);

    return c.json({ success: true, goal });
  } catch (error) {
    console.log(`Error adding goal: ${error}`);
    return c.json({ error: "Failed to add goal" }, 500);
  }
});

// Get goals
app.get("/make-server-f394e66d/goals", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const goals = await kv.getByPrefix(`goals:${user.id}:`);
    return c.json({ goals: goals || [] });
  } catch (error) {
    console.log(`Error getting goals: ${error}`);
    return c.json({ error: "Failed to get goals" }, 500);
  }
});

// Update goal
app.put("/make-server-f394e66d/goals/:id", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const goalId = c.req.param('id');
    const { currentAmount } = await c.req.json();
    
    const goal = await kv.get(`goals:${user.id}:${goalId}`);
    if (!goal) {
      return c.json({ error: "Goal not found" }, 404);
    }

    goal.currentAmount = parseFloat(currentAmount);
    await kv.set(`goals:${user.id}:${goalId}`, goal);

    return c.json({ success: true, goal });
  } catch (error) {
    console.log(`Error updating goal: ${error}`);
    return c.json({ error: "Failed to update goal" }, 500);
  }
});

// Delete goal
app.delete("/make-server-f394e66d/goals/:id", async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const goalId = c.req.param('id');
    await kv.del(`goals:${user.id}:${goalId}`);

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error deleting goal: ${error}`);
    return c.json({ error: "Failed to delete goal" }, 500);
  }
});

Deno.serve(app.fetch);