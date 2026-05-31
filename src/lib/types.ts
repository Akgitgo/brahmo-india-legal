// ─────────────────────────────────────────────────────────────
// BRAHMO Legal AI — Core TypeScript Definitions
// ─────────────────────────────────────────────────────────────

export type PracticeArea = "criminal" | "corporate" | "family" | "property" | "general";
export type DocumentType =
  | "anticipatory_bail"
  | "regular_bail"
  | "fir_quashing"
  | "nda_review"
  | "nclt_petition"
  | "general";
export type CourtType = "high_court" | "sessions_court" | "tribunal" | "na";
export type NodeType = "CONSTRAINT" | "ANTI_PATTERN" | "DECISION" | "CLIENT_FACT";
export type ClassifyMethod = "keyword" | "llm" | "fallback";

// ─── Templates ───────────────────────────────────────────────

export interface LegalTemplate {
  id: string;
  template_id: string;
  jurisdiction: "IN";
  practice_area: PracticeArea;
  document_type: DocumentType;
  court_type: CourtType;
  display_name: string;
  /** Full system prompt with injection markers */
  system_prompt: string;
  /** IK search query template — variables like {charge} replaced at runtime */
  auto_research_query: string;
  quality_checks: QualityCheck[];
}

export interface QualityCheck {
  id: string;
  description: string;
  weight: number;
}

// ─── Knowledge Nodes ─────────────────────────────────────────

export interface KnowledgeNode {
  id: string;
  node_id: string;
  node_type: NodeType;
  title: string;
  content: string;
  practice_area: PracticeArea;
  tags: string[];
  client_id: string | null;
  matter_id: string | null;
}

export interface KnowledgeNodeWithScore extends KnowledgeNode {
  relevance_score: number;
  score_breakdown: {
    tag_matches: number;
    type_bonus: number;
    client_match: number;
    keyword_match: number;
  };
  token_estimate: number;
  included: boolean;
  exclusion_reason?: string;
}

// ─── Legal Matters ───────────────────────────────────────────

export interface LegalMatter {
  id: string;
  display_name: string;
  client_name: string;
  practice_area: PracticeArea;
  document_type: DocumentType;
  court_type: CourtType;
  description: string;
  default_query: string;
  client_id: string;
  matter_id: string;
  tags: string[];
}

// ─── Section Normalization ───────────────────────────────────

export interface SectionMapping {
  old_section: string;
  new_section: string;
  old_act: string;
  new_act: string;
}

export interface SectionAlert {
  original: string;
  normalized: string;
  context: string;
  position: number;
}

export interface NormalizationResult {
  text: string;
  alerts: SectionAlert[];
  replacements_count: number;
}

// ─── Indian Kanoon ───────────────────────────────────────────

export interface IKCase {
  docid: number;
  title: string;
  citation: string;
  court: string;
  date: string;
  headline: string;
  num_cites: number;
  verified: boolean;
  is_mock?: boolean;
}

export interface IKSearchResult {
  cases: IKCase[];
  query_used: string;
  cached: boolean;
  total_found: number;
  is_mock: boolean;
}

// ─── Quality Scoring ─────────────────────────────────────────

export interface QualityBreakdown {
  bns_compliance: number; // 0-1: uses BNS/BNSS, not IPC/CrPC
  format_correctness: number; // 0-1: correct court header + structure
  specificity: number; // 0-1: client-specific details vs generic
  strategic_quality: number; // 0-1: firm strategy applied
  citation_quality: number; // 0-1: real Indian case citations
}

export interface QualityScore {
  total: number; // 0-5
  max: 5;
  breakdown: QualityBreakdown;
  label: "Poor" | "Basic" | "Professional" | "Expert";
  level: 1 | 2 | 3;
}

// ─── Template Classification ──────────────────────────────────

export interface TemplateMatch {
  template_id: string;
  template: LegalTemplate;
  practice_area: PracticeArea;
  document_type: DocumentType;
  court_type: CourtType;
  confidence: number; // 0-100
  method: ClassifyMethod;
  reasoning: string;
}

// ─── Injection ───────────────────────────────────────────────

export interface InjectionResult {
  injected_prompt: string;
  nodes_scored: KnowledgeNodeWithScore[];
  nodes_included: KnowledgeNodeWithScore[];
  token_used: number;
  token_max: number;
}

// ─── Generation ──────────────────────────────────────────────

export interface LevelOutput {
  text: string;
  score: QualityScore;
  alerts: SectionAlert[];
  is_normalized: boolean;
  generation_ms: number;
}

export interface GenerateRequest {
  query: string;
  matter_id: string;
}

export interface GenerateResult {
  template: TemplateMatch;
  levels: {
    l1: LevelOutput;
    l2: LevelOutput;
    l3: LevelOutput;
  };
  nodes_scored: KnowledgeNodeWithScore[];
  ik_result: IKSearchResult;
  token_budget: {
    used: number;
    max: number;
  };
  total_generation_ms: number;
  matter: LegalMatter;
}

// ─── Innovation: Learning Capture ────────────────────────────

export interface CapturedLearning {
  node_type: "DECISION";
  title: string;
  content: string;
  practice_area: PracticeArea;
  tags: string[];
  matter_id: string;
  client_id: string;
  captured_at: string;
}
