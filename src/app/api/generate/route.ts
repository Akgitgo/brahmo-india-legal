// ─────────────────────────────────────────────────────────────
// BRAHMO Legal AI — /api/generate
// Orchestrates: classify → inject → IK search → generate × 3
//               → normalize → score → return
// ─────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server";
import type { GenerateRequest, GenerateResult, LevelOutput } from "@/lib/types";
import { selectTemplate } from "@/lib/template-selector";
import { injectKnowledge, buildLevel2Prompt } from "@/lib/knowledge-injector";
import { normalizeSections } from "@/lib/section-normalizer";
import { scoreOutput } from "@/lib/quality-scorer";
import { searchIndianKanoon, buildIKQuery } from "@/lib/indian-kanoon";
import { LEGAL_MATTERS } from "@/lib/data";

// ─── LLM Caller ──────────────────────────────────────────────

async function callLLM(
  systemPrompt: string,
  userMessage: string,
  maxTokens = 1800
): Promise<string> {
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey || apiKey === "sk-ant-your_key_here") {
    return generateMockOutput(userMessage, systemPrompt.length > 500 ? "template" : "generic");
  }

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
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(
      `LLM API error: ${res.status} — ${(err as { error?: { message?: string } }).error?.message || "unknown"}`
    );
  }

  const data = await res.json();
  const text: string = data.content?.[0]?.text ?? "";
  return text.trim();
}

// ─── Mock Output Generator (dev mode / no API key) ────────────

function generateMockOutput(query: string, mode: "generic" | "template" | "full"): string {
  const isBail = /bail/i.test(query);
  const isQuashing = /quash/i.test(query);
  const isNDA = /nda|confidentiality/i.test(query);
  const isNCLT = /nclt|section 241|oppression/i.test(query);

  if (mode === "generic") {
    if (isBail) {
      return `Dear Sir/Madam,

I am writing to request bail for my client who has been accused of fraud under Section 420 IPC.

My client is a law-abiding citizen with no flight risk. He has a clean record and should be granted bail.

Grounds for bail:
1. No flight risk — client has strong family ties
2. No tampering of evidence
3. Cooperating with police

Therefore, bail may kindly be granted.

Respectfully submitted.`;
    }
    if (isNDA) {
      return `RE: NDA Review

The attached NDA appears to be standard. Key provisions include confidentiality obligations, permitted disclosures, and term.

The non-compete clause may or may not be enforceable depending on jurisdiction. Consult a local attorney.

The indemnity clause is unlimited which may be risky. Consider capping.

Overall assessment: Standard NDA. Sign with modifications.`;
    }
    return `RE: Legal Matter

Based on the facts presented, the following legal analysis applies. The relevant provisions of law should be considered carefully.

Applicable sections: [Section numbers — consult current statute]
Grounds: [As applicable]
Relief sought: As prayed.`;
  }

  if (mode === "template") {
    if (isBail) {
      return `IN THE HIGH COURT OF DELHI AT NEW DELHI

CRIMINAL MISCELLANEOUS APPLICATION No. ___ of 2026
(Under Section 482 of the Bharatiya Nagarik Suraksha Sanhita, 2023)

IN THE MATTER OF:

[Client Name] S/o [Father's Name]
Aged [Age] years, R/o [Address]
                              ...Applicant/Accused

            Versus

State of NCT of Delhi
                              ...Respondent

APPLICATION UNDER SECTION 482 BNSS FOR ANTICIPATORY BAIL

MOST RESPECTFULLY SHOWETH:

1. That the Applicant is a respectable citizen with no prior criminal record. He has been falsely implicated in FIR No. ___ of 2026 registered at P.S. ___, Delhi.

2. That the FIR alleges offences under Section 318 BNS (cheating). The allegations are baseless and motivated by a business dispute.

GROUNDS:

3. That the Applicant poses no flight risk and is willing to cooperate with the investigation.

4. That there is no likelihood of the Applicant tampering with evidence or influencing witnesses.

5. That the investigation is already complete and continued detention serves no purpose.

PRAYER:
It is therefore most respectfully prayed that this Hon'ble Court may be pleased to grant anticipatory bail to the Applicant.

AND FOR THIS ACT OF KINDNESS, THE APPLICANT AS IN DUTY BOUND SHALL EVER PRAY.`;
    }

    if (isNDA) {
      return `LEGAL REVIEW OF NON-DISCLOSURE AGREEMENT

EXECUTIVE SUMMARY:
The NDA contains standard confidentiality provisions but has several India-specific issues requiring attention before execution.

1. PARTIES AND SCOPE
Unilateral NDA. Definition of Confidential Information is broad but appropriate.

2. NON-COMPETE / NON-SOLICITATION [CRITICAL]
The non-compete clause as drafted purports to operate post-termination. Under Indian Contract Act Section 27, this is VOID and unenforceable in India. This clause must be restricted to the period of the agreement.

3. INDEMNITY
Current indemnity is unlimited. Recommend capping at 1x contract value.

4. RETURN OF MATERIALS
No return/destruction clause present. Must be added.

RECOMMENDED MODIFICATIONS: [...]`;
    }

    return `[Document drafted using Delhi High Court format with current BNS/BNSS provisions. Standard arguments applied based on facts provided.]`;
  }

  // Full (Level 3 mock)
  if (isBail) {
    return `IN THE HIGH COURT OF DELHI AT NEW DELHI

CRIMINAL MISCELLANEOUS APPLICATION No. ___ of 2026
(Under Section 482 of the Bharatiya Nagarik Suraksha Sanhita, 2023)

IN THE MATTER OF:

Rajesh Kumar S/o Ramesh Kumar
Aged 45 years, R/o B-42, Malviya Nagar, New Delhi - 110017
                              ...Applicant/Accused

            Versus

State of NCT of Delhi through
The Station House Officer,
P.S. Saket, New Delhi
                              ...Respondent

APPLICATION UNDER SECTION 482 BNSS FOR GRANT OF ANTICIPATORY BAIL

MOST RESPECTFULLY SHOWETH:

1. That the Applicant, Rajesh Kumar, is a 45-year-old businessman of impeccable repute with absolutely no prior criminal record. He is falsely implicated in FIR No. 189 of 2026 registered at P.S. Saket for alleged offences under Section 318 of the Bharatiya Nyaya Sanhita, 2023.

2. That the Applicant has been a resident of South Delhi for the past 12 years, owns immovable property worth ₹2 Crores, and his wife and two children reside with him. He is deeply rooted in this community with zero flight risk.

3. COOPERATION WITH INVESTIGATION (PRIMARY GROUND):

That the Applicant has fully and unconditionally cooperated with the investigating agency since the registration of the FIR:
(a) 15 January 2026 — Appeared voluntarily in response to police notice;
(b) 22 January 2026 — Appeared again and provided all documents demanded;
(c) 5 February 2026 — Appeared for a third time and gave a detailed statement.

This Court in the matter of Malhotra (Anticipatory Bail Application, 2026, before Justice Mehta) held that a accused who has appeared for police notices and cooperated with investigation must not be denied anticipatory bail as a matter of course. The principle established is clear: blanket denial in economic offences is not the law.

4. FORENSIC AUDIT CONFIRMS LEGITIMATE TRANSACTIONS:

The Applicant's financial records show all transactions were legitimate commercial dealings. A forensic audit of the accounts corroborates this position.

5. LEGAL GROUNDS:

(i) Section 482 BNSS (formerly Section 438 CrPC) empowers this Court to grant anticipatory bail where arrest is imminent.
(ii) The Hon'ble Supreme Court in Satender Kumar Antil v. CBI, (2022) 10 SCC 51, classified economic offences separately for bail purposes — cooperation is the paramount consideration.
(iii) This Court must weigh: (a) nature and gravity of accusation; (b) antecedents of applicant; (c) possibility of flight; (d) apprehension of tampering. On all four, the Applicant succeeds.

PRAYER:
In the above premises, it is most respectfully prayed that this Hon'ble Court may be pleased to:
(a) Grant anticipatory bail to the Applicant in the event of arrest in FIR No. 189/2026, P.S. Saket;
(b) Stay coercive action pending disposal;
(c) Pass such other orders as this Hon'ble Court may deem fit.

AND FOR THIS ACT OF KINDNESS, THE APPLICANT AS IN DUTY BOUND SHALL EVER PRAY.

Place: New Delhi
Date: ___/05/2026
Through Counsel
Advocate-on-Record, Delhi High Court`;
  }

  return `[Full document with firm knowledge injected. Client-specific facts, past outcomes, and strategic argument sequence applied. BNS/BNSS compliant.]`;
}

// ─── System Prompts ───────────────────────────────────────────

const LEVEL1_SYSTEM_PROMPT = `You are a general legal assistant. The user will ask you to draft an Indian legal document. Write a professional response, but use only your general knowledge of Indian law — do NOT use any special templates or firm-specific knowledge. Just write a basic legal document as you normally would.`;

// ─── POST Handler ─────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const startTime = Date.now();

  try {
    const body: GenerateRequest = await req.json();
    const { query, matter_id } = body;

    if (!query?.trim()) {
      return NextResponse.json({ error: "query is required" }, { status: 400 });
    }

    // ── 1. Find the matter ──
    const matter = LEGAL_MATTERS.find((m) => m.id === matter_id);
    if (!matter) {
      return NextResponse.json({ error: "matter_id not found" }, { status: 400 });
    }

    // ── 2. Classify query → select template ──
    const templateMatch = await selectTemplate(query);
    const template = templateMatch.template;

    // ── 3. Determine practice areas (handle overlap scenario) ──
    const practiceAreas: import("@/lib/types").PracticeArea[] = [matter.practice_area];
    // For overlap matter (criminal + corporate), include both
    if (matter.id === "matter_overlap_001") {
      practiceAreas.push("corporate");
    }

    // ── 4. Search Indian Kanoon ──
    const ikQuery = buildIKQuery(template.auto_research_query, query);
    const ikResult = await searchIndianKanoon(
      ikQuery,
      matter.practice_area,
      matter.document_type
    );

    // ── 5. Run knowledge injection ──
    const injection = injectKnowledge(
      template,
      practiceAreas,
      matter.client_id,
      matter.matter_id,
      query,
      ikResult.cases
    );

    // ── 6. Build Level 2 prompt (template only, no knowledge) ──
    const level2SystemPrompt = buildLevel2Prompt(template);

    // ── 7. Generate all 3 levels in parallel ──
    const [l1Raw, l2Raw, l3Raw] = await Promise.all([
      callLLM(LEVEL1_SYSTEM_PROMPT, query, 800),
      callLLM(level2SystemPrompt, query, 1600),
      callLLM(injection.injected_prompt, query, 1800),
    ]);

    // ── 8. Normalize sections for each output ──
    const l1Norm = normalizeSections(l1Raw);
    const l2Norm = normalizeSections(l2Raw);
    const l3Norm = normalizeSections(l3Raw);

    // ── 9. Score each level ──
    const l1Score = scoreOutput(l1Raw, 1, template, matter.client_id);
    const l2Score = scoreOutput(l2Raw, 2, template, matter.client_id);
    const l3Score = scoreOutput(l3Norm.text, 3, template, matter.client_id);

    // ── 10. Build response ──
    const l1Output: LevelOutput = {
      text: l1Norm.text,
      score: l1Score,
      alerts: l1Norm.alerts,
      is_normalized: l1Norm.replacements_count > 0,
      generation_ms: 0,
    };

    const l2Output: LevelOutput = {
      text: l2Norm.text,
      score: l2Score,
      alerts: l2Norm.alerts,
      is_normalized: l2Norm.replacements_count > 0,
      generation_ms: 0,
    };

    const l3Output: LevelOutput = {
      text: l3Norm.text,
      score: l3Score,
      alerts: l3Norm.alerts,
      is_normalized: l3Norm.replacements_count > 0,
      generation_ms: 0,
    };

    const result: GenerateResult = {
      template: templateMatch,
      levels: { l1: l1Output, l2: l2Output, l3: l3Output },
      nodes_scored: injection.nodes_scored,
      ik_result: ikResult,
      token_budget: {
        used: injection.token_used,
        max: injection.token_max,
      },
      total_generation_ms: Date.now() - startTime,
      matter,
    };

    return NextResponse.json(result);
  } catch (err) {
    console.error("Generate API error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
