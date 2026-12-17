---
title: Application security and Agent Spaces
level: foundational
order: 10
facts:
  - id: purpose
    text: AWS Security Agent, now part of AWS Continuum, checks application designs and code and tests running applications for vulnerabilities.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/security-guidance.html#security-guidance
  - id: agent-space
    text: A Security Agent Space represents an application or project with its own assessment configuration.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/how-it-works.html#_console_configuration
  - id: interfaces
    text: Administrators configure AWS Security Agent in the console; users run assessments in its web application; developers receive findings in connected repositories.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/how-it-works.html#_overview
  - id: design
    text: Design reviews compare architecture documents with the organization's security requirements.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/security-guidance.html#_design_security_review
  - id: code
    text: With the GitHub App installed and review comments enabled, AWS Security Agent reviews pull requests in connected repositories automatically.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/how-it-works.html#_github_integration
  - id: threat-model
    text: Threat models use design documents, source code or both to describe a system and identify possible threats.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/quickstart-threat-model.html
  - id: threat-output
    text: Threat model results describe architecture, trust boundaries and data flows; threats include severity, recommendations and STRIDE categories covering spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/review-threat-model-findings.html#review-threat-model-findings
cards:
  - id: security-agent-001
    q: A team wants AWS Security Agent to check architecture documents before writing code. Which capability fits?
    a: A design review against organizational security requirements.
    facts: [design]
  - id: security-agent-002
    q: Developers want AWS Security Agent findings posted automatically on GitHub pull requests. What must an administrator enable?
    a: Install the GitHub App, connect the repository and enable code review comments for its Agent Space.
    facts: [code]
  - id: security-agent-003
    q: A team needs AWS Security Agent to describe trust boundaries and classify potential attacks by STRIDE. Which capability fits?
    a: Threat modeling, using design documents, source code or both.
    facts: [threat-model, threat-output]
---
AWS Security Agent, now part of AWS Continuum, helps teams find weaknesses in application designs, code and running applications.

### How it works

1. An administrator creates an Agent Space for the application and configures its assessment capabilities.
2. Select the assessment for the input and question being investigated.
3. Review the findings in the web application or connected repository.

| Need | Capability |
| --- | --- |
| Check design documents against requirements | Design review |
| Inspect pull request changes | Automated code review |
| Describe trust boundaries and possible attacks | Threat model |
| Exercise a running application | Penetration test |

### Exam cues

- If the question says review architecture before implementation, think design review, because the input is a design document.
- If the question says identify threats from architecture and source code, think threat modeling, because it produces a system overview and classified threats.

### Remember

- Agent Spaces organize application assessments.
- Threat model findings include severity and recommendations.

> **Trap:** A design review evaluates documents. Testing a running target requires penetration testing.
