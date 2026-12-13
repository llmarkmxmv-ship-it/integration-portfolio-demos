# Provider-agnostic ATS MCP gateway

An MCP gateway that lets AI clients query a legacy recruitment ATS safely, with access rules enforced in code rather than in a prompt.

**Stack:** Bullhorn REST API · n8n MCP · Microsoft Copilot Studio · Claude

## The problem

Executives needed to analyse data held in a legacy recruitment ATS using AI. The alternative was manual extraction and cleanup before every question — slow, and impossible to review.

## What I built

End-to-end — requirements, architecture, implementation, deployment and troubleshooting.

- A read-only tool contract with allowlists for operation, entity and field.
- Bounded retrieval and exclusion of deleted records.
- Token refresh with response validation, so a malformed refresh never overwrites a working credential.
- A stable tool interface shared by Claude and Copilot Studio, with client-specific instructions layered on top.
- **Outcome:** five C-level users; manual extraction and analysis preparation for the covered process removed.

## How it works

```mermaid
flowchart LR
  C[MCP clients: Claude / Copilot] --> T[Authenticated MCP tools]
  T --> V[Request validator]
  V --> L[Token refresh + REST login]
  L --> A[ATS API or attachments]
  A --> F[Formatted response]
```

## The decision that mattered

MCP clients behave differently under tool calling. Rather than fork the integration per client, I kept the tool contract stable, adapted the client instructions, and enforced access restrictions in code. Prompt guidance alone is not an access control — the deny path has to be tested just like the success path, and candidate documents must not reach an unapproved model.

## What the demo shows

The read-only contract itself: operation/entity/field allowlists, bounded retrieval, deleted-record exclusion, and refresh-token validation — all against synthetic records.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

The offline demo contains no MCP transport, OAuth handshake, attachment conversion or model calls. Real authorization needs an authenticated principal, tenant scoping and an enforced field policy.
