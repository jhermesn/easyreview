---
title: StackSets basics
level: associate
order: 145
facts:
  - id: stackset-definition
    text: A CloudFormation StackSet creates, updates, or deletes stacks across multiple AWS accounts and Regions from one template.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html
  - id: stack-instance
    text: Each stack instance points to the stack that a StackSet manages in one target account and Region.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stacksets-concepts-stackinstances
  - id: self-managed-permissions
    text: Self-managed permissions require manually creating IAM administration and execution roles with cross-account trust relationships in administrator and target accounts.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stacksets-concepts
  - id: service-managed-permissions
    text: Service-managed permissions integrate with AWS Organizations to manage required IAM roles automatically and target the organization or specific OUs and Regions.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stacksets-concepts
  - id: automatic-deployment
    text: With service-managed permissions, automatic deployment creates stack instances for new accounts added to targeted OUs and can retain or delete stacks when accounts leave.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-associate-stackset-with-org.html#stacksets-orgs-associate-stackset-with-org
  - id: rollout-options
    text: StackSet operations configure maximum concurrent accounts, failure tolerance per Region, and Region concurrency order, which defaults to Sequential and can be set to Parallel.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stacksets-concepts
  - id: instance-status-troubleshooting
    text: After a StackSet failure, operators inspect stack instance statuses (CURRENT, OUTDATED, INOPERABLE) and use list-stack-set-operation-results or list-stack-instances to find per-account failure reasons.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-troubleshooting.html#stacksets-troubleshooting
  - id: stackset-drift
    text: "Drift detection on a StackSet checks whether the resources of its stack instances were changed outside CloudFormation."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html
  - id: retain-instance
    text: "Retaining stacks when removing StackSet instances leaves the stacks and their resources in the target accounts, outside StackSet management."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stackinstances-delete.html
  - id: trusted-access
    text: "Service-managed StackSets require trusted access with AWS Organizations."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html
  - id: management-excluded
    text: "Service-managed StackSets do not deploy stack instances to the Organizations management account."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-associate-stackset-with-org.html
cards:
  - id: cloudformation-170
    q: An organization wants CloudFormation StackSets to deploy baseline resources to existing and future member accounts in specific OUs without manually managing cross-account IAM roles. Which permission model should it choose?
    a: Service-managed permissions with automatic deployment enabled. AWS Organizations manages the required IAM roles and deploys stack instances automatically when new accounts join targeted OUs.
    facts:
      - service-managed-permissions
      - automatic-deployment
  - id: cloudformation-171
    q: A team needs to deploy a CloudFormation StackSet to two independent AWS accounts that are not in AWS Organizations. Which permission model is required?
    a: Self-managed permissions. The administrator must create the StackSet administration role and target execution roles with cross-account trust relationships manually.
    facts:
      - self-managed-permissions
  - id: cloudformation-172
    q: How do CloudFormation StackSets control the blast radius and rollout speed across multiple Regions and accounts?
    a: Use **Region order** (Sequential by default, or Parallel), **maximum concurrent accounts** per Region, and **failure tolerance** to stop the rollout if too many instances fail in a Region.
    facts:
      - rollout-options
  - id: cloudformation-173
    q: A company needs to deploy the same CloudFormation template across several accounts and Regions. What should it use?
    a: Use a CloudFormation StackSet. It manages stacks across accounts and Regions from one template, and each stack instance references the stack in one target account and Region.
    facts:
      - stackset-definition
      - stack-instance
  - id: cloudformation-174
    q: "A company provisions resources in many accounts with CloudFormation StackSets and wants to find manual changes to those resources with the least effort. What should a CloudOps engineer run?"
    a: "Drift detection on the StackSet. It reports stack instances whose resources differ from the template."
    facts: [stackset-drift]
  - id: cloudformation-189
    q: "What remains after CloudFormation removes a StackSet instance with Retain stacks enabled?"
    a: "The stack and its resources remain in the target account, outside StackSet management."
    facts: [retain-instance]
  - id: cloudformation-190
    q: "What does a service-managed CloudFormation StackSet require, and does it deploy to the management account?"
    a: "Organizations trusted access is required. The management account is excluded."
    facts: [trusted-access, management-excluded]
revised:
  - date: 2026-12-13
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [cloudformation-173]
---
CloudFormation StackSets extend single-account templates to multi-account, multi-Region deployments. One administrator manages a single template, while CloudFormation provisions and tracks stack instances in each target account and Region.

### How it works

1. Choose a permission model: **self-managed** when deploying to standalone accounts with manual IAM administration and execution roles, or **service-managed** when deploying across AWS Organizations OUs with automatic role management.
2. Select targets: individual account IDs for self-managed StackSets, or the organization or specific OUs for service-managed StackSets, along with the target Regions.
3. Configure deployment options: set maximum concurrent accounts, failure tolerance per Region, and Region concurrency (`Sequential` by default, or `Parallel`), plus automatic deployment for new OU accounts.
4. Monitor and troubleshoot: after a failure, inspect stack instance statuses (`CURRENT`, `OUTDATED`, or `INOPERABLE`) and check `list-stack-set-operation-results` to diagnose per-account errors.

| Option | Self-managed | Service-managed |
|---|---|---|
| IAM roles | Manual administration and execution roles | Managed automatically via AWS Organizations |
| Targets | Specific AWS account IDs | Organization or OUs |
| Automatic OU deployment | Not available | Supported for new and removed accounts |

Service-managed StackSets require Organizations trusted access and exclude the management account.

### Exam cues

- If the question says detach a StackSet instance and keep its stack, think Retain stacks, because the stack remains manageable in its target account.
- If the question says find manual changes to resources a StackSet deployed, think StackSet drift detection, because it compares each stack instance with its template.
- If the question says deploy the same CloudFormation template automatically whenever a new account joins an OU, think service-managed StackSets with automatic deployment, because AWS Organizations handles role creation and new account enrollment.
- If the question says limit how many accounts or Regions update at once or stop rollout after N failures, think maximum concurrent accounts, Region order, and failure tolerance, because those StackSet options control rollout blast radius.
- If the question says find why specific accounts failed during a StackSet operation, think stack instance status and `list-stack-set-operation-results`, because they report per-account, per-Region status reasons.

### Remember

- Region concurrency defaults to `Sequential`; exceeding failure tolerance in one Region stops progression to remaining Regions.
- Stack instance statuses are `CURRENT` (up to date), `OUTDATED` (failed or not yet updated), and `INOPERABLE` (failed deletion, excluded from future updates).

> **Trap:** Self-managed StackSets do not support targeting OUs or automatic deployment to new AWS Organizations accounts; those features require service-managed permissions.
