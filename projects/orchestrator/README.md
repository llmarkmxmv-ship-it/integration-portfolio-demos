# Durable multi-provider workflow orchestration

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

A recruitment business wanted to use its collective professional network to contact potential candidates while eliminating manual sending and response handling.

## Original work

- Systems: Excel, n8n Data Tables, HubSpot, Gmail, lemlist, HeyReach, FullEnrich.
- Scale and outcome (author-reported, not independently verified): Hundreds of records weekly; conservatively 8 hours saved per week (author estimate).
- Personal contribution: End-to-end: discovery, architecture, implementation, deployment and stakeholder objection handling.
- Engineering challenge: CRM/ATS synchronization and identity consistency; the author reports resolving issues through cross-checking records. Exact matching policy and production reconciliation evidence: [fill in].

## Original architecture (generalized)

Workbook submission → two worksheet readers → normalization → durable inbox → scheduled dispatcher → state/operation planner → persist reservation → provider adapter → result interpretation → persist outcome → bounded continuation. Provider callback → normalized polling hint → inbox.

### Design rationale

A timeout does not prove the external operation failed. Persisting intent before the call and reconciling uncertain writes before retrying is the key reliability pattern. The offline demo tests that state machine; atomic reservations and durable state need a separate storage-backed implementation.

## Demonstration

Plans a provider-neutral operation, reserves it, handles confirmed/uncertain/retryable outcomes and refuses to blindly replay uncertain writes. Single-process simulation, not a durable database or actual outreach tool.

```mermaid
flowchart LR
  A[Synthetic input] --> B[Validation and business rules]
  B --> C[Dry-run result / review]
```

## Run

1. Use Node.js 22 or later. From this folder, run `node --test tests/*.test.mjs`.
2. Import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet, or real data needed. The input is embedded in the Synthetic input node and mirrored in `fixtures/input.json`.
3. Inspect the output of Dry-run business logic. Compare with `fixtures/expected.json`.
4. If changing the logic or fixture, update both the module and the n8n Code node.

## Limitations and production considerations

Persistence, atomic reservations, cross-provider identity reconciliation and real API calls are intentionally omitted. No automated messaging or scraping.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
