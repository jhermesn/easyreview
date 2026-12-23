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
  - id: ai-opt-out
    text: "An AI services opt-out policy in Organizations stops AWS AI services from using customer content for service improvement, for all supported services or for chosen ones."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html
  - id: ai-opt-out-effect
    text: "Opting out applies in every Region where the services operate and deletes the content already stored for service improvement, which may have been stored in another Region."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html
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
  - id: organizations-073
    q: "A company must make sure that AWS AI services in all its accounts do not keep content to improve the services. Which AWS Organizations feature enforces this?"
    a: "An **AI services opt-out policy**. It covers all supported AI services or chosen ones, in every Region.\nAn SCP can block the services, but it does not opt out of content use."
    facts: [ai-opt-out, ai-opt-out-effect]
---
Declarative policies state the end configuration you want for a service, such as no public access, and Organizations keeps it that way.

### How it works

1. Pick the service attribute and its desired value in a declarative policy.
2. Attach the policy to the root, an OU or an account.
3. Non-compliant actions are blocked and the custom message is shown.
4. Check the account status report for the current state.

Organizations also has AI services opt-out policies. They stop AWS AI services from using your content for service improvement, and delete content already stored for that purpose.

### Exam cues

- If the question says enforce a baseline configuration that survives new APIs, think declarative policy.
- If the question says limit which principals or actions are allowed, think an SCP.
- If the question says AI services must not use company content to improve the service, think an AI services opt-out policy.

### Remember

- Applies to existing and new accounts, principals and resources.
- Supports custom error messages and a status report.

> **Trap:** Declarative policies set service configuration. They are not a replacement for SCPs or RCPs that limit permissions.
