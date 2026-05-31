// ─────────────────────────────────────────────────────────────
// BRAHMO Legal AI — Template Selector
// Classifies natural language queries → LegalTemplate
// Strategy: keyword fast-path → LLM fallback → generic fallback
// ─────────────────────────────────────────────────────────────

import type { TemplateMatch, PracticeArea, DocumentType, CourtType } from "./types";
import { LEGAL_TEMPLATES } from "./data";

// ─── Keyword Classification Rules ────────────────────────────

interface KeywordRule {
  keywords: string[];
  template_id: string;
  confidence: number;
  reasoning: string;
}

const KEYWORD_RULES: KeywordRule[] = [
  // Anticipatory Bail — Delhi HC
  {
    keywords: [
      "anticipatory bail",
      "anticipatory",
      "section 482 bnss",
      "pre-arrest bail",
      "pre arrest bail",
    ],
    template_id: "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
    confidence: 95,
    reasoning: "Query mentions anticipatory bail — Section 482 BNSS, Delhi HC template",
  },
  // FIR Quashing
  {
    keywords: [
      "quash",
      "quashing",
      "section 528 bnss",
      "fir quashing",
      "quash fir",
      "inherent jurisdiction",
      "civil dispute criminal",
    ],
    template_id: "IN_CRIMINAL_FIR_QUASHING_HC",
    confidence: 93,
    reasoning: "Query mentions FIR quashing — Section 528 BNSS, Delhi HC template",
  },
  // Sessions Court Bail
  {
    keywords: [
      "sessions court",
      "patiala house",
      "regular bail",
      "section 480 bnss",
      "section 437",
      "daily wage",
      "legal aid",
    ],
    template_id: "IN_CRIMINAL_BAIL_SESSIONS",
    confidence: 90,
    reasoning: "Query mentions Sessions Court or regular bail — Section 480 BNSS template",
  },
  // NCLT Petition
  {
    keywords: [
      "nclt",
      "national company law tribunal",
      "section 241",
      "oppression",
      "mismanagement",
      "minority shareholder",
      "minority oppression",
      "shareholder dispute",
    ],
    template_id: "IN_CORPORATE_NCLT_PETITION",
    confidence: 92,
    reasoning: "Query mentions NCLT or Section 241 — corporate tribunal template",
  },
  // NDA Review
  {
    keywords: [
      "nda",
      "non-disclosure",
      "non disclosure",
      "confidentiality agreement",
      "trade secret",
      "nda review",
      "vendor agreement",
      "data sharing agreement",
    ],
    template_id: "IN_CORPORATE_NDA_REVIEW",
    confidence: 91,
    reasoning: "Query mentions NDA or confidentiality — corporate NDA review template",
  },
  // General criminal bail (catch-all)
  {
    keywords: [
      "bail application",
      "bail",
      "section 318 bns",
      "section 316 bns",
      "section 303 bns",
      "section 85 bns",
      "arrest",
      "custody",
      "fir",
      "cheating",
      "economic offence",
    ],
    template_id: "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
    confidence: 72,
    reasoning: "Query mentions criminal bail — defaulting to anticipatory bail HC template",
  },
  // General corporate (catch-all)
  {
    keywords: [
      "companies act",
      "corporate",
      "startup",
      "shareholder",
      "director",
      "board",
      "company law",
    ],
    template_id: "IN_CORPORATE_NDA_REVIEW",
    confidence: 60,
    reasoning: "Query mentions corporate matter — defaulting to corporate template",
  },
];

// ─── Keyword Matching ─────────────────────────────────────────

function matchByKeywords(query: string): KeywordRule | null {
  const q = query.toLowerCase();
  let bestMatch: KeywordRule | null = null;
  let bestScore = 0;

  for (const rule of KEYWORD_RULES) {
    let matchCount = 0;
    for (const kw of rule.keywords) {
      if (q.includes(kw.toLowerCase())) matchCount++;
    }
    if (matchCount > 0) {
      const score = (matchCount / rule.keywords.length) * rule.confidence;
      if (score > bestScore) {
        bestScore = score;
        bestMatch = rule;
      }
    }
  }

  return bestMatch;
}

// ─── LLM Classification ───────────────────────────────────────

async function classifyWithLLM(query: string): Promise<{
  template_id: string;
  confidence: number;
  reasoning: string;
} | null> {
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) return null;

  const templateList = LEGAL_TEMPLATES.map(
    (t) => `- ${t.template_id}: ${t.display_name} (${t.practice_area}, ${t.document_type})`
  ).join("\n");

  const systemPrompt = `You are a legal document classifier for an Indian law firm. 
Classify the user's query into the most appropriate template.

AVAILABLE TEMPLATES:
${templateList}

Respond ONLY with valid JSON:
{
  "template_id": "<one of the template IDs above>",
  "confidence": <integer 0-100>,
  "reasoning": "<one sentence explanation>"
}`;

  try {
    const model = process.env.LLM_MODEL || "claude-3-5-haiku-20241022";
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: 200,
        system: systemPrompt,
        messages: [{ role: "user", content: query }],
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    const text: string = data.content?.[0]?.text ?? "";
    // Strip markdown fences if any
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    // Validate template_id is real
    const found = LEGAL_TEMPLATES.find((t) => t.template_id === parsed.template_id);
    if (!found) return null;

    return {
      template_id: parsed.template_id,
      confidence: Math.min(100, Math.max(0, Number(parsed.confidence) || 70)),
      reasoning: String(parsed.reasoning || "LLM classification"),
    };
  } catch {
    return null;
  }
}

// ─── Main Export ─────────────────────────────────────────────

export async function selectTemplate(query: string): Promise<TemplateMatch> {
  // 1. Try keyword matching first (fast, no API cost)
  const kwMatch = matchByKeywords(query);

  if (kwMatch && kwMatch.confidence >= 80) {
    const template = LEGAL_TEMPLATES.find((t) => t.template_id === kwMatch.template_id)!;
    return {
      template_id: kwMatch.template_id,
      template,
      practice_area: template.practice_area as PracticeArea,
      document_type: template.document_type as DocumentType,
      court_type: template.court_type as CourtType,
      confidence: kwMatch.confidence,
      method: "keyword",
      reasoning: kwMatch.reasoning,
    };
  }

  // 2. LLM classification for ambiguous queries
  const llmResult = await classifyWithLLM(query);
  if (llmResult) {
    const template = LEGAL_TEMPLATES.find((t) => t.template_id === llmResult.template_id)!;
    return {
      template_id: llmResult.template_id,
      template,
      practice_area: template.practice_area as PracticeArea,
      document_type: template.document_type as DocumentType,
      court_type: template.court_type as CourtType,
      confidence: llmResult.confidence,
      method: "llm",
      reasoning: llmResult.reasoning,
    };
  }

  // 3. Use keyword match even if low confidence
  if (kwMatch) {
    const template = LEGAL_TEMPLATES.find((t) => t.template_id === kwMatch.template_id)!;
    return {
      template_id: kwMatch.template_id,
      template,
      practice_area: template.practice_area as PracticeArea,
      document_type: template.document_type as DocumentType,
      court_type: template.court_type as CourtType,
      confidence: kwMatch.confidence,
      method: "keyword",
      reasoning: kwMatch.reasoning + " (low confidence — LLM unavailable)",
    };
  }

  // 4. Generic fallback
  const fallback = LEGAL_TEMPLATES.find((t) => t.template_id === "IN_GENERIC_FALLBACK")!;
  return {
    template_id: "IN_GENERIC_FALLBACK",
    template: fallback,
    practice_area: "general",
    document_type: "general",
    court_type: "na",
    confidence: 40,
    method: "fallback",
    reasoning:
      "No template matched — applying generic Indian law template. Firm knowledge still injected.",
  };
}
