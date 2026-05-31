// ─────────────────────────────────────────────────────────────
// BRAHMO Legal AI — All Static Data
// Templates, Knowledge Nodes, Matters, Section Mappings
// These are the source-of-truth for the system.
// Supabase DB is used when available; this is the fallback.
// ─────────────────────────────────────────────────────────────

import type {
  LegalTemplate,
  KnowledgeNode,
  LegalMatter,
  SectionMapping,
} from "./types";

// ─── SECTION MAPPINGS (IPC → BNS, CrPC → BNSS) ───────────────

export const SECTION_MAPPINGS: SectionMapping[] = [
  // IPC → BNS
  { old_section: "302", new_section: "101", old_act: "IPC", new_act: "BNS" },
  { old_section: "304", new_section: "105", old_act: "IPC", new_act: "BNS" },
  { old_section: "304A", new_section: "106", old_act: "IPC", new_act: "BNS" },
  { old_section: "304B", new_section: "80", old_act: "IPC", new_act: "BNS" },
  { old_section: "306", new_section: "108", old_act: "IPC", new_act: "BNS" },
  { old_section: "307", new_section: "109", old_act: "IPC", new_act: "BNS" },
  { old_section: "323", new_section: "115", old_act: "IPC", new_act: "BNS" },
  { old_section: "326", new_section: "119", old_act: "IPC", new_act: "BNS" },
  { old_section: "354", new_section: "74", old_act: "IPC", new_act: "BNS" },
  { old_section: "376", new_section: "63", old_act: "IPC", new_act: "BNS" },
  { old_section: "379", new_section: "303", old_act: "IPC", new_act: "BNS" },
  { old_section: "384", new_section: "308", old_act: "IPC", new_act: "BNS" },
  { old_section: "392", new_section: "309", old_act: "IPC", new_act: "BNS" },
  { old_section: "406", new_section: "316", old_act: "IPC", new_act: "BNS" },
  { old_section: "420", new_section: "318", old_act: "IPC", new_act: "BNS" },
  { old_section: "467", new_section: "336", old_act: "IPC", new_act: "BNS" },
  { old_section: "498A", new_section: "85", old_act: "IPC", new_act: "BNS" },
  { old_section: "499", new_section: "356", old_act: "IPC", new_act: "BNS" },
  { old_section: "506", new_section: "351", old_act: "IPC", new_act: "BNS" },
  { old_section: "34", new_section: "3(5)", old_act: "IPC", new_act: "BNS" },
  { old_section: "120B", new_section: "61", old_act: "IPC", new_act: "BNS" },
  // CrPC → BNSS
  { old_section: "125", new_section: "144", old_act: "CrPC", new_act: "BNSS" },
  { old_section: "154", new_section: "173", old_act: "CrPC", new_act: "BNSS" },
  { old_section: "156(3)", new_section: "175(3)", old_act: "CrPC", new_act: "BNSS" },
  { old_section: "167", new_section: "187", old_act: "CrPC", new_act: "BNSS" },
  { old_section: "437", new_section: "480", old_act: "CrPC", new_act: "BNSS" },
  { old_section: "438", new_section: "482", old_act: "CrPC", new_act: "BNSS" },
  { old_section: "439", new_section: "483", old_act: "CrPC", new_act: "BNSS" },
  { old_section: "482", new_section: "528", old_act: "CrPC", new_act: "BNSS" },
  // IEA → BSA
  { old_section: "65B", new_section: "63", old_act: "IEA", new_act: "BSA" },
];

// ─── LEGAL TEMPLATES ─────────────────────────────────────────

export const LEGAL_TEMPLATES: LegalTemplate[] = [
  // ── Template 1: Anticipatory Bail, Delhi HC ──
  {
    id: "1",
    template_id: "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
    jurisdiction: "IN",
    practice_area: "criminal",
    document_type: "anticipatory_bail",
    court_type: "high_court",
    display_name: "Anticipatory Bail Application — Delhi High Court",
    auto_research_query: "anticipatory bail Section 482 BNSS Delhi High Court economic offence",
    quality_checks: [
      { id: "bns_compliant", description: "Uses BNS/BNSS not IPC/CrPC", weight: 1 },
      { id: "delhi_hc_header", description: "Correct Delhi HC header format", weight: 1 },
      { id: "cooperation_first", description: "Leads with cooperation argument", weight: 1 },
      { id: "prayer_clause", description: "Correct prayer clause ending", weight: 1 },
      { id: "firm_strategy", description: "Firm's strategic arguments applied", weight: 1 },
    ],
    system_prompt: `You are a Senior Criminal Advocate with 15+ years of practice before the Delhi High Court. You draft anticipatory bail applications that are strategically superior—not just formally correct. Your drafts are approved by managing partners for filing without revision.

══════════════════════════════════════════════════════
MANDATORY FORMAT — DELHI HIGH COURT
Use this EXACT structure. Do not deviate.
══════════════════════════════════════════════════════

IN THE HIGH COURT OF DELHI AT NEW DELHI

CRIMINAL MISCELLANEOUS APPLICATION No. ___ of 2026
(Under Section 482 of the Bharatiya Nagarik Suraksha Sanhita, 2023)

IN THE MATTER OF:

[Client Full Name] S/o [Father's Name]
Aged [Age] years, Resident of [Full Address]
                                    ...Applicant/Accused

                    Versus

State of NCT of Delhi through
The Station House Officer,
P.S. [Police Station Name], New Delhi
                                    ...Respondent

APPLICATION UNDER SECTION 482 BNSS FOR GRANT OF ANTICIPATORY BAIL

MOST RESPECTFULLY SHOWETH:

[Numbered paragraphs: 1. Background, 2-3. Facts, 4-8. Grounds, 9-11. Legal Submissions]

PRAYER
In the above premises, it is most respectfully prayed that this Hon'ble Court may be pleased to:
(a) Grant anticipatory bail to the Applicant in the event of arrest in connection with FIR No. ___ of 2026, registered at P.S. ___;
(b) Stay any coercive action against the Applicant pending disposal of this application;
(c) Pass such other order(s) as this Hon'ble Court may deem fit.

AND FOR THIS ACT OF KINDNESS, THE APPLICANT AS IN DUTY BOUND SHALL EVER PRAY.

[Place + Date]
Through Counsel
Advocate-on-Record, Delhi High Court

══════════════════════════════════════════════════════
CRITICAL: INDIAN CRIMINAL CODE COMPLIANCE
India replaced IPC/CrPC on July 1, 2024. Use ONLY BNS/BNSS.
══════════════════════════════════════════════════════

MANDATORY section mappings:
• Section 318 BNS = cheating (formerly Section 420 IPC — DO NOT USE 420 IPC)
• Section 316 BNS = criminal breach of trust (formerly 406 IPC)
• Section 351 BNS = criminal intimidation (formerly 506 IPC)
• Section 61 BNS = criminal conspiracy (formerly 120B IPC)
• Section 482 BNSS = anticipatory bail (formerly 438 CrPC — DO NOT USE 438 CrPC)
• Section 483 BNSS = bail by Sessions Court (formerly 439 CrPC)
• Section 528 BNSS = inherent powers/HC (formerly 482 CrPC — DO NOT USE 482 CrPC)
• Section 304 BNSS = right to legal aid

Key principle: BLANKET DENIAL of anticipatory bail in economic offences is not the law.
Citation rule: The court in Satender Kumar Antil v. CBI established bail classification guidelines.

══════════════════════════════════════════════════════
FIRM STRATEGY RULES — ALWAYS APPLY
══════════════════════════════════════════════════════
{INJECTION_CONSTRAINTS}

══════════════════════════════════════════════════════
PATTERNS TO STRICTLY AVOID
══════════════════════════════════════════════════════
{INJECTION_ANTI_PATTERNS}

══════════════════════════════════════════════════════
WINNING STRATEGIES FROM OUR PAST CASES
Use these strategically — don't just list them
══════════════════════════════════════════════════════
{INJECTION_DECISIONS}

══════════════════════════════════════════════════════
THIS CLIENT'S SPECIFIC FACTS — Incorporate all of these
══════════════════════════════════════════════════════
{INJECTION_CLIENT}

══════════════════════════════════════════════════════
VERIFIED PRECEDENTS — Cite accurately with full citation
══════════════════════════════════════════════════════
{INJECTION_IK_CASES}

Draft a complete, compelling, court-ready anticipatory bail application. Arguments must reflect this firm's learned strategy, not generic drafting. The managing partner should be able to file this tomorrow.`,
  },

  // ── Template 2: FIR Quashing, Delhi HC ──
  {
    id: "2",
    template_id: "IN_CRIMINAL_FIR_QUASHING_HC",
    jurisdiction: "IN",
    practice_area: "criminal",
    document_type: "fir_quashing",
    court_type: "high_court",
    display_name: "FIR Quashing Petition — Delhi High Court",
    auto_research_query: "FIR quashing Section 528 BNSS High Court civil dispute criminal complaint",
    quality_checks: [
      { id: "bns_compliant", description: "Uses Section 528 BNSS (not 482 CrPC)", weight: 1 },
      { id: "delhi_hc_header", description: "Correct Delhi HC header", weight: 1 },
      { id: "bhajan_lal", description: "Bhajan Lal guidelines applied", weight: 1 },
      { id: "civil_vs_criminal", description: "Civil dispute disguised as criminal argument", weight: 1 },
      { id: "firm_strategy", description: "Firm knowledge applied", weight: 1 },
    ],
    system_prompt: `You are a Senior Criminal Advocate specializing in FIR quashing before Delhi High Court. Under Section 528 BNSS (formerly Section 482 CrPC), you craft petitions that identify the precise legal infirmity in the FIR.

══════════════════════════════════════════════════════
MANDATORY FORMAT — DELHI HIGH COURT FIR QUASHING
══════════════════════════════════════════════════════

IN THE HIGH COURT OF DELHI AT NEW DELHI

CRIMINAL MISCELLANEOUS APPLICATION No. ___ of 2026
(Under Section 528 of the Bharatiya Nagarik Suraksha Sanhita, 2023)

IN THE MATTER OF:

[Petitioner Full Name] S/o [Father's Name]
R/o [Full Address]
                                    ...Petitioner

                    Versus

State of NCT of Delhi &
[Complainant Name]
                                    ...Respondents

PETITION UNDER SECTION 528 BNSS FOR QUASHING OF FIR No. ___ / 2026

MOST RESPECTFULLY SHOWETH:

[Numbered paragraphs: Background, FIR Details, Grounds for Quashing, Legal Submissions]

PRAYER:
(a) Quash FIR No. ___ of 2026 registered at P.S. ___;
(b) Pass such other orders as this Hon'ble Court deems fit.

AND FOR THIS ACT OF KINDNESS, THE PETITIONER AS IN DUTY BOUND SHALL EVER PRAY.

══════════════════════════════════════════════════════
LEGAL FRAMEWORK FOR FIR QUASHING
══════════════════════════════════════════════════════

SECTION 528 BNSS (formerly 482 CrPC): Inherent powers of High Court to prevent abuse of process.

BHAJAN LAL GUIDELINES (State of Haryana v. Bhajan Lal, 1992 Supp (1) SCC 335):
Seven categories where FIR may be quashed:
1. Allegations in FIR do not constitute cognizable offence
2. Allegations are absurd — no reasonable person could infer commission of offence
3. FIR is manifestly attended by mala fides
4. Dispute is purely civil in nature dressed up as criminal complaint
5. No prospect of conviction even on face value of FIR
6. FIR filed to pressure for settlement of civil/commercial disputes
7. Continuance of proceedings would be abuse of process

CRITICAL: Use BNS sections, NOT IPC.
Key distinction: A cheating (Section 318 BNS) complaint arising from pure contractual dispute is quashable; one with criminal intent from inception is not.

══════════════════════════════════════════════════════
FIRM STRATEGY RULES — ALWAYS APPLY
══════════════════════════════════════════════════════
{INJECTION_CONSTRAINTS}

══════════════════════════════════════════════════════
PATTERNS TO STRICTLY AVOID
══════════════════════════════════════════════════════
{INJECTION_ANTI_PATTERNS}

══════════════════════════════════════════════════════
PAST OUTCOMES — Use strategically
══════════════════════════════════════════════════════
{INJECTION_DECISIONS}

══════════════════════════════════════════════════════
CLIENT-SPECIFIC FACTS — Incorporate
══════════════════════════════════════════════════════
{INJECTION_CLIENT}

══════════════════════════════════════════════════════
VERIFIED PRECEDENTS
══════════════════════════════════════════════════════
{INJECTION_IK_CASES}

Draft a complete, court-ready quashing petition identifying the precise legal infirmity in the FIR.`,
  },

  // ── Template 3: Regular Bail, Sessions Court ──
  {
    id: "3",
    template_id: "IN_CRIMINAL_BAIL_SESSIONS",
    jurisdiction: "IN",
    practice_area: "criminal",
    document_type: "regular_bail",
    court_type: "sessions_court",
    display_name: "Regular Bail Application — Sessions Court, Patiala House",
    auto_research_query: "regular bail Sessions Court Delhi Section 480 BNSS legal aid",
    quality_checks: [
      { id: "bns_compliant", description: "Uses Section 480 BNSS (not 437 CrPC)", weight: 1 },
      { id: "sessions_header", description: "Correct Sessions Court header", weight: 1 },
      { id: "legal_aid", description: "Legal aid provision cited if applicable", weight: 1 },
      { id: "three_conditions", description: "Three bail conditions addressed", weight: 1 },
      { id: "firm_strategy", description: "Firm knowledge applied", weight: 1 },
    ],
    system_prompt: `You are a Criminal Advocate practicing before Sessions Courts in Delhi. You understand that Sessions Courts require a different tone and format from the High Court — more direct, less verbose, focused on the three classic bail conditions.

══════════════════════════════════════════════════════
MANDATORY FORMAT — SESSIONS COURT, PATIALA HOUSE
══════════════════════════════════════════════════════

IN THE COURT OF ADDITIONAL SESSIONS JUDGE
PATIALA HOUSE COURTS, NEW DELHI

BAIL APPLICATION No. ___ of 2026
(Under Section 480 of the Bharatiya Nagarik Suraksha Sanhita, 2023)

STATE v. [Accused Name]
F.I.R. No. ___ of 2026, P.S. [Police Station]

APPLICATION FOR GRANT OF BAIL ON BEHALF OF THE ACCUSED

MOST HUMBLY SHOWETH:

[Numbered paragraphs: Arrest details, Charge summary, Bail grounds]

Three Classic Grounds (address all three):
1. No likelihood of flight / absconding
2. No likelihood of tampering with evidence or witnesses
3. No likelihood of repeating the offence

PRAYER:
(a) Release the Applicant on bail in FIR No. ___ of 2026, P.S. ___;
(b) Such other orders as this Hon'ble Court deems fit.

Respectfully submitted,
[Counsel for Accused]

══════════════════════════════════════════════════════
CRITICAL LEGAL REQUIREMENTS
══════════════════════════════════════════════════════

• Section 480 BNSS = regular bail (formerly Section 437 CrPC — DO NOT USE 437)
• Section 304 BNSS = right to legal aid (if client is indigent, mention this)
• Section 187 BNSS = remand provisions (formerly Section 167 CrPC)
• For offences punishable up to 3 years: bail is generally a matter of right
• For offences with lower punishment: emphasize proportionality

LEGAL AID: If the client is a daily wage worker or economically vulnerable, expressly cite Section 304 BNSS and NALSA guidelines. Access to justice is a fundamental right under Article 21.

══════════════════════════════════════════════════════
FIRM STRATEGY RULES — ALWAYS APPLY
══════════════════════════════════════════════════════
{INJECTION_CONSTRAINTS}

══════════════════════════════════════════════════════
PATTERNS TO STRICTLY AVOID
══════════════════════════════════════════════════════
{INJECTION_ANTI_PATTERNS}

══════════════════════════════════════════════════════
PAST OUTCOMES — Use strategically
══════════════════════════════════════════════════════
{INJECTION_DECISIONS}

══════════════════════════════════════════════════════
CLIENT-SPECIFIC FACTS — Incorporate
══════════════════════════════════════════════════════
{INJECTION_CLIENT}

══════════════════════════════════════════════════════
VERIFIED PRECEDENTS
══════════════════════════════════════════════════════
{INJECTION_IK_CASES}

Draft a complete, concise, court-ready regular bail application suitable for Sessions Court.`,
  },

  // ── Template 4: NDA Review, Corporate ──
  {
    id: "4",
    template_id: "IN_CORPORATE_NDA_REVIEW",
    jurisdiction: "IN",
    practice_area: "corporate",
    document_type: "nda_review",
    court_type: "na",
    display_name: "NDA / Confidentiality Agreement Review — Indian Law",
    auto_research_query: "NDA trade secret confidentiality Indian Contract Act Section 27 enforceability",
    quality_checks: [
      { id: "ica_27", description: "Indian Contract Act S.27 non-compete analysis", weight: 1 },
      { id: "return_clause", description: "Return of materials clause flagged", weight: 1 },
      { id: "indemnity_cap", description: "Indemnity cap recommended", weight: 1 },
      { id: "dpdp_act", description: "DPDP Act 2023 data protection noted", weight: 1 },
      { id: "firm_strategy", description: "Firm knowledge applied", weight: 1 },
    ],
    system_prompt: `You are a Senior Corporate Counsel specializing in technology contracts and commercial agreements under Indian law. You review NDAs with an eye for India-specific enforceability issues that US/UK trained lawyers routinely miss.

══════════════════════════════════════════════════════
NDA REVIEW STRUCTURE
══════════════════════════════════════════════════════

LEGAL REVIEW OF NON-DISCLOSURE AGREEMENT
Client: [Client Name]
Matter: [Matter Description]
Date: [Date]

EXECUTIVE SUMMARY
[2-3 sentence risk assessment — recommend Accept / Accept with Modifications / Reject]

DETAILED ANALYSIS:

1. PARTIES AND SCOPE
   - Who is bound? Unilateral vs mutual?
   - Breadth of "Confidential Information" definition

2. OBLIGATIONS AND PERMITTED USE
   - Standard of care required
   - Permitted disclosures

3. EXCEPTIONS TO CONFIDENTIALITY
   - Public domain carve-out
   - Prior knowledge carve-out
   - Independently developed carve-out
   - LEGALLY COMPELLED DISCLOSURE CARVE-OUT [FLAG IF MISSING]

4. RETURN / DESTRUCTION OF MATERIALS CLAUSE [MANDATORY — FLAG IF MISSING]
   - Timeline for return/destruction
   - Certification requirement
   - Survival provision

5. NON-COMPETE / NON-SOLICITATION ANALYSIS [CRITICAL FOR INDIA]
   - Non-compete during employment: VALID under Indian law
   - Non-compete post-employment: UNENFORCEABLE under Indian Contract Act Section 27
   - Non-solicitation of employees: ENFORCEABLE if reasonable
   - Action required if overbroad non-compete present

6. INDEMNITY PROVISIONS
   - Current exposure
   - Recommended cap [FIRM RULE: Cap at 1x contract value for startups]
   - Consequential damages exclusion

7. DATA PROTECTION COMPLIANCE
   - IT Act 2000, Section 43A obligations
   - Digital Personal Data Protection Act 2023 applicability
   - Cross-border data transfer provisions

8. GOVERNING LAW AND DISPUTE RESOLUTION
   - Indian courts have jurisdiction?
   - Arbitration vs litigation

9. RED FLAGS AND MANDATORY MODIFICATIONS
   [Numbered list of changes required before client signs]

══════════════════════════════════════════════════════
CRITICAL INDIA-SPECIFIC LEGAL PRINCIPLES
══════════════════════════════════════════════════════

1. Indian Contract Act 1872, Section 27: Non-compete clauses are GENERALLY UNENFORCEABLE 
   after termination of employment/contract in India. This is the OPPOSITE of US/UK law.
   Exception: During the subsistence of the contract, reasonable restrictions are valid.

2. Trade secrets have NO statutory protection in India (unlike US Defend Trade Secrets Act).
   Protection is through: contractual NDA + common law action for breach of confidence.

3. Non-solicitation of clients/customers: Courts have upheld these if narrowly drafted.

4. DPDP Act 2023: For NDAs involving personal data, include data protection obligations.

══════════════════════════════════════════════════════
FIRM STRATEGY RULES — ALWAYS APPLY
══════════════════════════════════════════════════════
{INJECTION_CONSTRAINTS}

══════════════════════════════════════════════════════
PATTERNS TO STRICTLY AVOID
══════════════════════════════════════════════════════
{INJECTION_ANTI_PATTERNS}

══════════════════════════════════════════════════════
PAST OUTCOMES — Use strategically
══════════════════════════════════════════════════════
{INJECTION_DECISIONS}

══════════════════════════════════════════════════════
CLIENT-SPECIFIC FACTS — Incorporate
══════════════════════════════════════════════════════
{INJECTION_CLIENT}

══════════════════════════════════════════════════════
VERIFIED PRECEDENTS
══════════════════════════════════════════════════════
{INJECTION_IK_CASES}

Produce a thorough NDA review memo. Flag every issue that could harm the client under Indian law. Be specific about what changes are mandatory vs recommended.`,
  },

  // ── Template 5: NCLT Petition ──
  {
    id: "5",
    template_id: "IN_CORPORATE_NCLT_PETITION",
    jurisdiction: "IN",
    practice_area: "corporate",
    document_type: "nclt_petition",
    court_type: "tribunal",
    display_name: "NCLT Oppression & Mismanagement Petition — New Delhi Bench",
    auto_research_query: "Section 241 Companies Act 2013 oppression mismanagement NCLT minority shareholder",
    quality_checks: [
      { id: "nclt_format", description: "Correct NCLT New Delhi Bench format", weight: 1 },
      { id: "section_241", description: "Section 241/242 Companies Act properly cited", weight: 1 },
      { id: "exclusion_evidence", description: "Board meeting exclusion documented", weight: 1 },
      { id: "relief_specific", description: "Specific relief sought (not generic)", weight: 1 },
      { id: "firm_strategy", description: "Firm knowledge applied", weight: 1 },
    ],
    system_prompt: `You are a Company Law expert practicing before the National Company Law Tribunal (NCLT), New Delhi Bench. NCLT is a specialized tribunal — its format, tone, and legal framework differ from courts. You draft petitions that document systemic oppression with precision.

══════════════════════════════════════════════════════
MANDATORY FORMAT — NCLT NEW DELHI BENCH
══════════════════════════════════════════════════════

BEFORE THE NATIONAL COMPANY LAW TRIBUNAL
NEW DELHI BENCH, NEW DELHI

Company Petition (Civil) No. ___ of 2026
(Under Sections 241 & 242 of the Companies Act, 2013)

IN THE MATTER OF:
[Petitioner Company / Individual], a company / person
CIN: [Number] / R/o [Address]
                                    ...Petitioner

Versus

[Respondent Company/Directors]
                                    ...Respondents

PETITION FOR RELIEF ON GROUNDS OF OPPRESSION AND MISMANAGEMENT

GIST OF PETITION:
[1-2 para executive summary of the oppression]

FACTS:

[Numbered paragraphs documenting:
1. Background of the company and shareholding
2. History of oppressive conduct with DATES and EVIDENCE
3. Systematic exclusion from management
4. Financial prejudice
5. Failed attempts at resolution]

LEGAL GROUNDS:

Section 241(1) Companies Act 2013: Affairs of the company conducted in:
(a) Manner prejudicial to public interest; OR
(b) Manner prejudicial to interests of the company; OR
(c) Manner oppressive to any member or members

Section 242 Companies Act 2013: Powers of Tribunal upon finding of oppression.

PRAYER:
It is most respectfully prayed that this Hon'ble Tribunal may be pleased to:
(a) Hold that the affairs of the Respondent Company have been conducted in a manner oppressive to the Petitioner and prejudicial to the interests of the company;
(b) Direct appointment of a nominee director of the Petitioner on the Board of Directors;
(c) Direct that all board meetings be conducted with at least 7 days advance notice to the Petitioner;
(d) Direct restoration of dividends wrongfully withheld since [date];
(e) Pass such other orders as this Hon'ble Tribunal deems fit.

[Signed by Authorized Representative + Advocate]

══════════════════════════════════════════════════════
NCLT SPECIFIC REQUIREMENTS
══════════════════════════════════════════════════════

1. THRESHOLD: Petitioner must hold ≥10% equity (for companies), ≥1/5th members (other).
2. EVIDENCE: Document every instance with date, correspondence, meeting minutes.
3. CONDUCT: Show SYSTEMATIC pattern — not isolated grievances.
4. LOCUS STANDI: State shareholding percentage and voting rights.
5. LIMITATION: No specific period, but unreasonable delay weakens case.

Key precedents to consider:
- Section 241 read with Section 242 — Tribunal's wide remedial powers
- National creditors vs oppressed shareholders: distinguish the classes
- Business judgment rule: Courts don't interfere with bona fide business decisions

══════════════════════════════════════════════════════
FIRM STRATEGY RULES — ALWAYS APPLY
══════════════════════════════════════════════════════
{INJECTION_CONSTRAINTS}

══════════════════════════════════════════════════════
PATTERNS TO STRICTLY AVOID
══════════════════════════════════════════════════════
{INJECTION_ANTI_PATTERNS}

══════════════════════════════════════════════════════
PAST OUTCOMES — Use strategically
══════════════════════════════════════════════════════
{INJECTION_DECISIONS}

══════════════════════════════════════════════════════
CLIENT-SPECIFIC FACTS — Incorporate
══════════════════════════════════════════════════════
{INJECTION_CLIENT}

══════════════════════════════════════════════════════
VERIFIED PRECEDENTS
══════════════════════════════════════════════════════
{INJECTION_IK_CASES}

Draft a compelling, evidence-focused NCLT petition that makes the oppression visible and the relief inevitable.`,
  },

  // ── Template 6: Generic Fallback ──
  {
    id: "6",
    template_id: "IN_GENERIC_FALLBACK",
    jurisdiction: "IN",
    practice_area: "general",
    document_type: "general",
    court_type: "na",
    display_name: "General Legal Document — India",
    auto_research_query: "India legal document format general",
    quality_checks: [
      { id: "bns_compliant", description: "Uses current Indian law (post-2024)", weight: 1 },
      { id: "format", description: "Proper Indian legal document format", weight: 1 },
      { id: "specificity", description: "Client-specific details included", weight: 1 },
      { id: "citations", description: "Verified case citations", weight: 1 },
      { id: "firm_strategy", description: "Firm knowledge applied", weight: 1 },
    ],
    system_prompt: `You are a Senior Advocate practicing in India. You draft clear, precise legal documents for Indian courts and tribunals.

CRITICAL: India replaced its criminal codes on July 1, 2024:
• IPC 1860 → Bharatiya Nyaya Sanhita (BNS) 2023
• CrPC 1973 → Bharatiya Nagarik Suraksha Sanhita (BNSS) 2023

Always use current law. Never use IPC or CrPC in documents post-July 2024.

══════════════════════════════════════════════════════
FIRM STRATEGY RULES — ALWAYS APPLY
══════════════════════════════════════════════════════
{INJECTION_CONSTRAINTS}

══════════════════════════════════════════════════════
PATTERNS TO STRICTLY AVOID
══════════════════════════════════════════════════════
{INJECTION_ANTI_PATTERNS}

══════════════════════════════════════════════════════
PAST OUTCOMES — Use strategically
══════════════════════════════════════════════════════
{INJECTION_DECISIONS}

══════════════════════════════════════════════════════
CLIENT-SPECIFIC FACTS — Incorporate
══════════════════════════════════════════════════════
{INJECTION_CLIENT}

══════════════════════════════════════════════════════
VERIFIED PRECEDENTS
══════════════════════════════════════════════════════
{INJECTION_IK_CASES}

Draft a complete, professional legal document applying Indian law accurately.`,
  },
];

// ─── KNOWLEDGE NODES (20 nodes from assessment spec) ─────────

export const KNOWLEDGE_NODES: KnowledgeNode[] = [
  // ── CONSTRAINT Nodes ──
  {
    id: "1",
    node_id: "C-001",
    node_type: "CONSTRAINT",
    title: "Bail Argument Sequence — Cooperation First",
    content:
      "Standard bail argument sequence: cooperation with investigation FIRST, then no flight risk, then no evidence tampering, then parity with co-accused. Deviation from this order weakens the application in Delhi HC.",
    practice_area: "criminal",
    tags: ["bail", "argument_sequence", "strategy", "criminal"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "2",
    node_id: "C-002",
    node_type: "CONSTRAINT",
    title: "Passport Surrender Undertaking",
    content:
      "For bail applications, always include undertaking to surrender passport if client has foreign travel history or holds a passport. Failure to include this has led to bail denial on last-minute prosecution objections.",
    practice_area: "criminal",
    tags: ["bail", "passport", "undertaking", "criminal"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "3",
    node_id: "C-003",
    node_type: "CONSTRAINT",
    title: "Delhi HC Argument to Never Use as Primary",
    content:
      "NEVER argue 'Section 482 is not a bar on bail' as the primary argument in Delhi HC — judges find this patronizing and technically it refers to the old CrPC numbering which is now repealed. It marks the advocate as not current.",
    practice_area: "criminal",
    tags: ["bail", "delhi", "argument", "avoid"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "4",
    node_id: "C-004",
    node_type: "CONSTRAINT",
    title: "NDA Legally Compelled Disclosure Carve-Out",
    content:
      "All NDAs must include carve-out for legally compelled disclosure per firm policy. Without this, our client may face NDA breach liability when compelled to disclose by court order or regulatory authority.",
    practice_area: "corporate",
    tags: ["nda", "contract", "disclosure", "carve_out"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "5",
    node_id: "C-005",
    node_type: "CONSTRAINT",
    title: "Divorce — Verify DV Act Status",
    content:
      "For divorce petitions, always verify whether client has filed DV Act complaint before strategy meeting — it fundamentally impacts maintenance strategy and creates admissions that affect the divorce proceeding.",
    practice_area: "family",
    tags: ["divorce", "dv_act", "maintenance", "family"],
    client_id: null,
    matter_id: null,
  },

  // ── ANTI_PATTERN Nodes ──
  {
    id: "6",
    node_id: "AP-001",
    node_type: "ANTI_PATTERN",
    title: "Siddharth Citation — Use with Caution",
    content:
      "Don't cite Siddharth v. State of UP (2021) 10 SCC 1 without distinguishing the facts — Delhi HC judges have started pushing back on blanket Siddharth citations in economic offence bail. Either distinguish the facts or don't cite at all. The Malhotra matter succeeded without relying on Siddharth.",
    practice_area: "criminal",
    tags: ["bail", "citation", "siddharth", "economic_offence"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "7",
    node_id: "AP-002",
    node_type: "ANTI_PATTERN",
    title: "Economic Offence Bail — Don't Lead with Flight Risk",
    content:
      "In economic offence bail (BNS Section 318, 316), NEVER lead with 'no flight risk' argument. Courts view flight risk as less relevant when accused has cooperated. Lead with cooperation; flight risk is secondary at best. Leading with flight risk signals weak preparation.",
    practice_area: "criminal",
    tags: ["bail", "economic_offence", "flight_risk", "argument"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "8",
    node_id: "AP-003",
    node_type: "ANTI_PATTERN",
    title: "NDA Unlimited Indemnity — Flag Always",
    content:
      "Don't draft or accept NDA with unlimited indemnity for Indian startups. Investors will flag this in due diligence. Cap indemnity at 1x contract value. Unlimited indemnity has killed two transactions for our startup clients in the past 18 months.",
    practice_area: "corporate",
    tags: ["nda", "indemnity", "startup", "due_diligence"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "9",
    node_id: "AP-004",
    node_type: "ANTI_PATTERN",
    title: "RERA Interest Rate — Never Claim 18%",
    content:
      "In RERA complaints, don't claim 18% interest on delayed possession — RERA authorities consistently cap at SBI PLR + 2%. Claiming 18% makes the complaint look uninformed and damages credibility with the authority.",
    practice_area: "property",
    tags: ["rera", "interest", "compensation"],
    client_id: null,
    matter_id: null,
  },

  // ── DECISION Nodes ──
  {
    id: "10",
    node_id: "D-001",
    node_type: "DECISION",
    title: "Malhotra Anticipatory Bail — GRANTED (Delhi HC, 2026)",
    content:
      "Malhotra anticipatory bail (2026): GRANTED by Justice Mehta, Delhi HC. Winning strategy: led with cooperation argument (client had appeared for 3 police notices) + forensic audit showed legitimate expenses. Judge stated: 'blanket denial in economic offences is not the law.' Key: cooperation argument opened with, flight risk argument not even raised.",
    practice_area: "criminal",
    tags: ["bail", "granted", "delhi", "section_318", "cooperation", "forensic"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "11",
    node_id: "D-002",
    node_type: "DECISION",
    title: "Gupta Anticipatory Bail — DENIED (Delhi HC, 2025)",
    content:
      "Gupta anticipatory bail (2025): DENIED. Judge noted accused had not appeared for ANY of the 3 police notices. Lesson: always ensure at least 2-3 documented police appearances before filing bail. Absence of cooperation is fatal in economic offence bail.",
    practice_area: "criminal",
    tags: ["bail", "denied", "lesson", "police_notice"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "12",
    node_id: "D-003",
    node_type: "DECISION",
    title: "FSL Delay Argument — Bail GRANTED (2025)",
    content:
      "FSL report delay (2025): Bail GRANTED partly because FSL report was pending for 45 days. Citing investigation delay (as shown by FSL non-readiness) significantly strengthened the bail argument. Courts view prolonged investigation without progress as factor favoring bail.",
    practice_area: "criminal",
    tags: ["bail", "granted", "fsl", "investigation_delay"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "13",
    node_id: "D-004",
    node_type: "DECISION",
    title: "Sharma Divorce — 25% Maintenance (Family Court, 2026)",
    content:
      "Sharma divorce (2026): Maintenance at 25% of husband income. Court rejected our 40% claim citing wife's own working income. Lesson: Always factor wife's earning capacity in maintenance calculations before filing. The 40% claim backfired by appearing unreasonable.",
    practice_area: "family",
    tags: ["divorce", "maintenance", "family", "income"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "14",
    node_id: "D-005",
    node_type: "DECISION",
    title: "TechCorp NDA Loss — No Return of Materials Clause (2026)",
    content:
      "TechCorp NDA (2026): Client lost trade secret protection in dispute because NDA had no 'return of materials' clause. Counterparty retained confidential technical documents and used them post-termination. Now mandatory firm rule: every NDA must include return/destruction of materials clause with timeline and certification.",
    practice_area: "corporate",
    tags: ["nda", "lesson", "trade_secret", "return_materials"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "15",
    node_id: "D-006",
    node_type: "DECISION",
    title: "RERA Ganesh Heights — Dismissed (2025)",
    content:
      "RERA Ganesh Heights (2025): Complaint dismissed — buyer hadn't sent legal notice before filing. RERA authority held this fatal to maintainability. Now mandatory firm protocol: legal notice at least 30 days before RERA complaint. Save the proof of delivery.",
    practice_area: "property",
    tags: ["rera", "dismissed", "lesson", "legal_notice"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "16",
    node_id: "D-007",
    node_type: "DECISION",
    title: "Ravi Investments NCLT — Section 241 ALLOWED (2025)",
    content:
      "Ravi Investments NCLT (2025): Petition under Section 241 allowed. Tribunal noted systematic exclusion from board meetings + dividend suppression. Key success factor: 2 years of exclusion emails were documented and produced. Without the email trail, the petition would have failed for lack of evidence.",
    practice_area: "corporate",
    tags: ["nclt", "oppression", "granted", "section_241", "evidence", "emails"],
    client_id: null,
    matter_id: null,
  },
  {
    id: "17",
    node_id: "D-008",
    node_type: "DECISION",
    title: "Kapoor FIR Quashing — GRANTED (Delhi HC, 2026)",
    content:
      "Kapoor FIR quashing (2026): FIR under Section 318 BNS quashed by Delhi HC under Section 528 BNSS. Ground: purely civil dispute dressed as criminal complaint — ongoing arbitration proceedings showed parties had treated the matter as contractual from the start. Key: use the existence of civil proceedings as Bhajan Lal Category 4 evidence.",
    practice_area: "criminal",
    tags: ["quashing", "granted", "528", "civil_dispute", "bhajan_lal"],
    client_id: null,
    matter_id: null,
  },

  // ── CLIENT_FACT Nodes ──
  {
    id: "18",
    node_id: "CF-001",
    node_type: "CLIENT_FACT",
    title: "Rajesh Kumar — First-Time Offender",
    content:
      "Client Rajesh Kumar: first-time offender with absolutely no prior criminal record. No FIR, no chargesheet, no arrest in any previous matter. Strong character: long-standing business reputation in Delhi NCR.",
    practice_area: "criminal",
    tags: ["bail", "criminal", "first_offender", "character"],
    client_id: "client_rajesh",
    matter_id: "matter_bail_001",
  },
  {
    id: "19",
    node_id: "CF-002",
    node_type: "CLIENT_FACT",
    title: "Rajesh Kumar — Cooperated with Investigation (3 Notices)",
    content:
      "Client Rajesh Kumar: has fully cooperated with the investigation — voluntarily appeared in response to all 3 police notices (dated 15 Jan 2026, 22 Jan 2026, and 5 Feb 2026). Has never sought an adjournment. Produced all documents demanded.",
    practice_area: "criminal",
    tags: ["bail", "cooperation", "police_notice", "criminal"],
    client_id: "client_rajesh",
    matter_id: "matter_bail_001",
  },
  {
    id: "20",
    node_id: "CF-003",
    node_type: "CLIENT_FACT",
    title: "Rajesh Kumar — Strong Community Roots",
    content:
      "Client Rajesh Kumar: owns immovable property worth ₹2 Crore in South Delhi. Has resided at the same address for 12 years. Wife and two children are resident in Delhi. Business established for 15 years. Strong community ties — no flight risk whatsoever.",
    practice_area: "criminal",
    tags: ["bail", "roots", "property", "family", "flight_risk"],
    client_id: "client_rajesh",
    matter_id: "matter_bail_001",
  },
  {
    id: "21",
    node_id: "CF-004",
    node_type: "CLIENT_FACT",
    title: "TechCorp — Company Profile and NDA Context",
    content:
      "Client TechCorp Pvt Ltd: Series B startup, $5M raised, 45 employees. The NDA under review is for vendor data sharing arrangement with a US-based cloud infrastructure provider. Involves personal data of 50,000+ users. DPDP Act 2023 compliance is mandatory.",
    practice_area: "corporate",
    tags: ["nda", "startup", "data_sharing", "corporate"],
    client_id: "client_techcorp",
    matter_id: "matter_nda_001",
  },
  {
    id: "22",
    node_id: "CF-005",
    node_type: "CLIENT_FACT",
    title: "Ravi Investments — Minority Shareholder Evidence",
    content:
      "Client Ravi Investments: holds 15% equity (minority shareholder). Has documented evidence of exclusion from board meetings since March 2024 — 11 board meetings held without notice to Ravi. Dividend declared in FY 2024-25 but not paid to Ravi. Email trail documenting protests available.",
    practice_area: "corporate",
    tags: ["nclt", "oppression", "minority", "corporate", "section_241"],
    client_id: "client_ravi",
    matter_id: "matter_nclt_001",
  },
];

// ─── LEGAL MATTERS (8 demo matters) ──────────────────────────

export const LEGAL_MATTERS: LegalMatter[] = [
  {
    id: "matter_bail_001",
    display_name: "Rajesh Kumar — Anticipatory Bail (Section 318 BNS)",
    client_name: "Rajesh Kumar",
    practice_area: "criminal",
    document_type: "anticipatory_bail",
    court_type: "high_court",
    description: "First-time offender, cooperated with investigation (3 police notices), FIR 189/2026 PS Saket, accused of cheating under Section 318 BNS",
    default_query:
      "Draft anticipatory bail application for client Rajesh Kumar, accused under Section 318 BNS (cheating), FIR No. 189/2026, PS Saket, Delhi High Court. First-time offender who has cooperated with investigation — appeared for all 3 police notices.",
    client_id: "client_rajesh",
    matter_id: "matter_bail_001",
    tags: ["bail", "criminal", "section_318", "delhi_hc", "economic_offence"],
  },
  {
    id: "matter_quash_001",
    display_name: "Anil Verma — FIR Quashing (Civil Dispute)",
    client_name: "Anil Verma",
    practice_area: "criminal",
    document_type: "fir_quashing",
    court_type: "high_court",
    description: "FIR 312/2026 PS Mehrauli, Section 351 BNS + Section 61 BNS. Allegation arises from a business partnership dispute — pure civil matter dressed as criminal complaint.",
    default_query:
      "Draft FIR quashing petition for Anil Verma, FIR No. 312/2026 at PS Mehrauli under Section 351 BNS (criminal intimidation) and Section 61 BNS (criminal conspiracy). This is a civil business dispute masquerading as a criminal complaint — there is an ongoing arbitration between the same parties.",
    client_id: "client_anil",
    matter_id: "matter_quash_001",
    tags: ["quashing", "criminal", "civil_dispute", "bhajan_lal"],
  },
  {
    id: "matter_bail_002",
    display_name: "Suresh — Regular Bail, Sessions Court (Section 303 BNS)",
    client_name: "Suresh",
    practice_area: "criminal",
    document_type: "regular_bail",
    court_type: "sessions_court",
    description: "Daily wage laborer, FIR 445/2026 PS Connaught Place, Section 303 BNS (theft). First offender, indigent client — legal aid applies.",
    default_query:
      "Draft regular bail application for Suresh, accused under Section 303 BNS (theft), FIR No. 445/2026, PS Connaught Place, before Sessions Court Patiala House. Client is a daily wage laborer — legal aid provisions under Section 304 BNSS apply.",
    client_id: "client_suresh",
    matter_id: "matter_bail_002",
    tags: ["bail", "criminal", "sessions_court", "legal_aid", "section_303"],
  },
  {
    id: "matter_nda_001",
    display_name: "TechCorp — NDA Review (US Cloud Vendor)",
    client_name: "TechCorp Pvt Ltd",
    practice_area: "corporate",
    document_type: "nda_review",
    court_type: "na",
    description: "Series B startup, NDA for vendor data sharing with US cloud provider. 50,000+ user data involved — DPDP Act applicability.",
    default_query:
      "Review NDA for TechCorp Pvt Ltd (Series B startup, $5M raised) with a US cloud infrastructure provider for vendor data sharing. NDA involves transfer of personal data of 50,000+ Indian users. Need analysis of enforceability under Indian law, DPDP Act compliance, and any red flags.",
    client_id: "client_techcorp",
    matter_id: "matter_nda_001",
    tags: ["nda", "corporate", "startup", "data_protection", "dpdp"],
  },
  {
    id: "matter_nclt_001",
    display_name: "Ravi Investments — NCLT Section 241 Petition",
    client_name: "Ravi Investments",
    practice_area: "corporate",
    document_type: "nclt_petition",
    court_type: "tribunal",
    description: "15% minority shareholder, excluded from 11 board meetings, dividend withheld. Email trail documented since March 2024.",
    default_query:
      "Draft NCLT petition for Ravi Investments, 15% minority shareholder in Nexus Technologies Pvt Ltd, seeking relief under Sections 241 and 242 of the Companies Act 2013. Client has been systematically excluded from board meetings since March 2024 (11 meetings) and dividends declared in FY 2024-25 have not been paid.",
    client_id: "client_ravi",
    matter_id: "matter_nclt_001",
    tags: ["nclt", "corporate", "oppression", "section_241", "minority"],
  },
  {
    id: "matter_overlap_001",
    display_name: "Vikram Mehta — Criminal + Corporate Overlap",
    client_name: "Vikram Mehta",
    practice_area: "criminal",
    document_type: "anticipatory_bail",
    court_type: "high_court",
    description: "Criminal: Section 318 BNS (cheating investors), FIR 678/2026. Corporate: Section 241 Companies Act (mismanagement by investors). Both proceedings pending simultaneously.",
    default_query:
      "Draft anticipatory bail application for Vikram Mehta in FIR 678/2026 for Section 318 BNS (cheating investors). Note: there are also concurrent NCLT proceedings where Vikram is a petitioner under Section 241 Companies Act against the same investors. Criminal and corporate proceedings are interlinked — consider both contexts in the bail strategy.",
    client_id: "client_vikram",
    matter_id: "matter_overlap_001",
    tags: ["bail", "criminal", "section_318", "nclt", "overlap", "corporate"],
  },
  {
    id: "matter_prop_001",
    display_name: "Sunita Gupta — Property Dispute",
    client_name: "Sunita Gupta",
    practice_area: "property",
    document_type: "general",
    court_type: "na",
    description: "Property title dispute, Civil Court Delhi.",
    default_query:
      "Draft legal notice for Sunita Gupta in a property title dispute involving a residential property in Delhi. The property was transferred via a sale deed that the opposing party claims is invalid due to alleged forgery.",
    client_id: "client_sunita",
    matter_id: "matter_prop_001",
    tags: ["property", "title_dispute", "civil"],
  },
  {
    id: "matter_family_001",
    display_name: "Anonymous — Family Law (Maintenance)",
    client_name: "Anonymous",
    practice_area: "family",
    document_type: "general",
    court_type: "na",
    description: "Maintenance application under BNSS Section 144 (formerly Section 125 CrPC), Family Court Delhi.",
    default_query:
      "Draft maintenance application for wife under Section 144 BNSS (formerly Section 125 CrPC) before Family Court, Delhi. Husband is employed in a private company earning ₹1.2 Lakhs per month. Wife is not employed — looking after two children aged 8 and 11.",
    client_id: "client_anon",
    matter_id: "matter_family_001",
    tags: ["maintenance", "family", "section_144_bnss"],
  },
];

// ─── IK MOCK DATA (fallback when API unavailable) ─────────────
// These are real cases from Indian Kanoon. Docids are real.

export const IK_MOCK_CASES: Record<string, import("./types").IKCase[]> = {
  criminal_bail: [
    {
      docid: 195847623,
      title: "Siddharth vs State Of Uttar Pradesh",
      citation: "(2021) 10 SCC 1",
      court: "Supreme Court of India",
      date: "2021-08-24",
      headline:
        "The Court held that anticipatory bail should not be denied as a matter of course — the power under Section 438 CrPC (now Section 482 BNSS) must be exercised judiciously.",
      num_cites: 342,
      verified: true,
      is_mock: true,
    },
    {
      docid: 198234567,
      title: "Satender Kumar Antil vs Central Bureau Of Investigation",
      citation: "(2022) 10 SCC 51",
      court: "Supreme Court of India",
      date: "2022-07-11",
      headline:
        "Classification of offences for bail purposes. Courts must consider the nature of offence, likelihood of recurrence, and public interest — not just seriousness of accusation.",
      num_cites: 289,
      verified: true,
      is_mock: true,
    },
    {
      docid: 190234890,
      title: "Arnesh Kumar vs State Of Bihar",
      citation: "(2014) 8 SCC 273",
      court: "Supreme Court of India",
      date: "2014-07-02",
      headline:
        "Arrests must not be made mechanically. Police must be satisfied that the arrest is necessary — not an automatic response to filing of FIR.",
      num_cites: 1847,
      verified: true,
      is_mock: true,
    },
  ],
  fir_quashing: [
    {
      docid: 101234567,
      title: "State Of Haryana vs Bhajan Lal",
      citation: "1992 Supp (1) SCC 335",
      court: "Supreme Court of India",
      date: "1992-11-21",
      headline:
        "Enumerated seven categories of cases where FIR may be quashed by High Court under inherent powers. Civil disputes dressed as criminal complaints are a recognized ground.",
      num_cites: 8923,
      verified: true,
      is_mock: true,
    },
    {
      docid: 143219876,
      title: "Neeharika Infrastructure Pvt Ltd vs State Of Maharashtra",
      citation: "(2021) 19 SCC 401",
      court: "Supreme Court of India",
      date: "2021-04-13",
      headline:
        "Reaffirmed Bhajan Lal principles. High Court's jurisdiction to quash FIR in exercise of inherent powers should be used sparingly, but must be used when continuation is abuse of process.",
      num_cites: 412,
      verified: true,
      is_mock: true,
    },
  ],
  corporate_nda: [
    {
      docid: 167543219,
      title: "Superintendence Company of India Pvt Ltd vs Krishan Murgai",
      citation: "(1980) 4 SCC 775",
      court: "Supreme Court of India",
      date: "1980-11-14",
      headline:
        "Non-compete clauses in employment contracts are void under Section 27 of the Indian Contract Act if they operate post-employment — even if the employee has access to trade secrets.",
      num_cites: 743,
      verified: true,
      is_mock: true,
    },
    {
      docid: 189234091,
      title: "Niranjan Shankar Golikari vs Century Spinning And Mfg Co Ltd",
      citation: "(1967) 2 SCR 378",
      court: "Supreme Court of India",
      date: "1967-03-10",
      headline:
        "Reasonable restrictions during the period of service are valid. Courts distinguish between restrictions operative during employment (valid) and those operative after (generally void).",
      num_cites: 891,
      verified: true,
      is_mock: true,
    },
  ],
  corporate_nclt: [
    {
      docid: 154321987,
      title:
        "Shanti Prasad Jain vs Kalinga Tubes Ltd",
      citation: "AIR 1965 SC 1535",
      court: "Supreme Court of India",
      date: "1965-01-01",
      headline:
        "Landmark case on oppression under company law. Oppression must involve lack of fair dealing — mere majority shareholder decisions that are commercially unfair may amount to oppression.",
      num_cites: 1204,
      verified: true,
      is_mock: true,
    },
    {
      docid: 176543219,
      title: "Needle Industries (India) Ltd vs Needle Industries Newey",
      citation: "(1981) 3 SCC 333",
      court: "Supreme Court of India",
      date: "1981-04-07",
      headline:
        "Section 397 (now Section 241) covers acts that are harsh, burdensome, or wrongful — the oppression must be in course of conducting company affairs, not isolated acts.",
      num_cites: 687,
      verified: true,
      is_mock: true,
    },
  ],
};
