---
title: Parameters, mappings, and conditions
level: associate
order: 20
facts:
  - id: parameters
    text: Parameters supplies typed inputs each time a stack is created or updated.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure
  - id: parameter-type
    text: Type is required for each parameter; a parameter without a Default needs an input value at
      creation.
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
    text: Mappings holds literal lookup values retrieved with Fn::FindInMap.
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
    text: "Fn::FindInMap looks up a value by mapping name, then by its outer and inner keys; an optional DefaultValue supplies a fallback when a key is absent."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-findinmap.html
  - id: mapping-ami
    text: "A CloudFormation mapping can associate AWS Regions with AMI IDs for lookup through Fn::FindInMap."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/mappings-section-structure.html#mappings-section-structure-multiple-values-example
  - id: parameter-list-types
    text: "CloudFormation supports String and CommaDelimitedList as parameter types."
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
cards:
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
---
Parameters, mappings, and conditions let one CloudFormation template serve different environments. Parameters are inputs, mappings are lookup tables, and conditions decide which resources or property values apply.

### How it works

1. Give every parameter a `Type`. Supply a `Default` or require an input at stack creation. Use `AllowedValues`, `AllowedPattern`, string length bounds, or numeric value bounds to reject unsuitable inputs. `ConstraintDescription` explains a constraint failure.
2. Use built-in pseudo parameters such as `AWS::Region`, `AWS::AccountId`, and `AWS::StackName` for deployment context. Read literal mapping values with `Fn::FindInMap`.
3. Attach a `Condition` to resources that should exist only in some environments. Use `Fn::If` for property values and return `AWS::NoValue` to omit a property.
4. To resolve an AMI from Parameter Store, use the SSM parameter type below. A stack operation resolves the key's latest value.

To create a Parameter Store parameter, declare an `AWS::SSM::Parameter` resource. To read an existing AMI parameter, use the SSM parameter type below. An `ssm` dynamic reference can also retrieve an existing plaintext `String` or `StringList` value.

The public path `/aws/service/ami-windows-latest` contains Windows AMI IDs. A stack update resolves the current value of an SSM parameter type.

### Exam cues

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

- An SSM parameter type resolves the key's latest value for a stack operation.
- `UsePreviousValue` preserves the SSM key, not the old resolved value.

> **Trap:** `UsePreviousValue` preserves the SSM parameter key, not its previously resolved value. A later stack operation can resolve a newer value for that key.
