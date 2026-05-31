# BRAHMO Legal AI — Architecture Documentation

## System Overview

BRAHMO is a **Template + Knowledge Engine** for Indian law (Criminal + Corporate).  
It generates legal documents at three quality levels, making the value of firm-specific knowledge objectively visible.

---

## Three-Level Quality Model

```
Level 1: Generic AI        → No template, no knowledge  → Score: ~2.0–2.5/5
Level 2: Template Only     → Court format + BNS/BNSS    → Score: ~3.0–3.5/5
Level 3: Template + Knowledge → Full injection          → Score: ~4.0–4.5/5
```

The gap between Level 2 and Level 3 **is the firm's competitive moat**.

---

## Request Flow

```
User Query + Matter
        │
        ▼
┌───────────────────┐
│  Template Selector │  ← keyword fast-path (0ms) + LLM fallback (500ms)
│  (template-selector.ts) │  Output: template_id + confidence + method
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│  Knowledge Injector│  ← scores all 22 nodes, enforces 3000-token budget
│  (knowledge-injector.ts) │  Priority: CONSTRAINT > ANTI_PATTERN > DECISION > CLIENT_FACT
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│  IK Search         │  ← Indian Kanoon API + in-memory cache (1hr TTL)
│  (indian-kanoon.ts) │   Mock fallback when API key absent
└────────┬──────────┘
         │
         ▼
┌─────────────────────────────────────────────┐
│  LLM API (Claude) — 3 parallel calls         │
│   L1: generic system prompt                  │
│   L2: template with empty markers            │
│   L3: template + injected knowledge + IK     │
└────────┬────────────────────────────────────┘
         │
         ▼
┌───────────────────┐
│  Section Normalizer│  ← replaces old IPC/CrPC with BNS/BNSS (regex)
│  (section-normalizer.ts) │  Fires on all 3 outputs
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│  Quality Scorer    │  ← 5 metrics, 0–5 scale
│  (quality-scorer.ts) │   deterministic rule-based scoring
└────────┬──────────┘
         │
         ▼
   JSON Response to UI
```

---

## Template System

### Template IDs
| Template ID | Practice Area | Document Type | Court |
|---|---|---|---|
| `IN_CRIMINAL_BAIL_ANTICIPATORY_HC` | criminal | anticipatory_bail | Delhi HC |
| `IN_CRIMINAL_FIR_QUASHING_HC` | criminal | fir_quashing | Delhi HC |
| `IN_CRIMINAL_BAIL_SESSIONS` | criminal | regular_bail | Sessions Court |
| `IN_CORPORATE_NDA_REVIEW` | corporate | nda_review | N/A |
| `IN_CORPORATE_NCLT_PETITION` | corporate | nclt_petition | NCLT |
| `IN_GENERIC_FALLBACK` | general | general | N/A |

### Injection Markers
Each template system prompt contains 5 markers replaced at runtime:

```
{INJECTION_CONSTRAINTS}   ← CONSTRAINT nodes (firm rules)
{INJECTION_ANTI_PATTERNS} ← ANTI_PATTERN nodes (what to avoid)
{INJECTION_DECISIONS}     ← DECISION nodes (past outcomes)
{INJECTION_CLIENT}        ← CLIENT_FACT nodes (client-specific)
{INJECTION_IK_CASES}      ← Indian Kanoon cases
```

---

## Knowledge Injection Algorithm

### Relevance Scoring
```
node_score = type_bonus + tag_matches + keyword_matches + client_match

type_bonus:    CONSTRAINT=10, ANTI_PATTERN=8, DECISION=5, CLIENT_FACT=3
tag_matches:   +2 per matching tag (query words vs node tags)
keyword_match: +1 per matching keyword in node content
client_match:  +20 if client_id matches, +15 if matter_id matches
```

### Token Budget Enforcement (3000 tokens max)
1. Sort by type priority, then by relevance score
2. Greedily fill up to 3000 tokens
3. **Exception**: CONSTRAINT nodes are ALWAYS included (firm rules cannot be skipped)
4. CLIENT_FACT nodes are truncated first when budget exceeded

### Scalability Design
- Adding a new practice area (e.g., Family Law): **zero code changes**
- Add rows to `knowledge_nodes` with `practice_area = 'family'`
- The injector picks them up automatically by practice area filter
- At Month 12 with 500 nodes: the scoring + budget algorithm still selects the 6-8 most relevant nodes

---

## Quality Scoring (5 metrics)

| Metric | What it measures | L1 typical | L2 typical | L3 typical |
|---|---|---|---|---|
| BNS Compliance | Uses BNS/BNSS, not IPC/CrPC | 0.0 | 1.0 | 1.0 |
| Format Correctness | Correct court header + structure | 0.2 | 0.9 | 0.9 |
| Specificity | Client-specific details vs generic | 0.0 | 0.3 | 0.8 |
| Strategic Quality | Firm strategy applied, anti-patterns avoided | 0.0 | 0.3 | 0.8 |
| Citation Quality | Real Indian precedents cited | 0.3 | 0.5 | 0.8 |
| **Total** | | **~0.5–2.5** | **~3.0–3.5** | **~4.0–4.5** |

The Level 1 score is reliably low because vanilla LLMs default to IPC (old law), generic format, and no client specificity.

---

## Template Classification

### Fast Path (keyword matching)
- `anticipatory bail`, `Section 482 BNSS` → `IN_CRIMINAL_BAIL_ANTICIPATORY_HC`
- `quash`, `FIR`, `Section 528 BNSS` → `IN_CRIMINAL_FIR_QUASHING_HC`
- `sessions court`, `regular bail`, `Section 480 BNSS` → `IN_CRIMINAL_BAIL_SESSIONS`
- `NCLT`, `Section 241`, `oppression` → `IN_CORPORATE_NCLT_PETITION`
- `NDA`, `non-disclosure`, `confidentiality` → `IN_CORPORATE_NDA_REVIEW`

### LLM Fallback (Claude)
When keyword confidence < 80%, the system calls Claude with a structured classification prompt. Used for complex queries like `"Vikram Mehta matter has both criminal and corporate aspects"`.

### Confidence Bands
- 90–100%: Keyword match, clear query
- 70–89%: Keyword match, ambiguous
- 50–70%: LLM classified
- < 50%: Generic fallback

---

## Section Normalization

30 regex patterns applied to all 3 level outputs:

```
Section 420 IPC  → Section 318 BNS  (cheating)
Section 406 IPC  → Section 316 BNS  (criminal breach of trust)
Section 506 IPC  → Section 351 BNS  (criminal intimidation)
Section 438 CrPC → Section 482 BNSS (anticipatory bail)
Section 482 CrPC → Section 528 BNSS (inherent powers)
Section 437 CrPC → Section 480 BNSS (regular bail)
Section 125 CrPC → Section 144 BNSS (maintenance)
Section 65B IEA  → Section 63 BSA   (electronic records)
... (22 more)
```

---

## Indian Kanoon Integration

### Query Building
Template's `auto_research_query` is enriched with charge sections extracted from the user query.

### Cache Strategy
1. Check in-memory Map (TTL: 1 hour) — zero cost
2. Check Supabase `ik_case_cache` table (TTL: 24 hours) — zero cost
3. Call IK API (costs credits) — enrich top 5 with docmeta

### Mock Fallback
When `IK_USE_MOCK_FALLBACK=true` or API key absent, returns curated real cases from `data.ts`. These are actual IK docids with real citations.

---

## Database Design

Single `knowledge_nodes` table for ALL practice areas. This is the key scalability decision:

```sql
-- Month 1: 22 nodes
-- Month 6: 150 nodes
-- Month 12: 500 nodes
-- Same query, same injector, same quality
SELECT * FROM knowledge_nodes WHERE practice_area IN ('criminal', 'general')
```

Adding Family Law:
1. Add 20 rows to `knowledge_nodes` with `practice_area = 'family'`
2. Add 2 rows to `legal_templates`
3. `npm run dev` — done.

---

## Innovation Features

### 1. Learning Capture
After Level 3 generation, the "Save as Knowledge Node" button pre-fills a DECISION node form with:
- Auto-populated matter context
- Client ID + matter ID pre-filled
- Practice area and tags auto-set

Saved nodes appear in subsequent injections for similar matters.

### 2. Scalability Simulator
"Simulate Month 12 (500 nodes)" button demonstrates that the injection algorithm correctly handles 500 nodes — the relevance scoring and token budget still select only the 6-8 most relevant nodes.

### 3. Confidence Visualization
Template selector shows:
- Confidence percentage (0–100%)
- Method used (keyword / llm / fallback)
- Reasoning text

This makes the system's decision-making transparent to the operator.

### 4. Section Alert Panel
Per-level section alert badges show exactly which old law was auto-corrected, proving the normalization layer adds tangible value.

---

## File Structure

```
src/
├── app/
│   ├── page.tsx           ← Main UI (client component)
│   ├── layout.tsx         ← Root layout + Google Fonts
│   ├── globals.css        ← Design tokens + animations
│   └── api/
│       ├── generate/route.ts  ← Main generation endpoint
│       └── kanoon/route.ts    ← IK search endpoint
└── lib/
    ├── types.ts               ← All TypeScript interfaces
    ├── data.ts                ← Static templates, nodes, matters
    ├── template-selector.ts   ← Classification engine
    ├── knowledge-injector.ts  ← Injection + token budget
    ├── section-normalizer.ts  ← IPC→BNS normalization
    ├── indian-kanoon.ts       ← IK API client + cache
    ├── quality-scorer.ts      ← 5-metric scoring
    └── supabase.ts            ← DB client + fallback
```
