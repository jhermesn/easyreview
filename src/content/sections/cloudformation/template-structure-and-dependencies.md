---
title: Template structure and dependencies
level: associate
order: 10
facts:
  - id: stackset-cli-instances
    text: With the AWS CLI (aws cloudformation), create a StackSet before creating its stack instances in target accounts and Regions.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-getting-started-create-self-managed.html#stacksets-getting-started-self-managed-cli
  - id: resource-charges
    text: "Resources created by CloudFormation incur their applicable service charges."
    source: https://aws.amazon.com/cloudformation/pricing/
  - id: template-version-control
    text: "CloudFormation templates are text files, so a version control system can track changes to them, and an earlier version can be used to reverse a change to the infrastructure."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html#welcome-easily-control-and-trach-changes
  - id: template-stack
    text: CloudFormation provisions and manages a stack of resources from a JSON or YAML template.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html#Welcome
  - id: required-resources
    text: Resources is the only required template section.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html#template-anatomy
  - id: logical-id
    text: "A template resource declaration uses a logical ID, type, and properties; the logical ID identifies it inside the template, while a physical ID identifies the created resource outside the template."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-physical-id
  - id: optional-sections
    text: Parameters, Mappings, Conditions, Outputs, Metadata, Rules, and Transform are optional
      template sections.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html#template-anatomy
  - id: outputs
    text: "Each CloudFormation output defines a Value to return and may include a Description explaining that value."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/outputs-section-structure.html#outputs-section-structure-output-fields
  - id: ref
    text: Ref returns a parameter value or the resource-specific identifying value documented for a
      resource.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-ref.html#ref-return-value
  - id: getatt
    text: Fn::GetAtt returns a named resource attribute documented for that resource type.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-getatt.html#getatt-parameters
  - id: sub
    text: Fn::Sub replaces variables in a string using parameter values, resource identifiers,
      attributes, or a variable map.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-sub.html#intrinsic-function-reference-sub
  - id: join
    text: Fn::Join combines a list of strings with a specified separator.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-join.html#intrinsic-function-reference-join
  - id: implicit-order
    text: "A resource reference through Ref, GetAtt, or Sub creates an implicit dependency: the
      referenced resource is created and updated first and deleted last."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-dependson.html#aws-attribute-dependson
  - id: explicit-order
    text: "DependsOn accepts one logical ID or a list of logical IDs; CloudFormation creates the dependent resource after all named prerequisites have been created."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-dependson.html#aws-attribute-dependson
  - id: infrastructure-composer
    text: "AWS Infrastructure Composer visualizes and builds CloudFormation templates on a drag-and-drop canvas; support for its standalone console ended on December 21, 2026. The full experience stays in the AWS Toolkit for VS Code, and a new visual editor replaced it on the console pages that embedded it."
    source: https://docs.aws.amazon.com/infrastructure-composer/latest/dg/what-is-composer.html#what-is-composer
  - id: generated-names
    text: "If a template omits a resource name, CloudFormation generates a unique physical ID; custom names must be unique across active stacks, so a reused template must change or drop them."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-name.html
  - id: stack-updates
    text: "A CloudFormation stack update compares the submitted template and parameters with the stack's current template and parameters to determine resource changes."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatereplacepolicy.html#aws-attribute-updatereplacepolicy
  - id: s3-website-config
    text: "The WebsiteConfiguration of an AWS::S3::Bucket can set website index and error documents."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-s3-bucket-websiteconfiguration.html#aws-properties-s3-bucket-websiteconfiguration-properties
  - id: describe-outputs
    text: "Stack outputs can be read in the CloudFormation console Outputs tab or retrieved with the describe-stacks command."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/outputs-section-structure.html
  - id: gateway-dependency
    text: "An EC2 instance with a public IP in a template that creates its VPC and internet gateway depends on the VPC gateway attachment."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-dependson.html#gatewayattachment
  - id: resource-import
    text: "CloudFormation resource import brings supported existing resources into a stack without recreating them."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources.html
  - id: drift-comparison
    text: "CloudFormation drift detection compares actual resource settings with the expected stack configuration."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html
  - id: template-s3-url
    text: "CloudFormation can create a stack using the S3 URL of a template file."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-create-stack.html#create-stack
  - id: lambda-inline-code
    text: "The Code.ZipFile property of AWS::Lambda::Function accepts inline Python or Node.js code."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-lambda-function-code.html#cfn-lambda-function-code-zipfile
  - id: lambda-handler
    text: "The Handler property of AWS::Lambda::Function identifies the function entry point in code."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-lambda-function.html#cfn-lambda-function-handler
  - id: sam-codeuri
    text: "The AWS SAM AWS::Serverless::Function CodeUri property identifies function code using an S3 URI, a local path, or a FunctionCode object."
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-function.html#sam-function-codeuri
  - id: ec2-launch-properties
    text: "AWS::EC2::Instance uses ImageId to choose the AMI and InstanceType to choose the instance type."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-ec2-instance.html#aws-resource-ec2-instance-properties
  - id: parameter-interface
    text: "AWS::CloudFormation::Interface metadata organizes parameter groups and display labels in the CloudFormation console; CLI and API calls do not use that metadata."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-cloudformation-interface.html
  - id: property-reference
    text: "CloudFormation resource reference pages specify a property’s type, whether it is required, and the update behavior of changing it."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-s3-bucket.html#aws-resource-s3-bucket-properties
  - id: custom-provisioning
    text: "A CloudFormation custom resource delegates provisioning that native resource types cannot express to provider code during stack creation, relevant updates, and deletion."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html#template-custom-resources
  - id: custom-declaration
    text: "A template declares a custom resource with Type set to AWS::CloudFormation::CustomResource or Custom::<name>; its required ServiceToken property identifies the Lambda function or SNS topic receiving provider requests."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html#template-custom-resources
cards:
  - id: cloudformation-232
    q: Which AWS CLI cloudformation operations deploy a new StackSet to target accounts and Regions?
    a: Create the StackSet, then use create-stack-instances to deploy to the targets.
    facts: [stackset-cli-instances]
  - id: cloudformation-164
    q: "How can a team track revisions to CloudFormation infrastructure templates?"
    a: "Store the templates in a version control system."
    facts: [template-version-control]
  - id: cloudformation-028
    q: Which section must a CloudFormation template contain, and what does it define?
    a: Resources. It defines each resource with a logical ID, type, and configuration properties.
    facts:
      - required-resources
      - logical-id
  - id: cloudformation-031
    q: How does CloudFormation order resources when resource A references resource B?
    a: B is created and updated before A, and deleted after A. Use DependsOn for an explicit dependency
      when no reference establishes it.
    facts:
      - implicit-order
      - explicit-order
  - id: cloudformation-063
    q: A CloudFormation template needs a generated resource attribute rather than its identifying value.
      Which function should the team choose?
    a: Fn::GetAtt. Ref returns the resource-specific identifying value; GetAtt reads a named attribute.
    facts:
      - ref
      - getatt
  - id: cloudformation-064
    q: Two CloudFormation resources have no reference between them, but one must finish creation first.
      What should the team add?
    a: DependsOn on the dependent resource. It establishes the missing order.
    facts:
      - explicit-order
  - id: cloudformation-065
    q: A team needs to provision and manage the same infrastructure from a reusable definition. What
      should it use?
    a: Use an AWS CloudFormation JSON or YAML template to provision and manage a stack of resources.
    facts:
      - template-stack
  - id: cloudformation-155
    q: A CloudFormation deployment has resources that must be created in a specific order. How can
      the template express that requirement?
    a: Use resource references for implicit dependencies, or DependsOn to specify an explicit
      dependency.
    facts: [implicit-order, explicit-order]
  - id: cloudformation-158
    q: "A CloudFormation template sets BucketName: app-logs. Deploying it as a second stack in the same account fails. What change lets the template be reused?"
    a: "**Remove the custom name.** CloudFormation then generates a unique physical ID; custom names must be unique across active stacks."
    facts: [generated-names]
  - id: cloudformation-159
    q: "An AWS CloudFormation stack already manages an application environment. How should a team apply a revised template to that environment?"
    a: "Update the existing stack with the revised template. CloudFormation uses differences from the stack's current template and parameters to determine resource changes."
    facts: [stack-updates]
  - id: cloudformation-176
    q: "How can CloudFormation adopt a supported existing resource without recreating it?"
    a: "Import the resource into a stack."
    facts: [resource-import]
  - id: cloudformation-177
    q: "How can CloudFormation identify changes made outside a stack?"
    a: "Run drift detection to compare actual settings with the expected configuration."
    facts: [drift-comparison]
  - id: cloudformation-179
    q: "A CloudFormation template creates a VPC, internet gateway and public EC2 instance. What ordering does the instance need?"
    a: "Add DependsOn for the VPC gateway attachment."
    facts: [gateway-dependency, explicit-order]
  - id: cloudformation-203
    q: "How can CloudFormation create a stack from a template already stored in S3?"
    a: "Supply the S3 URL of the template."
    facts: [template-s3-url]
  - id: cloudformation-204
    q: "Where can a CloudFormation AWS::Lambda::Function template put inline Python code, and how is its entry point selected?"
    a: "Put the source in Code.ZipFile and identify the entry point with Handler."
    facts: [lambda-inline-code, lambda-handler]
  - id: cloudformation-205
    q: "Which AWS SAM function property identifies the location of function code?"
    a: "CodeUri on AWS::Serverless::Function."
    facts: [sam-codeuri]
  - id: cloudformation-220
    q: "How does a CloudFormation resource logical ID differ from its physical ID?"
    a: "The logical ID identifies the declaration within the template. The physical ID identifies the resource that was created."
    facts: [logical-id]
  - id: cloudformation-221
    q: "An application resource in CloudFormation must wait for several resources that it does not reference. How can the template express those prerequisites?"
    a: "Set DependsOn to a list of their logical IDs. CloudFormation creates the application resource after all listed resources are created."
    facts: [explicit-order]
  - id: cloudformation-222
    q: "Which CloudFormation output fields hold the returned data and explain its purpose?"
    a: "Value holds the returned data; the optional Description explains it."
    facts: [outputs]
  - id: cloudformation-224
    q: "Which AWS::EC2::Instance properties select the AMI and instance type in a CloudFormation template?"
    a: "ImageId selects the AMI; InstanceType selects the instance type."
    facts: [ec2-launch-properties]
  - id: cloudformation-238
    q: "An AWS CloudFormation application template needs provisioning logic that no native resource type supports. Which feature lets the developer supply that logic?"
    a: "A custom resource. Its provider code performs the work as part of the stack lifecycle."
    facts: [custom-provisioning]
  - id: cloudformation-239
    q: "How does an AWS CloudFormation template declare a custom resource and select the provider that handles it?"
    a: "Set Type to AWS::CloudFormation::CustomResource or Custom::<name>, and set ServiceToken to the provider Lambda function or SNS topic ARN."
    facts: [custom-declaration]
diagrams:
  - id: cfn-dependency-order
    title: Create dependencies before their consumers
    width: 840
    height: 210
    nodes:
      - id: network
        label: Network resource
        icon: res-gear
        info: CloudFormation creates the referenced resource first and deletes it last.
        x: 25
        y: 65
        w: 200
        h: 72
        tone: mgmt
      - id: compute
        label: Dependent resource
        icon: res-gear
        info: Ref, GetAtt, Sub, or DependsOn establishes ordering.
        x: 310
        y: 65
        w: 200
        h: 72
        tone: mgmt
      - id: stack
        label: Stack resources
        icon: res-cloudformation-stack
        info: Independent resource operations can run in parallel.
        x: 595
        y: 65
        w: 200
        h: 72
        tone: mgmt
    edges:
      - from: network
        to: compute
        step: 1
      - from: compute
        to: stack
        step: 2
    steps:
      - Create the referenced resource before its dependent.
      - Complete the remaining stack resources according to their dependencies.
revised:
  - date: 2026-12-18
    note: "Added custom resource provisioning and the template fields that select its provider."
    cards: []
  - date: 2026-12-17
    note: "Expanded template resource identifiers, explicit dependencies, output fields, parameter presentation, and property reference guidance."
    cards: []
  - date: 2026-12-09
    note: Support for the standalone Infrastructure Composer console ended on December 21, 2026, not December 7.
---
CloudFormation turns a JSON or YAML template into a stack, a group of resources managed together. The template describes the resources; references tell CloudFormation which operations must happen first.

### How it works

1. Define resources under `Resources`. A logical ID is the name used to refer to a resource inside the template; a physical ID identifies the created resource outside the template. Resource property references document types, required status, and update behavior. For `AWS::EC2::Instance`, `ImageId` selects the AMI and `InstanceType` selects the instance type.
2. Supply optional inputs and logic using the sections below.
3. Use `Ref` for a parameter value or a resource's identifying value, and `Fn::GetAtt` for a documented attribute. Use `Fn::Sub` to substitute string variables, `Fn::Join` to join strings with a separator, or `Fn::Split` to turn a delimited string into a list.
4. CloudFormation follows dependencies and runs independent operations in parallel. A referenced resource is created and updated first, then deleted last. Add `DependsOn` when the required order has no reference. It accepts a logical ID or a list and waits for every named prerequisite to be created.
5. To change an existing environment, update its stack with the revised template or parameters. CloudFormation compares them with the stack's current template and parameters to determine resource changes.

| Section | Purpose |
|---|---|
| Parameters | Inputs supplied for creation or update |
| Mappings | Lookup tables |
| Conditions | Decide whether resources exist or properties get values |
| Outputs | Return a `Value` with an optional `Description` |
| Metadata | Additional information; `AWS::CloudFormation::Interface` groups and labels console parameters |
| Rules | Validate parameters together |
| Transform | Optional template section |

Read completed stack outputs in the console **Outputs** tab or with `describe-stacks`. Interface metadata only affects console presentation.

A public EC2 instance in a template that also creates its VPC and internet gateway needs `DependsOn` on the gateway attachment. Resource import adopts supported resources, while drift detection compares actual settings with the expected configuration.

A custom resource includes provider code in stack provisioning when native resource types cannot express the required work. Declare it as `AWS::CloudFormation::CustomResource` or `Custom::<name>`, and use `ServiceToken` to select the Lambda function or SNS topic that receives requests.

### Exam cues

- If the question says deploy a new StackSet using the CLI, think create the StackSet and then its stack instances, because the instances deploy stacks to the selected targets.
- If the question says embed Lambda Python or Node.js source in CloudFormation, think `Code.ZipFile` and `Handler`, because they hold the source and select its entry point.
- If the question says locate AWS SAM function code, think `CodeUri`, because it identifies a local path or S3 location.
- If the question says adopt an existing supported resource, think resource import, because it brings the resource under stack management without recreating it. An S3 bucket WebsiteConfiguration can set index and error documents, and describe-stacks returns outputs.
- If the question says CloudFormation created resources, think their usual service charges, because provisioning does not remove those charges.
- If the question says track infrastructure template changes, think version control for CloudFormation templates, because it records revisions.
- If the question says a template must return a generated resource attribute, think `Fn::GetAtt`, because `Ref` returns the identifying value for that resource type.
- If the question says two resources must be ordered without referencing each other, think `DependsOn`, because independent operations can run in parallel.
- If the question says an existing environment needs revised resource definitions, think a stack update, because CloudFormation applies differences from the submitted template and parameters.

### Remember

- `Resources` is the only required section.
- Creation order reverses for deletion: dependents go first.

> **Trap:** Ref does not always return an ARN. Its return value depends on the resource type.
