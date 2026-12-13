# Document-to-vector ingestion

Chunks API documentation into a vector index with stable, revision-aware identifiers, so re-ingestion updates rather than duplicates.

**Stack:** Google Drive · Google Docs · OpenAI embeddings · Pinecone

## The problem

Documentation changes. Re-running a naive ingestion pipeline either duplicates every chunk or leaves stale vectors behind, and neither shows up until retrieval starts returning yesterday's answer next to today's.

## What I built

- A Drive folder trigger that reads documents on change.
- Deterministic chunking, so the same document always yields the same chunk boundaries.
- Stable chunk keys derived from source ID plus content revision.
- Embedding metadata with an explicit, checked dimension.
- Upsert-by-key behaviour that makes re-ingestion idempotent.

## How it works

```mermaid
flowchart LR
  T[Drive folder trigger] --> D[Read document]
  D --> C[Deterministic chunking]
  C --> K[Revision-aware chunk keys]
  K --> E[Embeddings]
  E --> P[Pinecone upsert]
```

## The decision that mattered

The original pipeline was ingestion, not a retrieval evaluation — conflating the two is how "we have RAG" claims get made about a folder of embedded PDFs. Consistent embedding dimensions, source IDs, revision handling and deletion reconciliation are the preconditions for claiming a complete system. The demo models the first three.

## What the demo shows

Deterministic chunking of synthetic documentation, stable revision-aware chunk keys, and expected embedding-dimension metadata.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

No actual embeddings, retrieval or Pinecone writes. Deletion and update reconciliation are not implemented.
