# Incremental survey-to-CRM synchronization

Backfills a long survey into typed CRM properties, then keeps it in sync — without a later abandoned attempt downgrading a completed contact.

**Stack:** SurveyMonkey · HubSpot · Gmail · n8n

## The problem

A roughly 200-question survey held segmentation data that the business needed in the CRM, not in a spreadsheet. Each contact could answer across several sessions, leave halfway, or retry: the sync had to end up with one correct profile per person, and stay correct as new responses arrived.

## What I built

- A scheduled sync with a persisted cursor, so runs pick up where the last one stopped.
- Retrieval of survey details and responses, including partial attempts.
- A typed mapping into CRM properties (three representative fields in the demo, ~60 in production).
- Deduplicated upsert batches, with a merge policy that keeps a completed status even if a later attempt was abandoned.
- A run summary plus an exception digest for responses with no usable email.
- **Outcome:** about 7,000 records backfilled, roughly 20 updates a week ongoing, and manual Excel lookup and text processing removed from the process.

## How it works

```mermaid
flowchart LR
  S[Schedule] --> C[Cursor / config]
  C --> D[Survey details + responses]
  D --> M[Typed mapping]
  M --> U[Deduplicated upsert batches]
  U --> R[CRM response]
  R --> P{Accepted?}
  P -- yes --> K[Advance checkpoint]
  P -- no --> E[Stop, keep checkpoint]
  K --> M
  R --> G[Run summary + missing-email digest]
```

## The decision that mattered

A partial response can later become complete, or be superseded by another attempt. Without an explicit identity and merge policy, a late abandoned attempt silently downgrades a completed contact. The demo is deliberately conservative: checkpoints only advance after durable handling, and errors block the checkpoint rather than skipping records.

## What the demo shows

Normalises typed fields, groups repeated responses, retains completed status, and produces a checkpoint candidate only after simulated acceptance.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

Three representative fields, not the full 60-property mapping. Timestamp ties, source pagination, cross-run dedupe and durable retry storage would need production design.
