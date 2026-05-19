# Sustaina — AI Sustainability Assistant for Hotels

An MVP web app that helps independent hotels audit sustainability risks, generate source-cited ESG report drafts, and produce responsible communications with built-in greenwashing checks.

## Getting started

### Prerequisites

- Node.js 18+
- A Supabase project (free tier works for MVP)

### Setup

```bash
cd sustaina
npm install
cp .env.local.example .env.local
# Edit .env.local with your Supabase URL and anon key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key into `.env.local`
3. Run the SQL in `supabase/schema.sql` in your Supabase SQL editor
4. Create a private storage bucket called `hotel-documents`

## Project structure

```
app/                  # Next.js App Router pages
  page.tsx            # Landing page
  dashboard/          # Dashboard
  audit/              # Sustainability Auditor
  report/             # ESG Report Generator
  communications/     # Responsible Comms Studio
  documents/          # Document upload
  profile/            # Hotel profile
  auth/               # Login / signup

components/           # React components
  ui/                 # Badge, Button, Card, ScoreRing
  layout/             # Navbar

lib/
  ai/                 # AI function stubs (mock-first, LLM-ready)
  calculations/       # Deterministic emissions calculator
  mock-data/          # Demo data (The Headland Boutique Hotel)
  supabase.ts         # Supabase client

types/index.ts        # Shared TypeScript types
supabase/schema.sql   # Database schema
```

## AI integration

All AI functions are in `lib/ai/`. They currently return mock data. Each function has a `TODO` comment marking the exact LLM call to replace it with. Prompts are stored in `lib/prompts/` (to be added).

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (auth, database, storage)
- OpenAI API placeholder

## Important

All outputs from Sustaina are drafts for management review. They are not final assured reports and do not replace auditors, qualified accountants, or legal advisors.
