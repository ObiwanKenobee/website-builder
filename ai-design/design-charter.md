# Responsible AI Design Charter

**Platform:** Regenerative Home Platform (RHP)  
**Document status:** Version 0.1 · Design standard for review  
**Applies to:** AI-enabled features, automated or algorithmic systems, research prototypes, third-party AI services and AI-assisted operational workflows built, commissioned or represented by RHP.  
**Accountable owner:** RHP governance lead, with a named product or research owner for each system.  
**Review cycle:** Before each material release, at least annually, and whenever purpose, data, model, provider, affected population or risk changes.

> **Design intelligence to strengthen human agency—not to take authority away from people.**

This charter translates RHP's commitments to human dignity, household agency, evidence discipline, data sovereignty and ecological responsibility into design requirements. It applies whether a system uses a large language model, predictive model, rules engine, classifier, recommender, agent or a combination of these.

This is a platform design standard. It is not legal advice, an ethics approval, a security assessment or permission to collect personal data or conduct field research. The [Ethics and Data Governance standard](../docs/ethics-and-data-governance.md) and [Research Methodology](../docs/research-methodology.md) remain in force.

## 1. Purpose and design thesis

RHP explores how technology can help people understand complex systems, navigate services, coordinate voluntarily and act on priorities they define. AI may reduce friction in information and administrative tasks. It cannot replace essential services, repair structural inequality by itself, or confer legitimacy on decisions that institutions are not authorized to make.

The design question is not simply, "Can AI perform this task?" It is:

**Does this use of AI produce a meaningful, fairly distributed benefit while preserving the rights, agency, privacy and decision-making power of the people affected?**

A feature should not be built merely because a model can produce an output. Begin with the need, compare non-AI alternatives, and use the least intrusive method that can credibly meet that need.

## 2. Non-negotiable commitments

### 2.1 Human agency before automation

- People define their goals and retain control over consequential choices affecting them.
- AI outputs are assistance, not authority, and must not be presented as binding decisions.
- Users can decline AI assistance and use a reasonable non-AI route where the service or context permits.
- A human review route must have the authority, information and time to disagree with the system. A rubber stamp is not meaningful oversight.

### 2.2 Dignity, diversity and household autonomy

- Do not assume a single family form, household hierarchy, care arrangement, faith, language, livelihood or definition of flourishing.
- Do not treat a household as one consenting person or assume one representative speaks for every member.
- Do not infer that poverty, disability, care needs or service access problems reflect personal or household failure.
- Design for individual privacy and differences in power within households, including the possibility that sharing information with another household member could create risk.

### 2.3 Data sovereignty and privacy by design

- Define a specific, legitimate purpose before collecting or processing data.
- Minimize collection, retention, linkage and access. Prefer public information or user-selected inputs when those are sufficient.
- Do not create a universal household profile or join datasets simply because integration is technically possible.
- Make data flows, recipients, retention, model-provider involvement and deletion limitations understandable.
- Do not use household or participant data to train, fine-tune or improve a provider's general model unless a separate, informed and valid permission and governance basis exists. Essential-service access must not depend on optional model-training consent.

### 2.4 Evidence, transparency and epistemic humility

- Distinguish sourced facts, model-generated text, inference, prediction, recommendation and human decision.
- Show the source, relevant date and scope for claims about services, policies, eligibility rules or research.
- Communicate uncertainty and missing information; do not make a fluent answer look more certain than its evidence.
- Never fabricate citations, service availability, eligibility, prices, official requirements or completed actions.
- Do not describe a prototype, benchmark result or user satisfaction as proof of improved household flourishing.

### 2.5 Equity, accessibility and context

- Test in the languages, devices, connectivity conditions and service settings in which the feature will be used.
- Provide accessible interaction, low-bandwidth pathways and understandable language. Do not assume that performance in English establishes performance in Kiswahili or other local languages.
- Examine differences in error rates, access, time saved, burden and outcomes across relevant groups, using safe and justified disaggregation.
- Do not use location, device, language, network, family structure or other proxies to make unsupported judgments about a person's worth, risk or eligibility.

### 2.6 Accountability and remedy

- Name the organization and person accountable for the feature and each consequential workflow.
- Provide a route to question, correct, appeal or report a harmful output.
- Keep proportionate records of model/provider versions, important changes, evaluations and incidents without creating unnecessary personal-data logs.
- Stop, roll back or disable a feature when material harm, serious failures or unmanageable risks emerge.

### 2.7 Ecological and public-interest responsibility

- Consider energy, compute, hardware, water, procurement and end-of-life impacts where material.
- Compare model size and complexity with the actual task. Prefer simpler, more efficient approaches when they meet the need.
- Assess whether the system strengthens accountable public and community institutions or quietly shifts their duties onto households.

## 3. Permitted design space and prohibited uses

Risk depends on context, purpose, data and consequences—not on the model label. The following boundaries apply across RHP.

### 3.1 Generally suitable for bounded assistance

These uses may proceed to normal design review when they use appropriate sources, minimize data and preserve user control:

- Explaining public information, policies and service procedures with dated, traceable sources.
- Translating or simplifying material, with a clear way to verify important meaning.
- Helping a person draft questions, letters or checklists for an institution.
- Organizing reminders, user-selected tasks and documents.
- Summarizing user-provided material without silently sharing it with third parties.
- Helping researchers search, categorize or synthesize literature, provided source checking and human authorship review remain in place.
- Helping users explore options and trade-offs without selecting or imposing an outcome.

"Generally suitable" does not mean risk-free or automatically approved.

### 3.2 Elevated-risk uses requiring enhanced review

Do not build or pilot these uses until the project has a documented purpose, data-flow map, risk assessment, named accountable owner, appropriate independent review, affected-community input and a tested remedy:

- Personalized recommendations involving sensitive circumstances.
- AI-assisted triage or prioritization for access to services, finance, housing, health, education, protection or social support.
- Systems processing sensitive personal data or information about children.
- Automated communication or actions on behalf of a user with an external institution.
- Predictions or classifications that may materially influence how a person or household is treated.
- Cross-institution data integration, persistent user profiles or agentic workflows with write permissions.
- AI used in research recruitment, participant interaction, interpretation of sensitive disclosures or decisions about an individual's participation.

Enhanced review is not a presumption of approval. Some proposed uses may be disallowed after assessment.

### 3.3 Prohibited within RHP

RHP systems must not:

- Make or autonomously execute binding decisions about eligibility, benefits, entitlements, essential services, credit, housing, education, healthcare or allocation of scarce resources.
- Rank, score or label households or people as deserving, undeserving, risky, compliant, problematic or likely to fail for institutional action.
- Infer mental health, emotion, family stability, abuse, criminality, faith, character or vulnerability from passive signals, images, voice, social graphs or behavioural traces.
- Conduct covert surveillance, continuous domestic monitoring, biometric emotion recognition or non-consensual location tracking.
- Generate hidden household dossiers by combining unrelated datasets or scraping personal information.
- Manipulate, coerce or target people using intimate circumstances, inferred vulnerabilities or unequal bargaining power.
- Replace a required qualified professional or accountable public decision-maker with an AI output.
- Conceal AI involvement where a reasonable person would need to know it to understand or contest an interaction or decision.

A disclaimer, human name on an approval screen or claimed public benefit does not make a prohibited use acceptable.

## 4. Required design lifecycle

Every RHP AI system must pass the following stages. A project may be stopped or redesigned at any stage.

### Gate 0 — Define the need

Document the problem, affected people, intended benefit, system boundary and responsible organization. Identify a non-AI baseline and explain why AI is justified. State who may be disadvantaged or excluded.

**Exit evidence:** concise problem statement, intended-use statement, alternatives analysis and preliminary risk classification.

### Gate 1 — Map authority, data and harms

Map inputs, outputs, recipients, model/provider services, storage, retention, cross-border transfers, permissions and deletion. Identify power imbalances, foreseeable misuse, failure modes and pathways to harm.

**Exit evidence:** data-flow map, data inventory, threat and harm assessment, governance roles, approval pathway and affected-person engagement plan.

### Gate 2 — Design the human experience

Make AI involvement visible. Explain what the feature can and cannot do. Let users inspect and correct relevant inputs, reject suggestions, request a human and exit without penalty. Design for accessibility, low bandwidth, language diversity and safe shared-device use.

**Exit evidence:** reviewed user journeys, accessible prototypes, consent and explanation copy, non-AI fallback and complaint/appeal route.

### Gate 3 — Verify technical behaviour

Test source grounding, accuracy, uncertainty, refusal behaviour, prompt injection and data leakage where relevant. Evaluate performance in the intended context and languages. Test misuse, edge cases and distributional differences. A benchmark alone is insufficient.

**Exit evidence:** documented test plan, results, failure analysis, limitations, mitigations and release recommendation.

### Gate 4 — Approve and release proportionately

A named owner signs off the use case, evidence, unresolved risks, operational support, provider terms and rollback plan. Obtain all applicable legal, security, research ethics and institutional approvals before any real-world activity that requires them.

**Exit evidence:** completed [review checklist](review-checklist.md), release record, named accountable owner, monitoring plan and incident contacts.

### Gate 5 — Monitor, learn and retire

Monitor errors, complaints, refusals, accessibility, disparate impacts, source freshness, unexpected use and changes in model/provider behaviour. Re-review after material changes. Provide a way to suspend the feature and safely delete or export data in accordance with the documented lifecycle.

**Exit evidence:** periodic review records, incident and change logs, user feedback, corrective actions and retirement plan.

## 5. Minimum product and interaction requirements

Any user-facing RHP AI feature must, where relevant:

1. Identify that the user is interacting with AI or receiving AI-generated assistance.
2. State the feature's purpose and important limitations in plain language.
3. Show sources and dates for material factual claims, especially service or policy information.
4. Distinguish verified information from generated interpretation or suggestions.
5. Avoid claiming that a message was sent, a service booked or an application submitted unless the action was actually completed and confirmed.
6. Let users review information before it is shared or an external action is taken.
7. Provide correction, feedback, escalation and human-contact routes appropriate to the context.
8. Provide a usable non-AI alternative or explain clearly why one is unavailable.
9. Avoid dark patterns, urgency pressure, anthropomorphic claims of authority or emotional dependency.
10. Keep sensitive content out of analytics, logs and notifications unless strictly necessary and governed.

## 6. Model, data and provider controls

Before using an external model or AI service, record:

- Provider, model and version (or the best available version identifier).
- Intended purpose, known limitations and relevant evaluation evidence.
- Whether prompts, inputs or outputs are retained or used for provider training.
- Processing region, subprocessors, transfer arrangements and deletion process.
- Access controls, encryption, secrets management and incident notification terms.
- Rate limits, availability dependencies, cost and a fallback plan.
- Rights to audit, change provider or terminate the integration where feasible.

Do not send identifiable or sensitive household information to a provider until the purpose, lawful basis, consent where required, contractual terms, security and transfer safeguards have been reviewed and approved. Do not put secrets, credentials or access tokens in prompts, source code, public logs or case studies.

## 7. Evaluation: measure agency, not just model performance

A useful evaluation should cover at least four layers:

| Layer | Questions |
|---|---|
| Task quality | Is the information correct, current, understandable and useful for the defined task? |
| Human agency | Can people understand, verify, reject, correct and act on the output? Do they retain decision authority? |
| Distribution and harm | Who benefits, who is excluded, whose time or unpaid work increases, and what errors or harms occur? |
| System contribution | Does the feature improve a real process, or merely shift responsibility from institutions to households? |

Candidate measures include task completion, time burden, comprehension, source verification, correction rates, successful referrals, user-reported control, accessibility, complaints, harmful errors and distribution of benefits. Select measures with affected people and state their limitations. Do not use a single satisfaction score or model accuracy figure as proof of public value.

## 8. Governance, exceptions and incidents

No project may self-authorize an exception to the prohibited-use list. Elevated-risk proposals require documented review by appropriately qualified, independent people and meaningful participation by affected groups. If RHP does not yet have a functioning governance body with the required competence and authority, the project must not imply that such approval exists; it must obtain appropriate external review or remain at the design/research stage.

For a suspected harmful output, data disclosure, unauthorized action, security event or discriminatory effect:

1. Protect affected people and prevent further exposure or action.
2. Suspend the affected feature or integration when continued operation may cause harm.
3. Notify the accountable owner and relevant privacy, security, safeguarding or institutional contacts.
4. Preserve only the records necessary for investigation, securely and with access restrictions.
5. Assess notification, remedy and reporting duties under applicable law and agreements.
6. Document root cause, affected scope, corrective action and conditions for any restart.
7. Share a transparent account with affected people where appropriate and safe.

## 9. Relationship to the wider RHP programme

This charter operationalizes the principles in the [AI for Household Coordination working paper](../research/papers/ai-household-coordination.md). It must be read alongside:

- [Research Methodology](../docs/research-methodology.md)
- [Ethics and Data Governance](../docs/ethics-and-data-governance.md)
- [Theory of Change](../docs/theory-of-change.md)
- [The Eight Research Domains](../docs/eight-domains.md)
- [Review Checklist](review-checklist.md)
- [Case Studies](case-studies/README.md)

Where standards conflict, apply the more protective requirement and seek qualified review. Legal and regulatory duties take precedence over this internal design charter.

## 10. Revision record

| Version | Date | Change |
|---|---|---|
| 0.1 | 21 December 2026 | Initial RHP AI design charter for review; establishes design commitments, use boundaries and lifecycle gates. |
