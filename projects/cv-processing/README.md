# AI-assisted CV extraction and routing

Extracts applicant contact details from incoming CVs and routes them into CRM processes — without letting referee data or unsupported file types through.

**Stack:** Gmail · PDF extraction · OpenAI · HubSpot

## The problem

CVs arrive by email in whatever format the sender happened to have: PDF, DOC, sometimes a photo of a page. Someone has to open each one, pull out the applicant's details, find the contact in the CRM and file the document. It is repetitive, and it is easy to attach a CV to the wrong person.

## What I built

- Email attachment handling with format detection and a quarantine path for unsupported types.
- Structured extraction of applicant details from PDFs.
- Normalisation of names, casing and contact fields.
- A CRM lookup before routing, branching between existing and new contacts.
- Document routing and lifecycle updates tied to the contact record.
- **Outcome:** removed a repetitive manual step from recruitment operations.

## How it works

```mermaid
flowchart LR
  E[Email attachment] --> F{Format}
  F -- PDF --> X[Extract fields]
  F -- DOC / JPEG --> Q[Quarantine / manual review]
  X --> N[Normalise]
  N --> S[Search CRM]
  S --> B{Existing contact?}
  B -- yes --> U[Route to contact]
  B -- no --> C[Create, then route]
  U --> L[Lifecycle update]
  C --> L
```

## The decision that mattered

A CV often contains several email addresses, and the first one is not always the applicant's — referees, agencies and shared inboxes show up too. Distinguishing applicant data from referee data, verifying the source, and quarantining anything that isn't a clean PDF matters more than extraction accuracy. Personal data should never be routed on a guess.

## What the demo shows

Validation of pre-extracted synthetic applicant details: missing email rejected, referee records separated, unsupported file types routed to manual review, and a proposed routing action produced.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

No OCR, file conversion, LLM extraction, email sending or CRM writes. The supplied export used PDF extraction specifically; DOC and JPEG are routed to manual review here.
