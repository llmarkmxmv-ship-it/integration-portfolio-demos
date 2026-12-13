# Webhook-to-CRM contact prototype

A small prototype that validates an inbound webhook payload and prepares a CRM upsert plan.

**Stack:** Webhook · n8n · HubSpot

## The problem

A form on a marketing site needed to create or update a contact in the CRM. The first version was a webhook wired straight into a create-contact node, which is the shortest path to duplicates and junk records.

## What I built

- Webhook intake with field validation.
- Normalisation of the incoming payload into the CRM's shape.
- A condition on whether the contact already exists.
- A create-or-update plan generated as a dry run, so the logic can be inspected before it is allowed to write.

## How it works

```mermaid
flowchart LR
  W[Webhook] --> V[Validate payload]
  V --> N[Normalise fields]
  N --> C{Contact exists?}
  C -- yes --> U[Update plan]
  C -- no --> P[Create plan]
  U --> D[Dry-run output]
  P --> D
```

## The decision that mattered

A public webhook is an unauthenticated write endpoint. It needs authentication, payload validation, rate limiting and idempotency before it touches a CRM — the prototype only models validation and the upsert decision.

## What the demo shows

Validation of synthetic webhook payloads and a dry-run contact upsert plan.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

No webhook endpoint, CRM request or authentication. This is the smallest project in the portfolio, kept as an example of scoping a prototype honestly.
