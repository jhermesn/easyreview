---
title: CloudFormation operations and troubleshooting
level: associate
order: 270
facts:
  - id: retain-instance
    text: "Retaining stacks when removing StackSet instances leaves the stacks and their resources in the target accounts, outside StackSet management."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stackinstances-delete.html
  - id: trusted-access
    text: "Service-managed StackSets require trusted access with AWS Organizations."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html
  - id: management-excluded
    text: "Service-managed StackSets do not deploy stack instances to the Organizations management account."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-associate-stackset-with-org.html
  - id: policy-selective-protection
    text: A stack policy can deny updates to a named logical resource while allowing updates elsewhere in the stack.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html#stack-policy-intro-example
  - id: policy-default-deny
    text: Once a stack policy exists, update actions need explicit Allow coverage.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html#stack-policy-reference
  - id: policy-deny-precedence
    text: A matching stack policy Deny defeats an Allow covering the same update.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html#stack-policy-reference
  - id: policy-notresource-protection
    text: Excluding a logical resource with NotResource in an Allow statement does not reliably block its updates; protect it with an explicit Deny.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html#stack-policy-reference
  - id: policy-iam-boundary
    text: Stack policies limit resource changes during stack updates; IAM policies authorize access to AWS resources and actions.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html
cards:
  - id: cloudformation-189
    q: "What remains after CloudFormation removes a StackSet instance with Retain stacks enabled?"
    a: "The stack and its resources remain in the target account, outside StackSet management."
    facts: [retain-instance]
  - id: cloudformation-190
    q: "What does a service-managed CloudFormation StackSet require, and does it deploy to the management account?"
    a: "Organizations trusted access is required. The management account is excluded."
    facts: [trusted-access, management-excluded]
  - id: cloudformation-196
    q: A CloudFormation database must resist accidental replacement while other stack resources remain updatable. Which control should the operator use?
    a: Deny updates to the database logical resource in a stack policy and allow updates to the other resources.
    facts: [policy-selective-protection]
  - id: cloudformation-197
    q: A CloudFormation stack has a stack policy. How is an update evaluated when no statement allows it, or when both an Allow and a Deny match it?
    a: Both are denied. Updates need explicit Allow coverage, and a matching Deny takes precedence.
    facts: [policy-default-deny, policy-deny-precedence]
  - id: cloudformation-198
    q: A CloudFormation stack policy allows updates using NotResource to exclude a database logical ID. Is that sufficient protection?
    a: No. Add an explicit Deny for the database; the NotResource exclusion alone does not reliably block updates.
    trap: true
    facts: [policy-notresource-protection]
  - id: cloudformation-199
    q: An operator needs permission to call AWS APIs and protection against accidental CloudFormation resource updates. Which policies serve these purposes?
    a: IAM policies authorize API access. A stack policy limits changes during a stack update.
    facts: [policy-iam-boundary]
---
CloudFormation StackSet operations determine whether a detached stack remains and which accounts service-managed deployments can target. Stack policies protect selected resources during stack updates.

### How it works

1. Enable AWS Organizations trusted access for service-managed StackSets.
2. Keep the management account outside deployment targets; service-managed StackSets do not deploy stack instances there.
3. When removing a stack instance, enable Retain stacks if its stack and resources must remain in the target account outside StackSet management.
4. For update protection, explicitly deny changes to the selected logical resource and allow changes elsewhere. IAM controls access to AWS actions and resources.

### Exam cues

- If the question says detach a StackSet instance without deleting its resources, think Retain stacks, because the stack remains outside StackSet management.
- If the question says a service-managed StackSet needs Organizations integration, think trusted access, because that permission model requires it.
- If the question says deploy a service-managed StackSet to the management account, think an excluded target, because service-managed StackSets do not deploy stack instances there.
- If the question says preserve a database while updating its stack, think a stack policy with an explicit Deny, because it can block changes to that logical resource while allowing others.
- If the question says an update lacks Allow coverage or matches both Allow and Deny, think denied, because stack policies require an Allow and Deny takes precedence.
- If the question says protect a resource with NotResource in an Allow, think add an explicit Deny, because excluding the logical ID alone does not reliably prevent updates.
- If the question says authorize AWS API access, think IAM, because a stack policy only restricts changes during stack updates.

### Remember

- Retain stacks leaves the stack and its resources in the target account.
- Service-managed StackSets require Organizations trusted access.
- Stack policies require explicit Allow coverage; a matching Deny takes precedence.

> **Trap:** Retaining a stack preserves its resources but removes it from StackSet management.
