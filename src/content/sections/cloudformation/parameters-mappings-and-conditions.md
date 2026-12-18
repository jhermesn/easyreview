---
title: Parameters, mappings, and conditions
level: associate
order: 20
facts:
  - id: conditional-output
    text: A CloudFormation condition can determine whether an output is created.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/conditions-section-structure.html#associate-conditions-with-outputs
  - id: condition-reference
    text: A CloudFormation condition can refer to another condition.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/conditions-section-structure.html#reference-conditions-in-other-conditions
  - id: parameter-condition
    text: CloudFormation parameter definitions do not support the Condition key.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure-properties
  - id: parameters
    text: Parameters supplies typed inputs each time a stack is created or updated.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure
  - id: parameter-type
    text: Every parameter needs a Type. At creation, an omitted input uses its template Default;
      without a Default, a value must be supplied.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure-syntax
  - id: constraints
    text: AllowedValues and AllowedPattern constrain allowed parameter values; MinLength and MaxLength
      constrain strings, and MinValue and MaxValue constrain numbers.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure-properties
  - id: constraint-message
    text: ConstraintDescription supplies an explanation when a parameter constraint is violated.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure-properties
  - id: pseudo
    text: AWS::Region, AWS::AccountId, and AWS::StackName are built-in pseudo parameters supplied by
      CloudFormation.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/pseudo-parameter-reference.html#pseudo-parameter-reference
  - id: mapping
    text: "Mappings stores literal values in two key levels; Fn::FindInMap retrieves a value using both keys."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/mappings-section-structure.html#mappings-section-structure
  - id: condition
    text: A Condition attached to a resource controls whether CloudFormation creates that resource.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/conditions-section-structure.html#associate-conditions-with-resources
  - id: if
    text: Fn::If selects a value based on a condition; returning AWS::NoValue removes the corresponding
      property.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/conditions-section-structure.html#using-fn-if-with-novalue
  - id: ssm-type
    text: AWS::SSM::Parameter::Value<AWS::EC2::Image::Id> takes a Parameter Store key and resolves its
      latest value for a stack operation.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-supplied-parameter-types.html#cloudformation-supplied-parameter-types
  - id: ssm-resource
    text: The AWS::SSM::Parameter resource creates a parameter in Systems Manager Parameter Store.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-ssm-parameter.html#aws-resource-ssm-parameter
  - id: ssm-plaintext-reference
    text: An ssm dynamic reference retrieves a plaintext String or StringList value from Parameter Store.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references-ssm.html#dynamic-references-ssm
  - id: ssm-existing
    text: UsePreviousValue on an SSM parameter type preserves the key, not its previously resolved value.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-supplied-parameter-types.html#cloudformation-supplied-parameter-types
  - id: public-ami
    text: AWS public Parameter Store parameters can supply current AMI IDs without a Region-to-AMI
      mapping.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-supplied-parameter-types.html#cloudformation-supplied-parameter-types
  - id: windows-ami-path
    text: "AWS publishes Windows AMI IDs as public parameters under /aws/service/ami-windows-latest."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-public-parameters-ami.html
  - id: findinmap-keys
    text: "Fn::FindInMap takes MapName, TopLevelKey, and SecondLevelKey to locate a value in a mapping; an optional DefaultValue supplies a fallback for a missing key."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-findinmap.html#w2aac24c25b7
  - id: mapping-ami
    text: "A CloudFormation mapping can associate AWS Regions with AMI IDs for lookup through Fn::FindInMap."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/mappings-section-structure.html#mappings-section-structure-multiple-values-example
  - id: parameter-list-types
    text: "CloudFormation input types include String, Number, List<Number>, and CommaDelimitedList; AWS-specific types accept identifiers for existing resources."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure-properties
  - id: parameter-keypair
    text: "AWS::EC2::KeyPair::KeyName is a CloudFormation AWS-specific parameter type for an EC2 key pair name."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-supplied-parameter-types.html#aws-specific-parameter-types-supported
  - id: pseudo-region
    text: "AWS::Region returns the Region where CloudFormation creates the stack."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/pseudo-parameter-reference.html#cfn-pseudo-param-region
  - id: pseudo-account
    text: "AWS::AccountId returns the ID of the account that owns the CloudFormation stack."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/pseudo-parameter-reference.html#cfn-pseudo-param-accountid
  - id: pseudo-stack-name
    text: "AWS::StackName returns the name of the CloudFormation stack."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/pseudo-parameter-reference.html#cfn-pseudo-param-stackname
  - id: pseudo-predefined
    text: "CloudFormation defines pseudo parameters, so a template does not declare them as inputs."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/pseudo-parameter-reference.html#pseudo-parameter-reference
  - id: parameter-invalid-dependent
    text: "DependentParameter is not a supported CloudFormation parameter type."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure-properties
  - id: ssm-type-resolution
    text: "CloudFormation Systems Manager parameter types take a Parameter Store key and resolve its latest value for stack operations."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-supplied-parameter-types.html#cloudformation-supplied-parameter-types-overview
  - id: condition-evaluation
    text: "CloudFormation evaluates conditions during stack creation and reevaluates them before changing resources during stack updates."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/conditions-section-structure.html#conditions-section-structure-overview
  - id: aws-input-validation
    text: "AWS-specific parameter types require valid resource identifiers from the deployment account and Region; supported types offer existing values in the CloudFormation console."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-supplied-parameter-types.html#cloudformation-supplied-parameter-types-overview
  - id: ami-region
    text: "An Amazon EC2 AMI belongs to a particular Region, so a template must select an AMI available in its deployment Region."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html
cards:
  - id: cloudformation-213
    q: Can a CloudFormation template conditionally create an output and combine existing conditions?
    a: Yes. Attach a condition to the output and reference conditions within another condition.
    facts: [conditional-output, condition-reference]
  - id: cloudformation-214
    q: Can a CloudFormation parameter definition use a Condition key to appear only in some deployments?
    a: No. Parameter definitions do not support the Condition key. Use parameter values in conditions on resources or outputs.
    facts: [parameter-condition, conditional-output, condition]
  - id: cloudformation-029
    q: How do CloudFormation parameters, pseudo parameters, and mappings differ?
    a: Parameters are supplied inputs. Pseudo parameters such as AWS::Region come from CloudFormation.
      Mappings are literal lookup tables read with Fn::FindInMap.
    facts:
      - parameters
      - pseudo
      - mapping
  - id: cloudformation-030
    q: How can a CloudFormation template create a resource only for a production environment?
    a: Define a condition using the environment input and attach it with Condition. Use Fn::If for
      conditional property values and AWS::NoValue to remove a property.
    facts:
      - condition
      - if
  - id: cloudformation-054
    q: A CloudFormation template must serve test and production without manual edits. Which features
      select values and resources?
    a: Parameters supply inputs, mappings supply lookup values, and conditions control resource
      creation.
    facts:
      - parameters
      - mapping
      - condition
  - id: cloudformation-056
    q: CloudFormation stacks must resolve a current AMI without hardcoded IDs. What parameter type
      should they use?
    a: AWS::SSM::Parameter::Value<AWS::EC2::Image::Id> with an AWS public Parameter Store key.
      UsePreviousValue preserves the key, so a later operation can resolve a newer AMI.
    trap: true
    facts:
      - ssm-type
      - public-ami
      - ssm-existing
  - id: cloudformation-066
    q: A CloudFormation template must reject an environment outside an approved list and explain the
      error. What should the team set?
    a: AllowedValues and ConstraintDescription on the parameter. Use AllowedPattern for a string
      pattern, length bounds for strings, and value bounds for numbers.
    facts:
      - constraints
      - constraint-message
  - id: cloudformation-136
    q: A CloudFormation template needs a new Parameter Store parameter, while another template reads an existing AMI parameter. Which features serve each need?
    a: Use an AWS::SSM::Parameter resource to create the parameter. Use AWS::SSM::Parameter::Value<AWS::EC2::Image::Id> to read an existing AMI value.
    facts:
      - ssm-resource
      - ssm-type
  - id: cloudformation-139
    q: A CloudFormation template needs a plaintext String value from an existing Systems Manager Parameter Store parameter. Which dynamic reference can retrieve it?
    a: Use an ssm dynamic reference to the existing parameter.
    facts:
      - ssm-plaintext-reference
  - id: cloudformation-188
    q: "How can a CloudFormation stack resolve a newer public Windows AMI ID?"
    a: "Use a Windows public AMI parameter and update the stack so CloudFormation resolves its latest value."
    facts: [windows-ami-path, ssm-type, ssm-existing]
  - id: cloudformation-206
    q: "How does CloudFormation Fn::FindInMap select a value, and what can handle a missing key?"
    a: "Supply the mapping name and its two keys. An optional DefaultValue provides a fallback."
    facts: [findinmap-keys]
  - id: cloudformation-207
    q: "How can a CloudFormation template look up an AMI ID for its deployment Region?"
    a: "Use Fn::FindInMap with a Region-keyed mapping."
    facts: [mapping-ami]
  - id: cloudformation-208
    q: "Which CloudFormation parameter types accept a string and a comma-separated list?"
    a: "Use String and CommaDelimitedList, respectively."
    facts: [parameter-list-types]
  - id: cloudformation-209
    q: "Which CloudFormation parameter type accepts the name of an existing EC2 key pair?"
    a: "AWS::EC2::KeyPair::KeyName."
    facts: [parameter-keypair]
  - id: cloudformation-210
    q: "Which CloudFormation pseudo parameters identify the stack Region, account and name?"
    a: "AWS::Region, AWS::AccountId and AWS::StackName. CloudFormation supplies them without input declarations."
    facts: [pseudo-region, pseudo-account, pseudo-stack-name, pseudo-predefined]
  - id: cloudformation-211
    q: "Is DependentParameter a valid CloudFormation parameter type?"
    a: "No. Choose a supported type such as String or AWS::EC2::KeyPair::KeyName."
    facts: [parameter-invalid-dependent, parameter-list-types, parameter-keypair]
  - id: cloudformation-212
    q: "What does a CloudFormation Systems Manager parameter type resolve during a stack operation?"
    a: "It resolves the current Parameter Store value for the supplied key."
    facts: [ssm-type-resolution]
  - id: cloudformation-215
    q: "When does CloudFormation reevaluate template conditions during a stack update?"
    a: "Before modifying resources. The updated condition results determine which conditional entities apply."
    facts: [condition-evaluation]
  - id: cloudformation-216
    q: "A CloudFormation application template should reject a VPC identifier that does not exist in the deployment account and Region. What kind of parameter should it use?"
    a: "Use an AWS-specific parameter type for the resource. Supported types also provide console selections from the target account and Region."
    facts: [aws-input-validation]
  - id: cloudformation-219
    q: "An application template deployed with CloudFormation in another Region cannot use its original EC2 AMI ID. What should the developer check?"
    a: "Select an AMI available in the target Region. AMIs are specific to a Region."
    facts: [ami-region]
  - id: cloudformation-234
    q: "When creating an AWS CloudFormation nested stack, must the parent supply a child parameter that has a template Default?"
    a: "No. The child uses its template default when that input is omitted. Parameters without defaults need supplied values."
    facts: [parameter-type]
revised:
  - date: 2026-12-18
    note: "Clarified how omitted parameter inputs use template defaults at stack creation."
    cards: []
  - date: 2026-12-17
    note: "Expanded template input types, condition composition and evaluation, and Region-specific resource selection."
    cards: []
---
Parameters, mappings, and conditions let one CloudFormation template serve different environments. Parameters are inputs, mappings are lookup tables, and conditions decide which resources or property values apply.

### How it works

1. Give every parameter a `Type`. An omitted input uses its template `Default`; without a default, require an input at stack creation. Use `AllowedValues`, `AllowedPattern`, string length bounds, or numeric value bounds to reject unsuitable inputs. `ConstraintDescription` explains a constraint failure.
   Common input types are `String`, `Number`, `List<Number>`, and `CommaDelimitedList`. AWS-specific types validate existing resource identifiers in the deployment account and Region and offer console selections for supported types.
2. Use built-in pseudo parameters such as `AWS::Region`, `AWS::AccountId`, and `AWS::StackName` for deployment context. Read two-level literal mappings with `Fn::FindInMap`, supplying `MapName`, `TopLevelKey`, and `SecondLevelKey`. AMIs are Region-specific, so select an image available in the target Region.
3. Conditions are evaluated during creation and reevaluated before resource changes during updates. Use `Fn::Equals` to compare values, `Fn::And` or `Fn::Or` to combine conditions, and `Fn::Not` to invert a result. Attach a `Condition` to resources that should exist only in some environments. Use `Fn::If` for property values and return `AWS::NoValue` to omit a property.
4. To resolve an AMI from Parameter Store, use the SSM parameter type below. A stack operation resolves the key's latest value.

To create a Parameter Store parameter, declare an `AWS::SSM::Parameter` resource. To read an existing AMI parameter, use the SSM parameter type below. An `ssm` dynamic reference can also retrieve an existing plaintext `String` or `StringList` value.

The public path `/aws/service/ami-windows-latest` contains Windows AMI IDs. A stack update resolves the current value of an SSM parameter type.

### Exam cues

- If the question says show a stack output only for some inputs, think a condition on the output, because conditions control whether outputs are created.
- If the question says conditionally define a parameter, think parameter definitions do not support `Condition`, because conditions apply to resources and outputs instead.
- If the question says combine existing conditions, think a condition that references other conditions, because CloudFormation supports composing them.
- If the question says retrieve the stack Region, account ID or name without an input, think pseudo parameters, because CloudFormation supplies these values.
- If the question says use a current Parameter Store value in a stack, think a Systems Manager parameter type, because CloudFormation resolves the supplied key during the stack operation.
- If the question says select a value from a mapping with a fallback, think `Fn::FindInMap`, because its mapping name and two keys select the value and `DefaultValue` handles a missing key.
- If the question says use a Region-specific AMI from a template table, think a Region-keyed mapping and `Fn::FindInMap`, because the lookup selects the AMI for that Region.
- If the question says accept a list or an existing EC2 key pair as a CloudFormation input, think `CommaDelimitedList` or `AWS::EC2::KeyPair::KeyName`, because both are supported parameter types.
- If the question says one template must serve test and production, think parameters and conditions, because inputs and conditional resources avoid manual template edits.
- If the question says a string input must match an approved pattern, think `AllowedPattern`, because the parameter constraint rejects other values.
- If the question says current AMI IDs must work across Regions, think an SSM parameter type with an AWS public parameter key, because the stack operation resolves the value.
- If the question says create a Parameter Store parameter, think `AWS::SSM::Parameter` resource, because an SSM parameter type reads an existing key instead.

### Remember

- `Fn::And` requires all combined conditions to be true; `Fn::Or` requires at least one.
- An SSM parameter type resolves the key's latest value for a stack operation.
- `UsePreviousValue` preserves the SSM key, not the old resolved value.

> **Trap:** `UsePreviousValue` preserves the SSM parameter key, not its previously resolved value. A later stack operation can resolve a newer value for that key.
