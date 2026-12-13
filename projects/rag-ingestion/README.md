# Document-to-vector ingestion

> Independently recreated, synthetic offline portfolio demonstration inspired by professional work. Not an employer/customer code export. Confirm permission before describing client work publicly.

## Business problem

Ingest API documentation into a vector index for later retrieval.

## Original work

- Systems: Google Drive, Google Docs, OpenAI embeddings, Pinecone.
- Scale and outcome (author-reported, not independently verified): Documents/chunks and retrieval performance: [fill in].
- Personal contribution: Personal contribution: [confirm].
- Engineering challenge: Consistent chunk identifiers, duplicate prevention, updates and embedding dimensions.

## Original architecture (generalized)

Drive folder trigger → read document → data loader and embeddings → Pinecone vector store.

### Design rationale

The original ingestion pipeline is not a retrieval evaluation. Use consistent embedding dimensions, source IDs, revision handling and deletion reconciliation before claiming a complete RAG system.

## Demonstration

Deterministically chunks synthetic documentation and generates stable revision-aware chunk keys and expected embedding dimension metadata.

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

No actual embeddings, retrieval or Pinecone writes. Original demonstrates ingestion, not full RAG. Deletion/update reconciliation is not implemented.

## Evidence to add

- [ ] Sanitized architecture diagram for the actual implementation (if authorized).
- [ ] Project dates and your precise responsibility.
- [ ] Verified run volume, business impact and measurement method.
- [ ] Sanitized before/after or video demonstration.
- [ ] Explain AI assistance and how you validated generated code.
