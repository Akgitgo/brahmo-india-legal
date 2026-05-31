# BRAHMO Legal AI — Project Setup Guide

> **Estimated setup time: 15–20 minutes**  
> The system works in demo mode (mock LLM output + mock IK cases) in under 5 minutes.  
> Full mode (live Claude API + live IK API) requires API keys.

---

## Prerequisites

| Requirement | Version | Check |
|---|---|---|
| Node.js | 18.17+ | `node --version` |
| npm | 9+ | `npm --version` |
| Git | Any | `git --version` |

---

## Step 1 — Clone / Extract the Project

If you received this as a zip:
```bash
unzip brahmo-india-legal.zip
cd brahmo-india-legal
```

If using Git:
```bash
git clone <repo-url>
cd brahmo-india-legal
```

---

## Step 2 — Install Dependencies

```bash
npm install
```

This installs: Next.js 14, React 18, Supabase client, Tailwind CSS, TypeScript.

---

## Step 3 — Configure Environment Variables

```bash
cp .env.local.example .env.local
```

Now edit `.env.local`:

### Minimum (demo mode — works immediately):
```env
LLM_API_KEY=sk-ant-your_key_here
LLM_MODEL=claude-3-5-haiku-20241022
IK_USE_MOCK_FALLBACK=true
```

> ⚡ If you don't have an API key yet, the system will show **mock output** for demo purposes.  
> The three-level comparison, knowledge injection, and quality scoring all work with mock output.

### Full mode (live API):
```env
# Supabase (optional — system works without it using static data)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhb...your_anon_key

# Claude API (from console.anthropic.com)
LLM_API_KEY=sk-ant-api03-...your_key
LLM_MODEL=claude-3-5-haiku-20241022

# Indian Kanoon (from api.indiankanoon.org/signup/)
INDIAN_KANOON_API_KEY=your_ik_key
IK_USE_MOCK_FALLBACK=false
```

---

## Step 4 — Run the Development Server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

You should see the BRAHMO Legal AI dashboard.

---

## Step 5 — Test the System

### Quick smoke test (30 seconds):

1. **Select a matter**: Choose "Rajesh Kumar — Anticipatory Bail (Section 318 BNS)"
2. The query field auto-populates
3. Click **⚡ Generate All 3 Levels**
4. Observe:
   - Level 1: Generic output, uses IPC, no court header → score ~2.0–2.5
   - Level 2: Correct Delhi HC format, uses BNS → score ~3.0–3.5
   - Level 3: Client facts injected, cooperation argument first, IK cases cited → score ~4.0–4.5
   - Knowledge panel shows which 6 nodes were injected and why
   - IK panel shows 3 precedents with citations

### Test all 8 demo matters:

| Matter | Expected Template | Expected L3 Score |
|---|---|---|
| Rajesh Kumar bail | IN_CRIMINAL_BAIL_ANTICIPATORY_HC | 4.0+ |
| Anil Verma quashing | IN_CRIMINAL_FIR_QUASHING_HC | 4.0+ |
| Suresh sessions bail | IN_CRIMINAL_BAIL_SESSIONS | 3.8+ |
| TechCorp NDA | IN_CORPORATE_NDA_REVIEW | 4.0+ |
| Ravi Investments NCLT | IN_CORPORATE_NCLT_PETITION | 4.0+ |
| Vikram Mehta overlap | IN_CRIMINAL_BAIL_ANTICIPATORY_HC | 4.0+ |
| Sunita Gupta property | IN_GENERIC_FALLBACK | 3.0+ |
| Anonymous maintenance | IN_GENERIC_FALLBACK | 3.0+ |

---

## Step 6 — Set Up Supabase (Optional)

The system works 100% without Supabase using static data in `src/lib/data.ts`.  
Set up Supabase if you want persistent knowledge learning.

### 6a. Create Supabase Project
1. Go to https://supabase.com
2. Create a new project (free tier is fine)
3. Wait ~2 minutes for provisioning

### 6b. Run Schema
1. Go to **Supabase Dashboard → SQL Editor → New Query**
2. Paste the contents of `supabase/schema.sql`
3. Click **Run**

### 6c. Seed Data
1. New Query in SQL Editor
2. Paste contents of `supabase/seed.sql`
3. Click **Run**
4. Verify output shows: `knowledge_nodes | 22`, `section_mappings | 30`

### 6d. Get API Keys
1. Go to **Supabase Dashboard → Settings → API**
2. Copy **Project URL** and **anon public** key
3. Add to `.env.local`

---

## Step 7 — Get Indian Kanoon API Key (Optional)

Without the IK API key, the system uses realistic mock cases (real Indian Kanoon docids, real citations).

To get live cases:
1. Go to https://api.indiankanoon.org/signup/
2. Register (₹500 free credit for new accounts)
3. Get your API token
4. Set `INDIAN_KANOON_API_KEY=your_token` in `.env.local`
5. Set `IK_USE_MOCK_FALLBACK=false`

---

## Production Build

```bash
npm run build
npm run start
```

Or deploy to Vercel:
```bash
npx vercel
# Follow prompts, add env vars in Vercel dashboard
```

---

## Type Checking

```bash
npm run type-check
```

---

## Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### "LLM_API_KEY invalid"
The system falls back to mock output automatically. Check that your API key starts with `sk-ant-`.

### Score is 0.0 for all levels
This happens if the LLM returns empty output. Check:
1. `LLM_API_KEY` is set correctly
2. `LLM_MODEL` is a valid model name (e.g. `claude-3-5-haiku-20241022`)
3. Check browser console for API errors

### Supabase connection refused
The system falls back to static data (`src/lib/data.ts`) automatically. You'll see a warning in server logs: `"Supabase fetch failed, using static data"`. This is expected when Supabase is not configured.

### IK cases not loading
Set `IK_USE_MOCK_FALLBACK=true` to use built-in mock cases. This is the default.

---

## Adding New Practice Areas

**Zero code changes required.** Just data:

1. Add knowledge nodes to `supabase/seed.sql` with `practice_area = 'family'`  
   OR add to the `KNOWLEDGE_NODES` array in `src/lib/data.ts`

2. Add a template to `LEGAL_TEMPLATES` in `src/lib/data.ts`

3. Add keyword rules to `KEYWORD_RULES` in `src/lib/template-selector.ts`

4. Optionally add a new matter to `LEGAL_MATTERS` in `src/lib/data.ts`

**Estimated time for a new practice area: 3–4 hours of data entry.**

---

## Project Structure

```
brahmo-india-legal/
├── src/
│   ├── app/
│   │   ├── page.tsx           ← Main UI
│   │   ├── layout.tsx         ← Fonts + metadata
│   │   ├── globals.css        ← Design system
│   │   └── api/
│   │       ├── generate/      ← Main generation API
│   │       └── kanoon/        ← IK search API
│   └── lib/
│       ├── types.ts           ← TypeScript interfaces
│       ├── data.ts            ← Static data (fallback)
│       ├── template-selector.ts
│       ├── knowledge-injector.ts
│       ├── section-normalizer.ts
│       ├── indian-kanoon.ts
│       ├── quality-scorer.ts
│       └── supabase.ts
├── supabase/
│   ├── schema.sql             ← DB schema
│   └── seed.sql               ← Seed data
├── docs/
│   ├── architecture.md        ← System design
│   └── case_sources.md        ← IK case index
├── .env.local.example         ← Copy → .env.local
├── SETUP_PROJECT.md           ← This file
└── README.md                  ← Overview
```

---

## Key Design Decisions

| Decision | Rationale |
|---|---|
| Static data fallback in `data.ts` | System works immediately without any DB setup |
| 3000-token knowledge budget | Keeps context window manageable while injecting enough |
| CONSTRAINT nodes always included | Firm rules must never be skipped regardless of budget |
| Mock IK cases are real docids | Demo is accurate — real cases, real citations |
| Single `knowledge_nodes` table | One table for all practice areas — infinite scalability |
| Parallel LLM calls (Promise.all) | Generates all 3 levels simultaneously — 3× faster |
| Section normalizer on all 3 levels | Makes IPC→BNS errors visible in Level 1 output |
