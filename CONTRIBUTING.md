# Contributing to the Regenerative Home Platform

Thank you for your interest in contributing to the **Regenerative Home Platform (RHP)**!

We welcome contributions from researchers, students, software engineers, designers, policymakers, practitioners, community organizations, households, institutions and independent innovators.

The Regenerative Home Platform is an interdisciplinary research, policy and practice initiative that reimagines the household as foundational infrastructure for human flourishing.

Our work brings together evidence, technology, community knowledge, institutional collaboration and practical experimentation to strengthen households and communities.

We believe that building this platform should itself demonstrate the values it seeks to advance: collaboration, intellectual openness, human dignity, transparency, accountability and responsible stewardship.

This document explains how to participate, propose improvements, submit research and contribute to the platform.

---

## Table of Contents

- [Our Contribution Philosophy](#our-contribution-philosophy)
- [Who Can Contribute](#who-can-contribute)
- [Ways to Contribute](#ways-to-contribute)
- [Getting Started](#getting-started)
- [Contribution Workflow](#contribution-workflow)
- [Research Contributions](#research-contributions)
- [Technical Contributions](#technical-contributions)
- [Community and Institutional Contributions](#community-and-institutional-contributions)
- [Responsible AI Contributions](#responsible-ai-contributions)
- [Data Governance and Research Ethics](#data-governance-and-research-ethics)
- [Documentation Standards](#documentation-standards)
- [Commit Message Convention](#commit-message-convention)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Review Process](#review-process)
- [Recognition and Attribution](#recognition-and-attribution)
- [Community Standards](#community-standards)
- [Communication Channels](#communication-channels)
- [Questions and Support](#questions-and-support)

---

## Our Contribution Philosophy

We welcome contributions that help advance the Platform's mission.

Our approach is guided by six principles.

### 1. Human Flourishing

Contributions should help strengthen the material, social, emotional, economic and ecological foundations of human flourishing.

### 2. Intellectual Openness

We encourage interdisciplinary inquiry, independent thinking, critical examination and constructive disagreement.

Ideas should be evaluated on their reasoning and evidence rather than the institutional status of their contributors.

### 3. Research Integrity

We value methodological rigor, transparent assumptions, reproducibility, accurate attribution and honest communication of uncertainty.

We distinguish established findings from preliminary results, proposed frameworks and hypotheses.

### 4. Community Agency

Households and communities are knowledge holders and active participants, not merely research subjects or passive recipients of interventions.

Contributions should respect local knowledge, informed consent, cultural context and community-defined priorities.

### 5. Responsible Innovation

We welcome technology and AI innovations that strengthen human capabilities, agency, dignity and institutional accountability.

Technology should address demonstrated needs rather than introduce complexity for its own sake.

### 6. Collective Stewardship

The Platform is a collaborative undertaking. Contributors should act in ways that improve the quality, accessibility, sustainability and long-term usefulness of the shared work.

---

## Who Can Contribute

You do not need to belong to a particular institution or have a specific professional qualification to participate.

We welcome contributions from:

| Contributor | Potential Contributions |
|---|---|
| Researchers and academics | Research papers, literature reviews, methodologies and evidence briefs |
| Students and emerging researchers | Research assistance, documentation, analysis and learning resources |
| Software engineers | Platform development, APIs, data infrastructure and testing |
| AI researchers and designers | Responsible AI architectures, evaluation and human-centered design |
| Economists and development practitioners | Household economics, poverty research and policy analysis |
| Community organizations | Local knowledge, community priorities and participatory approaches |
| Women's organizations | Care systems, time justice, economic participation and gender equity |
| Faith-based organizations | Social trust, community resilience and institutional collaboration |
| Policymakers and public institutions | Policy research, institutional frameworks and implementation pathways |
| Designers and communication specialists | User experience, accessibility, visualization and communication |
| Environmental practitioners | Ecological restoration, food systems, water and energy sovereignty |

Independent contributors and interdisciplinary teams are especially welcome.

---

## Ways to Contribute

There are many ways to participate.

### 1. Research and Evidence

Help develop the Platform's research programme.

Examples:

- Develop working papers and research articles.
- Conduct systematic or scoping literature reviews.
- Identify research gaps and emerging evidence.
- Develop theoretical frameworks and conceptual models.
- Review research methodologies.
- Prepare evidence briefs and policy notes.
- Develop measurement frameworks and indicators.
- Identify opportunities for empirical validation.
- Improve research reproducibility and citation quality.

Relevant directory:

`research/`

### 2. Software and Technology

Help develop the digital platform and its supporting infrastructure.

Examples:

- Develop frontend components and interfaces.
- Improve the household workspace.
- Enhance the Community Intelligence & Decision Studio.
- Develop visualization and measurement tools.
- Improve accessibility and mobile responsiveness.
- Build research discovery and knowledge-management capabilities.
- Develop testing infrastructure.
- Improve performance, security and maintainability.
- Explore responsible AI integration.

Relevant directories:

`src/`

`ai-design/`

### 3. Documentation and Knowledge

Help make the Platform understandable, discoverable and accessible.

Examples:

- Improve technical documentation.
- Develop research glossaries.
- Write implementation guides.
- Create educational resources.
- Develop community facilitation materials.
- Document methodologies and design decisions.
- Translate content into additional languages.

Relevant directory:

`docs/`

### 4. AI Design and Innovation

Help establish responsible approaches to AI and digital coordination.

Examples:

- Develop human-centered AI design principles.
- Evaluate AI-generated recommendations.
- Investigate bias, fairness and explainability.
- Develop evidence-grounded decision-support systems.
- Explore privacy-preserving architectures.
- Propose AI applications for household and community coordination.
- Evaluate human oversight and contestability.

Relevant directory:

`ai-design/`

### 5. Governance and Institutional Development

Help strengthen the institutional foundations of the Platform.

Examples:

- Review governance proposals.
- Develop accountability mechanisms.
- Improve data sovereignty frameworks.
- Propose ethical review procedures.
- Develop community participation mechanisms.
- Identify potential institutional collaborators.
- Improve transparency and reporting practices.

Relevant directory:

`governance/`

### 6. Community and Partnerships

Help build a connected community of practice.

Examples:

- Identify relevant institutions and networks.
- Share fellowship and funding opportunities.
- Organize seminars, workshops and learning sessions.
- Develop community engagement approaches.
- Facilitate research collaborations.
- Share relevant field experience and lessons.
- Propose participatory pilot opportunities.

Relevant directory:

`community/`

`partners/`

---

## Getting Started

### Prerequisites

For software contributions, you will generally need:

- Git
- Bun
- Node.js (where required by the project tooling)
- A GitHub account
- A code editor

### 1. Explore the Repository

Read the following documents before making substantial changes:

- `README.md` — Platform overview and research architecture.
- `docs/overview.md` — Platform orientation.
- `docs/eight-domains.md` — The eight interconnected research domains.
- `docs/theory-of-change.md` — Proposed pathways and assumptions.
- `docs/research-methodology.md` — Research standards and methods.
- `docs/ethics-and-data-governance.md` — Ethics and data governance.
- `ai-design/design-charter.md` — Responsible AI design principles.
- `CODE_OF_CONDUCT.md` — Community behavior and participation standards.

### 2. Set Up Your Local Environment

Clone the repository:

```bash
git clone https://github.com/ObiwanKenobee/website-builder.git

cd website-builder
```

Install dependencies:

```bash
bun install
```

Start the development server:

```bash
bun run dev
```

Follow the README and project documentation for additional environment requirements.

### 3. Explore Existing Work

Before creating something new:

- Review the relevant directory.
- Search existing issues and discussions.
- Check whether a similar feature or research output already exists.
- Understand the existing architectural and research conventions.
- Identify dependencies and potential effects on other parts of the Platform.

### 4. Choose a Contribution

You can select an existing issue, participate in an open discussion or propose an original contribution.

For substantial changes, open a GitHub Discussion or Issue first to establish the problem, intended outcome and proposed approach.

---

## Contribution Workflow

We use a fork-and-pull-request workflow.

### Step 1: Fork the Repository

Fork:

https://github.com/ObiwanKenobee/website-builder

### Step 2: Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/website-builder.git

cd website-builder
```

### Step 3: Configure the Original Repository

```bash
git remote add upstream https://github.com/ObiwanKenobee/website-builder.git

git remote -v
```

### Step 4: Create a Feature Branch

Use a descriptive branch name:

```bash
git checkout main

git pull upstream main

git checkout -b feature/your-contribution
```

Examples:

```text
feature/household-water-indicators
feature/research-library-improvements
feature/community-learning-network
feature/ai-decision-support
docs/research-methodology
fix/mobile-navigation
```

### Step 5: Make Your Changes

Follow the relevant documentation and conventions.

Keep contributions focused and avoid unrelated changes in the same pull request.

### Step 6: Run Quality Checks

Before submitting a pull request:

```bash
bun run test

bun run lint

bun run build
```

Address any errors introduced by your changes.

If a check cannot be run because of an existing repository issue or missing environment dependency, document that limitation in your pull request.

### Step 7: Commit Your Changes

```bash
git add .

git commit -m "feat: add household water sovereignty indicators"
```

### Step 8: Push Your Branch

```bash
git push origin feature/your-contribution
```

### Step 9: Open a Pull Request

Open a pull request against the original repository's `main` branch.

Explain:

- What you changed.
- Why the change is necessary.
- How the proposed contribution advances the Platform.
- What testing or validation was performed.
- Any outstanding limitations or dependencies.

---

## Research Contributions

Research is a central component of the Regenerative Home Platform.

We welcome research that advances understanding of households, communities, institutions and the systems that influence human flourishing.

### Research Areas

Our research programme connects eight domains:

| Domain | Research Focus |
|---|---|
| 1. Household Infrastructure & Resource Sovereignty | Water, energy, food, housing and sanitation |
| 2. Household Poverty as Systems Failure | Multidimensional deprivation and integrated interventions |
| 3. Care, Time Justice & Emotional Infrastructure | Unpaid care, wellbeing and household relationships |
| 4. Food, Water & Energy Sovereignty | Resource systems, resilience and agroecology |
| 5. AI & Digital Coordination | Responsible AI, digital systems and household agency |
| 6. Intergenerational Family Economies | Assets, skills, mobility and economic resilience |
| 7. Faith, Community & Social Trust | Social capital, mutual aid and community resilience |
| 8. Measurement & Learning | Indicators, evaluation and participatory research |

### Research Contribution Structure

Where appropriate, research submissions should include:

1. Title and abstract.
2. Research question or problem statement.
3. Background and literature review.
4. Conceptual or theoretical framework.
5. Methodology.
6. Evidence and data sources.
7. Findings or proposed propositions.
8. Limitations and uncertainties.
9. Implications for policy, practice or further research.
10. References and acknowledgments.

Not every research output needs to follow the same structure. Adapt the format to the intended contribution.

### Research Quality Standards

We expect contributors to:

- Use credible and appropriately sourced references.
- Cite original research wherever possible.
- Clearly distinguish empirical findings from interpretations.
- Explain methodological choices.
- Report limitations and potential biases.
- Avoid fabricated data, references or research results.
- Disclose conflicts of interest.
- Identify AI assistance where it materially contributed to research or writing.
- Respect intellectual property, copyright and applicable licensing conditions.

### Research Status

Research outputs should identify their development status.

Suggested classifications:

| Status | Meaning |
|---|---|
| Proposal | Research idea awaiting development |
| Draft | Work in progress |
| Working Paper | Developed research document open to review |
| Under Review | Submitted for scholarly or technical review |
| Validated | Reviewed using an explicitly documented validation process |
| Published | Formally published or released in an identified publication venue |

A working paper should not be presented as peer-reviewed research.

### Research Directory

```text
research/
├── README.md
├── papers/
├── evidence-briefs/
├── protocols/
└── instruments/
```

Contributors should place their work in the most appropriate directory and update relevant indexes when necessary.

---

## Technical Contributions

We welcome software contributions that improve the Platform's functionality, security, usability, accessibility and maintainability.

### Technology Stack

The current application uses:

- Bun
- TanStack Start
- React
- TypeScript
- Vite

Consult the repository configuration for the authoritative versions and additional dependencies.

### Development Principles

Technical contributions should prioritize:

**Maintainability**

Write understandable, modular code. Avoid unnecessary complexity and excessive duplication.

**Accessibility**

Build interfaces that can be used by people with different abilities, devices and levels of digital literacy.

**Mobile-first design**

Consider users accessing the Platform through mobile devices and constrained connectivity.

**Localization**

Design with multilingual experiences and cultural adaptability in mind.

**Security**

Apply secure coding practices, minimize data collection and avoid exposing secrets or sensitive information.

**Performance**

Keep the application efficient, responsive and suitable for environments with limited connectivity or resources.

**Interoperability**

Where appropriate, prefer open standards, documented interfaces and reusable components.

### Prototype Boundaries

The household workspace and Community Intelligence & Decision Studio are local-first prototypes.

They should not be treated as validated assessment instruments, production research databases or secure multi-user systems.

Do not introduce personal-data collection, persistence, sharing or transmission without an appropriate reviewed architecture covering consent, authorization, data protection, retention, deletion and accountability.

### Testing

Where relevant, technical contributions should include:

- Unit tests.
- Integration tests.
- Component tests.
- Accessibility checks.
- Type and lint checks.
- Production build verification.
- Appropriate security tests.

Tests should verify expected behavior and important failure conditions.

---

## Community and Institutional Contributions

The Platform is intended to support a community of practice that connects research with practical experience.

We welcome proposals for:

- University and research institute collaborations.
- Government and public-sector engagement.
- Community-led research initiatives.
- Civil society partnerships.
- Women's organizations and care networks.
- Faith-based organizations.
- Community groups and savings networks.
- Public-interest technology initiatives.
- Fellowships, events and learning programmes.
- Development partnerships and responsible funding opportunities.

### Community Contributions

Contributions may include:

- Community-defined research priorities.
- Experiences and lessons from implementation.
- Workshop proposals.
- Learning materials.
- Local knowledge and contextual insights.
- Suggestions for improving participation and accessibility.

Community knowledge should be properly attributed and shared with appropriate permissions.

The Platform does not claim an institutional partnership merely because an organization has been identified or invited to participate.

---

## Responsible AI Contributions

AI-related work must align with the Platform's Responsible AI Design Charter.

We welcome innovations that strengthen human agency, decision quality, transparency and institutional accountability.

### AI Contribution Expectations

AI-related contributions should address:

1. **Purpose:** What problem does the system solve?
2. **Human agency:** How do people retain meaningful control?
3. **Evidence:** What information supports its outputs?
4. **Transparency:** Can users understand how recommendations are produced?
5. **Fairness:** What groups might be disadvantaged?
6. **Privacy:** What data is required, and can it be minimized?
7. **Accountability:** Who is responsible for the system's outputs and effects?
8. **Contestability:** Can affected people challenge or correct decisions?
9. **Oversight:** What requires human review or authorization?
10. **Evaluation:** How will performance, limitations and unintended consequences be assessed?

AI systems must not be represented as authoritative decision-makers over household eligibility, community priorities or people's rights.

AI-assisted contributions should be disclosed where AI materially contributes to content, code, research or analysis.

Contributors remain responsible for verifying the accuracy, originality, safety and licensing of submitted work.

Relevant resources:

- `ai-design/design-charter.md`
- `ai-design/review-checklist.md`
- `ai-design/case-studies/`

---

## Data Governance and Research Ethics

Respect for data sovereignty and human dignity is a foundational requirement.

Contributors must not submit:

- Identifiable household information without appropriate authorization.
- Personal identification numbers.
- Private financial or account information.
- Confidential participant records.
- Sensitive community data without appropriate authorization.
- Data obtained through unlawful or deceptive means.
- Restricted datasets without permission to redistribute or use them.

Before any human-participant research or collection of personal or sensitive information, the responsible project must establish:

- A legitimate research purpose.
- A documented research protocol.
- An accountable research lead.
- Appropriate informed consent.
- Relevant community authorization where applicable.
- A risk assessment and safeguarding plan.
- Appropriate independent ethics review.
- Applicable licenses and regulatory permissions.
- Data access, retention, security and deletion controls.
- A process for participant questions, withdrawal and remedy.

Public repository contributions are not substitutes for ethics approval or institutional authorization.

Please consult:

- `docs/research-methodology.md`
- `docs/ethics-and-data-governance.md`
- `governance/ethics-protocols.md`
- `governance/data-sovereignty.md`

---

## Documentation Standards

Good documentation makes the Platform easier to understand, contribute to and maintain.

When submitting documentation:

- Use clear and accessible language.
- Write descriptive headings.
- Include examples where useful.
- Link to related documents.
- Identify assumptions and limitations.
- Keep terminology consistent with the Platform glossary.
- Verify links and references.
- Avoid presenting proposed policies as formally adopted decisions.

Use Markdown (`.md`) for most documentation and keep documents focused on their intended purpose.

### File Naming

Prefer lowercase, descriptive, hyphen-separated filenames.

Examples:

```text
household-water-security.md
community-learning-network.md
responsible-ai-evaluation.md
research-methodology.md
```

---

## Commit Message Convention

We encourage conventional commit messages to make the project history understandable.

Format:

```text
<type>: <description>
```

Suggested types:

| Type | Purpose |
|---|---|
| `feat` | Introduce a new feature |
| `fix` | Fix a bug |
| `docs` | Add or update documentation |
| `research` | Add or improve research |
| `design` | Improve design or user experience |
| `test` | Add or update tests |
| `refactor` | Improve internal code structure |
| `perf` | Improve performance |
| `security` | Address a security issue |
| `chore` | Maintenance and configuration |

Examples:

```bash
git commit -m "feat: add community decision workspace"

git commit -m "research: develop household water security brief"

git commit -m "docs: improve data governance guidance"

git commit -m "fix: improve mobile navigation"
```

---

## Pull Request Guidelines

A good pull request should be focused, understandable and reviewable.

### Before Submitting

Please confirm that:

- [ ] Your contribution addresses an identifiable need.
- [ ] You have checked for existing or overlapping work.
- [ ] Your changes follow the relevant project conventions.
- [ ] You have tested your changes where applicable.
- [ ] Documentation has been updated where necessary.
- [ ] Research claims and references have been verified.
- [ ] AI assistance has been appropriately disclosed where material.
- [ ] No confidential or unauthorized information has been included.
- [ ] You have reviewed the Code of Conduct.

### Pull Request Description

Use the following structure:

```markdown
## Summary

Describe the contribution.

## Motivation

What problem or opportunity does this address?

## Changes

Describe the important changes.

## Related Issue or Discussion

Link any related GitHub issue or discussion.

## Testing and Validation

Describe checks performed and their results.

## Research and Evidence

For research-related changes, identify relevant sources,
methodologies and limitations.

## Limitations and Follow-up

Identify outstanding issues, dependencies or future work.

## Checklist

- [ ] Contribution is focused and documented.
- [ ] Relevant tests or validation completed.
- [ ] No unauthorized sensitive information included.
- [ ] Relevant documentation updated.
- [ ] Contributor guidelines reviewed.
```

### Pull Request Practices

- Keep pull requests focused on one primary objective.
- Explain significant architectural or methodological decisions.
- Reference related issues and discussions.
- Avoid unrelated formatting or refactoring changes.
- Respond constructively to review comments.
- Update your branch when requested.
- Do not merge your own contribution without the required repository authorization.

---

## Review Process

Contributions may be reviewed by repository maintainers and, where appropriate, relevant subject-matter reviewers.

Review criteria include:

| Review Area | What We Evaluate |
|---|---|
| Mission alignment | Relevance to the Platform's purpose |
| Research quality | Accuracy, methodology and evidence |
| Technical quality | Maintainability, security and functionality |
| Ethical integrity | Human dignity, consent and data governance |
| Accessibility | Usability across different contexts |
| Documentation | Completeness and clarity |
| Sustainability | Long-term usefulness and maintainability |

Some contributions may require additional specialist review, independent ethics review or institutional authorization before they can be adopted or used.

Submitting a contribution does not guarantee acceptance, publication, endorsement or implementation.

Maintainers may request revisions, suggest an alternative approach or decline contributions that do not meet project standards.

---

## Recognition and Attribution

We value the contributions of everyone who helps build the Platform.

Contributors should receive appropriate attribution for their intellectual, technical, research and community contributions.

Recognition may include:

- GitHub contributor history.
- Author and co-author attribution.
- Research acknowledgments.
- Documentation credits.
- Project and initiative acknowledgments.
- Participation in appropriate research and learning activities.

Authorship should reflect actual intellectual and scholarly contributions rather than participation alone.

Please identify contributors and collaborators accurately and obtain permission before publishing their names, affiliations or endorsements.

Contributing does not automatically confer institutional membership, governance authority, employment, ownership or formal partnership status.

### Intellectual Property and Licensing

The repository identifies its applicable license in the `LICENSE` file.

Contributors are responsible for ensuring that they have the necessary rights to submit their work.

By submitting a contribution, you confirm that:

- You have the right to contribute the material.
- Your contribution does not knowingly infringe another party's rights.
- You have identified third-party material and applicable licenses.
- You have not included confidential or restricted information.
- You accept the contribution terms and applicable repository license.

For third-party datasets, images, software, research and publications, document the relevant license or permission.

The repository's license does not override the rights of individuals or communities over personal and community-governed information.

---

## Community Standards

All contributors are expected to follow our:

[Code of Conduct](CODE_OF_CONDUCT.md)

We expect all participants to contribute in ways that uphold:

- Respect and human dignity.
- Intellectual honesty.
- Inclusion and accessibility.
- Constructive disagreement.
- Research integrity.
- Community agency.
- Accountability.
- Responsible stewardship.

Harassment, discrimination, intimidation, retaliation and misuse of community information are not acceptable.

Concerns may be reported through the channels identified in the Code of Conduct.

---

## Communication Channels

GitHub is our primary public collaboration environment.

| Channel | Purpose |
|---|---|
| [GitHub Discussions](https://github.com/ObiwanKenobee/website-builder/discussions) | Questions, proposals, research conversations and community engagement |
| [GitHub Issues](https://github.com/ObiwanKenobee/website-builder/issues) | Bugs, technical tasks and actionable improvements |
| [Pull Requests](https://github.com/ObiwanKenobee/website-builder/pulls) | Reviewing and integrating contributions |
| [Repository](https://github.com/ObiwanKenobee/website-builder) | Source code, research and documentation |
| [Community](community/) | Community of practice, fellowships, events and learning network |
| [Research](research/) | Working papers, evidence briefs and research protocols |
| [Partners](partners/) | Stakeholder and partnership landscape |

For partnership, research collaboration and institutional engagement, contact:

**Email:** eugeneochako@gmail.com

Please avoid sending sensitive personal, household or research-participant information through public channels.

---

## Questions and Support

Have an idea but are unsure where to begin?

Start a [GitHub Discussion](https://github.com/ObiwanKenobee/website-builder/discussions).

Found something that needs fixing?

Open a [GitHub Issue](https://github.com/ObiwanKenobee/website-builder/issues).

Want to contribute research or propose a collaboration?

Start a discussion outlining the question, opportunity or proposed contribution.

We welcome contributions at every scale, from correcting a sentence in the documentation to developing a research framework or implementing a new platform capability.

---

## Our Invitation

The Regenerative Home Platform is an invitation to rethink how we understand, measure, strengthen and invest in the systems that sustain human flourishing.

We are building an open, interdisciplinary environment where research meets practice, technology serves human agency, community knowledge informs institutional decisions and collaboration creates opportunities for collective learning.

We do not expect any single contributor to have all the answers.

We believe meaningful progress emerges when people bring their knowledge, skills, questions and experiences together.

**Build knowledge. Share discoveries. Strengthen communities. Steward the commons. Advance human flourishing.**

Thank you for contributing to the Regenerative Home Platform.

Together, let's build something meaningful.

---

*The Regenerative Home Platform (RHP) — Reimagining the Household as the Foundation of Human Flourishing.*
