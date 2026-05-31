// ─────────────────────────────────────────────────────────────
// BRAHMO Legal AI — Knowledge Injector
// Core differentiator: injects right firm knowledge into template
// Algorithm: tag scoring + type priority + token budget enforcement
// ─────────────────────────────────────────────────────────────

import type {
  KnowledgeNode,
  KnowledgeNodeWithScore,
  InjectionResult,
  LegalTemplate,
  NodeType,
  PracticeArea,
} from "./types";
import { KNOWLEDGE_NODES } from "./data";

// ─── Scoring Constants ────────────────────────────────────────

const TYPE_BONUS: Record<NodeType, number> = {
  CONSTRAINT: 10,    // Firm rules — highest priority, always injected
  ANTI_PATTERN: 8,   // What NOT to do — very high priority
  DECISION: 5,       // Past outcomes — medium priority
  CLIENT_FACT: 3,    // Client specifics — injected last, truncated first
};

const TOKEN_MAX = 3_000;
const AVG_CHARS_PER_TOKEN = 4;

// ─── Relevance Scoring ────────────────────────────────────────

function estimateTokens(text: string): number {
  return Math.ceil(text.length / AVG_CHARS_PER_TOKEN);
}

function scoreNode(
  node: KnowledgeNode,
  query: string,
  practiceAreas: PracticeArea[],
  clientId: string | null,
  matterId: string | null
): KnowledgeNodeWithScore {
  const breakdown = {
    tag_matches: 0,
    type_bonus: 0,
    client_match: 0,
    keyword_match: 0,
  };

  // Type priority bonus — always applied
  breakdown.type_bonus = TYPE_BONUS[node.node_type];

  // Tag match scoring — 2pts per matching tag
  const queryWords = query
    .toLowerCase()
    .split(/[\s,.-]+/)
    .filter((w) => w.length > 2);

  for (const tag of node.tags) {
    for (const word of queryWords) {
      if (tag.includes(word) || word.includes(tag)) {
        breakdown.tag_matches += 2;
        break;
      }
    }
  }

  // Keyword match in node content — 1pt per match
  const contentLower = (node.title + " " + node.content).toLowerCase();
  for (const word of queryWords) {
    if (word.length > 3 && contentLower.includes(word)) {
      breakdown.keyword_match += 1;
    }
  }

  // Client / matter exact match — highest relevance signal
  if (clientId && node.client_id === clientId) {
    breakdown.client_match += 20;
  }
  if (matterId && node.matter_id === matterId) {
    breakdown.client_match += 15;
  }

  const relevance_score =
    breakdown.type_bonus +
    breakdown.tag_matches +
    breakdown.keyword_match +
    breakdown.client_match;

  const nodeText = formatNodeText(node);
  const token_estimate = estimateTokens(nodeText);

  return {
    ...node,
    relevance_score,
    score_breakdown: breakdown,
    token_estimate,
    included: false,
  };
}

// ─── Format Node for Injection ────────────────────────────────

function formatNodeText(node: KnowledgeNode): string {
  const prefix: Record<NodeType, string> = {
    CONSTRAINT: "📌 FIRM RULE",
    ANTI_PATTERN: "🚫 AVOID",
    DECISION: "⚖️ PAST OUTCOME",
    CLIENT_FACT: "👤 CLIENT FACT",
  };
  return `[${node.node_id}] ${prefix[node.node_type]}: ${node.title}\n${node.content}`;
}

// ─── Token Budget Enforcement ─────────────────────────────────
// Priority: CONSTRAINT always included → ANTI_PATTERN → DECISION → CLIENT_FACT (truncated first)

function enforceTokenBudget(
  scored: KnowledgeNodeWithScore[],
  maxTokens: number
): KnowledgeNodeWithScore[] {
  // Sort: type priority first, then by relevance_score
  const typePriority: Record<NodeType, number> = {
    CONSTRAINT: 4,
    ANTI_PATTERN: 3,
    DECISION: 2,
    CLIENT_FACT: 1,
  };

  const sorted = [...scored].sort((a, b) => {
    const tDiff = typePriority[b.node_type] - typePriority[a.node_type];
    return tDiff !== 0 ? tDiff : b.relevance_score - a.relevance_score;
  });

  let totalTokens = 0;
  const result: KnowledgeNodeWithScore[] = [];

  for (const node of sorted) {
    const willFit = totalTokens + node.token_estimate <= maxTokens;

    if (willFit) {
      result.push({ ...node, included: true });
      totalTokens += node.token_estimate;
    } else if (node.node_type === "CONSTRAINT") {
      // CONSTRAINT nodes are ALWAYS included — firm rules cannot be skipped
      result.push({ ...node, included: true });
      totalTokens += node.token_estimate;
    } else {
      result.push({
        ...node,
        included: false,
        exclusion_reason: `Token budget exceeded (${totalTokens}/${maxTokens})`,
      });
    }
  }

  return result;
}

// ─── Build Injection Sections ─────────────────────────────────

function buildSection(nodes: KnowledgeNodeWithScore[], nodeType: NodeType): string {
  const matching = nodes.filter((n) => n.included && n.node_type === nodeType);
  if (matching.length === 0) return "(none for this query)";
  return matching.map(formatNodeText).join("\n\n");
}

// ─── IK Cases Injection ───────────────────────────────────────

function buildIKSection(
  cases: import("./types").IKCase[],
  antiPatternNodes: KnowledgeNodeWithScore[]
): string {
  if (cases.length === 0) return "(no cases retrieved — proceed without precedent injection)";

  // Check if Siddharth is in cases AND AP-001 is in nodes
  const siddarthCase = cases.find((c) =>
    c.title.toLowerCase().includes("siddharth")
  );
  const ap001 = antiPatternNodes.find((n) => n.node_id === "AP-001" && n.included);
  const siddarthWarning =
    siddarthCase && ap001
      ? "\n⚠️ CAUTION: Siddharth citation — per AP-001, distinguish facts before citing. Do not use as blanket authority."
      : "";

  return cases
    .slice(0, 5)
    .map((c, i) => {
      const isWarned =
        siddarthCase && c.docid === siddarthCase.docid ? siddarthWarning : "";
      return `[Case ${i + 1}] ${c.title}${c.citation ? ` — ${c.citation}` : ""} | ${c.court}${c.date ? ` | ${c.date.substring(0, 4)}` : ""}
Headline: ${c.headline}${isWarned}`;
    })
    .join("\n\n");
}

// ─── Main Injection Function ──────────────────────────────────

export function injectKnowledge(
  template: LegalTemplate,
  practiceAreas: PracticeArea[],
  clientId: string | null,
  matterId: string | null,
  query: string,
  ikCases: import("./types").IKCase[] = [],
  simulateScaleNodes: KnowledgeNode[] = []
): InjectionResult {
  // Use static nodes + any simulated nodes (for scalability demo)
  const allNodes = [...KNOWLEDGE_NODES, ...simulateScaleNodes];

  // Filter: include nodes matching ANY of the practice areas, plus 'general' nodes
  // This enables the overlap scenario (criminal + corporate both included)
  const filtered = allNodes.filter((node) => {
    const isRelevantArea =
      practiceAreas.includes(node.practice_area as PracticeArea) ||
      node.practice_area === "general";
    return isRelevantArea;
  });

  // Score all filtered nodes
  const scored: KnowledgeNodeWithScore[] = filtered.map((node) =>
    scoreNode(node, query, practiceAreas, clientId, matterId)
  );

  // Also score nodes outside practice area but with client match
  const clientMatchOutside = allNodes
    .filter((node) => !filtered.find((f) => f.id === node.id))
    .filter((node) => node.client_id === clientId || node.matter_id === matterId)
    .map((node) => scoreNode(node, query, practiceAreas, clientId, matterId));

  const allScored = [...scored, ...clientMatchOutside];

  // Enforce token budget
  const budgeted = enforceTokenBudget(allScored, TOKEN_MAX);

  // Build injection sections
  const constraintText = buildSection(budgeted, "CONSTRAINT");
  const antiPatternText = buildSection(budgeted, "ANTI_PATTERN");
  const decisionText = buildSection(budgeted, "DECISION");
  const clientText = buildSection(budgeted, "CLIENT_FACT");
  const ikText = buildIKSection(
    ikCases,
    budgeted.filter((n) => n.node_type === "ANTI_PATTERN")
  );

  // Replace all injection markers
  const injectedPrompt = template.system_prompt
    .replace(/{INJECTION_CONSTRAINTS}/g, constraintText)
    .replace(/{INJECTION_ANTI_PATTERNS}/g, antiPatternText)
    .replace(/{INJECTION_DECISIONS}/g, decisionText)
    .replace(/{INJECTION_CLIENT}/g, clientText)
    .replace(/{INJECTION_IK_CASES}/g, ikText);

  const included = budgeted.filter((n) => n.included);
  const tokenUsed = included.reduce((sum, n) => sum + n.token_estimate, 0);

  return {
    injected_prompt: injectedPrompt,
    nodes_scored: budgeted,
    nodes_included: included,
    token_used: tokenUsed,
    token_max: TOKEN_MAX,
  };
}

// ─── Level 2 Prompt (template only, empty markers) ────────────

export function buildLevel2Prompt(template: LegalTemplate): string {
  return template.system_prompt
    .replace(/{INJECTION_CONSTRAINTS}/g, "(firm knowledge not loaded in this level)")
    .replace(/{INJECTION_ANTI_PATTERNS}/g, "(firm knowledge not loaded in this level)")
    .replace(/{INJECTION_DECISIONS}/g, "(firm knowledge not loaded in this level)")
    .replace(/{INJECTION_CLIENT}/g, "(client facts not loaded in this level)")
    .replace(/{INJECTION_IK_CASES}/g, "(case research not loaded in this level)");
}
