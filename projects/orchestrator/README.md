# Durable multi-provider workflow orchestration

A state machine for multi-step outreach across several providers that never treats a timeout as a failure — and never sends the same message twice.

**Stack:** n8n · HubSpot · Gmail · Excel · lemlist · HeyReach · FullEnrich

## The problem

A recruitment business wanted to work its collective professional network at scale: contact candidates across several outreach providers and handle the replies, without manual sending and without a spreadsheet of statuses that drifted out of date.

## What I built

End-to-end — discovery, architecture, implementation, deployment, and stakeholder objection handling.

- Workbook submissions are normalised into a durable queue instead of being processed inline.
- A scheduled dispatcher reserves each operation *before* calling the provider, so the intent survives a crash and a timeout is never read as a failure.
- Outcomes are reconciled and persisted before anything is retried; uncertain writes are never blindly replayed.
- Provider callbacks feed back into the same queue as normalised polling hints.
- Continuation is bounded, so one bad provider can't consume the whole run.

**Scale:** hundreds of records a week, with roughly 8 hours of manual work saved per week.

## How it works

```mermaid
flowchart LR
  W[Workbook submission] --> N[Normalise]
  N --> Q[Durable inbox]
  Q --> D[Scheduled dispatcher]
  D --> R[Reserve operation]
  R --> A[Provider adapter]
  A --> O[Persist outcome]
  O --> Q
  A --> X[Uncertain] --> C[Reconcile before retry]
  C --> O
```

## The decision that mattered

A timeout does not prove the external operation failed. Persisting intent before the call, then reconciling uncertain writes before retrying, is the core reliability pattern here — everything else follows from it.

The demo tests that state machine: reserve, confirmed, uncertain, retryable, and refusal to replay. It runs in a single process; atomic reservations and durable storage would need a real backing store in production.

## What the demo shows

Plans a provider-neutral operation, reserves it, and handles confirmed / uncertain / retryable outcomes. Single-process simulation — not a durable database, and no actual outreach tool is contacted.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

Persistence, atomic reservations, cross-provider identity reconciliation and real API calls are deliberately omitted. No automated messaging or scraping.
