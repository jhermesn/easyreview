---
title: Packaging, Deployments, and Resource Attributes
level: associate
order: 300
facts:
  - id: cli-package
    text: "The cloudformation package command uploads referenced local artifacts to Amazon S3 and returns a template with their S3 locations."
    source: https://docs.aws.amazon.com/cli/latest/reference/cloudformation/package.html#description
  - id: cli-deploy
    text: "The cloudformation deploy command creates and executes a change set by default; --no-execute-changeset stops before execution."
    source: https://docs.aws.amazon.com/cli/latest/reference/cloudformation/deploy.html#description
  - id: rds-endpoint-address
    text: "The Endpoint.Address attribute of an AWS::RDS::DBInstance contains the database connection endpoint."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-rds-dbinstance.html#Endpoint.Address-fn::getatt
  - id: getatt
    text: Fn::GetAtt returns a named resource attribute documented for that resource type.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-getatt.html#getatt-parameters
  - id: private-dns-name
    text: "PrivateDnsName is a return value of AWS::EC2::Instance that Fn::GetAtt reads, not a property that the template sets."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-ec2-instance.html#PrivateDnsName-fn::getatt
cards:
  - id: cloudformation-200
    q: "How does the AWS CLI prepare local artifacts referenced by a CloudFormation template?"
    a: "Run cloudformation package to upload the artifacts to S3 and produce a template with their S3 locations."
    facts: [cli-package]
  - id: cloudformation-201
    q: "How does aws cloudformation deploy apply a template by default?"
    a: "It creates and executes a change set. Use --no-execute-changeset to inspect it before execution."
    facts: [cli-deploy]
  - id: cloudformation-202
    q: "Which AWS::RDS::DBInstance attribute can CloudFormation retrieve for a database connection endpoint?"
    a: "Use Fn::GetAtt with Endpoint.Address."
    facts: [rds-endpoint-address, getatt]
  - id: cloudformation-275
    q: "A CloudFormation template sets `PrivateDnsName` under the properties of an `AWS::EC2::Instance`, and validation fails. How should the template use this name?"
    a: "Read it with `Fn::GetAtt`, for example in an output or in another resource.\nIt is an attribute that EC2 returns after creation. The resource reference page lists properties and return values separately."
    trap: true
    facts: [private-dns-name, getatt]
---
CloudFormation's CLI prepares local template artifacts and deploys templates, while intrinsic functions retrieve resource values. Think of `package` as preparing artifact locations, `deploy` as applying a change set, and `Fn::GetAtt` as reading a named resource attribute.

### How it works

1. Run `cloudformation package` to upload referenced local artifacts to Amazon S3 and return a template with their S3 locations.
2. Run `cloudformation deploy` to create and execute a change set by default.
3. Add `--no-execute-changeset` to stop the deployment before the change set executes.
4. Use `Fn::GetAtt` with a documented attribute name to retrieve that resource attribute.
5. For an `AWS::RDS::DBInstance`, use `Endpoint.Address` to retrieve its database connection endpoint.

### Exam cues

- If a template references local artifacts, think `cloudformation package`, because it uploads them to S3 and returns their S3 locations in a template.
- If a deployment should create and apply a change set by default, think `cloudformation deploy`, because it does both.
- If a change set should not execute yet, think `--no-execute-changeset`, because it stops before execution.
- If a template needs a documented resource attribute, think `Fn::GetAtt`, because it returns a named attribute.
- If a template needs an RDS database connection endpoint, think `Fn::GetAtt` with `Endpoint.Address`, because that attribute contains the endpoint.

### Remember

- `cloudformation deploy` creates and executes a change set by default.
- `--no-execute-changeset` stops before execution.
- `Endpoint.Address` is the connection endpoint attribute for `AWS::RDS::DBInstance`.
- Properties are inputs. Return values such as `PrivateDnsName` and `Endpoint.Address` are outputs, read with `Fn::GetAtt`.

> **Trap:** Do not assume `cloudformation deploy` pauses after creating a change set. By default, it executes the change set.
