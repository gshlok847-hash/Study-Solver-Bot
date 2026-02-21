# DoubtSnap AI

## Overview

DoubtSnap AI is an educational web application targeted at Class 8–12 Hindi-medium students. Students can snap a photo of any question (or type it) and receive instant, step-by-step AI-generated solutions in Hindi. The app also features an Exam Mode with subject/chapter browsing, mock tests, user profiles with gamification (streaks, badges, leaderboard), and AI-powered study analysis.

The application follows a full-stack TypeScript monorepo pattern with a React frontend, Express backend, PostgreSQL database, and OpenAI-powered AI features via Replit AI Integrations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Monorepo Structure

The project uses a single repository with three main directories:
- `client/` — React frontend (SPA)
- `server/` — Express backend (API server)
- `shared/` — Shared types, schemas, and route definitions used by both client and server

### Frontend Architecture

- **Framework**: React with TypeScript, bundled by Vite
- **Routing**: `wouter` (lightweight client-side router)
- **State/Data Fetching**: TanStack React Query for server state management
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Key Pages**: Landing (unauthenticated), Home (dashboard), AskDoubt (camera/text input), ExamMode (subject/chapter browser), ChapterDetail, Profile (stats/leaderboard)
- **Mobile-First Design**: Bottom navigation bar, mobile-optimized layouts, camera capture support with `capture="environment"`
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend Architecture

- **Framework**: Express.js with TypeScript, run via `tsx` in development
- **Build**: Custom build script using esbuild (server) + Vite (client), outputs to `dist/`
- **API Pattern**: All API routes prefixed with `/api/`. Route definitions are shared between client and server via `shared/routes.ts` with Zod validation schemas
- **Authentication**: Replit Auth via OpenID Connect (OIDC), using Passport.js with express-session backed by PostgreSQL (`connect-pg-simple`)
- **AI Integration**: OpenAI API (via Replit AI Integrations base URL) for doubt solving with vision capabilities (image + text analysis), returns structured JSON responses
- **Dev Server**: Vite dev server runs as middleware in development; in production, static files are served from `dist/public`

### Database

- **Database**: PostgreSQL (required, provisioned via Replit)
- **ORM**: Drizzle ORM with `drizzle-kit` for schema management
- **Schema Push**: Use `npm run db:push` to push schema changes (not migrations-based workflow)
- **Key Tables**:
  - `users` — User accounts (Replit Auth managed)
  - `sessions` — Express sessions (required for Replit Auth)
  - `user_profiles` — Gamification data (streak, badges, daily goals, stats)
  - `doubt_history` — Past questions and AI-generated solutions
  - `mock_tests` — Test results per chapter
  - `subjects` — Subject catalog by class level
  - `chapters` — Chapter content (formulas, Q&A, MCQs)
  - `conversations` / `messages` — Chat integration tables

### Replit Integrations

The `server/replit_integrations/` directory contains pre-built integration modules:
- **auth/** — Replit Auth setup (OIDC, session management, user storage). Do not modify the `sessions` or `users` tables.
- **audio/** — Voice recording, playback, and streaming utilities (client + server)
- **chat/** — Conversation/message CRUD with OpenAI completions
- **image/** — Image generation via `gpt-image-1`
- **batch/** — Batch processing with rate limiting and retries

### Key Scripts

- `npm run dev` — Start development server with hot reload
- `npm run build` — Build client (Vite) and server (esbuild) for production
- `npm start` — Run production build
- `npm run db:push` — Push Drizzle schema to PostgreSQL
- `npm run check` — TypeScript type checking

## External Dependencies

### Database
- **PostgreSQL** — Primary data store, connected via `DATABASE_URL` environment variable
- **connect-pg-simple** — Session storage in PostgreSQL

### AI / LLM
- **OpenAI API** (via Replit AI Integrations) — Powers doubt solving (vision + text), chat completions, image generation, text-to-speech, and speech-to-text
- Environment variables: `AI_INTEGRATIONS_OPENAI_API_KEY`, `AI_INTEGRATIONS_OPENAI_BASE_URL`

### Authentication
- **Replit Auth** (OpenID Connect) — User authentication
- Environment variables: `ISSUER_URL`, `REPL_ID`, `SESSION_SECRET`

### Key NPM Packages
- **drizzle-orm** / **drizzle-kit** — Database ORM and schema tooling
- **@tanstack/react-query** — Client-side data fetching and caching
- **wouter** — Lightweight client-side routing
- **zod** — Schema validation (shared between client and server)
- **framer-motion** — Animations
- **recharts** — Data visualization for study progress
- **canvas-confetti** — Celebration effects
- **date-fns** — Date formatting
- **passport** / **openid-client** — Authentication