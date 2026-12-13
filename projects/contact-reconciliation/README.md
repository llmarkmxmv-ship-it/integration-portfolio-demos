# CRM contact reconciliation and CSV import

Imports contact lists into a CRM while preserving existing primary email addresses and adding the new ones as secondary.

**Stack:** n8n Forms · CSV · HubSpot

## The problem

Contact lists arrive as CSV files, often with people already in the CRM. Overwriting the primary email breaks login and email threading; creating a duplicate breaks reporting. Importing needs to know when it actually recognises someone.

## What I built

- CSV upload with file validation before anything is parsed into records.
- Normalisation and grouping of rows that refer to the same person.
- Lookup against existing contacts, matching on verified email first.
- Existing contacts keep their primary email; the new address is added as secondary.
- Ambiguous or name-only matches are flagged for review instead of being merged.
- An IDs-and-report step so the import is auditable after the fact.

## How it works

```mermaid
flowchart LR
  U[CSV upload] --> V[Validate file]
  V --> N[Normalise + group]
  N --> L[Lookup contact]
  L --> M{Match}
  M -- verified email --> S[Preserve primary, add secondary]
  M -- name only --> R[Flag for review]
  M -- none --> C[Create contact]
  S --> I[Collect IDs]
  C --> I
  R --> I
  I --> P[Report]
```

## The decision that mattered

A name is not a stable identity. Two people can share a name, and the same person can appear under several variations. The demo deliberately rejects ambiguous name-only matches and performs no writes at all — a production merge needs an authoritative identity, human review and an audit trail.

## What the demo shows

Dry-run merge / create / review decisions: matches by verified email first, flags ambiguous or name-only matches rather than merging blindly.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

No live writes or list membership updates. The demo proposes a safer policy than the original name-first approach. A production version would also want a stable external identity (company domain, CRM ID) alongside the email.
