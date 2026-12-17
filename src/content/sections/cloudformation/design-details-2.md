---
title: "PLACEHOLDER cloudformation/design-details-2"
level: associate
order: 290
facts:
  - id: export-lock
    text: An imported export value cannot be modified and its producing stack cannot be deleted until
      all imports are removed.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html#using-cfn-stack-exports
  - id: list-imports
    text: The list-imports operation identifies stacks importing a specified export.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html#using-cfn-stack-exports
  - id: azs
    text: Fn::GetAZs returns available Availability Zone names for a Region; an empty Region argument
      means the stack Region.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-getavailabilityzones.html#region
  - id: az-filter
    text: Fn::GetAZs returns zones with default subnets unless none have a default subnet, and its
      result order can change.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-getavailabilityzones.html#intrinsic-function-reference-getavailabilityzones
  - id: select
    text: Fn::Select uses a zero-based list index and fails on an invalid index or a selected null value.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-select.html#intrinsic-function-reference-select
  - id: cidr
    text: Fn::Cidr splits an address block into a requested list of smaller CIDR blocks, with count from
      1 to 256.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-cidr.html#intrinsic-function-reference-cidr-parameters
cards:
  - id: cloudformation-099
    q: A CloudFormation network stack cannot be deleted because another stack imports an output. What
      must the team do first?
    a: Remove every import of the export. Use list-imports to identify consumers, update them, and then
      delete the producer.
    facts:
      - export-lock
      - list-imports
  - id: cloudformation-067
    q: A CloudFormation template must select an Availability Zone without hardcoding its name. Which
      functions should it combine?
    a: Fn::GetAZs and Fn::Select. Verify that the selected zero-based index exists; default-subnet
      filtering can shorten the list and its order can change.
    trap: true
    facts:
      - azs
      - az-filter
      - select
  - id: cloudformation-068
    q: Which CloudFormation function generates subnet address ranges from a larger address block?
    a: Fn::Cidr. It returns a list of smaller CIDR blocks and accepts a count from 1 to 256.
    facts:
      - cidr
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
