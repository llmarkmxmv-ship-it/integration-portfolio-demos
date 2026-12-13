# Subscription lifecycle and CRM integration

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

Retrieve more subscription and billing data than available through the native Stripe integration and eliminate manual copying.

## Original work

- Systems: Stripe, HubSpot, Slack.
- Scale and outcome (author-reported, not independently verified): Hundreds of records monthly; author reports manual copy/paste eliminated for the covered process (hours not quantified).
- Personal contribution: Personal ownership of discovery/deployment: [confirm].
- Engineering challenge: Authentication; exact failure and resolution: [fill in].

## Original architecture (generalized)

Scheduled poll → event-type retrieval with pagination → classification → batches → customer-email lookup → contact upsert → deal upsert → association → operational summary.

### Design rationale

Billing events and recurring revenue are not equivalent. Separate invoice cash flow from normalized recurring amounts, deduplicate by event ID, and never combine currencies without an explicit conversion policy.

## Demonstration

Deduplicates subscription events, normalizes recurring line items by interval and currency, keeps invoice payments separate, flags out-of-order records.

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

Simplified MRR for fixed-price recurring items only; excludes metered usage, discounts, tax and currency conversion. No actual Stripe calls, persistent ledger or HubSpot writes.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
