# ADR-0001: Preserve the local-first prototype boundary

- Status: Accepted
- Date: 2026-12-22
- Decision owners: Repository maintainers

## Context

RHP is developing research and practice workflows for household reflection, RHFF exploration, community deliberation and fieldwork traceability. These workflows involve potentially sensitive information and questions of consent, representation, authority and institutional accountability.

The current application is a prototype. Its browser-memory workspaces are useful for exploring interaction design and domain rules, but they do not provide the controls required for a trusted multi-user service.

Introducing a database, accounts, synchronization or organization sharing before defining those controls would create the appearance of institutional readiness without the underlying governance and security guarantees.

## Decision

Preserve the current local-first, browser-memory boundary while the product concepts, domain invariants, user workflows and governance requirements are being tested.

For the current prototype:

- Do not represent local browser state as durable storage.
- Do not collect personal or sensitive participant information.
- Do not claim authentication, authorization, tenant isolation or secure sharing.
- Keep authorization references explicitly unverified unless an external process verifies them.
- Keep RHFF indicators identified as candidates until validated.
- Keep decision support advisory and human-governed.
- Preserve clear export, persistence and sharing limitations in user-facing documentation.

Future persistence or multi-user functionality requires a separate architecture decision and a documented security, privacy and governance review.

## Alternatives considered

### Introduce hosted persistence immediately

Rejected for now. It would add data custody, access control, retention, incident response and legal obligations before a validated operational need and governance model exist.

### Add browser persistence as a convenience

Deferred. Local storage or IndexedDB may improve continuity but can create misleading expectations about durability, device security and shared access. Any such change needs explicit user-facing disclosure and a data lifecycle review.

### Keep the current in-memory prototype

Accepted. This keeps the prototype's risk and operational complexity proportionate while enabling usability and domain validation.

## Consequences

### Positive

- Reduces premature collection and centralization of sensitive data.
- Keeps the prototype easier to inspect and reason about.
- Encourages validation of workflows before infrastructure investment.
- Makes current product limitations explicit.

### Costs and limitations

- Work may be lost when the page is refreshed or closed.
- Records cannot be securely shared across people or organizations.
- The prototype cannot enforce real institutional roles or permissions.
- It is not suitable for operational participant data collection or institutional deployment.

### Required communication

Interfaces and documentation must state the actual storage behavior. Avoid words such as "saved", "secure", "verified", "authorized" or "shared" unless the implementation and process substantiate them.

## Revisit conditions

Reconsider this decision when all of the following are available:

1. A specific pilot use case and accountable institutional host.
2. A documented data inventory, classification and purpose.
3. Approved consent, safeguarding, ethics and data-governance procedures.
4. A threat model and access-control design.
5. A retention, correction, export, deletion and remedy process.
6. A tested tenant-isolation and authorization architecture, if multiple organizations are involved.
7. A funded operational plan for monitoring, support, backups and incident response.

## References

- [System architecture overview](../architecture/overview.md)
- [Research methodology](../../docs/research-methodology.md)
- [Ethics and data governance](../../docs/ethics-and-data-governance.md)
- [Data sovereignty](../../governance/data-sovereignty.md)
