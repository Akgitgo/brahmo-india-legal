# BRAHMO Legal AI
### Template + Knowledge Engine — India Criminal & Corporate Law

> **Assessment 04** | Lead Full-Stack Developer | Astroum AI

---

## What This Is

BRAHMO is an AI-powered legal document generation system for Indian law.  
It demonstrates the **measurable quality gap** between a generic AI and a template-aware, knowledge-injected AI.

Three outputs are generated for every query:

| Level | What it uses | Quality |
|---|---|---|
| **Level 1 — Generic AI** | No template, no knowledge | ⚠️ ~2.5/5 — uses IPC, wrong format, generic |
| **Level 2 — Template Only** | Court-specific template | ✅ ~3.5/5 — BNS/BNSS compliant, correct format |
| **Level 3 — Template + Firm Knowledge** | Template + 22 knowledge nodes + IK cases | ⭐ ~4.3/5 — strategic, client-specific, court-ready |

---

## Quick Start

```bash
npm install
cp .env.local.example .env.local
# Edit .env.local with your LLM_API_KEY
npm run dev
```

Open http://localhost:3000 → select a matter → click Generate.

**No Supabase required** — system uses static data out of the box.  
**No IK API required** — mock cases (real docids) used by default.

---

## Key Features

### Template Engine
- 6 templates: anticipatory bail HC, FIR quashing HC, Sessions bail, NDA review, NCLT petition, generic
- Auto-classification by keyword fast-path + LLM fallback + confidence score
- Injection markers: `{INJECTION_CONSTRAINTS}`, `{INJECTION_ANTI_PATTERNS}`, `{INJECTION_DECISIONS}`, `{INJECTION_CLIENT}`, `{INJECTION_IK_CASES}`

### Knowledge Injection
- 22 nodes (5 types: CONSTRAINT, ANTI_PATTERN, DECISION, CLIENT_FACT across Criminal + Corporate)
- Relevance scoring: type priority + tag overlap + client match + keyword frequency
- 3000-token budget enforced — CONSTRAINT nodes always included
- Scalable to 500+ nodes with zero code changes

### India Legal Compliance
- 30 section normalization patterns: IPC→BNS, CrPC→BNSS, IEA→BSA (July 1, 2024 codes)
- Correct court headers: Delhi HC, Sessions Court Patiala House, NCLT New Delhi
- Verified case citations from Indian Kanoon

### Three-Level Scoring (0–5)
- BNS/BNSS compliance (uses current law?)
- Format correctness (correct court header + structure?)
- Specificity (client-specific details?)
- Strategic quality (firm strategy applied?)
- Citation quality (real Indian precedents?)

### Innovation
- **Learning Capture**: save any generated outcome as a new DECISION node
- **Scalability Simulator**: demo with 500 nodes — same selection quality
- **Confidence Display**: template classifier shows reasoning + confidence %

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS + Google Fonts (Playfair Display, Plus Jakarta Sans) |
| Database | Supabase (PostgreSQL) — optional, falls back to static data |
| LLM | Anthropic Claude (claude-3-5-haiku-20241022 default) |
| Case Law | Indian Kanoon API (mock fallback included) |
| Deployment | Vercel-ready |

---

## Demo Matters

1. Rajesh Kumar — Anticipatory Bail (Section 318 BNS, Delhi HC)
2. Anil Verma — FIR Quashing (Section 528 BNSS, Delhi HC)
3. Suresh — Regular Bail (Section 480 BNSS, Sessions Court)
4. TechCorp — NDA Review (Indian Contract Act + DPDP Act 2023)
5. Ravi Investments — NCLT Petition (Section 241 Companies Act)
6. Vikram Mehta — Criminal + Corporate Overlap
7. Sunita Gupta — Property Dispute
8. Anonymous — Maintenance (Section 144 BNSS, Family Court)

---

## Documentation

- **[SETUP_PROJECT.md](./SETUP_PROJECT.md)** — complete setup guide (15 min)
- **[docs/architecture.md](./docs/architecture.md)** — system design + algorithms
- **[docs/case_sources.md](./docs/case_sources.md)** — all IK cases with docids

---

## Extending the System

### Add a New Practice Area (e.g., Family Law)
1. Add nodes to `src/lib/data.ts` → `KNOWLEDGE_NODES` with `practice_area: 'family'`
2. Add template to `LEGAL_TEMPLATES`
3. Add keyword rules to `src/lib/template-selector.ts`
4. Estimated time: **3–4 hours, zero code changes**

### Add a New Template
Just add an entry to the `LEGAL_TEMPLATES` array in `src/lib/data.ts`.

### Add Real Client Matters
Add `CLIENT_FACT` nodes with the client's `client_id` and `matter_id`.  
The injector automatically prioritizes them (+20 score for client match).

---

*Built for Astroum AI — Assessment 04 — Lead Full-Stack Developer*
