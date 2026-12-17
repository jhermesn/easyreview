---
title: Change Impact and Stack Controls
level: associate
order: 280
facts:
  - id: replacement-values
    text: ResourceChange.Replacement can be True, False, or Conditional.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ResourceChange.html#API_ResourceChange_Contents
  - id: property-recreation
    text: ResourceTargetDefinition.RequiresRecreation can be Never, Conditionally, or Always.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ResourceTargetDefinition.html#API_ResourceTargetDefinition_Contents
  - id: scope
    text: ResourceChange.Scope identifies the changed resource attributes, including Properties and Tags.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ResourceChange.html#API_ResourceChange_Contents
  - id: behaviors
    text: Resource property update behavior is no interruption, some interruption, or replacement.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html#using-cfn-updating-stacks-update-behaviors
  - id: nested-preview
    text: IncludeNestedStacks true creates change sets for the full nested hierarchy; execute or delete
      them through the root change set.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/change-sets-for-nested-stacks.html#change-sets-for-nested-stacks
  - id: rds-version
    text: EngineVersion on AWS::RDS::DBInstance specifies the requested database engine version.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-rds-dbinstance.html#cfn-rds-dbinstance-engineversion
  - id: rds-major
    text: AllowMajorVersionUpgrade must be true when EngineVersion requests a different major RDS DB
      instance engine version.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-rds-dbinstance.html#cfn-rds-dbinstance-allowmajorversionupgrade
  - id: policy-principal
    text: "A stack policy requires Principal to be the wildcard, so the statement applies to all principals."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html#stack-policy-reference
  - id: rolling-update
    text: "AutoScalingRollingUpdate replaces instances in batches and can wait for resource signals while maintaining a minimum in-service capacity."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html#cfn-attributes-updatepolicy-rollingupdate
  - id: termination
    text: Termination protection blocks stack deletion and is disabled by default; a blocked delete
      leaves the stack status unchanged.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html#using-cfn-protect-stacks
  - id: nested-protection
    text: Termination protection is controlled on the root stack and passed to its nested stacks, but
      does not prevent an update from removing a nested stack.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html#using-cfn-protect-stacks
  - id: update-rollback-failed
    text: UPDATE_ROLLBACK_FAILED blocks further stack updates until you fix the failure cause and run Continue update rollback to reach UPDATE_ROLLBACK_COMPLETE.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html#using-cfn-updating-stacks-continueupdaterollback
  - id: resources-to-skip
    text: When a rollback blocker cannot be fixed, ResourcesToSkip skips only resources that failed during rollback, marking them UPDATE_COMPLETE while requiring manual reconciliation before the next update.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html#using-cfn-updating-stacks-continueupdaterollback
  - id: subnet-free-addresses
    text: The EC2 error InsufficientFreeAddressesInSubnet means the subnet lacks enough unused private IP addresses for the request.
    source: https://docs.aws.amazon.com/ec2/latest/devguide/errors-overview.html
  - id: check-subnet-addresses
    text: EC2 DescribeSubnets reports the number of unused IP addresses in a subnet.
    source: https://docs.aws.amazon.com/ec2/latest/devguide/errors-overview.html
  - id: stopped-instance-addresses
    text: Private IP addresses assigned to stopped EC2 instances remain unavailable for new requests.
    source: https://docs.aws.amazon.com/ec2/latest/devguide/errors-overview.html
cards:
  - id: cloudformation-036
    q: How does a CloudFormation change set identify replacement risk for a modified resource?
    a: Inspect Replacement (True, False, Conditional), property RequiresRecreation (Never,
      Conditionally, Always), and Scope. Check the resource property reference for interruption
      behavior.
    facts:
      - replacement-values
      - property-recreation
      - scope
      - behaviors
  - id: cloudformation-077
    q: A CloudFormation root stack contains several nested stacks. How can a reviewer preview the entire
      update hierarchy?
    a: Create the change set with IncludeNestedStacks true and inspect the nested changes. Execute or
      delete the hierarchy through its root change set.
    facts:
      - nested-preview
  - id: cloudformation-079
    q: An RDS DB instance managed by CloudFormation needs a major engine upgrade. Which properties
      express the request?
    a: Set EngineVersion to the target version and AllowMajorVersionUpgrade to true. The Boolean permits
      the major upgrade; it does not choose the version.
    trap: true
    facts:
      - rds-version
      - rds-major
  - id: cloudformation-182
    q: "An operator retries a blocked CloudFormation stack update with a different IAM identity. Why does the same stack policy statement still apply?"
    a: "A stack policy statement applies to all principals, so changing the caller does not avoid it."
    facts: [policy-principal]
  - id: cloudformation-195
    q: "How can CloudFormation roll out an Auto Scaling group change in batches while waiting for readiness?"
    a: "Use AutoScalingRollingUpdate with capacity limits and resource signals."
    facts: [rolling-update]
  - id: cloudformation-049
    q: Does CloudFormation termination protection block an update that removes a nested stack?
    a: No. It blocks stack deletion requests. Protection is disabled by default and is controlled
      through the root stack for nested stacks. A blocked deletion leaves the status unchanged.
    trap: true
    facts:
      - termination
      - nested-protection
  - id: cloudformation-168
    q: A CloudFormation stack update fails and stops in UPDATE_ROLLBACK_FAILED. How should an operator recover the stack?
    a: Fix the underlying cause and run **Continue update rollback** to reach UPDATE_ROLLBACK_COMPLETE. If a rollback-failing resource cannot be fixed, pass it in `ResourcesToSkip`, then manually reconcile it with the template before the next update.
    facts: [update-rollback-failed, resources-to-skip]
  - id: cloudformation-169
    q: A CloudFormation stack fails while creating a subnet-attached resource with an insufficient free addresses error. What caused the failure?
    a: The subnet lacks enough unused private IP addresses for the request. Check available addresses with EC2 DescribeSubnets; stopping instances does not release their addresses.
    facts: [subnet-free-addresses, check-subnet-addresses, stopped-instance-addresses]
revised:
  - date: 2026-12-11
    note: "An insufficient subnet address error means the request needs more unused addresses than are available; stopped instances keep their addresses."
    cards: [cloudformation-169]
---
CloudFormation reports the impact of resource changes and provides controls for nested updates, stack protection, and recovery. These details help distinguish a previewed change from the actions needed to apply or recover it.

### How it works

1. For a changed resource, inspect `Replacement`, `Scope`, and `RequiresRecreation`. Property updates can cause no interruption, some interruption, or replacement.
2. Set `IncludeNestedStacks` to `true` to create change sets for the full nested stack hierarchy. Execute or delete them through the root change set.
3. For an RDS DB instance, set `EngineVersion` to request the target version. Set `AllowMajorVersionUpgrade` to `true` when requesting a different major engine version.
4. A stack policy requires `Principal: "*"`; its statement applies to all principals.
5. `AutoScalingRollingUpdate` replaces instances in batches and can wait for resource signals while maintaining minimum in-service capacity.
6. Termination protection is controlled on the root stack and passed to nested stacks. It blocks stack deletion, but does not stop an update from removing a nested stack.
7. For `UPDATE_ROLLBACK_FAILED`, fix the failure cause and run **Continue update rollback**. If a rollback blocker cannot be fixed, skip only resources that failed during rollback with `ResourcesToSkip`, then reconcile those resources with the template before another update.
8. `InsufficientFreeAddressesInSubnet` means the request needs more unused private IP addresses than the subnet has. Use EC2 `DescribeSubnets` to check unused addresses; private IPs on stopped instances remain unavailable for new requests.

### Exam cues

- If a change set reports replacement risk, think `Replacement`, `Scope`, and `RequiresRecreation`, because they describe the replacement result, changed attributes, and property recreation requirement.
- If a question says to preview every level of a nested stack hierarchy, think `IncludeNestedStacks: true`, because it creates change sets for the full hierarchy.
- If an RDS DB instance needs a major engine upgrade, think `EngineVersion` plus `AllowMajorVersionUpgrade: true`, because one requests the version and the other permits the major-version change.
- If changing the caller identity seems like a way around a stack policy, think `Principal: "*"`, because the statement applies to all principals.
- If an Auto Scaling group must update in batches while keeping instances in service, think `AutoScalingRollingUpdate`, because it can maintain minimum in-service capacity and wait for resource signals.
- If an update removes a nested stack, think termination protection will not prevent that removal, because it blocks stack deletion requests rather than that update.
- If a stack is stuck in `UPDATE_ROLLBACK_FAILED`, think fix the cause and continue rollback, because further updates are blocked until rollback completes.
- If a subnet-attached resource fails with `InsufficientFreeAddressesInSubnet`, think unused private IP capacity, because stopped instances still hold their assigned private IP addresses.

### Remember

- `Replacement`: `True`, `False`, or `Conditional`.
- `RequiresRecreation`: `Never`, `Conditionally`, or `Always`.
- Property update behavior is no interruption, some interruption, or replacement.
- Termination protection is disabled by default.

> **Trap:** `AllowMajorVersionUpgrade: true` permits a major RDS engine version change, but `EngineVersion` specifies which version to request.
