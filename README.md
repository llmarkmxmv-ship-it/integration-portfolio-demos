# Enterprise integration & AI solutions portfolio

Customer-facing integration engineering: requirements discovery, API integration, data quality, agent tooling and production workflow architecture.

**Start here:** these are independent offline demos, not deployable copies of client workflows. Each has an importable n8n workflow, synthetic JSON, a standalone JavaScript module and Node.js tests. Source-derived disabled topology files preserve node types and wiring only; keep those private unless publication is authorized. No external endpoints or credentials are included.

## Selected projects

- [Durable multi-provider workflow orchestration](projects/orchestrator/README.md) — Hundreds of records weekly; conservatively 8 hours saved per week (author estimate).
- [Provider-agnostic ATS MCP gateway](projects/ats-mcp-gateway/README.md) — Five C-level users; author reports manual extraction/analysis preparation for the covered process was eliminated.
- [ATS REST authentication proxy](projects/bullhorn-auth-proxy/README.md) — Part of the ATS integration work; standalone execution volume: [fill in].
- [Incremental survey-to-CRM synchronization](projects/incremental-crm-sync/README.md) — Approximately 7,000 records backfilled; around 20 ongoing updates weekly. Around 60 destination properties. Manual Excel lookup and text-processing work eliminated (author report).
- [AI-assisted recruitment enrichment](projects/recruitment-enrichment/README.md) — Approximately 15,000 records enriched across the recruitment enrichment work (author report); per-workflow breakdown: [fill in].
- [AI-assisted CV extraction and routing](projects/cv-processing/README.md) — Part of recruitment operations; independent CV processing volume and time saved: [fill in].
- [Subscription lifecycle and CRM integration](projects/stripe-crm-sync/README.md) — Hundreds of records monthly; author reports manual copy/paste eliminated for the covered process (hours not quantified).
- [CRM contact reconciliation and CSV import](projects/contact-reconciliation/README.md) — Project-level volume and outcome: [fill in].
- [Document-to-vector ingestion](projects/rag-ingestion/README.md) — Documents/chunks and retrieval performance: [fill in].
- [Webhook-to-CRM contact prototype](projects/webhook-crm/README.md) — Prototype; no production scale claimed.

## Run everything

From the root: `node --test projects/*/tests/*.test.mjs tests/*.test.mjs` (Node 22+). To explore n8n, import any `offline-demo.json` into an isolated instance and execute manually. Do not activate production workflows.

## Publication

Publish only the independent demo projects after checking employer/customer permissions and reviewing your own personal contribution and metrics. The `reference-topologies` folder is a private structural reference, not runnable and not intended for publication by default. No client-specific code was copied into the demonstrations.

## Status

The offline unit tests validate the demo logic only. n8n import/runtime and real external system integrations have not been exercised. Original deployment results are author-reported.
