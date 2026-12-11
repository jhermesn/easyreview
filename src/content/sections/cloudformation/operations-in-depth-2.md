---
title: Stack updates and resource retention
level: professional
order: 250
facts:
  - id: metadata-update
    text: If policy, condition, or output-only changes produce No updates to perform, adding or
      modifying a resource Metadata attribute can trigger the update.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-no-updates-to-perform
  - id: rename-stack
    text: A stack can't be renamed; to move resources to a stack with a new name, set DeletionPolicy Retain on them, delete the old stack, then import the retained resources into a new stack.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resource-import.html
  - id: ssm-change-set
    text: SSM parameter types resolve at change set creation; executing that change set uses those
      resolved values.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-supplied-parameter-types.html#cloudformation-supplied-parameter-types
cards:
  - id: cloudformation-044
    q: CloudFormation reports No updates to perform after only policy, condition, or output changes. How
      can the team apply those changes?
    a: Add or modify a Metadata attribute on a resource in the same update. CloudFormation may not
      recognize those changes alone as an update.
    trap: true
    facts:
      - metadata-update
  - id: cloudformation-151
    q: How can a team give a CloudFormation stack a new name without deleting its resources?
    a: Set DeletionPolicy Retain on every resource, delete the stack, then import the retained resources into a new stack with the new name.
    facts: [rename-stack]
  - id: cloudformation-069
    q: A Parameter Store AMI value changes after a CloudFormation change set is created. Which value
      does execution use?
    a: The value resolved when the change set was created. Create a new change set to resolve a later
      value.
    trap: true
    facts:
      - ssm-change-set
---
CloudFormation stack operations can require extra steps when an update is not recognized, a stack needs a new name, or a parameter value changes after a change set is created.

### How it works

1. If policy, condition, or output-only changes produce `No updates to perform`, add or modify a resource `Metadata` attribute to trigger the update.
2. To move resources to a stack with a new name, set `DeletionPolicy: Retain` on them, delete the old stack, and import the retained resources into a new stack.
3. When creating a change set, CloudFormation resolves SSM parameter types. Executing that change set uses the values resolved at creation.

### Exam cues

- If the question says policy, condition, or output changes are not recognized, think resource `Metadata`, because adding or modifying it can trigger the update.
- If the question says a stack needs a new name while keeping its resources, think retain and import, because a stack cannot be renamed.
- If the question says a Parameter Store value changed after change set creation, think the earlier resolved value, because execution uses the value from creation.

### Remember

- A stack cannot be renamed. Move its retained resources into a new stack with the desired name.
- Create a new change set to resolve a later SSM parameter value.

> **Trap:** Executing an existing change set does not pick up a Parameter Store value changed after the change set was created.
