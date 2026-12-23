---
title: Exports and Network Functions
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
  - id: cidr-inputs
    text: "Fn::Cidr takes only an address block, a count and the number of subnet bits. It has no input for ranges that are already in use."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-cidr.html
  - id: vpc-ipam-pool
    text: "AWS::EC2::VPC accepts an IPAM pool ID in Ipv4IpamPoolId instead of a fixed CidrBlock, and the VPC then gets its range from the pool."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-ec2-vpc.html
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
  - id: cloudformation-264
    q: "Many teams deploy one CloudFormation VPC template, and the VPC ranges must not overlap. Does Fn::Cidr solve this?"
    a: "No. `Fn::Cidr` only splits the block you give it. Give the VPC an **IPAM pool** with `Ipv4IpamPoolId`, so that the range is allocated from the pool."
    trap: true
    facts: [cidr-inputs, vpc-ipam-pool, cidr]
---
An imported CloudFormation export stays locked until its consumers remove their imports. `Fn::GetAZs` returns available Availability Zone names, `Fn::Select` chooses a list item, and `Fn::Cidr` splits an address block into smaller ranges.

### How it works

1. Use `list-imports` to identify stacks that import an export. Remove every import before changing the exported value or deleting its producing stack.
2. Use `Fn::GetAZs` to get Availability Zone names for a Region. An empty Region argument uses the stack Region. The function returns zones with default subnets unless no zones have a default subnet.
3. Use `Fn::Select` with a zero-based index to choose an item from a list.
4. Use `Fn::Cidr` to split an address block into a requested list of smaller CIDR blocks. The requested count can be from 1 to 256.

### Exam cues

- If a stack cannot be deleted because another stack imports its export, think remove all imports first, because an imported export locks its value and producer stack.
- If a template needs an Availability Zone name without hardcoding it, think `Fn::GetAZs` with `Fn::Select`, because the first returns available names and the second selects by zero-based index.
- If an Availability Zone selection fails, think the selected index or value, because `Fn::Select` fails for an invalid index or a selected null value.
- If a template must split an address block into subnet ranges, think `Fn::Cidr`, because it returns a requested list of smaller CIDR blocks.

### Remember

- `Fn::Select` indexes start at zero.
- `Fn::Cidr` accepts a count from 1 to 256.
- `Fn::GetAZs` result order can change, and default-subnet filtering can change which zones it returns.
- `Fn::Cidr` only splits a block. An IPAM pool in `Ipv4IpamPoolId` allocates a range for the VPC.

> **Trap:** Do not assume the same `Fn::GetAZs` position always refers to the same Availability Zone. Its result order can change, and `Fn::Select` also fails when the index is invalid or the selected value is null.
