---
title: "PLACEHOLDER cloudformation/operations-in-depth"
level: professional
order: 240
facts:
  - id: supported-creation
    text: CreationPolicy is supported by AWS::EC2::Instance, AWS::AutoScaling::AutoScalingGroup,
      AWS::CloudFormation::WaitCondition, and AWS::AppStream::Fleet.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-creationpolicy.html#aws-attribute-creationpolicy
  - id: creation-percent
    text: AutoScalingCreationPolicy.MinSuccessfulInstancesPercent defaults to 100.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-creationpolicy.html#aws-attribute-creationpolicy
  - id: configsets
    text: configSets orders multiple cfn-init config keys; without a selected configset, cfn-init looks
      for a config key named config.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-init.html#aws-resource-init-configsets
  - id: config-order
    text: Within a config key, cfn-init processes packages, groups, and users first. It then processes
      sources, files, commands, and services, in that order.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-init.html#aws-resource-init
  - id: userdata
    text: cfn-init is typically called from EC2 user data; Fn::Base64 encodes a string for the UserData
      property.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-base64.html#intrinsic-function-reference-base64
  - id: wait-handle
    text: A WaitConditionHandle provides a presigned S3 URL for wait-condition signals, so the signal
      sender needs access to the CloudFormation-specific S3 bucket.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-waitcondition.html#using-cfn-waitcondition
cards:
  - id: cloudformation-012
    q: Which CloudFormation resource types support CreationPolicy, and how can an Auto Scaling group set
      its success percentage?
    a: EC2 Instance, Auto Scaling AutoScalingGroup, CloudFormation WaitCondition, and AppStream Fleet.
      For a group, set AutoScalingCreationPolicy.MinSuccessfulInstancesPercent; its default is 100.
    facts:
      - supported-creation
      - creation-percent
  - id: cloudformation-109
    q: A CloudFormation bootstrap must install packages, write files, and then run a separate
      application configuration. How can it control multiple configurations?
    a: Define configSets in the required config-key order and select that configset when calling
      cfn-init. Each config key has a fixed internal processing order.
    facts:
      - configsets
      - config-order
  - id: cloudformation-111
    q: Which CloudFormation intrinsic function encodes EC2 UserData?
    a: Fn::Base64 returns the encoded form of the user-data string.
    facts:
      - userdata
  - id: cloudformation-112
    q: A private EC2 instance sends a wait-condition handle signal but CloudFormation never receives it.
      What connectivity must the team check?
    a: Access to the CloudFormation-specific S3 bucket used by the presigned URL. A CloudFormation
      interface endpoint alone does not provide that response path.
    trap: true
    facts:
      - wait-handle
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
