import { z } from 'zod';
import {
  insertDoubtSchema,
  insertMockTestSchema,
  updateUserProfileSchema,
  doubtHistory,
  mockTests,
  userProfiles,
  subjects,
  chapters
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  doubt: {
    ask: {
      method: 'POST' as const,
      path: '/api/doubt/ask' as const,
      input: z.object({
        image: z.string().optional(), // base64
        text: z.string().optional(),
        simpleLanguage: z.boolean().optional(),
      }),
      responses: {
        200: z.object({
          solution: z.string(),
          formulas: z.string(),
          historyId: z.number(),
        }),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    history: {
      method: 'GET' as const,
      path: '/api/doubt/history' as const,
      responses: {
        200: z.array(z.custom<typeof doubtHistory.$inferSelect>()),
        401: errorSchemas.internal,
      },
    },
    deleteHistory: {
      method: 'DELETE' as const,
      path: '/api/doubt/history/:id' as const,
      responses: {
        200: z.object({ success: z.boolean() }),
        404: errorSchemas.notFound,
      },
    }
  },
  exam: {
    subjects: {
      method: 'GET' as const,
      path: '/api/exam/subjects/:class' as const,
      responses: {
        200: z.array(z.custom<typeof subjects.$inferSelect>()),
      },
    },
    chapters: {
      method: 'GET' as const,
      path: '/api/exam/chapters/:subjectId' as const,
      responses: {
        200: z.array(z.custom<typeof chapters.$inferSelect>()),
      },
    },
    chapterDetails: {
      method: 'GET' as const,
      path: '/api/exam/chapter/:id' as const,
      responses: {
        200: z.custom<typeof chapters.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    submitMockTest: {
      method: 'POST' as const,
      path: '/api/exam/mock-test' as const,
      input: insertMockTestSchema,
      responses: {
        201: z.custom<typeof mockTests.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
  profile: {
    get: {
      method: 'GET' as const,
      path: '/api/profile' as const,
      responses: {
        200: z.custom<typeof userProfiles.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    update: {
      method: 'PATCH' as const,
      path: '/api/profile' as const,
      input: updateUserProfileSchema,
      responses: {
        200: z.custom<typeof userProfiles.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    leaderboard: {
      method: 'GET' as const,
      path: '/api/leaderboard' as const,
      responses: {
        200: z.array(z.object({
          userId: z.string(),
          name: z.string(),
          score: z.number(),
          badge: z.string(),
        })),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
