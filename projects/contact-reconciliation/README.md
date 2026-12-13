# CRM contact reconciliation and CSV import

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

Import contact data while preserving existing primary email addresses and adding secondary addresses.

## Original work

- Systems: n8n Forms, CSV, HubSpot.
- Scale and outcome (author-reported, not independently verified): Project-level volume and outcome: [fill in].
- Personal contribution: Personal contribution: [confirm].
- Engineering challenge: Identity matching, duplicate emails and ambiguous names.

## Original architecture (generalized)

CSV upload → file validation → normalize/group → lookup existing contact → preserve primary email and add secondary email or create → collect IDs → list update/report.

### Design rationale

A name is not a stable identity. The demo deliberately rejects ambiguous name-only matches and performs no writes. A production merge needs an authoritative identity, review and audit trail.

## Demonstration

Produces dry-run merge/create/review decisions; matches by verified email first, flags ambiguous or name-only matches rather than merging blindly.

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

No live writes or list membership updates; this is a safer proposed policy than the name-first original. Company domain or stable external identity may be required.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
