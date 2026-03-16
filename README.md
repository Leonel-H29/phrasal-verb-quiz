# PhrasalPro — Phrasal Verb Quiz Application

A scalable, production-ready phrasal verb learning platform built with Next.js, TypeScript, and Prisma.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
The `.env` file is pre-configured for SQLite (no additional setup needed). For PostgreSQL, update `DATABASE_URL` in `.env`.

### 3. Set Up Database
```bash
npm run setup
```
This will:
- Generate Prisma client
- Push database schema
- Seed with 10 base verbs and 70+ phrasal verbs

### 4. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📋 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run setup` | Full DB setup (generate + push + seed) |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed database with phrasal verbs |
| `npm run db:studio` | Open Prisma Studio (DB GUI) |

---

## 🏗️ Architecture

```
phrasal-verb-quiz/
├── app/                      # Next.js App Router
│   ├── api/
│   │   └── verbs/
│   │       ├── route.ts      # GET /api/verbs
│   │       └── [slug]/
│   │           └── route.ts  # GET /api/verbs/[slug]
│   ├── verbs/
│   │   └── [verb]/
│   │       └── page.tsx      # Verb detail + quiz page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
│
├── components/
│   ├── ui/                   # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   └── ProgressBar.tsx
│   ├── verb/                 # Verb-related components
│   │   ├── VerbCard.tsx
│   │   └── PhrasalVerbList.tsx
│   └── quiz/                 # Quiz components
│       ├── QuizSection.tsx   # Quiz orchestrator
│       ├── FillInBlank.tsx
│       ├── MultipleChoice.tsx
│       └── ScoreCard.tsx
│
├── services/                 # Business logic layer
│   ├── verbService.ts
│   └── quizService.ts
│
├── repositories/             # Data access layer
│   ├── verbRepository.ts
│   └── questionRepository.ts
│
├── lib/                      # Shared utilities
│   ├── prisma.ts             # Prisma singleton
│   └── utils.ts              # Helper functions
│
├── types/                    # TypeScript types & DTOs
│   └── index.ts
│
└── prisma/
    ├── schema.prisma         # Database schema
    └── seed.ts               # Seed data
```

---

## 🧩 SOLID Principles Implementation

### Single Responsibility
- `VerbService` — only manages verb data retrieval
- `QuizService` — only handles quiz logic (shuffling, validation, scoring)
- `VerbRepository` / `QuestionRepository` — only interact with the database
- Each component has one clear purpose

### Open/Closed
- New base verbs can be added via the seed file or admin API without modifying core logic
- Question types are handled via polymorphism (FillInBlank / MultipleChoice components)

### Liskov Substitution
- `IVerbService` and `IQuizService` interfaces ensure implementations are interchangeable
- `IVerbRepository` and `IQuestionRepository` interfaces abstract data sources

### Interface Segregation
- Repositories have focused interfaces (findAll, findBySlug, etc.)
- Components receive only the props they need

### Dependency Inversion
- Services depend on repository interfaces, not concrete implementations
- Components consume service-layer DTOs, not raw Prisma models

---

## 🗄️ Database Schema

```
BaseVerb (1) ──────────── (N) PhrasalVerb
                                   │
                                   │ (1)
                                   │
                                (N) Question
                                   │
                                   │ (1)
                                   │
                                (N) Option
```

---

## 🎨 Features

- ✅ 10 base verbs with 7 phrasal verbs each (70+ total)
- ✅ Fill-in-the-blank questions
- ✅ Multiple choice questions (4 options)
- ✅ Difficulty levels (Beginner / Intermediate / Advanced)
- ✅ Quiz configuration (type, difficulty, question count)
- ✅ Randomized questions
- ✅ Instant feedback with explanations
- ✅ Score summary with review
- ✅ Restart quiz
- ✅ Filterable phrasal verb list
- ✅ REST API endpoints
- ✅ Dark theme with elegant typography

---

## 🔧 Switching to PostgreSQL

1. Update `.env`:
```
DATABASE_URL="postgresql://user:pass@localhost:5432/phrasal_verbs"
```

2. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

3. Run migrations:
```bash
npx prisma migrate dev --name init
npm run db:seed
```

---

## 📡 API Endpoints

### GET /api/verbs
Returns all base verbs with phrasal verb counts.

### GET /api/verbs/[slug]
Returns full verb detail with phrasal verbs and quiz questions.

**Query parameters:**
- `type` — `FILL_IN_BLANK` | `MULTIPLE_CHOICE`
- `difficulty` — `BEGINNER` | `INTERMEDIATE` | `ADVANCED`
- `count` — number of questions (default: all)

Example: `/api/verbs/run?type=MULTIPLE_CHOICE&difficulty=BEGINNER&count=5`

---

## 🚀 Extending the App

### Add a new base verb
Add an entry to the `verbData` array in `prisma/seed.ts` and re-run `npm run db:seed`.

### Add admin panel
Create `/app/admin` with protected routes and API handlers in `/app/api/admin/`.

### Add user authentication
Integrate NextAuth.js and add a `User` model to the Prisma schema.

### Add progress tracking
Add a `UserProgress` model linking users to quiz sessions and track scores over time.
