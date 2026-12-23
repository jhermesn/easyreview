---
title: Configuration order, creation signals and SNS subscriptions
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
  - id: sns-subscription-property
    text: "The Subscription property of AWS::SNS::Topic creates the subscriptions of the topic. Each one has a Protocol, such as sqs, and an Endpoint, which can come from Fn::GetAtt when the endpoint is a resource of the same template."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-sns-topic.html
  - id: getatt
    text: Fn::GetAtt returns a named resource attribute documented for that resource type.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-getatt.html#getatt-parameters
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
  - id: cloudformation-257
    q: "One CloudFormation template creates an Amazon SNS topic and an Amazon SQS queue. How can it subscribe the queue without a hardcoded ARN?"
    a: "Set the topic's `Subscription` property with protocol `sqs` and an endpoint from `Fn::GetAtt` on the queue's `Arn`."
    facts: [sns-subscription-property, getatt]
---
CloudFormation can order bootstrap configuration and control creation signals for supported resources. Configuration keys define the work, while creation policies and wait-condition handles provide ways to coordinate signals. Attribute references connect resources of one template, such as a topic and the queue that subscribes to it.

### How it works

1. Call `cfn-init`, typically from EC2 user data. `Fn::Base64` encodes a string for the `UserData` property.
2. Define a configset to order multiple config keys and select it when calling `cfn-init`. Without a selected configset, `cfn-init` looks for a key named `config`.
3. Within each config key, `cfn-init` works through a fixed order of keys: packages, groups, users, sources, files, commands, then services.
4. Use a CreationPolicy on a supported resource. For an Auto Scaling group, `AutoScalingCreationPolicy.MinSuccessfulInstancesPercent` sets the success percentage.
5. A WaitConditionHandle provides a presigned S3 URL for signals. The sender needs access to the CloudFormation-specific S3 bucket.

### Exam cues

- If the question says install packages and then run a separate application configuration, think `configSets`, because it orders config keys.
- If the question says encode EC2 user data, think `Fn::Base64`, because it encodes the `UserData` string.
- If the question says a wait-condition signal from a private instance does not arrive, think S3 bucket access, because the handle uses a presigned S3 URL.
- If the question says subscribe a queue to a topic created in the same template, think the topic `Subscription` property with `Fn::GetAtt`, because the endpoint can come from the queue resource.

### Remember

- CreationPolicy supports `AWS::EC2::Instance`, `AWS::AutoScaling::AutoScalingGroup`, `AWS::CloudFormation::WaitCondition`, and `AWS::AppStream::Fleet`.
- `AutoScalingCreationPolicy.MinSuccessfulInstancesPercent` defaults to 100.
- Without a selected configset, `cfn-init` looks for `config`.

> **Trap:** A CloudFormation interface endpoint alone does not provide the S3 response path for a wait-condition handle. Check access to the CloudFormation-specific S3 bucket.
