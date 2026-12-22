# Open-Source Reuse Register

**Platform:** Regenerative Home Platform (RHP)  
**Review date:** 22 December 2026  
**Status:** Initial engineering register · proposed adoption decisions  
**Owner:** Repository maintainers

## Purpose

Record external projects and standards that the Platform uses, plans to integrate, or studies as architectural references. The goal is to reuse mature capabilities without surrendering control of RHFF methodology, research governance, data interpretation or platform architecture.

This register is an engineering control, not legal advice. Before distributing, modifying or embedding third-party code, re-check the upstream repository's current license, notices, trademarks, dependency tree and any commercial or hosted-service terms.

## Adoption rules

1. Prefer a maintained library or standard over a new in-house implementation when it meets the use case and governance requirements.
2. Prefer libraries and standards that fit the existing TanStack Start, React, TypeScript and Python architecture.
3. Pin versions through the repository's package manager and lockfile. Do not use floating versions in production.
4. Keep third-party code, data, and services behind documented interfaces where practical.
5. Do not adopt a complete platform when a focused library or interoperability standard is sufficient.
6. Never upload participant-level, sensitive, confidential or community-restricted data to public repositories, external demos, issue trackers or unapproved SaaS services.
7. Treat licensing metadata such as GitHub's `NOASSERTION` as an unresolved review item, not as permission to reuse.

## Register

| Capability | Upstream resource | License / status observed | Decision | Intended use |
|---|---|---|---|---|
| Interactive data tables | [TanStack Table](https://github.com/TanStack/table) | MIT | **Adopt at first dense catalogue implementation** | Sorting, filtering, pagination, grouping and controlled table state for indicator, instrument and evidence registers. Keep existing UI table primitives for simple display tables. |
| Survey rendering | [SurveyJS Survey Library](https://github.com/surveyjs/survey-library) | MIT for Survey Library; other SurveyJS products have separate licensing | **Pilot selectively** | Render versioned JSON-driven RHFF instruments. Evaluate commercial licensing separately before using Survey Creator, Dashboard or PDF Generator. |
| Field data platform | [ODK Central](https://github.com/getodk/central) | Apache-2.0 | **Use as an external fieldwork system when approved** | Form distribution, submission management and fieldwork operations. Do not recreate ODK's server in this repository. |
| Form interchange | [XLSForm](https://xlsform.org/) and [pyxform](https://github.com/XLSForm/pyxform) | pyxform: BSD-2-Clause | **Adopt as an export/interoperability target** | Convert approved tabular instrument definitions into ODK-compatible XForms. Retain source instrument versions and a tested crosswalk. |
| Field collection client | [ODK Collect](https://github.com/getodk/collect) | GitHub metadata requires license verification before code reuse | **Reference / external client** | Support Android field collection through the ODK ecosystem; no code vendoring until upstream license and operational fit are checked. |
| Data packaging and validation | [Frictionless Data](https://github.com/frictionlessdata/frictionless-py) and [Data Package specifications](https://specs.frictionlessdata.io/) | frictionless-py: MIT; Data Package specification repository: Unlicense | **Adopt metadata standard now; optional validator later** | Package derived analysis outputs with relative resource paths, byte sizes, hashes and tabular schemas. Preserve the standard-library-only analysis runtime. |
| Research visualizations | [Vega-Lite](https://github.com/vega/vega-lite) | BSD-3-Clause | **Reference / future option** | Consider for advanced statistical graphics. Do not add while Recharts meets current dashboard requirements. |
| Browser end-to-end testing | [Playwright](https://github.com/microsoft/playwright) | Apache-2.0 | **Adopt at critical workflow coverage milestone** | Test navigation, instrument rendering, data catalogue interactions and pricing flows across supported browser engines. |
| Accessibility testing | [axe-core](https://github.com/dequelabs/axe-core) | MPL-2.0 | **Adopt in development/CI after review** | Automated accessibility checks alongside manual keyboard and screen-reader testing. Retain notices and review distribution obligations. |
| Performance regression testing | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Apache-2.0 | **Adopt after stable preview deployment** | Track performance, accessibility, SEO and best-practice regressions on preview builds. |
| Complex survey estimation | [R survey](https://github.com/cran/survey) | Verify CRAN package license and version at adoption | **Separate research environment** | Design-based estimates, weighting, stratification and variance estimation when the sampling design requires them. |
| Tidy survey analysis | [srvyr](https://github.com/gergness/srvyr) | Verify upstream license and current maintenance at adoption | **Optional research dependency** | A dplyr-style interface for survey analysis; not a browser/runtime dependency. |
| Full BI platform | [Apache Superset](https://github.com/apache/superset) | Apache-2.0 | **Do not adopt now** | Reconsider only if multi-source institutional BI requirements exceed the bespoke, governed dashboard. |
| Survey platform reference | [Formbricks](https://github.com/formbricks/formbricks) | GitHub API reports `NOASSERTION`; upstream licensing requires legal review | **Reference only** | Study UX and survey lifecycle patterns. Do not copy or redistribute code until license and product boundaries are independently verified. |

## Existing capabilities: do not duplicate

The repository already includes:

- TanStack Start, TanStack Router, React 19, TypeScript and Vite.
- TanStack Table v9.3.3 powers the RHFF indicator catalogue; Bun and `bun.lock` are the source of its installed version.
- Radix UI primitives and existing table presentation components in `src/components/ui/table.tsx`.
- React Hook Form and Zod for form state and validation.
- Recharts for current dashboard visualizations.
- Vitest and Testing Library for unit/component tests.
- A standard-library Python RHFF analysis pipeline with schema checks, response-state handling, small-cell suppression and run manifests.

The presence of TanStack Router does **not** mean TanStack Table is installed. The existing table component is a presentation primitive, not the TanStack Table state/row-model engine.

## Integration and update controls

For each adopted dependency, record:

- exact upstream repository and package;
- license identifier and review date;
- pinned package version and lockfile change;
- integration surface and owner;
- security/advisory review;
- required attribution or license notices;
- test coverage and upgrade strategy;
- fallback or removal path.

Review this register whenever a new external dependency is introduced, a major version is upgraded, a license changes, or a hosted service begins receiving Platform data.

## Non-negotiable boundaries

Third-party tools do not establish research ethics approval, participant consent, lawful processing, community authorization, data sovereignty, statistical validity or permission to publish. Those decisions remain governed by the Platform's research, ethics and data-sovereignty documents.
