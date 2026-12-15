## Summary

<!-- Briefly describe what this pull request changes and why. -->

## Related Issue

<!-- Link the corresponding GitHub Project issue or user story (e.g., Closes #12). -->

## Type of Change

- [ ] Feature (microservice logic, UI screen, or infrastructure)
- [ ] Bug fix
- [ ] Refactoring / Performance improvement
- [ ] CI/CD / DevOps configuration
- [ ] Documentation / ADR

## Definition of Done Checklist

- [ ] **Local run & tests:** `make up` starts the stack with seed data and `make test` passes locally.
- [ ] **No secrets in Git:** No credentials, tokens, keys, or `.env` files are included in the diff.
- [ ] **Service boundaries:** Services remain decoupled and only access their own dedicated database.
- [ ] **Contracts & Schemas:** OpenAPI specs and event schemas are updated and backward-compatible (if applicable).
- [ ] **Documentation & ADRs:** `README.md` and `docs/adr/` are updated for any setup or architectural changes (if applicable).
- [ ] **Observability & Resilience:** Timeouts, structured logs, correlation/trace IDs, and error states are handled (if applicable).

## Evidence

<!-- Attach test outputs, curl responses, logs, or UI/dashboard screenshots demonstrating the changes. -->
