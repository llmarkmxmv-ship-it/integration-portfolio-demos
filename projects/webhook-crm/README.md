# Webhook-to-CRM contact prototype

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

Receive contact data and prepare a CRM upsert.

## Original work

- Systems: Webhook, n8n, HubSpot.
- Scale and outcome (author-reported, not independently verified): Prototype; no production scale claimed.
- Personal contribution: Personal contribution: [confirm].
- Engineering challenge: The original is incomplete (empty condition and email expression).

## Original architecture (generalized)

Webhook → edit fields → condition → contact create/update.

### Design rationale

The original is incomplete. A public webhook must be authenticated, validated, rate limited and idempotent; the demo only validates and proposes a contact upsert.

## Demonstration

Validates synthetic webhook payloads and creates a dry-run contact upsert plan.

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

No webhook endpoint, CRM request or authentication in the offline demo. Not a flagship project.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
