// ─────────────────────────────────────────────────────────────
// BRAHMO Legal AI — Supabase Client
// DB integration. System works without DB using static data.
// ─────────────────────────────────────────────────────────────

import { createClient } from "@supabase/supabase-js";
import type { KnowledgeNode, LegalTemplate } from "./types";
import { KNOWLEDGE_NODES, LEGAL_TEMPLATES } from "./data";

// ─── Supabase Client (singleton) ─────────────────────────────

let supabase: ReturnType<typeof createClient> | null = null;

function getSupabaseClient() {
  if (supabase) return supabase;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url === "https://your-project-id.supabase.co") {
    return null; // Not configured — use static data
  }

  supabase = createClient(url, key);
  return supabase;
}

// ─── Knowledge Nodes ─────────────────────────────────────────

export async function fetchKnowledgeNodes(): Promise<KnowledgeNode[]> {
  const client = getSupabaseClient();
  if (!client) return KNOWLEDGE_NODES; // Fallback

  const { data, error } = await client
    .from("knowledge_nodes")
    .select("*")
    .order("node_type", { ascending: true });

  if (error || !data || data.length === 0) {
    console.warn("Supabase knowledge_nodes fetch failed, using static data:", error?.message);
    return KNOWLEDGE_NODES;
  }

  return data as KnowledgeNode[];
}

// ─── Templates ───────────────────────────────────────────────

export async function fetchTemplates(): Promise<LegalTemplate[]> {
  const client = getSupabaseClient();
  if (!client) return LEGAL_TEMPLATES; // Fallback

  const { data, error } = await client
    .from("legal_templates")
    .select("*");

  if (error || !data || data.length === 0) {
    console.warn("Supabase legal_templates fetch failed, using static data:", error?.message);
    return LEGAL_TEMPLATES;
  }

  return data as LegalTemplate[];
}

// ─── Cache IK Results in DB ───────────────────────────────────

export async function cacheIKResult(
  searchQuery: string,
  results: unknown
): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (client.from("ik_case_cache") as any).upsert({
    search_query: searchQuery,
    results: results,
    searched_at: new Date().toISOString(),
  });
}

export async function getCachedIKResult(
  searchQuery: string
): Promise<unknown | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data } = await (client.from("ik_case_cache") as any)
    .select("results, searched_at")
    .eq("search_query", searchQuery)
    .single();

  if (!data) return null;

  // Expire after 24h
  const cachedAt = new Date((data as { searched_at: string }).searched_at).getTime();
  if (Date.now() - cachedAt > 24 * 60 * 60 * 1000) return null;

  return (data as { results: unknown }).results;
}

export { getSupabaseClient };
