---
title: Investigation sources and history
level: professional
order: 20
facts:
  - id: core-sources
    text: Detective core sources include CloudTrail logs, VPC Flow Logs and GuardDuty findings for accounts enrolled in GuardDuty.
    source: https://docs.aws.amazon.com/detective/latest/userguide/detective-source-data-about.html#source-data-types
  - id: eks-source
    text: EKS audit logs are a source package that must be enabled for the behavior graph.
    source: https://docs.aws.amazon.com/detective/latest/userguide/usage-tracking-admin.html#usage-cost-by-source
  - id: investigations
    text: Detective Investigation analyzes IAM users and roles for indicators of compromise.
    source: https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html#detective-features
  - id: history
    text: Detective provides access to up to one year of historical event data.
    source: https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html#what-is-detective
  - id: organization-auto-enrollment
    text: "The Amazon Detective administrator can automatically enroll newly added organization accounts in the behavior graph; automatic enrollment is off by default and does not enroll existing accounts."
    source: https://docs.aws.amazon.com/detective/latest/userguide/accounts-orgs-members.html
  - id: organization-administrator
    text: "The AWS Organizations management account designates a delegated Amazon Detective administrator to manage organization accounts in the behavior graph."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-detective.html#integrate-enable-da-detective
cards:
  - id: detective-005
    q: Are Amazon EKS audit logs always included in the Amazon Detective core source package?
    a: No. EKS audit logs are a separate source package that must be enabled.
    facts: [core-sources, eks-source]
    trap: true
  - id: detective-006
    q: What does Amazon Detective Investigation analyze for indicators of compromise?
    a: IAM users and roles.
    facts: [investigations]
  - id: detective-011
    q: "An Amazon Detective administrator enables automatic enrollment of organization accounts. Which accounts does that setting add?"
    a: "New accounts added to the organization after it is enabled. It is off by default and does not add existing accounts."
    facts: [organization-auto-enrollment]
  - id: detective-012
    q: "A company wants a member account to manage Amazon Detective investigation coverage across its organization. Who designates that administrator?"
    a: "The AWS Organizations management account designates the delegated Detective administrator."
    facts: [organization-administrator]
---
Amazon Detective source packages extend its investigation data. Detective Investigation analyzes IAM users and roles for indicators of compromise, or signs of malicious activity.

### How it works

1. The core sources include CloudTrail logs, VPC Flow Logs and GuardDuty findings for accounts enrolled in GuardDuty.
2. EKS audit logs require a separate source package enabled for the behavior graph.
3. Detective Investigation analyzes IAM users and roles for indicators of compromise.

### Exam cues

- If the question says investigate an IAM user or role for indicators of compromise, think Detective Investigation, because it analyzes those identities.
- If the question says include EKS audit logs in a behavior graph, think of enabling their source package, because they are separate from the core sources.

### Remember

- The Organizations management account designates the delegated Detective administrator.
- Automatic enrollment is off by default. Enabling it adds future organization accounts, not existing ones.

- GuardDuty findings are a core source for accounts enrolled in GuardDuty. EKS audit logs require a separate source package.

> **Trap:** EKS audit logs are not part of the core source package. Enable their separate package for the behavior graph.
