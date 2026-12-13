# ATS REST authentication proxy

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

Provide a reusable authentication and request abstraction for enterprise ATS data access.

## Original work

- Systems: Bullhorn REST API, OAuth refresh, n8n Data Tables.
- Scale and outcome (author-reported, not independently verified): Part of the ATS integration work; standalone execution volume: [fill in].
- Personal contribution: Author reports ownership of the wider gateway; standalone version details: [fill in].
- Engineering challenge: Rotating refresh tokens and REST session creation; avoid persisting malformed credentials.

## Original architecture (generalized)

Request → operation and entity validation → token refresh → validate response → token persistence → REST session login → request URL builder → upstream API → response.

### Design rationale

Refresh tokens may rotate before subsequent REST login succeeds. Preserve a validated replacement refresh token even when REST login fails, but never overwrite it with malformed data. Production requires serialized refresh, durable state and authentication on the gateway.

## Demonstration

Models validation and state transition after token refresh and REST login; rejects invalid responses without overwriting prior state.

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

No real tokens, authentication requests, persistence or distributed locking. This is a retired/earlier architectural reference, not a deployable proxy.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
