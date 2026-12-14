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
cards:
  - id: cloudformation-189
    q: "What remains after CloudFormation removes a StackSet instance with Retain stacks enabled?"
    a: "The stack and its resources remain in the target account, outside StackSet management."
    facts: [retain-instance]
  - id: cloudformation-190
    q: "What does a service-managed CloudFormation StackSet require, and does it deploy to the management account?"
    a: "Organizations trusted access is required. The management account is excluded."
    facts: [trusted-access, management-excluded]
---
CloudFormation StackSet operations determine whether a detached stack remains and which accounts service-managed deployments can target.

### How it works

1. Enable AWS Organizations trusted access for service-managed StackSets.
2. Keep the management account outside deployment targets; service-managed StackSets do not deploy stack instances there.
3. When removing a stack instance, enable Retain stacks if its stack and resources must remain in the target account outside StackSet management.

### Exam cues

- If the question says detach a StackSet instance without deleting its resources, think Retain stacks, because the stack remains outside StackSet management.
- If the question says a service-managed StackSet needs Organizations integration, think trusted access, because that permission model requires it.
- If the question says deploy a service-managed StackSet to the management account, think an excluded target, because service-managed StackSets do not deploy stack instances there.

### Remember

- Retain stacks leaves the stack and its resources in the target account.
- Service-managed StackSets require Organizations trusted access.

> **Trap:** Retaining a stack preserves its resources but removes it from StackSet management.
