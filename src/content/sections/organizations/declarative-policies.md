---
title: Declarative policies
level: associate
order: 95
facts:
  - id: purpose
    text: Declarative policies let you centrally declare and enforce the desired configuration of an AWS service across an organization, and the configuration is kept even when the service adds new features or APIs.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_declarative_policies.html
  - id: examples
    text: Examples of declarative policy use are blocking public internet access to Amazon VPC resources and enforcing encryption in transit for VPC traffic across an organization.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_declarative_policies.html
  - id: transparency
    text: An account status report shows the current state of the attributes that declarative policies support, and administrators can set custom error messages for blocked actions.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_declarative_policies.html
  - id: new-accounts
    text: The declared baseline also applies to accounts added to the organization later and to new principals and resources.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_declarative_policies.html
cards:
  - id: organizations-040
    q: A company wants VPC Block Public Access enforced in every account, including future accounts, even when new APIs appear. Which Organizations policy type fits?
    a: A declarative policy. It enforces the service configuration and keeps it when new features or APIs are added.
    facts: [purpose, new-accounts]
  - id: organizations-041
    q: Why might a declarative policy suit a configuration baseline better than an SCP that denies specific API actions?
    a: The baseline holds for new APIs and features too. An SCP deny list needs updating for each new action.
    trap: true
    facts: [purpose]
  - id: organizations-042
    q: How can administrators tell users why an action was blocked by a declarative policy?
    a: Configure a custom error message. The account status report shows the current attribute state.
    facts: [transparency]
---
Declarative policies state the end configuration you want for a service, such as no public access, and Organizations keeps it that way.

### How it works

1. Pick the service attribute and its desired value in a declarative policy.
2. Attach the policy to the root, an OU or an account.
3. Non-compliant actions are blocked and the custom message is shown.
4. Check the account status report for the current state.

### Exam cues

- If the question says enforce a baseline configuration that survives new APIs, think declarative policy.
- If the question says limit which principals or actions are allowed, think an SCP.

### Remember

- Applies to existing and new accounts, principals and resources.
- Supports custom error messages and a status report.

> **Trap:** Declarative policies set service configuration. They are not a replacement for SCPs or RCPs that limit permissions.
