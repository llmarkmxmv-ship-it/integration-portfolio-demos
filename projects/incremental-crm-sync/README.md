# Incremental survey-to-CRM synchronization

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

Backfill a roughly 200-question survey and keep CRM segmentation properties synchronized for analysis.

## Original work

- Systems: SurveyMonkey, HubSpot, Gmail, n8n.
- Scale and outcome (author-reported, not independently verified): Approximately 7,000 records backfilled; around 20 ongoing updates weekly. Around 60 destination properties. Manual Excel lookup and text-processing work eliminated (author report).
- Personal contribution: Personal ownership of discovery/deployment: [confirm].
- Engineering challenge: Maintain typed CRM properties, reconcile partial and completed survey attempts and handle malformed data.

## Original architecture (generalized)

Schedule → cursor/config → survey details and response retrieval → typed mapping → deduplicated upsert batches → CRM response → run summary and missing-email exception digest.

### Design rationale

A partial response can later become complete or be superseded by another attempt. Maintain identity and merge policy; a completed contact should not be downgraded by a later abandoned attempt. Advance checkpoints only after durable handling. The offline demo is deliberately conservative and blocks checkpoint movement on errors.

## Demonstration

Normalizes typed fields, groups repeated responses, retains completed status and produces a checkpoint candidate only after simulated acceptance.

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

Three representative fields, not the original 60-property mapping. Timestamp ties, source pagination, cross-run dedupe and durable retry storage need production design. The original trigger and documentation disagreed on polling frequency.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
