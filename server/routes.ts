import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { openai } from "./replit_integrations/audio/client"; // reusing client for text completions

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Set up authentication
  await setupAuth(app);
  registerAuthRoutes(app);

  // Doubt API
  app.post(api.doubt.ask.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.doubt.ask.input.parse(req.body);
      const userId = req.user.claims.sub;

      const messages: any[] = [
        {
          role: "system",
          content: `You are an expert AI teacher for Class 8 to 12 students in Hindi medium. 
          Analyze the student's question (image or text) and provide a step-by-step solution in simple Hindi.
          Also extract any important formulas used. Return the response in a structured JSON format:
          {
            "solution": "step by step Hindi solution with final answer highlighted in bold",
            "formulas": "formulas used, or None",
            "subjectTag": "Physics/Chemistry/Maths/Biology/English/General"
          }
          If simpleLanguage is true, use extremely simple analogies.`
        }
      ];

      let contentStr = "";
      if (input.text) contentStr += input.text + "\n";
      if (input.simpleLanguage) contentStr += "(Explain in simple language please.)";

      const userContent: any[] = [];
      if (contentStr) {
        userContent.push({ type: "text", text: contentStr });
      }
      
      if (input.image) {
        // If image provided as base64
        userContent.push({
          type: "image_url",
          image_url: { url: `data:image/jpeg;base64,${input.image}` }
        });
      }

      if (userContent.length === 0) {
        return res.status(400).json({ message: "Provide either text or image" });
      }

      messages.push({ role: "user", content: userContent });

      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages,
        response_format: { type: "json_object" }
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");

      // Save to history
      const history = await storage.addDoubtHistory({
        userId,
        imageUrl: input.image ? "uploaded_image" : null, // ideally save image to object storage, keeping it simple for now
        questionText: input.text || "Image Query",
        answerText: result.solution,
        formulasUsed: result.formulas,
        subjectTag: result.subjectTag || "General",
      });

      // Update profile stats
      let profile = await storage.getUserProfile(userId);
      if (!profile) profile = await storage.createUserProfile(userId);
      await storage.updateUserProfile(userId, {
        totalQuestionsSolved: profile.totalQuestionsSolved + 1,
        todayProgress: profile.todayProgress + 1,
      });

      res.status(200).json({
        solution: result.solution,
        formulas: result.formulas,
        historyId: history.id,
      });

    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error(err);
      res.status(500).json({ message: "Failed to process doubt" });
    }
  });

  app.get(api.doubt.history.path, isAuthenticated, async (req: any, res) => {
    try {
      const history = await storage.getDoubtHistory(req.user.claims.sub);
      res.json(history);
    } catch (err) {
      res.status(500).json({ message: "Error fetching history" });
    }
  });

  app.delete(api.doubt.deleteHistory.path, isAuthenticated, async (req: any, res) => {
    try {
      const id = Number(req.params.id);
      const success = await storage.deleteDoubtHistory(id, req.user.claims.sub);
      if (!success) return res.status(404).json({ message: "History not found" });
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ message: "Error deleting history" });
    }
  });

  // Profile API
  app.get(api.profile.get.path, isAuthenticated, async (req: any, res) => {
    try {
      let profile = await storage.getUserProfile(req.user.claims.sub);
      if (!profile) {
        profile = await storage.createUserProfile(req.user.claims.sub);
      }
      res.json(profile);
    } catch (err) {
      res.status(500).json({ message: "Error fetching profile" });
    }
  });

  app.patch(api.profile.update.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.profile.update.input.parse(req.body);
      const profile = await storage.updateUserProfile(req.user.claims.sub, input);
      res.json(profile);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Error updating profile" });
    }
  });

  app.get(api.profile.leaderboard.path, async (req, res) => {
    try {
      const leaderboard = await storage.getLeaderboard();
      const formatted = leaderboard.map(l => ({
        userId: l.userId,
        name: l.user.firstName ? `${l.user.firstName} ${l.user.lastName || ''}` : l.user.email || 'Anonymous',
        score: l.totalQuestionsSolved * 10 + l.totalMockTestsGiven * 50, // rough score formula
        badge: l.badge
      }));
      res.json(formatted);
    } catch (err) {
      res.status(500).json({ message: "Error fetching leaderboard" });
    }
  });

  // Exam API
  app.get(api.exam.subjects.path, isAuthenticated, async (req, res) => {
    const classLvl = Number(req.params.class);
    const subjects = await storage.getSubjectsByClass(classLvl);
    res.json(subjects);
  });

  app.get(api.exam.chapters.path, isAuthenticated, async (req, res) => {
    const chapters = await storage.getChaptersBySubject(Number(req.params.subjectId));
    res.json(chapters);
  });

  app.get(api.exam.chapterDetails.path, isAuthenticated, async (req, res) => {
    const chapter = await storage.getChapter(Number(req.params.id));
    if (!chapter) return res.status(404).json({ message: "Chapter not found" });
    res.json(chapter);
  });

  app.post(api.exam.submitMockTest.path, isAuthenticated, async (req: any, res) => {
    try {
      // Coerce numeric inputs safely
      const schemaWithCoercion = api.exam.submitMockTest.input.extend({
        chapterId: z.coerce.number(),
        score: z.coerce.number(),
        totalQuestions: z.coerce.number(),
      });
      const input = schemaWithCoercion.parse(req.body);
      const test = await storage.addMockTest({ ...input, userId: req.user.claims.sub });

      // Update profile
      let profile = await storage.getUserProfile(req.user.claims.sub);
      if (profile) {
        await storage.updateUserProfile(req.user.claims.sub, {
          totalMockTestsGiven: profile.totalMockTestsGiven + 1
        });
      }

      res.status(201).json(test);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to submit test" });
    }
  });

  app.get("/api/exam/analysis", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const recentTests = await storage.getMockTests(userId);
      
      if (recentTests.length === 0) {
        return res.json({ suggestion: "अभी तक कोई टेस्ट नहीं दिया गया है। अपनी तैयारी शुरू करने के लिए एक मॉक टेस्ट दें!" });
      }

      // Filter tests with mistakes
      const testsWithMistakes = recentTests.filter(t => t.score < t.totalQuestions).slice(0, 5);
      
      if (testsWithMistakes.length === 0) {
        return res.json({ suggestion: "शानदार! आपके हालिया टेस्ट में कोई गलती नहीं है। अगले अध्याय की ओर बढ़ें!" });
      }

      // Simple AI analysis using OpenAI
      const mistakeSummary = await Promise.all(testsWithMistakes.map(async t => {
        const chapter = await storage.getChapter(t.chapterId);
        return `Chapter: ${chapter?.title}, Score: ${t.score}/${t.totalQuestions}, Mistakes: ${t.mistakes || 'Not specified'}`;
      }));

      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [
          {
            role: "system",
            content: "You are an AI Study Counselor for Hindi medium students. Based on the provided mock test history, suggest exactly one chapter the student should revise most urgently. Provide the reason in simple Hindi."
          },
          {
            role: "user",
            content: `Recent Mock Test Performance:\n${mistakeSummary.join("\n")}\n\nSuggest revision focus in Hindi.`
          }
        ],
        response_format: { type: "json_object" }
      });

      const result = JSON.parse(response.choices[0].message.content || '{"suggestion": "विशेष अध्याय पर ध्यान दें।"}');
      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to generate analysis" });
    }
  });

  // Seed data function to populate initial subjects and chapters
  async function seedDatabase() {
    const existingClass10 = await storage.getSubjectsByClass(10);
    if (existingClass10.length === 0) {
      const { db } = await import("./db");
      const { subjects, chapters } = await import("@shared/schema");
      const classes = [8, 9, 10, 11, 12];
      const subjectNames = ["Physics", "Chemistry", "Maths", "Biology", "English"];
      
      for (const cls of classes) {
        for (const sub of subjectNames) {
          const [insertedSub] = await db.insert(subjects).values({ name: sub, class: cls }).returning();
          
          // Seed a few dummy chapters for each subject
          await db.insert(chapters).values([
            {
              subjectId: insertedSub.id,
              title: "Chapter 1: Basics (Hindi)",
              importantQuestions: JSON.stringify(["Q1: Define the core concept?", "Q2: Give examples."]),
              shortAnswers: JSON.stringify(["Ans1: It is a basic concept.", "Ans2: Example 1, Example 2."]),
              longAnswers: JSON.stringify(["LongAns1: A detailed explanation with derivations..."]),
              mcqs: JSON.stringify([{q: "What is X?", options: ["A", "B", "C", "D"], ans: "A"}]),
              importantFormulas: "F = ma\nE = mc^2"
            },
            {
              subjectId: insertedSub.id,
              title: "Chapter 2: Advanced Topics (Hindi)",
              importantQuestions: JSON.stringify(["Q1: Advanced question?", "Q2: Derive formula."]),
              shortAnswers: JSON.stringify(["Ans1: Advanced answer.", "Ans2: Derivation steps."]),
              longAnswers: JSON.stringify(["LongAns1: Complex explanation..."]),
              mcqs: JSON.stringify([{q: "What is Y?", options: ["W", "X", "Y", "Z"], ans: "Y"}]),
              importantFormulas: "v = u + at"
            }
          ]);
        }
      }
      console.log("Database seeded with subjects and chapters.");
    }
  }

  // Run seeder asynchronously
  seedDatabase().catch(console.error);

  return httpServer;
}
