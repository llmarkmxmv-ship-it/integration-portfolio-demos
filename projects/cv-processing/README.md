# AI-assisted CV extraction and routing

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

Extract applicant contact information from incoming CVs and route it into CRM processes.

## Original work

- Systems: Gmail, PDF extraction, OpenAI, HubSpot.
- Scale and outcome (author-reported, not independently verified): Part of recruitment operations; independent CV processing volume and time saved: [fill in].
- Personal contribution: End-to-end (author report for recruitment work).
- Engineering challenge: CVs arrived in unexpected file formats (PDF, DOC, JPEG). The supplied export specifically uses PDF extraction; other format support is not demonstrated by this file.

## Original architecture (generalized)

Email attachment → PDF extraction → structured candidate extraction → normalize → search CRM → existing-contact branch → document routing and lifecycle updates.

### Design rationale

A CV may contain several email addresses and may not be a PDF. Distinguish applicant data from referee data, verify source, quarantine unsupported formats, and never route unverified personal data.

## Demonstration

Validates pre-extracted synthetic applicant details, rejects missing email, separates unsupported file types and produces a proposed routing action.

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

No actual OCR, file conversion, LLM extraction, email sending or CRM changes. DOC/JPEG are explicitly routed to manual review in this demo.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
