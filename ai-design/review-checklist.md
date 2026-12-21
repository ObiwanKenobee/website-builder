# AI Design Review Checklist

**Purpose:** A practical review instrument for every AI-enabled feature, model, automation, vendor integration or AI-assisted workflow proposed under the Regenerative Home Platform (RHP).

**Use with:** [Responsible AI Design Charter](design-charter.md), [Ethics and Data Governance](../docs/ethics-and-data-governance.md) and [Research Methodology](../docs/research-methodology.md).

This checklist is a decision aid, not an ethics approval, legal opinion, security certification or substitute for specialist review. Complete it before a prototype handles real personal data, before a pilot or public release, and again after material changes.

## Review record

| Field | Entry |
|---|---|
| Project / feature | |
| Version and review date | |
| Product / research owner | |
| Accountable organization | |
| Intended users and affected people | |
| Intended purpose | |
| AI system, provider and model/version | |
| Data categories and sources | |
| Operating location and jurisdiction | |
| Reviewers and relevant expertise | |
| Current stage | Concept / Prototype / Internal test / Pilot / Production |
| Risk classification | Low / Elevated / Prohibited / Undetermined |
| Decision | Proceed / Proceed with conditions / Redesign / Do not proceed |
| Next review date or trigger | |

## 1. Purpose and proportionality

- [ ] The problem is specific and supported by evidence or clearly identified as a hypothesis.
- [ ] The intended users, affected people, setting and system boundary are defined.
- [ ] The feature has a concrete public-interest or user-defined benefit.
- [ ] A non-AI alternative and a simpler technical alternative have been considered.
- [ ] AI is necessary or proportionate to the stated need; novelty alone is not the rationale.
- [ ] The design does not substitute for a missing public service, institutional duty or qualified professional.
- [ ] The feature is consistent with the RHP mission and the eight research domains without claiming unproven impact.

**Reviewer notes / evidence:**

## 2. Authority, rights and participation

- [ ] People affected by the feature have been identified, including people who may be indirectly affected.
- [ ] Participation is accessible, safe and meaningful; decision rights are stated rather than implied.
- [ ] Individual consent is not assumed from household, community or gatekeeper permission.
- [ ] The feature does not prescribe one household structure, role, value system or definition of flourishing.
- [ ] People can refuse AI assistance without losing an essential service or entitlement.
- [ ] A named human or institution remains accountable for consequential decisions.
- [ ] Human review has real authority to change or reject the AI output.
- [ ] An understandable route exists to question, correct, appeal or report the result.

**Reviewer notes / evidence:**

## 3. Data protection and sovereignty

- [ ] Every data category has a defined purpose, source, owner/controller and access rule.
- [ ] Only the minimum necessary data is processed.
- [ ] Sensitive, identifiable, children's or inferred data has been identified and separately assessed.
- [ ] The system does not create a universal or hidden household profile.
- [ ] Data is not repurposed, linked, sold or shared beyond the agreed purpose.
- [ ] Provider retention, training use, subprocessors, processing region and deletion terms are known.
- [ ] Cross-border transfers and applicable legal requirements have been reviewed.
- [ ] Consent is understandable, voluntary, specific and recorded where required.
- [ ] Users can correct data and exercise applicable rights; withdrawal and deletion limits are explained.
- [ ] Logs, analytics, telemetry and support tools do not unnecessarily expose personal or sensitive information.
- [ ] Access controls, encryption, secrets handling, retention and secure deletion are documented.

**Reviewer notes / evidence:**

## 4. Safety, misuse and foreseeable harm

- [ ] Physical, psychological, social, economic, legal, reputational and digital harms have been assessed.
- [ ] Risks arising from unequal power within households or institutions have been considered.
- [ ] The system cannot silently turn an assistive output into an eligibility, risk or enforcement decision.
- [ ] Prompt injection, malicious content, data leakage and unauthorized actions have been considered where relevant.
- [ ] Failure modes include wrong, stale, incomplete, biased, fabricated and unavailable outputs.
- [ ] Misuse by household members, service providers, employers, officials or other powerful actors has been considered.
- [ ] Safeguarding and escalation pathways are appropriate to the disclosures the system may invite.
- [ ] Stop conditions and an incident response owner are defined.

**Reviewer notes / evidence:**

## 5. Accuracy, evidence and model behaviour

- [ ] The system's capability claims match the evaluated task and operating context.
- [ ] Material factual claims can be traced to reliable, dated sources.
- [ ] The system distinguishes sourced facts, inference, generated content, recommendations and decisions.
- [ ] Uncertainty, missing data and inability to answer are communicated clearly.
- [ ] The system does not fabricate citations, rules, service availability or completed actions.
- [ ] Evaluation data is appropriate, lawful and sufficiently representative of the intended context.
- [ ] Testing covers relevant local languages, dialects, literacy levels, assistive technologies and low-connectivity conditions.
- [ ] Error patterns and performance differences are examined across relevant groups where safe and justified.
- [ ] Human verification exists for high-consequence factual content.
- [ ] Model updates, retrieval changes and provider changes trigger reassessment.

**Reviewer notes / evidence:**

## 6. User experience and accessibility

- [ ] AI involvement is disclosed at the point where it matters.
- [ ] The purpose, limits and likely failure modes are explained in plain language.
- [ ] The interface allows users to review inputs and outputs before external sharing or action.
- [ ] Users can edit, reject, stop or exit the interaction.
- [ ] A practical non-AI fallback and human contact route are available.
- [ ] The design avoids coercion, dark patterns, false urgency and emotional manipulation.
- [ ] Shared-device privacy, notification previews and safe sign-out have been considered.
- [ ] Accessibility and low-bandwidth use have been tested with representative users.
- [ ] No person is pressured to disclose more information than the task requires.

**Reviewer notes / evidence:**

## 7. Operations, security and supplier controls

- [ ] A named owner is responsible for service quality, safety, costs and user complaints.
- [ ] Provider contracts and technical settings match RHP's privacy and security requirements.
- [ ] Authentication, authorization, encryption and secure secret management are implemented.
- [ ] Tool permissions follow least privilege; external actions require user confirmation where appropriate.
- [ ] Operational dependencies, rate limits, outages, cost and fallback behaviour are understood.
- [ ] Monitoring is proportionate and does not create a new surveillance system.
- [ ] A tested rollback, disablement and data-retirement plan exists.
- [ ] Staff and partner responsibilities, training and escalation routes are documented.

**Reviewer notes / evidence:**

## 8. Evaluation and public value

- [ ] The evaluation plan measures task quality and user comprehension.
- [ ] It measures whether people retain control and can challenge outputs.
- [ ] It examines who benefits, who is excluded and whose unpaid work or burden increases.
- [ ] It monitors complaints, harmful errors, false confidence and unintended consequences.
- [ ] It assesses contribution to a real service or institutional process, not just model performance.
- [ ] Evaluation limitations, funding, conflicts and negative findings will be reported honestly.
- [ ] Claims of impact will not exceed the design or evidence.

**Reviewer notes / evidence:**

## 9. Required approvals and release gate

- [ ] Applicable legal and regulatory review has been completed.
- [ ] Required independent research ethics review and permits are in place before human-participant activity.
- [ ] Data protection, privacy and security review is complete.
- [ ] Affected-community review or co-design obligations are complete.
- [ ] Elevated-risk review has been completed by appropriately qualified, independent reviewers.
- [ ] Open risks, mitigations, accountable owners and deadlines are recorded.
- [ ] Release documentation, user-facing explanations and incident contacts are ready.
- [ ] The release can be paused or rolled back safely.

**Approval record:**

| Role | Name / organization | Decision and conditions | Date |
|---|---|---|---|
| Product / research owner | | | |
| Privacy / data governance reviewer | | | |
| Security reviewer | | | |
| Community / affected-person representatives | | | |
| Independent ethics / specialist reviewer, where required | | | |
| Accountable release authority | | | |

## 10. Decision rules

Use the most protective classification supported by the evidence.

| Decision | When to use it |
|---|---|
| **Proceed** | The use is permitted, low risk in context, and every mandatory control is evidenced. |
| **Proceed with conditions** | Remaining issues are bounded, non-critical and assigned to named owners with deadlines before the relevant release or activity. |
| **Redesign** | The benefit may be achievable, but the current design creates avoidable risk, weak user control or an unjustified data burden. |
| **Do not proceed** | The use is prohibited, lacks legitimate authority, creates unmanageable harm, or requires safeguards that cannot realistically be delivered. |
| **Undetermined / hold** | Material facts, approvals or evidence are missing. No pilot or production release while the issue remains unresolved. |

### Automatic no-go conditions

Do not approve release or real-world use when any of the following applies:

- The system performs a prohibited use under the AI Design Charter.
- A binding or high-impact decision is delegated to AI without legitimate authority and due process.
- The purpose, accountable organization, data flows or provider practices are unknown.
- Required ethics, legal, data-protection, site or institutional approvals are absent.
- People cannot refuse, correct or challenge a materially consequential output.
- Serious risks to safety, privacy, rights or non-discrimination remain unmitigated.
- The team cannot suspend the system or respond to a serious incident.

## 11. Post-release review

- [ ] Review user feedback, complaints and harmful errors at the agreed cadence.
- [ ] Reassess after a change in model, provider, prompt, tools, data source, population, purpose or legal context.
- [ ] Recheck source freshness, language quality, accessibility and performance differences.
- [ ] Verify that mitigations and human escalation routes still work.
- [ ] Record whether the feature should continue, be narrowed, be redesigned or be retired.

**Next review date / trigger:**  

**Final reviewer summary:**  

---
*Checklist version 0.1 · 21 December 2026 · Adapt to the actual use case; do not treat unchecked boxes as administrative formalities.*
