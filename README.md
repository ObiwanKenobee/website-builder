# 🌍 The Regenerative Home Platform (RHP)

> **Reimagining the Household as the Foundation of Human Flourishing**

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Status: Active](https://img.shields.io/badge/Status-Active-brightgreen.svg)]()
[![Focus: Africa](https://img.shields.io/badge/Focus-Africa-orange.svg)]()
[![Open Science](https://img.shields.io/badge/Open%20Science-Yes-blue.svg)]()
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-ff69b4.svg)]()

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Why This Platform Exists](#-why-this-platform-exists)
- [Core Proposition](#-core-proposition)
- [The Eight Domains](#-the-eight-domains)
- [Vision, Mission & Objectives](#-vision-mission--objectives)
- [Repository Structure](#-repository-structure)
- [Platform Documentation](#-platform-documentation)
- [Research Programme](#-research-programme)
- [The Regenerative Household Flourishing Framework](#-the-regenerative-household-flourishing-framework)
- [Roadmap](#-roadmap)
- [Getting Started](#-getting-started)
- [Household Workspace Prototype](#-household-workspace-prototype)
- [Community Intelligence & Decision Studio](#-community-intelligence--decision-studio)
- [Contributing](#-contributing)
- [Governance](#-governance)
- [Ethics & Data Sovereignty](#-ethics--data-sovereignty)
- [Partners](#-partners)
- [Citation](#-citation)
- [License](#-license)
- [Contact](#-contact)

---

## 🌱 Overview

**The Regenerative Home Platform (RHP)** is an interdisciplinary research, policy, and practice platform that reimagines the household as the foundational infrastructure of human flourishing.

Rather than treating the home as a private consumption unit or a residual delivery point for services, the Platform analyzes and strengthens households as **integrated systems** that produce:

- 🧠 **Care** and emotional support
- 💧 **Resource sovereignty** (food, water, energy)
- 🤝 **Social trust** and community resilience
- 📈 **Intergenerational mobility**
- 🌿 **Ecological restoration**

> **Core claim:** If households are measured, invested in, and governed as infrastructure, then poverty policy, care policy, climate adaptation, digital policy, and wellbeing policy become more effective, more integrated, and more just.

---

## 🎯 Why This Platform Exists

Mainstream economics and social policy treat the household as a **black box** — a unit of consumption, a denominator for per-capita income, or a delivery point for services. The internal work of the household — its care labor, its resource coordination, its emotional maintenance, its risk absorption — is largely invisible.

**This invisibility is a category error with real costs:**

| Symptom | Root Cause |
|---|---|
| 1.2 billion people in acute multidimensional poverty | Income-only measures miss overlapping deprivations |
| Women spend 4h23m/day on unpaid care (vs. 1h18m for men in Africa) | Care work is unmeasured and uninvested |
| Climate shocks hit households first | Household resource systems are not treated as infrastructure |
| AI tools reproduce hidden labor | Domestic tech is designed without values alignment |
| Intergenerational poverty persists | Family investment deficits are not addressed |

The Platform corrects this by **reframing the household as infrastructure** and **regenerative systems as a public good**.

---

## 💡 Core Proposition

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│   THE HOUSEHOLD IS NOT A PRIVATE RESIDUAL.                  │
│   IT IS THE INFRASTRUCTURE ON WHICH EVERYTHING DEPENDS.     │
│                                                             │
│   When we measure it as infrastructure,                     │
│   we invest in it as infrastructure.                        │
│                                                             │
│   When we invest in it as infrastructure,                   │
│   human flourishing becomes possible.                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🏛️ The Eight Domains

The Platform connects eight domains that are usually siloed:

| # | Domain | Focus |
|---|--------|-------|
| 1 | 🏠 **Household Infrastructure & Resource Sovereignty** | Water, energy, food, housing, sanitation, household control |
| 2 | 💰 **Household Poverty as Systems Failure** | Beyond income: integrated cross-sectoral interventions |
| 3 | ❤️ **Care, Time Justice & Emotional Infrastructure** | Unpaid care, time poverty, family functioning, mental health |
| 4 | 🌾 **Food, Water & Energy Sovereignty** | Household-level FEW nexus, solar pumps, agroecology |
| 5 | 🤖 **AI & Digital Coordination** | Design principles, governance, equity, sovereignty |
| 6 | 👨‍👩‍👧‍👦 **Intergenerational Family Economies** | Asset building, skills transfer, mobility, land rights |
| 7 | 🕊️ **Faith, Community & Social Trust** | Faith institutions, stokvels, Ubuntu, collective resilience |
| 8 | 📊 **Measurement & Learning** | RHFF, participatory citizen science, time-use modules |

---

## 🔭 Vision, Mission & Objectives

### Vision
> A world in which every household has the material, emotional, social, and ecological foundations to regenerate human flourishing across generations.

### Mission
> To build evidence, measurement, design, and policy capacity for treating the household as foundational infrastructure and for supporting regenerative household systems in Africa and beyond.

### Objectives

- [ ] Develop and test a multidimensional **Regenerative Household Flourishing Framework**
- [ ] Generate rigorous evidence on household-level systems failure
- [ ] Co-design participatory pilots with households and communities
- [ ] Translate evidence into policy playbooks
- [ ] Establish design principles for AI and digital tools
- [ ] Build a community of practice across researchers, practitioners, policymakers, faith institutions, and technologists

---

## 📁 Repository Structure

The repository contains the public-facing platform, an interactive household reflection experience and an initial research library.

```text
research/
├── papers/                       # Eight working-paper drafts
└── evidence-briefs/              # Evidence syntheses and source notes

src/
├── components/
│   ├── household-reflection.tsx
│   └── markdown-content.tsx      # Safe rendering for authored research Markdown
├── lib/
│   ├── household-reflection.ts
│   └── research-papers.ts        # Research library catalogue and source content
├── routes/
│   ├── index.tsx                 # Platform homepage
│   ├── research.index.tsx        # Research library
│   └── research.$slug.tsx        # Individual paper and evidence-brief reader
└── styles.css
```

The repository now includes eight Version 0.1 working-paper drafts and two evidence briefs under `research/`. These are programme working documents, not peer-reviewed publications or empirical findings from an RHP field pilot. They identify concepts, selected literature, propositions and methods for future validation with researchers and participating communities.

## 📚 Platform Documentation

The [docs/](docs/) directory contains the platform's shared orientation and reference documents:

- [Platform overview](docs/overview.md) — purpose, scope, principles and repository guide.
- [The eight research domains](docs/eight-domains.md) — the research architecture and how its domains connect.
- [Theory of change](docs/theory-of-change.md) — proposed pathways, assumptions, risks and learning questions.
- [Glossary](docs/glossary.md) — working definitions for key concepts and terms.

These documents complement the research papers and evidence briefs. They clarify the Platform's shared concepts; they do not replace the evidence standards or validation requirements described in the Research Programme.

---

## 🔬 Research Programme

Start with [`research/README.md`](research/README.md) for the research series, evidence standards and editorial principles. The eight papers are in [`research/papers/`](research/papers/), with concise evidence syntheses in [`research/evidence-briefs/`](research/evidence-briefs/). Browse the collection through the platform's [Research Library](https://atlas-home-woad.vercel.app/research) after the feature branch is deployed.

## 📊 The Regenerative Household Flourishing Framework

The RHFF is the Platform's flagship measurement tool — a multidimensional framework organized around **six domains**.

| Domain | Illustrative Indicators |
|--------|------------------------|
| **🏠 Material Infrastructure & Sovereignty** | Safe water; reliable energy; clean cooking fuel; adequate housing; sanitation; food security; household control over resource decisions; participation in community resource governance |
| **⏱️ Care & Time Justice** | Unpaid care hours by gender/age; time poverty; access to childcare & elder care; support for care workers; distribution of domestic labor; leisure & rest time |
| **❤️ Emotional & Relational Wellbeing** | Family functioning; emotional support; mental health; family safety; trust among members; conflict resolution; sense of belonging |
| **📈 Economic Resilience & Intergenerational Mobility** | Savings & emergency funds; asset ownership; income diversity; education completion; skills transfer; business ownership; land & resource rights; intergenerational mobility |
| **🤝 Collective & Spiritual Capital** | Community participation; faith community involvement; social trust; reciprocity & mutual aid; stokvel participation; collective efficacy; spiritual wellbeing |
| **🤖 Digital & AI Agency** | Access to digital tools; control over household data; ability to contest algorithmic decisions; AI literacy; equitable distribution of technology-enabled time savings |

### Methodology

```yaml
methods:
  household_surveys: "Validated items adapted from MPI, family wellbeing, time-use surveys"
  time_use_modules: "Disaggregated by gender and age"
  participatory_citizen_science: "Following the Maisha Bora model"
  multidimensional_measurement: "Alkire-Foster style, decomposable by domain/region/household type"
  qualitative_ethnography: "Capturing meaning of flourishing, faith, community dynamics"
```

---

## 🗺️ Roadmap

### Phase 0 — Convening & Co-Design `6 months`
- [ ] Stakeholder mapping
- [ ] Household advisory board established
- [ ] Framework draft v0.1
- [ ] Ethics protocols

### Phase 1 — Measurement & Baseline `12–18 months`
- [ ] Instrument development & validation
- [ ] Participatory data collection
- [ ] Baseline studies
- [ ] Policy labs

### Phase 2 — Pilots & Learning `18–36 months`
- [ ] Integrated household investment pilots
- [ ] AI coordination trials
- [ ] Community trust partnerships
- [ ] Evaluation

### Phase 3 — Scale & Policy Translation `36–60 months`
- [ ] Policy playbooks
- [ ] National adoption
- [ ] Open toolkit release
- [ ] Regional learning network

---

## 🚀 Getting Started

### Run the platform website

This repository uses Bun, TanStack Start, React, TypeScript and Vite.

```bash
git clone https://github.com/ObiwanKenobee/website-builder.git
cd website-builder
bun install
bun run dev
```

Run the available checks before opening a pull request:

```bash
bun run test
bun run lint
bun run build
```

### For Researchers and Policymakers

Start with the framework and principles described in this README. Use GitHub Issues to propose research questions, evidence briefs, policy questions or opportunities for a participatory pilot. Distinguish established evidence from hypotheses and proposed methods.

### For Community Organizations

Use the six domains as a shared conversation starter—not as a ranking of households or a substitute for local knowledge. Adapt language and priorities with participants, and agree on consent, data access and benefit-sharing before any data collection.

### For Technologists

Start with `src/routes/index.tsx`, `src/components/household-reflection.tsx` and `src/lib/household-reflection.ts`. The current reflection tool runs in client-side state only; it does not submit or persist household responses. Do not introduce collection of identifiable household data without an agreed governance and security design.

## 🧭 Household Workspace Prototype

The homepage includes a local-first workspace for organising a working picture of household life across five connected collections:

- **Resources & capabilities** — household, community, social, institutional and ecological strengths.
- **Needs & constraints** — issues described in participants' own terms, with time sensitivity kept distinct from human worth.
- **Aspirations** — household-defined desired futures and time horizons.
- **Evidence register** — sources, findings and limitations, so observation is not confused with interpretation.
- **Working priorities** — needs or aspirations promoted into a proposed action with a rationale, first step, stewardship and progress stage.

### Prototype data boundary

The workspace is intentionally an in-page prototype. Records are held in React memory only; there is no database, server submission, account, synchronisation, export or sharing feature. Refreshing or leaving the page clears the working session.

Do not enter names, precise addresses, identification numbers, financial account details or other sensitive personal information. Before introducing persistence or multi-party sharing, the project needs a reviewed consent model, role-based access, retention and deletion rules, encryption, auditability, community governance and a clear process for withdrawal and benefit-sharing.

Evidence notes can be linked to proposed priorities within the same framework dimension, retaining the source's limitation alongside the finding. The workspace is a planning and conversation aid—not a validated household assessment, eligibility instrument, poverty classification or composite flourishing score. Its categories and indicators require contextual adaptation and validation with the people who will use them.

## 🧭 Community Intelligence & Decision Studio

The homepage also includes a local-first community facilitation workbench with four connected areas:

- **Community themes** — record community-defined pressures and opportunities at an agreed geographic scope, including affected groups and existing responses.
- **Commons & partners** — map collective assets and record institutional relationships with explicit engagement states (identified, invited, exploring, committed or delivered).
- **Decision studio** — compare response options across equity and dignity, feasibility, long-term resilience and ecological effects. Ratings are qualitative prompts, not weighted scores or automated rankings.
- **Decision briefs** — record the question, options considered, selected path (or explicitly open deliberation), community reasoning, voices still to hear, unresolved issues, safeguards, next step, steward and review point.

### Community intelligence data boundary

Community notes are facilitator-entered and held in React memory only. This prototype does not automatically aggregate data from household workspaces, infer representation or consent, establish consensus, contact partners, or claim an institutional commitment unless the facilitator records that status. Refreshing or leaving the page clears the session. Do not enter personal names, exact household locations or sensitive personal data.

A decision brief is a structured record, not proof of consent, democratic legitimacy, legal approval or impact. The qualitative trade-off review does not calculate a winner. Community governance, representation, consent, dissent, evidence quality, safeguarding and independent review must be established before live institutional use or multi-party data collection.

## 🤝 Contributing

We welcome contributions from researchers, practitioners, policymakers, community leaders, faith institutions, technologists, and households themselves.

### How to Contribute

```bash
# 1. Fork the repository
# 2. Create a feature branch
git checkout -b feature/your-contribution

# 3. Make your changes following our guidelines
# 4. Commit with a clear message
git commit -m "feat: add indicator for household water sovereignty"

# 5. Push and open a Pull Request
git push origin feature/your-contribution
```

### Contribution Types

| Type | Label | Description |
|------|-------|-------------|
| 📝 Research | `research` | New papers, evidence briefs, literature reviews |
| 🔧 Tool | `tool` | Survey instruments, data protocols, dashboards |
| 📊 Data | `data` | Anonymized datasets, codebooks, metadata |
| 🎨 Design | `design` | AI design reviews, pilot templates |
| 📖 Docs | `docs` | Documentation improvements |
| 🐛 Bug | `bug` | Fix errors in existing content |
| 💬 Discussion | `discussion` | Open questions, debates, proposals |

### Contribution Guidelines

- ✅ Engage respectfully and honor community-defined boundaries
- ✅ Respect **data sovereignty** — never share identifiable household data
- ✅ Use **inclusive language** and center lived experience
- ✅ Cite sources properly (see [Citation](#-citation))
- ✅ Disaggregate data by gender, age, disability, and settlement type where possible
- ❌ Do not submit AI-generated content without disclosure
- ❌ Do not submit proprietary or restricted data

---

## 🏛️ Governance

### Structure

```text
┌─────────────────────────────────────────────────────┐
│                  STEERING COMMITTEE                 │
│   Researchers • Policymakers • Community Reps •     │
│   Faith Leaders • Technologists • Funders          │
└─────────────────────┬───────────────────────────────┘
                      │
        ┌─────────────┼─────────────┐
        │             │             │
   ┌────▼────┐  ┌─────▼─────┐  ┌────▼────┐
   │SECRETARIAT│ │THEMATIC   │  │COMMUNITY│
   │           │ │LEADS (×8) │  │ADVISORY │
   │           │ │           │  │BOARD    │
   └───────────┘ └───────────┘  └─────────┘
                      │
              ┌───────▼────────┐
              │ETHICS & DATA   │
              │SOVEREIGNTY     │
              │COMMITTEE       │
              └────────────────┘
```

### Roles

- **Steering Committee** — Strategic oversight, funder relations, final decisions
- **Secretariat** — Coordination, communications, finance, ethics
- **Thematic Leads** — One per pillar; research and practice leadership
- **Community Advisory Board** — Households and community organizations with **decision-making authority** on participatory work
- **Ethics & Data Sovereignty Committee** — Privacy, consent, data governance

---

## 🔐 Ethics & Data Sovereignty

The Platform treats household data as **intimate and sovereign**. All work follows these principles:

### Core Principles

1. **Consent is ongoing, not one-time.** Households can withdraw data at any time.
2. **Community ownership.** Data protocols are co-designed with communities.
3. **Privacy by design.** No identifiable household data in public repositories.
4. **Benefit sharing.** Communities receive findings, tools, and capacity in return for participation.
5. **Right to contest.** Households can challenge how their data is used and interpreted.
6. **No extraction.** Data is not sold or shared with commercial actors without explicit consent.

### Data Classification

| Class | Description | Handling |
|-------|-------------|----------|
| 🔴 **Restricted** | Identifiable household data | Encrypted, access-controlled, never public |
| 🟡 **Controlled** | Aggregated community data | Access via application, ethics review |
| 🟢 **Open** | Anonymized, aggregated, published | Public, CC BY 4.0 |

The data-sovereignty principles in this README are a starting point; operational protocols must be co-designed and published before any household data collection.

A draft implementation baseline is available in [the Fieldwork Governance Protocol](docs/governance/fieldwork-governance.md). It specifies consent, mandate, disclosure, evidence-provenance and production-readiness gates for community review. The pure policy contracts in `src/lib/fieldwork-governance.ts` are not yet wired into the local-only prototype and do not make it consent-managed, secure or production-ready.

---

## 🌐 Partners

### Partner Categories

- 🎓 Universities and research institutes
- 🏛️ National and local governments
- 🤲 Civil society and women's organizations
- 🕊️ Faith-based organizations
- 🏘️ Community groups and stokvels
- 💻 Technology designers and public-interest AI labs
- 🌍 Development partners and funders

### Become a Partner

Open an issue with the label `partnership` or contact the Secretariat.

---

## 📚 Citation

If you use the Regenerative Home Platform's frameworks, tools, or research, please cite:

```bibtex
@misc{regenerativehome2026,
  title        = {The Regenerative Home Platform: Reimagining the Household as the Foundation of Human Flourishing},
  author       = {{Regenerative Home Platform}},
  year         = {2026},
  publisher    = {GitHub},
  howpublished = {\url{https://github.com/ObiwanKenobee/website-builder}},
  note         = {Open-access research, measurement, and policy platform}
}
```

### Key References

- Morse, J. R. (1999). "No Families, No Freedom: Human Flourishing in a Free Society." In *Human Flourishing*, Cambridge University Press.
- Cossutta, C. (2024). "Are Homes Infrastructure? Reproduction, Intimacy and Work in Domestic Spaces." *Scienza e Politica*, 35(69).
- Berker, T., Sutcliffe, T. E., & Woods, R. (2025). "The Role of Households in Sustainability Transitions." *Environmental Innovation and Societal Transitions*.
- Crandall, A., et al. (2024). "A Conceptual Model of Family Well-Being." *Journal of Family Theory & Review*.
- UNDP. (2026). *Global Multidimensional Poverty Index: Statistical Update*.
- Folbre, N. (forthcoming). "What Care Produces." *Oxford Journal of Economic Policy*.
- Institute for Global Prosperity. (2025). *Maisha Bora Index*. University College London.

See [`CITATION.cff`](CITATION.cff) for full metadata.

---

## 📄 License

This work is licensed under a **Creative Commons Attribution 4.0 International License** — see [`LICENSE`](LICENSE) for details.

```text
You are free to:
  ✅ Share — copy and redistribute the material in any medium or format
  ✅ Adapt — remix, transform, and build upon the material

Under the following terms:
  📌 Attribution — You must give appropriate credit
  📌 No additional restrictions — You may not apply legal terms that restrict others
```

**Exceptions:** Household data (🔴 Restricted) is **not** covered by this license and remains under community sovereignty protocols.

---

## 📬 Contact

| Channel | Use For |
|---------|---------|
| 💬 [GitHub Discussions](../../discussions) | Questions, debates, community conversation |
| 🐛 [GitHub Issues](../../issues) | Bug reports, feature requests, contributions |
| 📧 `secretariat@regenerativehome.org` | Partnership, governance, media |
| 🐦 `@RegenHomePlat` | Updates and events |

---

## 🙏 Acknowledgments

This Platform builds on the work of countless researchers, practitioners, and communities who have long insisted that the household matters. We are especially grateful to the households, community leaders, and faith institutions across Africa whose lived experience grounds this work.

> *"A person is a person through persons."* — Ubuntu philosophy

---

<div align="center">

**⭐ If this resonates, star the repository and join the community.**

[Website](https://regenerativehome.org) • [Documentation](docs/) • [Framework](framework/) • [Discussions](../../discussions)

</div>
