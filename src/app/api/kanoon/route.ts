// ─────────────────────────────────────────────────────────────
// BRAHMO Legal AI — /api/kanoon
// Exposes IK search to frontend for live research demos
// ─────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server";
import { searchIndianKanoon, buildIKQuery } from "@/lib/indian-kanoon";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");
  const practiceArea = (searchParams.get("area") || "criminal") as import("@/lib/types").PracticeArea;
  const documentType = (searchParams.get("type") || "anticipatory_bail") as import("@/lib/types").DocumentType;

  if (!query) {
    return NextResponse.json({ error: "q param required" }, { status: 400 });
  }

  try {
    const ikQuery = buildIKQuery(query, query);
    const result = await searchIndianKanoon(ikQuery, practiceArea, documentType);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Search failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
