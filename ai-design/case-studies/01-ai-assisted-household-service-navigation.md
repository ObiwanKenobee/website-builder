# AI-Assisted Household Service Navigation

**Case ID:** RHP-AI-CS-001  
**Status:** Illustrative design exercise · Not a deployed system or field pilot  
**Version and date:** 0.1 · 21 December 2026  
**Related research:** [AI for Household Coordination](../../research/papers/ai-household-coordination.md)  
**Charter connection:** [Responsible AI Design Charter](../design-charter.md)

> This is a hypothetical design exercise. It does not describe an existing RHP product, participant study, partnership, government integration or demonstrated outcome.

## 1. The coordination problem

A person may need to navigate several public or community services while dealing with different forms, languages, opening requirements and information channels. The difficulty may be compounded by limited connectivity, long travel distances, inaccessible documents or uncertainty about which institution is responsible.

The design question is whether an AI assistant can make reliable public information easier to understand without becoming an eligibility assessor, collecting an unnecessary household profile or pretending to act on behalf of an institution.

## 2. Proposed bounded use

A user voluntarily asks for help understanding a public service. The assistant:

1. Searches an approved set of public and authoritative information sources.
2. Shows the source, responsible institution, publication/update date where available and the date checked.
3. Explains the stated process in plain language and, where tested, an appropriate local language.
4. Lists questions the user may wish to ask the institution.
5. Helps prepare a user-reviewed checklist or draft message.
6. Asks permission before any information is shared or any external action is initiated.

The user decides whether to act, contact the service provider or stop. The assistant does not submit an application, make a referral, promise availability or declare that the user qualifies unless a separate authorized process actually confirms the action or decision.

## 3. Data-minimizing design

The first version should work from public service information and the user's current question. It should not require a name, national identity number, exact home address, household roster, income, health status or family details merely to explain a published process.

Where a task genuinely requires personal information, the system should first explain why, identify the recipient and purpose, provide a non-digital alternative where feasible and obtain the applicable permission. Sensitive information should not be passed to a model provider until the data-governance and security review explicitly authorizes that processing.

A short-lived, user-controlled session is preferable to a persistent household profile. Conversation history, analytics and logging must be separately assessed rather than assumed necessary.

## 4. Human authority and user control

The assistant may explain what a public source says. It cannot:

- determine legal eligibility or entitlement;
- rank applicants or recommend that a person be denied a service;
- make a binding interpretation of disputed law or policy;
- claim to speak for a public institution;
- send or submit information without the user's review and explicit instruction; or
- represent an unverified listing as a confirmed appointment, referral or service slot.

The interface should make clear that the user is interacting with AI, distinguish source text from the assistant's explanation and provide contact details for the responsible institution when reliable information is available.

## 5. Principal risks and mitigations

| Risk | Design response |
|---|---|
| Outdated or contradictory service information | Display source and date; flag conflicts; link to the official source; avoid definitive claims when uncertain. |
| Hallucinated eligibility or requirements | Ground factual responses in approved sources; quote or link to the relevant rule; route ambiguity to the institution. |
| Incorrect translation | Test with qualified language reviewers and intended users; preserve official terms; show the source text for important requirements. |
| Over-collection of personal data | Start without identity or household profiling; ask only for the minimum necessary context. |
| Digital exclusion | Offer printable or shareable guidance and a clear route to a human or offline channel. |
| False expectation that AI can deliver a service | State the assistant's role and never imply that an application, booking or referral is complete without confirmation. |
| Institutional burden shifted to households | Evaluate actual time and effort; do not call a task successful merely because the assistant generated a checklist. |

## 6. Evaluation before any pilot

A future evaluation would need to test:

- factual accuracy against current official sources;
- correct handling of conflicting, missing or outdated information;
- comprehension of steps, documents and limitations;
- translation quality in the exact languages selected for release;
- user ability to correct, reject and verify the response;
- task completion and time burden compared with a reasonable non-AI baseline;
- accessibility across devices, literacy and connectivity conditions;
- privacy, security and the frequency of unnecessary data requests; and
- whether users mistakenly believe the assistant is an official decision-maker.

Evaluation should include people who face access barriers and should not pressure anyone to disclose their service needs. A small usability exercise would not establish improved access or household flourishing.

## 7. Preliminary design decision

**Design status:** Illustrative only — not approved for deployment.

**Potentially suitable for further design:** a source-grounded, user-directed information and document-preparation assistant, provided it passes the RHP review checklist and all relevant approvals.

**Not included:** automated eligibility, prioritization, household profiling, autonomous submission or allocation of public resources.

**Unresolved questions:** authoritative source maintenance, language coverage, user support, accessibility, provider data handling, ongoing operating costs and an accountable institutional contact for escalations.

## 8. Lesson for RHP

The valuable design outcome is not an AI that decides what a household should receive. It is a person who can better understand the process, verify information, ask informed questions and choose the next step—with their information and decisions remaining under appropriate human control.
