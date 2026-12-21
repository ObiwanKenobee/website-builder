# Security Policy

## Regenerative Home Platform (RHP)

The Regenerative Home Platform is committed to building secure, trustworthy, transparent and accountable research and technology infrastructure for human flourishing.

Security is a foundational responsibility across our software, research activities, digital infrastructure, community spaces and institutional collaborations.

We welcome responsible security research and encourage individuals to report vulnerabilities so that they can be investigated and addressed before causing harm.

This policy explains our supported software versions, reporting procedures, response expectations and responsible disclosure principles.

---

## 1. Our Security Commitments

Our security practices are guided by the following principles:

- **Confidentiality:** Protect information from unauthorized access and disclosure.
- **Integrity:** Preserve the accuracy, authenticity and reliability of systems and information.
- **Availability:** Maintain the reliability and accessibility of essential platform services.
- **Privacy:** Minimize the collection and exposure of personal and sensitive information.
- **Data Sovereignty:** Respect individual and community rights over their information.
- **Accountability:** Establish clear responsibility for security decisions and incident response.
- **Transparency:** Communicate material security issues responsibly.
- **Human Safety:** Prioritize the wellbeing and rights of households, communities, researchers and platform participants.

Security must be considered throughout the design, development, deployment and maintenance lifecycle.

---

## 2. Supported Versions

The repository does not currently define a formal semantic-versioning release support schedule.

Until a formal release policy is established, security maintenance follows this approach:

| Version or Branch | Support Status | Security Updates |
|---|---|---|
| `main` | ✅ Supported | Security fixes and maintenance |
| Latest published stable release | ✅ Supported | Security fixes where applicable |
| Previous stable releases | ⚠️ Best effort | Case-by-case assessment |
| Development branches | ⚠️ Best effort | Fixes prioritized for integration into `main` |
| Archived branches and unsupported forks | ❌ Not supported | No guaranteed security updates |

### Support Policy

- Security fixes are primarily developed against the maintained `main` branch.
- When stable releases are introduced, the support matrix will identify their maintenance status.
- Critical vulnerabilities may require changes to application architecture, dependencies or deployment configuration.
- Contributors are encouraged to use the latest maintained version.
- Fork maintainers are responsible for reviewing and applying relevant security fixes to their own deployments.

Specific release versions will be added to this table as the project establishes its release and maintenance process.

---

## 3. Reporting a Vulnerability

**Please report security vulnerabilities privately.**

Do not disclose suspected vulnerabilities through public GitHub Issues, Discussions, Pull Requests, social media or other public channels before coordinating with the maintainers.

### Preferred Reporting Channel: GitHub Private Vulnerability Reporting

Repository:

https://github.com/ObiwanKenobee/website-builder

Use GitHub's **Report a vulnerability** feature under the repository's Security and quality section.

This allows security researchers to submit findings privately to repository maintainers.

The feature must be enabled in repository settings for private reports to be submitted.

### Alternative Reporting Channel: Email

If GitHub's private reporting feature is unavailable, contact:

**Email:** eugeneochako@gmail.com

**Subject:** Security Vulnerability Report — Regenerative Home Platform

Please do not include passwords, access tokens, private household records or unnecessary personal information in your report.

### Information to Include

To help us investigate, please provide:

1. **Summary:** A concise description of the vulnerability.
2. **Affected component:** The relevant application, module, dependency, workflow or infrastructure.
3. **Affected version:** The branch, release or commit where the vulnerability was identified.
4. **Vulnerability type:** For example, unauthorized access, injection, authentication bypass or information disclosure.
5. **Reproduction steps:** A clear description of how the issue can be reproduced safely.
6. **Proof of concept:** A minimal demonstration, where appropriate.
7. **Potential impact:** What an attacker could achieve if the vulnerability were exploited.
8. **Suggested mitigation:** Any proposed fix or protective measure, if known.

Reports do not need to contain every item to be considered.

We welcome good-faith reports from security researchers with different levels of technical experience.

---

## 4. Response Expectations

We aim to handle security reports promptly, confidentially and transparently.

Our intended response process is:

| Stage | Target |
|---|---|
| Initial acknowledgment | Within 5 business days |
| Initial assessment | Within 10 business days |
| Investigation | Based on severity and complexity |
| Remediation planning | After confirming the issue |
| Progress updates | At least every 10 business days while active |
| Coordinated disclosure | Following remediation and appropriate coordination |

These are response targets rather than guaranteed resolution deadlines.

### What Happens After Submission?

**1. Acknowledgment**

We acknowledge receipt of the report and establish a private communication channel where necessary.

**2. Triage**

We assess the vulnerability, affected components, reproducibility, severity and potential impact.

**3. Investigation**

We investigate the issue and may request additional information or clarification.

**4. Decision**

A report may be:

- Accepted as a valid security vulnerability.
- Accepted for further investigation.
- Classified as a non-security bug or feature issue.
- Declined if the reported behavior is intended, unsupported or cannot be substantiated.

Where a report is declined, we aim to explain the reasoning and provide supporting information.

**5. Remediation**

For accepted vulnerabilities, we identify and implement appropriate mitigations or fixes.

**6. Verification**

We verify the proposed remediation and consider whether additional changes or mitigations are necessary.

**7. Disclosure**

We coordinate with the reporter on responsible public disclosure, including relevant security advisories and release information.

---

## 5. Vulnerability Severity

We assess vulnerabilities according to their likelihood, exploitability and potential impact.

The following categories provide an initial prioritization framework.

| Severity | Description | Examples |
|---|---|---|
| Critical | Severe compromise of systems, sensitive information or administrative control | Remote compromise or large-scale unauthorized access |
| High | Significant compromise of confidentiality, integrity or system security | Authentication bypass or unauthorized access to restricted information |
| Medium | Limited but meaningful security weaknesses | Restricted information exposure or privilege escalation under specific conditions |
| Low | Limited security impact or difficult-to-exploit weaknesses | Minor information disclosure or insecure configuration |
| Informational | Security improvement opportunities without a demonstrated vulnerability | Hardening recommendations and defense-in-depth improvements |

Severity assessments may be adjusted as additional evidence becomes available.

Where practical, CVSS scoring may be used alongside contextual analysis.

---

## 6. Security Areas Within Scope

We welcome responsible reports involving the following areas.

### Application Security

- Authentication and authorization.
- Session management.
- Input validation and output encoding.
- Cross-site scripting (XSS).
- Cross-site request forgery (CSRF).
- SQL injection and other injection vulnerabilities.
- Insecure direct object references.
- Access-control weaknesses.
- Sensitive information exposure.

### Infrastructure and Deployment Security

- Environment and configuration management.
- Server and deployment security.
- Insecure service integrations.
- Exposed credentials and secrets.
- Dependency vulnerabilities.
- Build and deployment pipeline weaknesses.
- Insecure GitHub Actions workflows.
- Software supply-chain risks.

### Research and Data Security

- Unauthorized access to research information.
- Improper handling of participant information.
- Insecure data-storage or transmission designs.
- Weak access controls.
- Inadequate data isolation.
- Unintended disclosure of sensitive information.
- Insecure backup or deletion mechanisms.

### AI and Decision-Support Security

- Prompt injection and unsafe input handling.
- Unauthorized access to connected data sources.
- Leakage of confidential information through AI features.
- Insecure model or tool integrations.
- Privilege escalation through AI-enabled workflows.
- Weak human authorization controls.
- Manipulation of evidence, provenance or decision records.
- Security weaknesses in automated recommendations and actions.

Reports involving AI systems should distinguish security vulnerabilities from general questions about model quality, bias or accuracy.

### Community and Collaboration Security

- Unauthorized access to community spaces.
- Compromised contributor accounts.
- Malicious repository contributions.
- Supply-chain compromise through dependencies.
- Exposure of private collaboration information.

---

## 7. Out-of-Scope Activities

The following activities are not authorized under this policy:

- Unauthorized access to production systems or accounts.
- Accessing, copying or modifying private household or participant information.
- Destructive testing against live infrastructure.
- Denial-of-service or resource-exhaustion attacks.
- Social engineering or phishing against contributors.
- Testing vulnerabilities against unrelated third-party systems.
- Persistent access beyond what is necessary to demonstrate a vulnerability.
- Public disclosure of unremediated vulnerabilities without coordination.
- Any activity that places individuals, households or communities at risk.

A vulnerability report is not permission to conduct unrestricted security testing.

Please stop testing once a vulnerability is sufficiently demonstrated and report it privately.

---

## 8. Responsible Disclosure

We support coordinated vulnerability disclosure.

We ask security researchers to:

- Give maintainers a reasonable opportunity to investigate and remediate vulnerabilities.
- Keep vulnerability details confidential during active investigation.
- Avoid accessing information beyond what is necessary to demonstrate the issue.
- Avoid exposing personal or community information.
- Coordinate public announcements and technical disclosures.
- Provide reasonable assistance in reproducing and validating the reported issue.

We aim to recognize security researchers who help improve the Platform.

With the researcher's permission, appropriate acknowledgment may be included in a published security advisory.

We do not require researchers to waive their legal rights or intellectual contributions as a condition of reporting vulnerabilities.

---

## 9. Security Advisories and Notifications

When a confirmed vulnerability requires public communication, the maintainers may publish a GitHub Security Advisory.

Repository:

https://github.com/ObiwanKenobee/website-builder/security/advisories

A security advisory may include:

- Vulnerability description.
- Affected components and versions.
- Severity assessment.
- Security impact.
- Mitigation instructions.
- Fixed versions or commits, where available.
- Acknowledgment of the reporting researcher, with permission.

Where appropriate, contributors and users will be notified of material security updates.

We will avoid publishing unnecessary information that could facilitate exploitation before users have reasonable access to mitigations.

---

## 10. Security Responsibilities for Contributors

All contributors are expected to follow secure development practices.

### General Requirements

- Never commit passwords, API keys, access tokens or private credentials.
- Use environment variables and appropriate secret-management mechanisms.
- Validate and sanitize untrusted inputs.
- Implement appropriate authentication and authorization controls.
- Apply least-privilege principles.
- Keep dependencies updated.
- Review third-party code and packages before introducing them.
- Avoid exposing personal or sensitive information in logs.
- Include appropriate tests for security-sensitive functionality.
- Document significant security-related architectural decisions.

### Data Protection

Contributors must not introduce collection, transmission or persistent storage of household or participant information without an appropriately reviewed security and governance design.

Security controls should account for:

- Consent and authorization.
- Data minimization.
- Access controls.
- Encryption where appropriate.
- Retention and deletion.
- Auditability.
- Incident response.
- Individual and collective data rights.

### Responsible AI Development

AI-enabled functionality must follow the Platform's Responsible AI Design Charter and relevant security review requirements.

AI systems must not bypass established human authorization, expose restricted information or independently execute sensitive actions without appropriate controls.

Relevant documentation:

- `ai-design/design-charter.md`
- `ai-design/review-checklist.md`
- `docs/ethics-and-data-governance.md`
- `governance/data-sovereignty.md`

---

## 11. Security Incident Response

If a security incident is confirmed, the maintainers will assess and coordinate an appropriate response.

Depending on the circumstances, this may include:

1. Identifying affected systems and information.
2. Containing the incident.
3. Revoking compromised credentials and access.
4. Applying protective measures or fixes.
5. Assessing potential exposure and impact.
6. Preserving relevant evidence.
7. Notifying affected parties where appropriate and legally required.
8. Reviewing the incident and implementing preventive improvements.

Incidents involving household information, research participants or community-governed data require particular attention to individual rights, safeguarding, applicable laws and legitimate community governance.

Security incidents should not be concealed to protect institutional reputation.

---

## 12. Policy Maintenance

This policy will be reviewed periodically and updated as the Platform's technical architecture, research activities, deployment infrastructure and governance arrangements evolve.

The policy may be expanded to address:

- Formal release and maintenance schedules.
- Security testing and audit procedures.
- Dependency and software supply-chain management.
- Security roles and escalation procedures.
- Incident management and recovery.
- AI security and evaluation requirements.
- Research data protection controls.

Changes to this policy will be documented through the repository's version history.

---

## 13. Contact

For security vulnerabilities and responsible disclosure:

**Repository:**  
https://github.com/ObiwanKenobee/website-builder

**Preferred channel:**  
GitHub Private Vulnerability Reporting, where enabled.

**Alternative email:**  
eugeneochako@gmail.com

**Subject:** Security Vulnerability Report — Regenerative Home Platform

For general questions, feature requests and non-sensitive technical issues, please use GitHub Discussions or Issues rather than the private security reporting channel.

---

## Our Commitment

We believe that security is not merely a technical requirement. It is a responsibility to the people, communities and institutions whose knowledge, participation and trust make this work possible.

The infrastructure we build must protect the dignity of those it serves.

**Secure systems. Trusted knowledge. Sovereign communities. Human flourishing.**

*The Regenerative Home Platform — Reimagining the Household as the Foundation of Human Flourishing.*
