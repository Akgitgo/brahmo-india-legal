// ─────────────────────────────────────────────────────────────
// BRAHMO Legal AI — Section Normalizer
// Scans LLM output for old IPC/CrPC sections → replaces with BNS/BNSS
// Critical: India replaced criminal codes on July 1, 2024
// ─────────────────────────────────────────────────────────────

import type { NormalizationResult, SectionAlert } from "./types";
import { SECTION_MAPPINGS } from "./data";

// ─── Build regex patterns for each mapping ───────────────────

interface MappingPattern {
  pattern: RegExp;
  old_display: string;
  new_display: string;
  new_section: string;
  new_act: string;
}

function buildPatterns(): MappingPattern[] {
  return SECTION_MAPPINGS.map((m) => {
    // Match patterns like:
    //   "Section 420 IPC", "Sec. 420 IPC", "s. 420 IPC"
    //   "Section 420 of IPC", "Section 420 of the IPC"
    //   "S. 420 of Indian Penal Code"
    const actVariants: Record<string, string> = {
      IPC: "(?:IPC|I\\.P\\.C\\.|Indian\\s+Penal\\s+Code)",
      CrPC: "(?:CrPC|Cr\\.P\\.C\\.|Code\\s+of\\s+Criminal\\s+Procedure)",
      IEA: "(?:IEA|Indian\\s+Evidence\\s+Act)",
    };
    const actPattern = actVariants[m.old_act] || m.old_act;
    const secNum = m.old_section.replace("(", "\\(").replace(")", "\\)");

    const pattern = new RegExp(
      `(?:Section|Sec\\.|S\\.)\\s*${secNum}\\s+(?:of\\s+(?:the\\s+)?)?${actPattern}|` +
        `${actPattern}\\s+(?:Section|Sec\\.|S\\.)\\s*${secNum}`,
      "gi"
    );

    return {
      pattern,
      old_display: `Section ${m.old_section} ${m.old_act}`,
      new_display: `Section ${m.new_section} ${m.new_act}`,
      new_section: m.new_section,
      new_act: m.new_act,
    };
  });
}

const MAPPING_PATTERNS = buildPatterns();

// ─── Also detect bare "IPC" / "CrPC" references ──────────────

const BARE_ACT_PATTERNS: { pattern: RegExp; message: string }[] = [
  {
    pattern: /\bIndian\s+Penal\s+Code\b/gi,
    message: "References to 'Indian Penal Code' — IPC was replaced by BNS on July 1, 2024",
  },
  {
    pattern: /\bCode\s+of\s+Criminal\s+Procedure\b/gi,
    message: "References to 'CrPC' — CrPC was replaced by BNSS on July 1, 2024",
  },
];

// ─── Extract context around a match ──────────────────────────

function extractContext(text: string, index: number, length: number): string {
  const start = Math.max(0, index - 30);
  const end = Math.min(text.length, index + length + 30);
  const ctx = text.slice(start, end);
  return (start > 0 ? "…" : "") + ctx + (end < text.length ? "…" : "");
}

// ─── Main Normalize Function ──────────────────────────────────

export function normalizeSections(rawText: string): NormalizationResult {
  let text = rawText;
  const alerts: SectionAlert[] = [];
  let replacementsCount = 0;

  // Apply section-by-section replacements
  for (const mp of MAPPING_PATTERNS) {
    let match;
    // Reset lastIndex
    mp.pattern.lastIndex = 0;

    // We need to find ALL matches before replacing (avoid index drift)
    const matches: Array<{ index: number; matched: string }> = [];
    while ((match = mp.pattern.exec(text)) !== null) {
      matches.push({ index: match.index, matched: match[0] });
    }

    if (matches.length > 0) {
      // Replace all occurrences
      text = text.replace(mp.pattern, mp.new_display);
      replacementsCount += matches.length;

      // Record one alert per unique mapping (don't spam)
      const alreadyAlerted = alerts.find((a) => a.normalized === mp.new_display);
      if (!alreadyAlerted) {
        alerts.push({
          original: mp.old_display,
          normalized: mp.new_display,
          context: extractContext(rawText, matches[0].index, matches[0].matched.length),
          position: matches[0].index,
        });
      }
    }
  }

  // Also normalize "Indian Penal Code" bare references (without section numbers)
  for (const bp of BARE_ACT_PATTERNS) {
    if (bp.pattern.test(text)) {
      // Don't replace — just alert, since the bare name is harder to substitute cleanly
      alerts.push({
        original: bp.message,
        normalized: "BNS/BNSS (post-July 2024)",
        context: "(appears in text — review manually)",
        position: -1,
      });
    }
    bp.pattern.lastIndex = 0;
  }

  return {
    text,
    alerts,
    replacements_count: replacementsCount,
  };
}

// ─── Check if text uses old law ───────────────────────────────

export function detectsOldLaw(text: string): boolean {
  const oldPatterns = [
    /section\s+\d+\s+IPC/i,
    /\bIPC\b/,
    /section\s+\d+\s+CrPC/i,
    /\bCrPC\b/,
    /Indian\s+Penal\s+Code/i,
    /Code\s+of\s+Criminal\s+Procedure/i,
  ];
  return oldPatterns.some((p) => p.test(text));
}

// ─── Check if text uses new law ───────────────────────────────

export function detectsNewLaw(text: string): boolean {
  return /\bBNS\b|\bBNSS\b|Bharatiya\s+Nyaya|Bharatiya\s+Nagarik/i.test(text);
}
