# ATS REST authentication proxy

A reusable authentication and request layer for an enterprise ATS, built around refresh tokens that rotate on every use.

**Stack:** Bullhorn REST API · OAuth refresh · n8n Data Tables

## The problem

Every ATS workflow needed the same thing: a valid session, a correct request URL, and a token that stays valid between runs. Doing that ad hoc in each workflow is how credentials end up half-written and integrations start failing at 3am.

## What I built

- Validation of operation and entity before any network call.
- A refresh flow that handles rotating refresh tokens.
- Response validation before persistence — a malformed refresh response is rejected rather than stored.
- REST session login and request URL construction in one place.
- An earlier iteration of the authentication layer used by the wider ATS integration work.

## How it works

```mermaid
flowchart LR
  R[Request] --> V[Validate operation + entity]
  V --> T[Refresh token]
  T --> C{Response valid?}
  C -- no --> K[Keep previous state]
  C -- yes --> P[Persist token]
  P --> L[REST session login]
  L --> U[Build request URL]
  U --> A[Upstream ATS API]
  A --> O[Response]
```

## The decision that mattered

A refresh token can rotate before the subsequent REST login succeeds. The replacement token is valid even when the login fails, so it is preserved — but never overwritten with a malformed response. Getting that ordering wrong either loses the session or persists garbage.

Production needs serialised refresh, durable state and authentication on the gateway itself; the demo models the state transition, not the infrastructure.

## What the demo shows

Validation and the state transition after a refresh and REST login, including rejecting an invalid response without clobbering the previous token.

## Run it

From this folder:

```sh
node --test tests/*.test.mjs
```

Or import `workflows/offline-demo.json` into an isolated n8n instance, keep it inactive, and execute the Manual Trigger. No credentials, internet or real data needed.

## Scope

No real tokens, authentication requests, persistence or distributed locking. This is the architecture of an earlier iteration, not a deployable proxy.
