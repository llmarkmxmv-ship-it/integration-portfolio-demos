# Subscription lifecycle and CRM integration

Syncs subscription and billing detail from Stripe into HubSpot — more granular than the native integration — without counting the same payment twice.

**Stack:** Stripe · HubSpot · Slack

## The problem

The native Stripe–HubSpot integration reports payments, not the subscription picture sales and finance actually need: which plan, at what interval, in which currency, starting when. Someone was copying that by hand, which meant it was always slightly out of date.

## What I built

- A scheduled poll over event types with pagination.
- Classification of billing events into subscription vs invoice activity.
- Normalisation of recurring line items by interval and currency.
- Deduplication by event ID, with out-of-order records flagged rather than applied.
- Customer lookup by email, then contact upsert, deal upsert and association.
- An operational summary posted to Slack after each run.
- **Outcome:** hundreds of records a month, with manual copy/paste removed from the process.

## How it works

```mermaid
flowchart LR
  S[Scheduled poll] --> E[Events, paginated]
  E --> C{Classify}
  C -- subscription --> N[Normalise by interval + currency]
  C -- invoice --> I[Keep as payments]
  N --> D[Dedupe by event ID]
  D --> H[Customer lookup by email]
  H --> U[Contact upsert]
  U --> F[Deal upsert + association]
  I --> D
  F --> R[Run summary to Slack]
```

## The decision that mattered

Billing events and recurring revenue are not the same number. Mixing invoice cash flow with normalised MRR produces a figure that looks right and is wrong. Keeping them separate, deduplicating by event ID, and refusing to combine currencies without an explicit conversion policy is what makes the output usable.

## What the demo shows

Deduplication of subscription events, normalisation of recurring line items by interval and currency, invoice payments kept separate, and out-of-order records flagged.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

Simplified MRR for fixed-price recurring items only — no metered usage, discounts, tax or currency conversion. No actual Stripe calls, persistent ledger or HubSpot writes.
