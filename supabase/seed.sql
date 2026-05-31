-- ─────────────────────────────────────────────────────────────
-- BRAHMO Legal AI — Seed Data
-- Run AFTER schema.sql in Supabase SQL Editor
-- ─────────────────────────────────────────────────────────────

-- ─── Section Mappings (30 rows) ───────────────────────────────

INSERT INTO section_mappings (old_section, new_section, old_act, new_act, notes) VALUES
  ('302',    '101',    'IPC',  'BNS',  'Murder'),
  ('304',    '105',    'IPC',  'BNS',  'Culpable homicide not amounting to murder'),
  ('304A',   '106',    'IPC',  'BNS',  'Causing death by negligence'),
  ('304B',   '80',     'IPC',  'BNS',  'Dowry death'),
  ('306',    '108',    'IPC',  'BNS',  'Abetment of suicide'),
  ('307',    '109',    'IPC',  'BNS',  'Attempt to murder'),
  ('323',    '115',    'IPC',  'BNS',  'Voluntarily causing hurt'),
  ('326',    '119',    'IPC',  'BNS',  'Voluntarily causing grievous hurt by dangerous weapons'),
  ('354',    '74',     'IPC',  'BNS',  'Assault/criminal force on woman'),
  ('376',    '63',     'IPC',  'BNS',  'Rape'),
  ('379',    '303',    'IPC',  'BNS',  'Theft'),
  ('384',    '308',    'IPC',  'BNS',  'Extortion'),
  ('392',    '309',    'IPC',  'BNS',  'Robbery'),
  ('406',    '316',    'IPC',  'BNS',  'Criminal breach of trust'),
  ('420',    '318',    'IPC',  'BNS',  'Cheating and dishonestly inducing delivery'),
  ('467',    '336',    'IPC',  'BNS',  'Forgery of valuable security'),
  ('498A',   '85',     'IPC',  'BNS',  'Cruelty by husband or relatives'),
  ('499',    '356',    'IPC',  'BNS',  'Defamation'),
  ('506',    '351',    'IPC',  'BNS',  'Criminal intimidation'),
  ('34',     '3(5)',   'IPC',  'BNS',  'Acts done by several persons in furtherance of common intention'),
  ('120B',   '61',     'IPC',  'BNS',  'Criminal conspiracy'),
  ('125',    '144',    'CrPC', 'BNSS', 'Order for maintenance of wives, children and parents'),
  ('154',    '173',    'CrPC', 'BNSS', 'Information in cognizable cases (FIR)'),
  ('156(3)', '175(3)', 'CrPC', 'BNSS', 'Investigation of cognizable cases — magistrate direction'),
  ('167',    '187',    'CrPC', 'BNSS', 'Procedure when investigation cannot be completed in 24 hours'),
  ('437',    '480',    'CrPC', 'BNSS', 'When bail may be taken in case of non-bailable offence'),
  ('438',    '482',    'CrPC', 'BNSS', 'Direction for grant of bail to person apprehending arrest'),
  ('439',    '483',    'CrPC', 'BNSS', 'Special powers of High Court or Court of Session regarding bail'),
  ('482',    '528',    'CrPC', 'BNSS', 'Saving of inherent powers of High Court'),
  ('65B',    '63',     'IEA',  'BSA',  'Admissibility of electronic records')
ON CONFLICT (old_section, old_act) DO NOTHING;

-- ─── Knowledge Nodes (22 nodes) ──────────────────────────────

INSERT INTO knowledge_nodes (node_id, node_type, title, content, practice_area, tags, client_id, matter_id) VALUES

-- CONSTRAINT Nodes
('C-001', 'CONSTRAINT', 'Bail Argument Sequence — Cooperation First',
 'Standard bail argument sequence: cooperation with investigation FIRST, then no flight risk, then no evidence tampering, then parity with co-accused. Deviation from this order weakens the application in Delhi HC.',
 'criminal', '["bail","argument_sequence","strategy","criminal"]', NULL, NULL),

('C-002', 'CONSTRAINT', 'Passport Surrender Undertaking',
 'For bail applications, always include undertaking to surrender passport if client has foreign travel history or holds a passport. Failure to include this has led to bail denial on last-minute prosecution objections.',
 'criminal', '["bail","passport","undertaking","criminal"]', NULL, NULL),

('C-003', 'CONSTRAINT', 'Delhi HC Argument to Never Use as Primary',
 'NEVER argue ''Section 482 is not a bar on bail'' as the primary argument in Delhi HC — judges find this patronizing and technically it refers to the old CrPC numbering which is now repealed. It marks the advocate as not current.',
 'criminal', '["bail","delhi","argument","avoid"]', NULL, NULL),

('C-004', 'CONSTRAINT', 'NDA Legally Compelled Disclosure Carve-Out',
 'All NDAs must include carve-out for legally compelled disclosure per firm policy. Without this, our client may face NDA breach liability when compelled to disclose by court order or regulatory authority.',
 'corporate', '["nda","contract","disclosure","carve_out"]', NULL, NULL),

('C-005', 'CONSTRAINT', 'Divorce — Verify DV Act Status',
 'For divorce petitions, always verify whether client has filed DV Act complaint before strategy meeting — it fundamentally impacts maintenance strategy and creates admissions that affect the divorce proceeding.',
 'family', '["divorce","dv_act","maintenance","family"]', NULL, NULL),

-- ANTI_PATTERN Nodes
('AP-001', 'ANTI_PATTERN', 'Siddharth Citation — Use with Caution',
 'Don''t cite Siddharth v. State of UP (2021) 10 SCC 1 without distinguishing the facts — Delhi HC judges have started pushing back on blanket Siddharth citations in economic offence bail. Either distinguish the facts or don''t cite at all. The Malhotra matter succeeded without relying on Siddharth.',
 'criminal', '["bail","citation","siddharth","economic_offence"]', NULL, NULL),

('AP-002', 'ANTI_PATTERN', 'Economic Offence Bail — Don''t Lead with Flight Risk',
 'In economic offence bail (BNS Section 318, 316), NEVER lead with ''no flight risk'' argument. Courts view flight risk as less relevant when accused has cooperated. Lead with cooperation; flight risk is secondary at best. Leading with flight risk signals weak preparation.',
 'criminal', '["bail","economic_offence","flight_risk","argument"]', NULL, NULL),

('AP-003', 'ANTI_PATTERN', 'NDA Unlimited Indemnity — Flag Always',
 'Don''t draft or accept NDA with unlimited indemnity for Indian startups. Investors will flag this in due diligence. Cap indemnity at 1x contract value. Unlimited indemnity has killed two transactions for our startup clients in the past 18 months.',
 'corporate', '["nda","indemnity","startup","due_diligence"]', NULL, NULL),

('AP-004', 'ANTI_PATTERN', 'RERA Interest Rate — Never Claim 18%',
 'In RERA complaints, don''t claim 18% interest on delayed possession — RERA authorities consistently cap at SBI PLR + 2%. Claiming 18% makes the complaint look uninformed and damages credibility with the authority.',
 'property', '["rera","interest","compensation"]', NULL, NULL),

-- DECISION Nodes
('D-001', 'DECISION', 'Malhotra Anticipatory Bail — GRANTED (Delhi HC, 2026)',
 'Malhotra anticipatory bail (2026): GRANTED by Justice Mehta, Delhi HC. Winning strategy: led with cooperation argument (client had appeared for 3 police notices) + forensic audit showed legitimate expenses. Judge stated: ''blanket denial in economic offences is not the law.'' Key: cooperation argument opened with, flight risk argument not even raised.',
 'criminal', '["bail","granted","delhi","section_318","cooperation","forensic"]', NULL, NULL),

('D-002', 'DECISION', 'Gupta Anticipatory Bail — DENIED (Delhi HC, 2025)',
 'Gupta anticipatory bail (2025): DENIED. Judge noted accused had not appeared for ANY of the 3 police notices. Lesson: always ensure at least 2-3 documented police appearances before filing bail. Absence of cooperation is fatal in economic offence bail.',
 'criminal', '["bail","denied","lesson","police_notice"]', NULL, NULL),

('D-003', 'DECISION', 'FSL Delay Argument — Bail GRANTED (2025)',
 'FSL report delay (2025): Bail GRANTED partly because FSL report was pending for 45 days. Citing investigation delay (as shown by FSL non-readiness) significantly strengthened the bail argument. Courts view prolonged investigation without progress as factor favoring bail.',
 'criminal', '["bail","granted","fsl","investigation_delay"]', NULL, NULL),

('D-004', 'DECISION', 'Sharma Divorce — 25% Maintenance (Family Court, 2026)',
 'Sharma divorce (2026): Maintenance at 25% of husband income. Court rejected our 40% claim citing wife''s own working income. Lesson: Always factor wife''s earning capacity in maintenance calculations before filing. The 40% claim backfired by appearing unreasonable.',
 'family', '["divorce","maintenance","family","income"]', NULL, NULL),

('D-005', 'DECISION', 'TechCorp NDA Loss — No Return of Materials Clause (2026)',
 'TechCorp NDA (2026): Client lost trade secret protection in dispute because NDA had no ''return of materials'' clause. Counterparty retained confidential technical documents and used them post-termination. Now mandatory firm rule: every NDA must include return/destruction of materials clause with timeline and certification.',
 'corporate', '["nda","lesson","trade_secret","return_materials"]', NULL, NULL),

('D-006', 'DECISION', 'RERA Ganesh Heights — Dismissed (2025)',
 'RERA Ganesh Heights (2025): Complaint dismissed — buyer hadn''t sent legal notice before filing. RERA authority held this fatal to maintainability. Now mandatory firm protocol: legal notice at least 30 days before RERA complaint. Save the proof of delivery.',
 'property', '["rera","dismissed","lesson","legal_notice"]', NULL, NULL),

('D-007', 'DECISION', 'Ravi Investments NCLT — Section 241 ALLOWED (2025)',
 'Ravi Investments NCLT (2025): Petition under Section 241 allowed. Tribunal noted systematic exclusion from board meetings + dividend suppression. Key success factor: 2 years of exclusion emails were documented and produced. Without the email trail, the petition would have failed for lack of evidence.',
 'corporate', '["nclt","oppression","granted","section_241","evidence","emails"]', NULL, NULL),

('D-008', 'DECISION', 'Kapoor FIR Quashing — GRANTED (Delhi HC, 2026)',
 'Kapoor FIR quashing (2026): FIR under Section 318 BNS quashed by Delhi HC under Section 528 BNSS. Ground: purely civil dispute dressed as criminal complaint — ongoing arbitration proceedings showed parties had treated the matter as contractual from the start. Key: use the existence of civil proceedings as Bhajan Lal Category 4 evidence.',
 'criminal', '["quashing","granted","528","civil_dispute","bhajan_lal"]', NULL, NULL),

-- CLIENT_FACT Nodes
('CF-001', 'CLIENT_FACT', 'Rajesh Kumar — First-Time Offender',
 'Client Rajesh Kumar: first-time offender with absolutely no prior criminal record. No FIR, no chargesheet, no arrest in any previous matter. Strong character: long-standing business reputation in Delhi NCR.',
 'criminal', '["bail","criminal","first_offender","character"]', 'client_rajesh', 'matter_bail_001'),

('CF-002', 'CLIENT_FACT', 'Rajesh Kumar — Cooperated with Investigation (3 Notices)',
 'Client Rajesh Kumar: has fully cooperated with the investigation — voluntarily appeared in response to all 3 police notices (dated 15 Jan 2026, 22 Jan 2026, and 5 Feb 2026). Has never sought an adjournment. Produced all documents demanded.',
 'criminal', '["bail","cooperation","police_notice","criminal"]', 'client_rajesh', 'matter_bail_001'),

('CF-003', 'CLIENT_FACT', 'Rajesh Kumar — Strong Community Roots',
 'Client Rajesh Kumar: owns immovable property worth Rs.2 Crore in South Delhi. Has resided at the same address for 12 years. Wife and two children are resident in Delhi. Business established for 15 years. Strong community ties — no flight risk whatsoever.',
 'criminal', '["bail","roots","property","family","flight_risk"]', 'client_rajesh', 'matter_bail_001'),

('CF-004', 'CLIENT_FACT', 'TechCorp — Company Profile and NDA Context',
 'Client TechCorp Pvt Ltd: Series B startup, $5M raised, 45 employees. The NDA under review is for vendor data sharing arrangement with a US-based cloud infrastructure provider. Involves personal data of 50,000+ users. DPDP Act 2023 compliance is mandatory.',
 'corporate', '["nda","startup","data_sharing","corporate"]', 'client_techcorp', 'matter_nda_001'),

('CF-005', 'CLIENT_FACT', 'Ravi Investments — Minority Shareholder Evidence',
 'Client Ravi Investments: holds 15% equity (minority shareholder). Has documented evidence of exclusion from board meetings since March 2024 — 11 board meetings held without notice to Ravi. Dividend declared in FY 2024-25 but not paid to Ravi. Email trail documenting protests available.',
 'corporate', '["nclt","oppression","minority","corporate","section_241"]', 'client_ravi', 'matter_nclt_001')

ON CONFLICT (node_id) DO NOTHING;

-- ─── Court Formats ────────────────────────────────────────────

INSERT INTO court_formats (court_code, court_name, header_template, party_format, closing_format, jurisdiction) VALUES
('DELHI_HC', 'High Court of Delhi at New Delhi',
 'IN THE HIGH COURT OF DELHI AT NEW DELHI

CRIMINAL MISCELLANEOUS APPLICATION No. ___ of {year}
(Under Section {section} of the {act})',
 '{name} S/o {father_name}
Aged {age} years, R/o {address}
                              ...{designation}',
 'AND FOR THIS ACT OF KINDNESS, THE APPLICANT AS IN DUTY BOUND SHALL EVER PRAY.',
 'IN'),

('SESSIONS_PATIALA', 'Additional Sessions Judge, Patiala House Courts New Delhi',
 'IN THE COURT OF ADDITIONAL SESSIONS JUDGE
PATIALA HOUSE COURTS, NEW DELHI

BAIL APPLICATION No. ___ of {year}
(Under Section {section} of the {act})',
 '{name} S/o {father_name}
R/o {address}',
 'Respectfully submitted.',
 'IN'),

('NCLT_DEL', 'National Company Law Tribunal, New Delhi Bench',
 'BEFORE THE NATIONAL COMPANY LAW TRIBUNAL
NEW DELHI BENCH, NEW DELHI

Company Petition (Civil) No. ___ of {year}
(Under Sections 241 & 242 of the Companies Act, 2013)',
 '{entity_name}, {entity_type}
CIN: {cin}
                              ...{designation}',
 'AND FOR THIS ACT OF KINDNESS AND JUSTICE, THE PETITIONER AS IN DUTY BOUND SHALL EVER PRAY.',
 'IN')

ON CONFLICT (court_code) DO NOTHING;

-- ─── Legal Matters ────────────────────────────────────────────

INSERT INTO legal_matters (id, display_name, client_name, practice_area, document_type, court_type, description, default_query, client_id, matter_id, tags) VALUES
('matter_bail_001', 'Rajesh Kumar — Anticipatory Bail (Section 318 BNS)', 'Rajesh Kumar',
 'criminal', 'anticipatory_bail', 'high_court',
 'First-time offender, cooperated with investigation (3 police notices), FIR 189/2026 PS Saket, accused of cheating under Section 318 BNS',
 'Draft anticipatory bail application for client Rajesh Kumar, accused under Section 318 BNS (cheating), FIR No. 189/2026, PS Saket, Delhi High Court. First-time offender who has cooperated with investigation — appeared for all 3 police notices.',
 'client_rajesh', 'matter_bail_001', '["bail","criminal","section_318","delhi_hc","economic_offence"]'),

('matter_quash_001', 'Anil Verma — FIR Quashing (Civil Dispute)', 'Anil Verma',
 'criminal', 'fir_quashing', 'high_court',
 'FIR 312/2026 PS Mehrauli, Section 351 BNS + Section 61 BNS. Allegation arises from a business partnership dispute — pure civil matter dressed as criminal complaint.',
 'Draft FIR quashing petition for Anil Verma, FIR No. 312/2026 at PS Mehrauli under Section 351 BNS and Section 61 BNS. This is a civil business dispute masquerading as a criminal complaint — there is an ongoing arbitration between the same parties.',
 'client_anil', 'matter_quash_001', '["quashing","criminal","civil_dispute","bhajan_lal"]'),

('matter_bail_002', 'Suresh — Regular Bail, Sessions Court (Section 303 BNS)', 'Suresh',
 'criminal', 'regular_bail', 'sessions_court',
 'Daily wage laborer, FIR 445/2026 PS Connaught Place, Section 303 BNS (theft). First offender, indigent client — legal aid applies.',
 'Draft regular bail application for Suresh, accused under Section 303 BNS (theft), FIR No. 445/2026, PS Connaught Place, before Sessions Court Patiala House. Client is a daily wage laborer — legal aid provisions under Section 304 BNSS apply.',
 'client_suresh', 'matter_bail_002', '["bail","criminal","sessions_court","legal_aid","section_303"]'),

('matter_nda_001', 'TechCorp — NDA Review (US Cloud Vendor)', 'TechCorp Pvt Ltd',
 'corporate', 'nda_review', 'na',
 'Series B startup, NDA for vendor data sharing with US cloud provider. 50,000+ user data involved — DPDP Act applicability.',
 'Review NDA for TechCorp Pvt Ltd (Series B startup) with a US cloud infrastructure provider for vendor data sharing. NDA involves transfer of personal data of 50,000+ Indian users. Need analysis under Indian law, DPDP Act compliance, and red flags.',
 'client_techcorp', 'matter_nda_001', '["nda","corporate","startup","data_protection","dpdp"]'),

('matter_nclt_001', 'Ravi Investments — NCLT Section 241 Petition', 'Ravi Investments',
 'corporate', 'nclt_petition', 'tribunal',
 '15% minority shareholder, excluded from 11 board meetings, dividend withheld. Email trail documented since March 2024.',
 'Draft NCLT petition for Ravi Investments, 15% minority shareholder in Nexus Technologies Pvt Ltd. Client has been excluded from board meetings since March 2024 (11 meetings) and dividends declared in FY 2024-25 have not been paid.',
 'client_ravi', 'matter_nclt_001', '["nclt","corporate","oppression","section_241","minority"]'),

('matter_overlap_001', 'Vikram Mehta — Criminal + Corporate Overlap', 'Vikram Mehta',
 'criminal', 'anticipatory_bail', 'high_court',
 'Criminal: Section 318 BNS (cheating investors), FIR 678/2026. Corporate: Section 241 Companies Act (mismanagement). Both proceedings pending simultaneously.',
 'Draft anticipatory bail for Vikram Mehta in FIR 678/2026 for Section 318 BNS (cheating investors). Note: concurrent NCLT proceedings under Section 241 Companies Act against same investors. Criminal and corporate proceedings are interlinked.',
 'client_vikram', 'matter_overlap_001', '["bail","criminal","section_318","nclt","overlap","corporate"]'),

('matter_prop_001', 'Sunita Gupta — Property Dispute', 'Sunita Gupta',
 'property', 'general', 'na',
 'Property title dispute, Civil Court Delhi.',
 'Draft legal notice for Sunita Gupta in a property title dispute involving a residential property in Delhi. The property was transferred via a sale deed that the opposing party claims is invalid due to alleged forgery.',
 'client_sunita', 'matter_prop_001', '["property","title_dispute","civil"]'),

('matter_family_001', 'Anonymous — Maintenance Application', 'Anonymous',
 'family', 'general', 'na',
 'Maintenance application under BNSS Section 144, Family Court Delhi.',
 'Draft maintenance application for wife under Section 144 BNSS before Family Court Delhi. Husband earns Rs.1.2 Lakhs per month. Wife is not employed — looking after two children aged 8 and 11.',
 'client_anon', 'matter_family_001', '["maintenance","family","section_144_bnss"]')

ON CONFLICT (id) DO NOTHING;

-- ─── Verify ───────────────────────────────────────────────────

SELECT 'section_mappings' as table_name, COUNT(*) as rows FROM section_mappings
UNION ALL
SELECT 'knowledge_nodes', COUNT(*) FROM knowledge_nodes
UNION ALL
SELECT 'court_formats', COUNT(*) FROM court_formats
UNION ALL
SELECT 'legal_matters', COUNT(*) FROM legal_matters;

-- Expected output:
-- section_mappings | 30
-- knowledge_nodes  | 22
-- court_formats    | 3
-- legal_matters    | 8
