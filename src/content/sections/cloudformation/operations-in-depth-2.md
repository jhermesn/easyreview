---
title: "PLACEHOLDER cloudformation/operations-in-depth-2"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
