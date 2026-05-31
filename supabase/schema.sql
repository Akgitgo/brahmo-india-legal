-- ─────────────────────────────────────────────────────────────
-- BRAHMO Legal AI — Supabase Database Schema
-- ONE set of tables for ALL practice areas (criminal + corporate + future)
-- Adding family law tomorrow = data rows only, ZERO code changes
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ─────────────────────────────────────────────────────────────

-- Enable uuid extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── 1. legal_templates ──────────────────────────────────────
-- Stores ALL templates for ALL practice areas in one table
-- New practice area = new rows, not new tables

CREATE TABLE IF NOT EXISTS legal_templates (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id     TEXT UNIQUE NOT NULL,             -- e.g. IN_CRIMINAL_BAIL_ANTICIPATORY_HC
  jurisdiction    TEXT NOT NULL DEFAULT 'IN',        -- IN = India
  practice_area   TEXT NOT NULL,                     -- criminal | corporate | family | property | general
  document_type   TEXT NOT NULL,                     -- anticipatory_bail | nda_review | etc.
  court_type      TEXT NOT NULL,                     -- high_court | sessions_court | tribunal | na
  display_name    TEXT NOT NULL,
  system_prompt   TEXT NOT NULL,                     -- Full system prompt with {INJECTION_*} markers
  auto_research_query TEXT NOT NULL DEFAULT '',      -- IK search query template
  quality_checks  JSONB NOT NULL DEFAULT '[]',       -- Array of {id, description, weight}
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_templates_practice_area ON legal_templates(practice_area);
CREATE INDEX IF NOT EXISTS idx_templates_document_type ON legal_templates(document_type);

-- ─── 2. knowledge_nodes ──────────────────────────────────────
-- ALL firm knowledge in ONE table — criminal, corporate, and future areas

CREATE TABLE IF NOT EXISTS knowledge_nodes (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  node_id       TEXT UNIQUE NOT NULL,               -- e.g. C-001, AP-002, D-003, CF-001
  node_type     TEXT NOT NULL,                       -- CONSTRAINT | ANTI_PATTERN | DECISION | CLIENT_FACT
  title         TEXT NOT NULL,
  content       TEXT NOT NULL,
  practice_area TEXT NOT NULL,                       -- criminal | corporate | family | property | general
  tags          JSONB NOT NULL DEFAULT '[]',          -- ["bail", "cooperation", "section_318"]
  client_id     TEXT,                                -- nullable — for CLIENT_FACT nodes
  matter_id     TEXT,                                -- nullable — for CLIENT_FACT nodes
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for fast injection queries
CREATE INDEX IF NOT EXISTS idx_nodes_practice_area ON knowledge_nodes(practice_area);
CREATE INDEX IF NOT EXISTS idx_nodes_node_type ON knowledge_nodes(node_type);
CREATE INDEX IF NOT EXISTS idx_nodes_client_id ON knowledge_nodes(client_id) WHERE client_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_nodes_matter_id ON knowledge_nodes(matter_id) WHERE matter_id IS NOT NULL;
-- GIN index for tag array search
CREATE INDEX IF NOT EXISTS idx_nodes_tags ON knowledge_nodes USING GIN (tags);

-- ─── 3. section_mappings ─────────────────────────────────────
-- IPC → BNS, CrPC → BNSS, IEA → BSA conversions

CREATE TABLE IF NOT EXISTS section_mappings (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  old_section TEXT NOT NULL,
  new_section TEXT NOT NULL,
  old_act     TEXT NOT NULL,                         -- IPC | CrPC | IEA
  new_act     TEXT NOT NULL,                         -- BNS | BNSS | BSA
  notes       TEXT,                                  -- Optional: explain the mapping
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_section_mapping_unique ON section_mappings(old_section, old_act);

-- ─── 4. court_formats ────────────────────────────────────────
-- Court-specific formatting rules and header templates

CREATE TABLE IF NOT EXISTS court_formats (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  court_code       TEXT UNIQUE NOT NULL,             -- DELHI_HC | SESSIONS_PATIALA | NCLT_DEL
  court_name       TEXT NOT NULL,
  header_template  TEXT NOT NULL,                    -- Exact header format
  party_format     TEXT,                             -- How parties are listed
  closing_format   TEXT,                             -- Prayer / closing format
  jurisdiction     TEXT NOT NULL DEFAULT 'IN',
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 5. ik_case_cache ────────────────────────────────────────
-- Cache Indian Kanoon search results to minimize API costs

CREATE TABLE IF NOT EXISTS ik_case_cache (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  search_query TEXT UNIQUE NOT NULL,
  results      JSONB NOT NULL,
  searched_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ik_cache_searched_at ON ik_case_cache(searched_at);

-- ─── 6. legal_matters ────────────────────────────────────────
-- Pre-loaded demo matters (8 matters from assessment)

CREATE TABLE IF NOT EXISTS legal_matters (
  id            TEXT PRIMARY KEY,                    -- matter_bail_001, etc.
  display_name  TEXT NOT NULL,
  client_name   TEXT NOT NULL,
  practice_area TEXT NOT NULL,
  document_type TEXT NOT NULL,
  court_type    TEXT NOT NULL,
  description   TEXT,
  default_query TEXT NOT NULL,
  client_id     TEXT NOT NULL,
  matter_id     TEXT NOT NULL,
  tags          JSONB NOT NULL DEFAULT '[]',
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─── RLS Policies (enable for production) ────────────────────
-- For demo, we keep these open. Enable RLS for production.

-- ALTER TABLE legal_templates ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE knowledge_nodes ENABLE ROW LEVEL SECURITY;

-- ─── Helpful Views ────────────────────────────────────────────

-- View: knowledge nodes grouped by type (for admin dashboard)
CREATE OR REPLACE VIEW knowledge_nodes_summary AS
SELECT
  node_type,
  practice_area,
  COUNT(*) as node_count,
  ARRAY_AGG(node_id ORDER BY node_id) as node_ids
FROM knowledge_nodes
GROUP BY node_type, practice_area
ORDER BY node_type, practice_area;

-- View: node count per practice area (for scalability demos)
CREATE OR REPLACE VIEW knowledge_by_area AS
SELECT
  practice_area,
  COUNT(*) FILTER (WHERE node_type = 'CONSTRAINT') as constraints,
  COUNT(*) FILTER (WHERE node_type = 'ANTI_PATTERN') as anti_patterns,
  COUNT(*) FILTER (WHERE node_type = 'DECISION') as decisions,
  COUNT(*) FILTER (WHERE node_type = 'CLIENT_FACT') as client_facts,
  COUNT(*) as total
FROM knowledge_nodes
GROUP BY practice_area
ORDER BY total DESC;

-- ─── Verification Queries ─────────────────────────────────────
-- Run these after seeding to verify your data:

-- SELECT COUNT(*) FROM knowledge_nodes;                          -- should be 22+
-- SELECT COUNT(*) FROM legal_templates;                          -- should be 6
-- SELECT COUNT(*) FROM section_mappings;                         -- should be 30
-- SELECT * FROM knowledge_by_area;                               -- shows distribution
-- SELECT node_id, node_type, practice_area FROM knowledge_nodes ORDER BY node_type;
