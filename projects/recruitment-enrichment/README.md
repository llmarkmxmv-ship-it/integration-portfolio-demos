# AI-assisted recruitment enrichment

Enriches candidate records with web-sourced information, but only lets schema-validated, human-reviewable output continue to the CRM.

**Stack:** n8n Forms · Google Sheets · AI model/tool nodes · Softr · HubSpot

## The problem

Recruiters can find useful context about a candidate in a few minutes — current role, company, a public profile. Doing that for a long list is the definition of low-value repetition, but doing it with an unconstrained model produces confident nonsense in a CRM field.

## What I built

- Form and CSV intake staged through a sheet, so the run is restartable and inspectable.
- A loop over records feeding an AI agent with a structured output parser.
- A fallback model path for failures, so one bad record doesn't stop the batch.
- Normalisation into fixed fields, with source URLs retained.
- A review queue that holds output for a human before anything is written.
- **Outcome:** roughly 15,000 records enriched across the recruitment enrichment work.

## How it works

```mermaid
flowchart LR
  F[Form / CSV] --> S[Sheet staging]
  S --> L[Loop records]
  L --> A[AI agent + structured parser]
  A -->|fails| B[Fallback model]
  A --> N[Normalise]
  B --> N
  N --> V{Schema valid?}
  V -- no --> J[Reject / flag]
  V -- yes --> Q[Review queue]
```

## The decision that mattered

Model output has to be schema-validated and attributable to a source before a human sees it as a fact. The demo is a dry run: it separates invalid records, holds approved ones for review, and makes no hiring decisions or outreach actions. That boundary is what makes enrichment usable in a regulated process.

## What the demo shows

Validation of synthetic enrichment results against expected fields, separation of invalid records, and an approval queue that writes nothing to a CRM.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

No scraping, model calls, candidate scoring or CRM upload. The original export contained disconnected CRM/MCP nodes; the review queue here is a proposed design, not a deployed approval path.
