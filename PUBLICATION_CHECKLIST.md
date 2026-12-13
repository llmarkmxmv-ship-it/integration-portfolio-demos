# Before publishing

- [ ] Rotate/revoke any real hardcoded credentials in the original exports, review sessions and logs, and remove secrets from history if ever committed.
- [ ] Confirm the right to describe past projects and disclose metrics; avoid customer names, actual data, proprietary business logic and production topology without permission.
- [ ] Keep `reference-topologies/` private; `.gitignore` excludes it by default.
- [ ] Confirm actual ownership where marked and replace placeholders.
- [ ] Run the Node tests and import the demos into a disposable n8n environment; verify the output matches expected fixtures.
- [ ] Review staged files and scan for secrets before publishing.
- [ ] Add screenshots/video from synthetic runs only; never include real execution logs.
- [ ] Review the license before adding one. No license is assumed for employer-owned material.

The original exports are not included. The topology references remove all parameters, credentials, pinned data, code, custom names, IDs and metadata; they are disabled and cannot reproduce original behavior. The offline demos preserve representative engineering concepts, not original implementation equivalence.
