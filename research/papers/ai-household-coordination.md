# AI for Household Coordination
## Designing assistive intelligence that strengthens agency rather than replacing it

**Series:** Regenerative Household Research Papers  
**Paper:** 05 of 08  
**Status:** Working draft v0.1 · 21 December 2026 · Not peer reviewed  
**Prepared by:** Regenerative Home Platform Research Programme

### Abstract

Artificial intelligence may help people navigate fragmented services, understand options, organize tasks and coordinate support. Yet household contexts contain intimate information, unequal power relations and decisions with potentially serious consequences. An AI system that profiles families, infers vulnerability or allocates benefits without meaningful oversight can intensify surveillance and exclusion. This paper proposes a rights-centred design agenda for household coordination tools. It distinguishes administrative assistance from consequential decision-making, outlines a minimal-data architecture, and identifies governance requirements for consent, contestability, human review and community accountability. The goal is not an automated household manager. It is useful, bounded assistance that returns time, improves access to information and leaves decisions with the people affected.

**Keywords:** artificial intelligence; household coordination; human agency; data sovereignty; digital public infrastructure; responsible AI.

## 1. The coordination challenge

Households routinely navigate multiple institutions: schools, health services, utilities, employers, financial services, social protection systems and community organizations. Information is fragmented across channels, eligibility requirements can be difficult to understand, and service users may have limited time or connectivity.

AI tools could assist with low-risk tasks such as translating public information, explaining application steps, organizing reminders, preparing questions for a service provider or helping a user compare options. These uses should be evaluated against simpler alternatives and designed for local languages, accessibility and intermittent connectivity.

The 2025 Human Development Report argues that the development significance of AI depends on people's choices and opportunities, rather than technology being considered in isolation [1]. This provides an appropriate starting point for household applications.

## 2. A distinction between assistance and authority

A household coordination system should clearly distinguish:

- **Information support:** retrieving, summarizing and explaining public or user-provided information.
- **Workflow support:** helping people organize tasks, documents, appointments and follow-ups.
- **Option exploration:** presenting possible pathways with assumptions and trade-offs.
- **Consequential decisions:** determining eligibility, assigning risk, ranking households, controlling resources or making decisions about rights and services.

The first three categories may be suitable for carefully bounded tools. The fourth requires legal authority, due process, accountable human decision-makers and safeguards beyond a general-purpose assistant. In many settings, the platform should not perform such decisions at all.

## 3. Proposed design principles

**Purpose limitation:** Every feature should have a defined, legitimate purpose. Data collected for one task should not silently become a general household profile.

**Data minimization:** Prefer user-controlled information, local processing where feasible and short retention periods. Do not collect intimate details simply because a model can analyze them.

**Meaningful consent:** Explain what is collected, how it is used, who can access it and how a person can withdraw. Consent should not be bundled with access to an essential service.

**Contestability:** Users should be able to inspect important information, correct errors, understand recommendations and reach a human contact.

**Accessibility and inclusion:** Design for low bandwidth, shared devices, disability access, language diversity and unequal digital literacy.

**Human responsibility:** Name the institution or person accountable for each consequential workflow. “The AI recommended it” is not an acceptable allocation of responsibility.

These principles align with UNESCO's Recommendation on the Ethics of Artificial Intelligence, which addresses human rights, privacy, inclusion, proportionality and environmental and social impacts [2].

## 4. A minimal reference architecture

A responsible system can be organized into six layers:

1. **User-controlled workspace:** a private place for notes, tasks and documents, with clear sharing controls.
2. **Consent and permissions:** purpose-specific access, revocation and audit records.
3. **Verified information layer:** curated service information, source dates, eligibility rules and provenance.
4. **Assistive intelligence:** retrieval, translation, explanation and planning with uncertainty made visible.
5. **Human coordination:** referrals and communication with authorized organizations, subject to user approval.
6. **Outcome and accountability layer:** records of agreed actions, user-reported outcomes, corrections and complaints.

The architecture should not require a universal identifier or centralized database of all household members. Interoperability should be purpose-bound and should not remove the ability to participate without continuous digital monitoring.

## 5. Research propositions

**Proposition 1:** AI assistance may reduce administrative friction when information is reliable, understandable and relevant to the user's context.

**Proposition 2:** The value of an AI feature depends on the user's ability to verify, reject and act on its output; perceived convenience alone is not evidence of improved agency.

**Proposition 3:** Data aggregation can create new privacy and discrimination risks even when each original data item appears low-risk.

**Proposition 4:** Benefits and harms may differ by language, gender, age, disability, connectivity and institutional power. Evaluation must disaggregate where safe and appropriate.

## 6. Evaluation agenda

Pilot evaluations should measure task completion, time saved, comprehension, error rates, user trust, accessibility, successful referrals and the ability to correct or contest outputs. They should also monitor false confidence, exclusion, disclosure harms, automation bias and increased unpaid administrative work.

A feature should be discontinued or redesigned if it creates material harm, cannot explain its sources or leaves users without an effective remedy. Model performance should be tested in the languages and service contexts where the tool will actually operate.

## 7. Limits and safeguards

AI cannot resolve shortages of water, healthcare, income, infrastructure or accountable institutions by itself. It can make a functioning process easier to navigate; it cannot substitute for the service or right that is missing. No prototype described in this paper has been shown to improve household outcomes. The proposed architecture and evaluation agenda require testing.

## Conclusion

The appropriate ambition is not to automate family life. It is to build assistive tools that help people understand systems, coordinate voluntarily and exercise greater agency—while preserving privacy, human judgment and public accountability.

## References

1. UNDP (2025). *Human Development Report 2025: A Matter of Choice — People and Possibilities in the Age of AI*. [UNDP report](https://hdr.undp.org/content/human-development-report-2025)
2. UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*. [UNESCO](https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence)
3. African Union Commission. *Agenda 2063: The Africa We Want*. [African Union](https://au.int/en/agenda2063/overview)
