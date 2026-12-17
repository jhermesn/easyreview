---
title: Stack protection and template operations
level: professional
order: 260
facts:
  - id: get-metadata
    text: "The cfn-get-metadata helper fetches and prints resource metadata."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-get-metadata.html
  - id: init
    text: cfn-init reads AWS::CloudFormation::Init metadata and applies packages, files, commands, and
      services.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-init.html#aws-resource-init
  - id: policy-protection
    text: "A stack policy restricts update actions on selected resources; IAM controls access to AWS actions and resources."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html
  - id: policy-deny-wins
    text: "An explicit stack policy Deny overrides an overlapping Allow."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html#stack-policy-reference
  - id: policy-default-deny
    text: "After a stack policy is set, updates not explicitly allowed are denied."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html#stack-policy-reference
  - id: policy-notresource
    text: "NotResource can exclude a resource from an Allow statement, but AWS recommends an explicit Deny to protect it."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html#stack-policy-reference
  - id: transform-macro
    text: "Fn::Transform invokes a macro to process part of a CloudFormation template."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros-overview.html
  - id: export
    text: Outputs.Export publishes a value that another stack reads with Fn::ImportValue.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html#using-cfn-stack-exports
  - id: conditional-output
    text: "A CloudFormation condition can control whether an output is created."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/conditions-section-structure.html#associate-conditions-with-outputs
  - id: parameter-no-condition
    text: "A CloudFormation parameter definition does not support a Condition property."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure-syntax
  - id: lambda-custom-resource
    text: "CloudFormation invokes a Lambda-backed custom resource's provider when that custom resource is created, updated or deleted."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources-lambda.html
cards:
  - id: cloudformation-186
    q: "Which CloudFormation helper reads resource metadata without applying it?"
    a: "cfn-get-metadata fetches and prints it. cfn-init applies configuration."
    facts: [get-metadata, init]
  - id: cloudformation-180
    q: "How can a CloudFormation stack policy protect a database while allowing updates to other resources?"
    a: "Allow updates to the resources and explicitly deny the database updates. Deny overrides Allow."
    facts: [policy-protection, policy-deny-wins]
  - id: cloudformation-181
    q: "What happens to CloudFormation stack updates without an explicit Allow after a stack policy is set?"
    a: "They are denied. An explicit Deny also overrides an overlapping Allow."
    facts: [policy-default-deny, policy-deny-wins]
  - id: cloudformation-183
    q: "Why should a CloudFormation stack policy use an explicit Deny to protect a resource?"
    a: "NotResource in an Allow can exclude the resource, but AWS recommends explicit Deny for reliable protection."
    facts: [policy-notresource]
  - id: cloudformation-194
    q: "Which CloudFormation function invokes a macro rather than importing an exported stack output?"
    a: "Fn::Transform invokes a macro. Fn::ImportValue reads an exported output."
    facts: [transform-macro, export]
  - id: cloudformation-187
    q: "Can a CloudFormation condition be attached to a parameter or an output?"
    a: "Attach a condition to an output. A parameter definition has no Condition property."
    facts: [conditional-output, parameter-no-condition]
  - id: cloudformation-178
    q: "Which CloudFormation custom resource directly invokes a Lambda provider when the resource is created, updated or deleted?"
    a: "A Lambda-backed custom resource."
    facts: [lambda-custom-resource]
---
CloudFormation provides controls and helpers for stack updates and template operations. Choose the feature by its purpose: protect resources, inspect metadata, process template content, share outputs, or invoke a custom resource provider.

### How it works

1. Use a stack policy to restrict update actions on selected resources. Allow the updates you need and explicitly deny updates to a resource that needs protection. IAM controls access to AWS actions and resources.
2. Use `cfn-get-metadata` to fetch and print resource metadata. Use `cfn-init` to read `AWS::CloudFormation::Init` metadata and apply packages, files, commands, and services.
3. Use `Fn::Transform` to invoke a macro that processes part of a template. To share an output instead, publish it with `Outputs.Export` and read it with `Fn::ImportValue` in another stack.
4. Attach a condition to an output to control whether it is created. A parameter definition has no `Condition` property.
5. Use a Lambda-backed custom resource when its provider must be invoked as the custom resource is created, updated, or deleted.

### Exam cues

- If the question says protect a database while updating other resources, think an explicit stack policy `Deny` for the database and an `Allow` for the intended updates, because `Deny` overrides an overlapping `Allow`.
- If the question says inspect metadata without applying it, think `cfn-get-metadata`, because it fetches and prints the metadata.
- If the question says process part of a template with a macro, think `Fn::Transform`, because `Fn::ImportValue` reads an exported output.
- If the question says create an output only when a condition is met, think a condition on the output, because parameter definitions do not support `Condition`.
- If the question says invoke a Lambda provider for custom resource creation, update, or deletion, think a Lambda-backed custom resource, because CloudFormation invokes its provider for those operations.

### Remember

- Once a stack policy is set, updates without an explicit `Allow` are denied.
- An explicit `Deny` overrides an overlapping `Allow`.
- `NotResource` can exclude a resource from an `Allow`, but AWS recommends an explicit `Deny` to protect it.

> **Trap:** A stack policy restricts resource update actions. Use IAM to control access to AWS actions and resources.
