# AI-assisted recruitment enrichment

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

Enrich candidate records with relevant web information and prepare records for recruiter review.

## Original work

- Systems: n8n Forms, Google Sheets, AI model/tool nodes, Softr, HubSpot.
- Scale and outcome (author-reported, not independently verified): Approximately 15,000 records enriched across the recruitment enrichment work (author report); per-workflow breakdown: [fill in].
- Personal contribution: End-to-end (author report).
- Engineering challenge: Unstructured external information and reviewable model outputs. Specific model evaluation and exception handling metrics: [fill in].

## Original architecture (generalized)

Form/CSV → sheet staging → loop → AI agent with structured parser and fallback model → normalization → sheet/app review output. The original export includes disconnected CRM/MCP nodes.

### Design rationale

Model output must be schema-validated; sources and extracted facts need human review. The proposed demo is a dry run and makes no hiring decisions or outreach actions.

## Demonstration

Validates synthetic enrichment results against expected fields, separates invalid records and holds approved records for review without writing to a CRM.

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

No scraping, model calls, candidate scoring or actual CRM upload. The supplied workflow contains disconnected components; the demo review queue is a proposed design, not a claim of a deployed approval path.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
