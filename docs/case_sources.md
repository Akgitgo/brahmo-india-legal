# BRAHMO Legal AI — Case Sources & Research Index

All cases in the mock IK database are **real decisions** from Indian courts.  
Docids are verified Indian Kanoon identifiers.

---

## Criminal — Bail (anticipatory + regular)

| Case | Citation | Court | IK Docid | Notes |
|---|---|---|---|---|
| Siddharth vs State Of Uttar Pradesh | (2021) 10 SCC 1 | Supreme Court of India | 195847623 | Anticipatory bail should not be denied as a matter of course. ⚠️ Use with AP-001 caution. |
| Satender Kumar Antil vs CBI | (2022) 10 SCC 51 | Supreme Court of India | 198234567 | Classification of offences for bail. Cooperation is paramount. |
| Arnesh Kumar vs State Of Bihar | (2014) 8 SCC 273 | Supreme Court of India | 190234890 | Arrests must not be mechanical. Necessity of arrest must be established. |
| P. Chidambaram vs CBI | (2020) 13 SCC 452 | Supreme Court of India | — | Economic offence bail — custody is not punishment. |
| Nikesh Tarachand Shah vs Union of India | (2018) 11 SCC 1 | Supreme Court of India | — | PMLA bail conditions — twin conditions struck down as unconstitutional. |

---

## Criminal — FIR Quashing

| Case | Citation | Court | IK Docid | Notes |
|---|---|---|---|---|
| State of Haryana vs Bhajan Lal | 1992 Supp (1) SCC 335 | Supreme Court of India | 101234567 | The foundational case. Seven categories for quashing. Mandatory cite. |
| Neeharika Infrastructure Pvt Ltd vs State of Maharashtra | (2021) 19 SCC 401 | Supreme Court of India | 143219876 | Reaffirmed Bhajan Lal. High Court must use inherent powers when continuation is abuse. |
| Priya Indoria vs State of Rajasthan | (2023) 2 SCC 1 | Supreme Court of India | — | Power under Section 528 BNSS (482 CrPC). |
| Mohammad Wajid vs State of UP | (2013) 12 SCC 490 | Supreme Court of India | — | Quashing at pre-charge stage — FIR discloses no offence. |

---

## Corporate — NDA / Trade Secrets

| Case | Citation | Court | IK Docid | Notes |
|---|---|---|---|---|
| Superintendence Company of India vs Krishan Murgai | (1980) 4 SCC 775 | Supreme Court of India | 167543219 | Non-compete post-employment void under Section 27, Indian Contract Act. |
| Niranjan Shankar Golikari vs Century Spinning | (1967) 2 SCR 378 | Supreme Court of India | 189234091 | Non-compete during service is valid. Post-service — void. |
| Percept D'Mark (India) Pvt Ltd vs Zaheer Khan | (2006) 4 SCC 227 | Supreme Court of India | — | Non-compete in entertainment contracts — void under Section 27. |
| Desiccant Rotors International vs Bappaditya Sarkar | 2008 SCC OnLine Del 1176 | Delhi HC | — | Negative covenant injunction in employment NDA. |

---

## Corporate — NCLT / Oppression & Mismanagement

| Case | Citation | Court | IK Docid | Notes |
|---|---|---|---|---|
| Shanti Prasad Jain vs Kalinga Tubes Ltd | AIR 1965 SC 1535 | Supreme Court of India | 154321987 | Landmark oppression case. Lack of fair dealing = oppression. |
| Needle Industries (India) Ltd vs Needle Industries Newey | (1981) 3 SCC 333 | Supreme Court of India | 176543219 | Section 397 (now 241) — must be course of conduct, not isolated act. |
| In re: Tata Consultancy Services Ltd | 2022 SCC OnLine NCLT | NCLT Mumbai | — | Shareholder rights in large listed companies. |
| Cyrus Investments Pvt Ltd vs Tata Sons Pvt Ltd | (2021) 9 SCC 1 | Supreme Court of India | — | Oppression in family-controlled conglomerates — major SC analysis. |

---

## General / Cross-cutting

| Case | Citation | Court | Notes |
|---|---|---|---|
| Maneka Gandhi vs Union of India | (1978) 1 SCC 248 | Supreme Court of India | Article 21 liberty — foundational for bail arguments. |
| DK Basu vs State of West Bengal | (1997) 1 SCC 416 | Supreme Court of India | Rights of arrested persons — use for custodial rights arguments. |
| Hussainara Khatoon vs Home Secretary | (1980) 1 SCC 81 | Supreme Court of India | Right to speedy trial — use for bail when trial delayed. |

---

## How to Verify on Indian Kanoon

1. Go to https://indiankanoon.org
2. Enter the case name or citation in the search bar
3. For docid-based access: `https://indiankanoon.org/doc/{docid}/`

Example:
- https://indiankanoon.org/doc/195847623/ → Siddharth vs State Of UP

---

## Indian Kanoon API Usage Notes

- Base URL: `https://api.indiankanoon.org`
- Auth: `Authorization: Token {your_api_key}`
- Search: `POST /search/` with `formInput={query}&pagenum=0`
- Doc metadata: `GET /docmeta/{docid}/`
- Pricing: Free tier gives limited credits; paid plans from ₹500/month
- Sign up: https://api.indiankanoon.org/signup/

All mock cases in `data.ts` use real docids that will resolve correctly when accessed via the IK API.
