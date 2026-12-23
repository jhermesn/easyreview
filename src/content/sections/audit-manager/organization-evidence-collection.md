---
title: Collecting audit evidence across an organization
level: professional
order: 20
facts:
  - id: org-evidence-availability
    text: AWS Audit Manager is closed to new customers, and from April 30, 2026 it cannot be set up in new accounts.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html
  - id: org-evidence-existing
    text: Existing customers who set up Audit Manager in an organization management account can add that organization's accounts to assessments, but cannot extend to new Regions or new organizations.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html
  - id: org-evidence-delegated
    text: A member account designated as delegated administrator consolidates evidence from assessments that run over multiple organization accounts.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/create-assessments.html
  - id: org-evidence-delegates
    text: Audit owners can delegate control sets to subject experts, who review evidence and add comments.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/delegate-for-audit-owners.html
  - id: org-evidence-integrity
    text: The ValidateAssessmentReportIntegrity API validates the integrity of an assessment report.
    source: https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_ValidateAssessmentReportIntegrity.html
  - id: org-evidence-packs
    text: AWS points customers to AWS Config conformance packs, which are not a direct replacement because they cover only technical controls that Config rules can evaluate.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html
  - id: org-evidence-sources
    text: Unlike Audit Manager, AWS Config records only configuration items as evidence and does not collect CloudTrail logs, Security Hub control results or API call results.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html
  - id: org-evidence-hub
    text: Security Hub CSPM standards and controls do not guarantee compliance with any regulatory framework or audit.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/standards-reference.html
  - id: org-evidence-artifact-org
    text: Accepting an agreement in AWS Artifact for an organization covers all existing and subsequent member accounts.
    source: https://docs.aws.amazon.com/artifact/latest/ug/managing-agreements.html
  - id: org-evidence-artifact-notify
    text: "In commercial AWS Regions, AWS Artifact can send email notifications about updates to agreements and reports through AWS User Notifications."
    source: https://docs.aws.amazon.com/artifact/latest/ug/managing-notifications.html
cards:
  - id: audit-manager-007
    q: A company with an AWS organization that never used Audit Manager wants to set it up. What should it expect?
    a: "It cannot: Audit Manager is closed to new customers, and since April 30, 2026 new accounts cannot set it up.\nLook at Config conformance packs, Security Hub standards or partner tools."
    trap: true
    facts: [org-evidence-availability, org-evidence-packs, org-evidence-hub]
  - id: audit-manager-008
    q: An existing AWS Audit Manager customer set it up in the organization management account. Can it now turn it on in an additional Region?
    a: "No. It can still add that organization's accounts to assessments, but not extend to new Regions."
    trap: true
    facts: [org-evidence-existing]
  - id: audit-manager-009
    q: Where is evidence consolidated when an AWS Audit Manager assessment covers several organization accounts?
    a: "In the **delegated administrator** account."
    facts: [org-evidence-delegated]
  - id: audit-manager-010
    q: An AWS Audit Manager audit owner needs a network specialist to check one group of controls in an assessment. What do they do?
    a: "**Delegate the control set** to the specialist, who reviews the evidence and comments."
    facts: [org-evidence-delegates]
  - id: audit-manager-011
    q: An auditor doubts that an AWS Audit Manager assessment report is unaltered. How can it be checked?
    a: "Use the `ValidateAssessmentReportIntegrity` API."
    facts: [org-evidence-integrity]
  - id: audit-manager-012
    q: A team replaces AWS Audit Manager with Config conformance packs. Which evidence stops being collected for them?
    a: "CloudTrail activity, Security Hub control results and service API call results.\nConfig records configuration items, mapped to rule compliance."
    facts: [org-evidence-sources]
  - id: audit-manager-013
    q: All AWS Config conformance pack rules for PCI DSS show compliant. Has the company passed a PCI DSS audit?
    a: "No. The pack holds only technical controls that Config rules can evaluate, not the full set of audit controls."
    trap: true
    facts: [org-evidence-packs]
  - id: audit-manager-014
    q: An auditor of an AWS organization wants to be told when new AWS compliance reports are published. What can be set up?
    a: "**AWS Artifact email notifications**, delivered through AWS User Notifications."
    facts: [org-evidence-artifact-notify]
---

Auditing many accounts means gathering proof centrally and knowing what each tool can and cannot prove. AWS Audit Manager does this for existing customers. New customers need other services.

### How it works

1. Existing customers use a delegated administrator and scope assessments to member accounts.
2. Audit owners delegate control sets to experts, who review evidence and comment.
3. Evidence goes into an assessment report, whose integrity can be validated.
4. Without Audit Manager, deploy Config conformance packs across the organization and use Security Hub standards for checks.
5. Use AWS Artifact for AWS's own reports and agreements.

| Option | Evidence it gives | Limit |
| --- | --- | --- |
| Audit Manager | Config, Security Hub, CloudTrail, API calls, manual | Closed to new customers |
| Config conformance packs | Configuration items and rule results | Technical controls only |
| Security Hub standards | Automated control results | No guarantee of compliance |
| AWS Artifact | AWS reports and agreements | Covers AWS's side, not your configuration |

### Exam cues

- If the question says an existing Audit Manager customer audits many accounts, think delegated administrator, because that member account consolidates evidence from many accounts.
- If the question says a new customer needs continuous compliance checks across accounts, think Config conformance packs, because Audit Manager is closed to new customers.
- If the question says a BAA for every account, think an organization agreement in AWS Artifact, because it covers all existing and later member accounts.

### Remember

- No new Audit Manager customers, and no setup in new accounts from April 30, 2026.
- Conformance packs are not equivalent to Audit Manager frameworks.

> **Trap:** A tool that collects evidence does not prove compliance. An auditor still judges it.
