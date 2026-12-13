# Provider-agnostic ATS MCP gateway

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

Enable executives to analyze data from a legacy recruitment ATS using AI without manually extracting it.

## Original work

- Systems: Bullhorn REST API, n8n MCP, Microsoft Copilot Studio, Claude.
- Scale and outcome (author-reported, not independently verified): Five C-level users; author reports manual extraction/analysis preparation for the covered process was eliminated.
- Personal contribution: End-to-end: requirements, architecture, implementation, deployment and troubleshooting.
- Engineering challenge: Copilot tool calling differed from desktop Claude/OpenAI; adapted agent instructions to the client. Exact examples and evaluation results: [fill in].

## Original architecture (generalized)

Claude/Copilot MCP clients → authenticated MCP triggers → typed HTTP tools → request validator → refresh-token store and REST login → ATS request or attachment branch → formatted response.

### Design rationale

MCP clients have different tool-calling behavior. Keep the tool contract stable, adapt client instructions, and enforce access restrictions in code. Test both client compatibility and denied requests; avoid exposing candidate documents to unapproved models.

## Demonstration

Read-only tool contract with operation/entity/field allowlists, bounded retrieval, deleted-record exclusion and token-refresh response validation using synthetic records.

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

No actual MCP transport, OAuth handshake, attachment conversion or model calls in the offline demo. Real authorization requires authenticated principal, tenant scoping and enforced field policy; prompt guidance alone is insufficient.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
