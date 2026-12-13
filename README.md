# Enterprise integration & AI engineering portfolio

I design and build the integrations that connect recruiting and revenue systems: ATS and CRM APIs, AI-assisted enrichment, and the workflow architecture that keeps them reliable once real records and real rate limits are involved.

Every project below is an **independent, runnable offline recreation** — a framework-free JavaScript module, an importable n8n workflow, synthetic fixtures and Node tests. No client code, credentials or personal data are included.

## Projects

- **[Durable multi-provider workflow orchestration](projects/orchestrator/README.md)** — A state machine that runs multi-step outreach across several providers without duplicating work when a call times out. Hundreds of records a week, roughly 8 hours of manual work saved weekly.
- **[Provider-agnostic ATS MCP gateway](projects/ats-mcp-gateway/README.md)** — Gave five C-level users AI access to a legacy ATS, removing manual extraction from their analysis workflow.
- **[ATS REST authentication proxy](projects/bullhorn-auth-proxy/README.md)** — Reusable authentication and request layer for enterprise ATS access, built around rotating refresh tokens.
- **[Incremental survey-to-CRM synchronization](projects/incremental-crm-sync/README.md)** — Backfilled roughly 7,000 survey responses into ~60 typed CRM properties and keeps them in sync at about 20 updates a week.
- **[AI-assisted recruitment enrichment](projects/recruitment-enrichment/README.md)** — Structured, reviewable model output for roughly 15,000 records, with a validation gate before anything reaches a CRM.
- **[AI-assisted CV extraction and routing](projects/cv-processing/README.md)** — Pulls applicant details out of incoming CVs and routes them into CRM processes, keeping referee data and unsupported formats out of the pipeline.
- **[Subscription lifecycle and CRM integration](projects/stripe-crm-sync/README.md)** — Syncs subscription and billing detail into HubSpot at a level the native integration can't reach; eliminated manual copy/paste for the covered process.
- **[CRM contact reconciliation and CSV import](projects/contact-reconciliation/README.md)** — Imports contacts while preserving primary email addresses and adding secondary ones, without merging on ambiguous names.
- **[Document-to-vector ingestion](projects/rag-ingestion/README.md)** — Chunks documentation into a vector index with stable, revision-aware identifiers.
- **[Webhook-to-CRM contact prototype](projects/webhook-crm/README.md)** — Validates inbound webhook payloads and produces a dry-run CRM upsert plan.

## Repository layout

```
projects/<name>/
  README.md                    # problem, design, what the demo shows
  src/logic.mjs                # business logic, no framework
  tests/logic.test.mjs         # unit tests for that logic
  fixtures/input.json          # synthetic input
  fixtures/expected.json       # expected output
  workflows/offline-demo.json  # importable n8n workflow, inactive
tests/workflow-export.test.mjs # asserts the workflow's Code nodes match src/logic.mjs
```

## Running everything

Node 22 or later, from the repository root:

```sh
node --test projects/*/tests/*.test.mjs tests/*.test.mjs
```

CI runs the same command on every push.

To explore a project in n8n, import its `offline-demo.json` into a disposable instance, keep it inactive, and execute the Manual Trigger. Everything the workflow needs is embedded in it — no credentials, network calls or real data.

## About the demos

These are reimplementations of production integrations, rebuilt so they can be shared publicly. They keep the architecture and the decision that mattered in each case, and replace the systems, data and credentials with synthetic equivalents. The production implementations themselves are not included.
