// ─────────────────────────────────────────────────────────────
// BRAHMO Legal AI — Indian Kanoon API Client
// Real IK API with in-memory caching + graceful mock fallback
// ─────────────────────────────────────────────────────────────

import type { IKCase, IKSearchResult, PracticeArea, DocumentType } from "./types";
import { IK_MOCK_CASES } from "./data";

const IK_BASE_URL = "https://api.indiankanoon.org";

// ─── In-Memory Cache ──────────────────────────────────────────
// Prevents redundant API calls during a session

const searchCache = new Map<string, { result: IKSearchResult; cachedAt: number }>();
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

// ─── IK API Calls ─────────────────────────────────────────────

async function ikSearch(query: string, apiKey: string): Promise<IKCase[]> {
  const res = await fetch(`${IK_BASE_URL}/search/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Token ${apiKey}`,
    },
    body: new URLSearchParams({
      formInput: query,
      pagenum: "0",
    }),
  });

  if (!res.ok) {
    throw new Error(`IK search failed: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  const docs: Array<{
    docid: number;
    title: string;
    headline: string;
    numcites: number;
    publishdate: string;
  }> = data.docs || [];

  return docs.slice(0, 5).map((d) => ({
    docid: d.docid,
    title: d.title,
    citation: "", // filled by docmeta call
    court: "",
    date: d.publishdate,
    headline: d.headline?.replace(/<[^>]+>/g, "").trim() || "",
    num_cites: d.numcites || 0,
    verified: false,
  }));
}

async function ikDocMeta(
  docid: number,
  apiKey: string
): Promise<{ citation: string; court: string; date: string }> {
  const res = await fetch(`${IK_BASE_URL}/docmeta/${docid}/`, {
    headers: { Authorization: `Token ${apiKey}` },
  });

  if (!res.ok) return { citation: "", court: "", date: "" };

  const data = await res.json();
  return {
    citation: data.citation || "",
    court: data.court || "",
    date: data.date || "",
  };
}

// ─── Determine Mock Key from Template Context ─────────────────

function getMockKey(practiceArea: PracticeArea, documentType: DocumentType): string {
  if (practiceArea === "corporate") {
    return documentType === "nclt_petition" ? "corporate_nclt" : "corporate_nda";
  }
  if (documentType === "fir_quashing") return "fir_quashing";
  return "criminal_bail";
}

// ─── Main Search Function ─────────────────────────────────────

export async function searchIndianKanoon(
  query: string,
  practiceArea: PracticeArea,
  documentType: DocumentType
): Promise<IKSearchResult> {
  const cacheKey = `${practiceArea}:${documentType}:${query.substring(0, 80)}`;

  // Check cache first
  const cached = searchCache.get(cacheKey);
  if (cached && Date.now() - cached.cachedAt < CACHE_TTL_MS) {
    return { ...cached.result, cached: true };
  }

  const apiKey = process.env.INDIAN_KANOON_API_KEY;
  const useMockFallback = process.env.IK_USE_MOCK_FALLBACK === "true";

  // ── Try real IK API ──
  if (apiKey && apiKey !== "your_ik_api_key_here") {
    try {
      const rawCases = await ikSearch(query, apiKey);

      // Enrich top 5 with citation metadata (3 parallel calls max to save cost)
      const enriched: IKCase[] = await Promise.all(
        rawCases.slice(0, 5).map(async (c) => {
          try {
            const meta = await ikDocMeta(c.docid, apiKey);
            return {
              ...c,
              citation: meta.citation || c.citation,
              court: meta.court || c.court,
              date: meta.date || c.date,
              verified: true,
            };
          } catch {
            return { ...c, verified: false };
          }
        })
      );

      const result: IKSearchResult = {
        cases: enriched,
        query_used: query,
        cached: false,
        total_found: enriched.length,
        is_mock: false,
      };

      searchCache.set(cacheKey, { result, cachedAt: Date.now() });
      return result;
    } catch (err) {
      console.warn("IK API call failed, falling back to mock:", err);
      // Fall through to mock
    }
  }

  // ── Mock fallback ──
  if (useMockFallback || !apiKey || apiKey === "your_ik_api_key_here") {
    const mockKey = getMockKey(practiceArea, documentType);
    const mockCases = IK_MOCK_CASES[mockKey] || IK_MOCK_CASES["criminal_bail"];

    const result: IKSearchResult = {
      cases: mockCases,
      query_used: query,
      cached: false,
      total_found: mockCases.length,
      is_mock: true,
    };

    searchCache.set(cacheKey, { result, cachedAt: Date.now() });
    return result;
  }

  // No API key and no mock — return empty
  return {
    cases: [],
    query_used: query,
    cached: false,
    total_found: 0,
    is_mock: false,
  };
}

// ─── Build IK search query from template auto_research_query ──

export function buildIKQuery(
  autoResearchQuery: string,
  userQuery: string
): string {
  // Enrich the template's auto-research query with context from user's query
  const chargeMatch = userQuery.match(/section\s+\d+(?:\(\d+\))?\s+BNS/gi);
  const charges = chargeMatch ? chargeMatch.join(" ") : "";

  let finalQuery = autoResearchQuery;
  if (charges) {
    finalQuery = `${autoResearchQuery} ${charges}`;
  }

  return finalQuery.trim().substring(0, 200); // IK query length limit
}
