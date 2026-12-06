# BRAHMO Legal AI

> Template + Knowledge Engine for Indian criminal & corporate law (BNS/BNSS) document generation.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## Overview

BRAHMO is an AI-powered legal document generation system for Indian law. It demonstrates the measurable quality gap between generic AI, court-specific templates, and template + firm-knowledge-injected AI across three generation levels.

## Key Features

- **Level 1 — Generic AI:** Baseline output without templates or firm knowledge
- **Level 2 — Template Only:** Court-specific BNS/BNSS-compliant formatting
- **Level 3 — Template + Firm Knowledge:** Combines templates with 22 knowledge nodes and case references
- **Zero-Setup Defaults:** Runs out of the box with static data and mock case references

## Tech Stack

- **Framework:** Next.js, React, TypeScript, Tailwind CSS

## Installation & Setup

```bash
npm install
cp .env.local.example .env.local
# Add your LLM_API_KEY to .env.local
npm run dev
```

Open `http://localhost:3000`, select a matter, and click **Generate**.

## Environment Variables

Copy `.env.local.example` to `.env.local` and configure:
- `LLM_API_KEY` — API key for your LLM provider

## Roadmap

- [ ] Additional BNS/BNSS court templates

## License & Contributing

Contributions and issues are welcome via pull requests.
