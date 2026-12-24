---
title: Tag conditions and missing condition keys
level: associate
order: 105
facts:
  - id: request-versus-resource-tag
    text: "aws:RequestTag/key checks the tags sent in the request, while aws:ResourceTag/key checks the tags already on the resource. Some services support only their own version of the resource key."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html
  - id: ec2-resource-tag
    text: "EC2 actions such as StopInstances and TerminateInstances accept instance ARNs, so a policy can limit them to instances with a given tag through aws:ResourceTag/key or ec2:ResourceTag/key."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ExamplePolicies_EC2.html#iam-example-instances-specific
  - id: launch-request-tags
    text: "A policy on ec2:RunInstances with aws:RequestTag makes a launch fail when the caller does not send the required tags."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ExamplePolicies_EC2.html#iam-example-runinstances-tags
  - id: create-tags-extra-check
    text: "When a create call carries tags, EC2 also checks ec2:CreateTags. The condition key ec2:CreateAction can limit that permission to a create action, so the caller cannot retag existing resources."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/supported-iam-actions-tagging.html
  - id: launch-vpc
    text: "To allow launches in one VPC only, put a condition on ec2:Vpc, with the ARN of the VPC, on the subnet resource of ec2:RunInstances."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-policy-examples.html#subnet-ami-example-iam
  - id: get-secret-parameters
    text: "The GetSecretValue request of Secrets Manager carries a secret ID and optional version values, and no tags."
    source: https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html#API_GetSecretValue_RequestParameters
  - id: missing-key-rule
    text: "When a condition key is missing from the request, an ordinary operator does not match, but a negated operator such as StringNotEquals or ArnNotLike does."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html
  - id: forallvalues-missing
    text: "ForAllValues is also true when the request holds no value for the key. In an Allow, add a Null condition set to false so that the key must exist."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-single-vs-multi-valued-context-keys.html#reference_policies_condition-forallvalues
  - id: arn-wildcards
    text: "ArnEquals and ArnLike behave the same way: both compare the six parts of an ARN one by one and accept * and ? as wildcards. A value without wildcards matches only that ARN."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html#Conditions_ARN
  - id: principal-type-values
    text: "aws:PrincipalType holds a category such as Account, User, AssumedRole or FederatedUser."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html#principaltable
  - id: principal-service-name
    text: "aws:PrincipalServiceName holds the name of the AWS service principal that calls the resource directly, such as cloudtrail.amazonaws.com."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-principalservicename
cards:
  - id: iam-245
    q: "An IAM policy must let operators stop only the EC2 instances that already carry `env=dev`. Which condition key fits, `aws:RequestTag/env` or `aws:ResourceTag/env`?"
    a: "`aws:ResourceTag/env`, or `ec2:ResourceTag/env`.\nThe tag is on the instance. `aws:RequestTag` looks at tags that the caller sends, and a stop call sends none."
    trap: true
    facts: [request-versus-resource-tag, ec2-resource-tag]
  - id: iam-246
    q: "An IAM policy allows `secretsmanager:GetSecretValue` when `aws:RequestTag/team` matches the caller, and every read of a tagged secret is denied. Why?"
    a: "The request has no tags, so the key is missing and the condition does not match.\nUse a resource tag condition to test the tags on the secret."
    trap: true
    facts: [get-secret-parameters, request-versus-resource-tag, missing-key-rule]
  - id: iam-247
    q: "Developers may launch EC2 instances only with a `project` tag, and must not change the tags of existing instances. Which two controls does the IAM policy need?"
    a: "- A condition on `aws:RequestTag/project` for `ec2:RunInstances`.\n- `ec2:CreateTags` allowed only when `ec2:CreateAction` is `RunInstances`.\nEC2 checks `ec2:CreateTags` whenever a launch sends tags."
    facts: [launch-request-tags, create-tags-extra-check]
  - id: iam-248
    q: "An IAM policy must restrict EC2 launches to one VPC. Where does the condition go?"
    a: "On the subnet resource of `ec2:RunInstances`, with `ec2:Vpc` set to the ARN of the VPC.\nAny subnet of that VPC is then valid, without a list of subnets."
    facts: [launch-vpc]
  - id: iam-249
    q: "An IAM Deny statement uses `StringNotEquals` on a condition key that some requests do not include. What happens to those requests?"
    a: "They are denied. A negated operator matches when the key is missing.\nAdd `IfExists` or a `Null` check only if such requests must not match."
    trap: true
    facts: [missing-key-rule]
  - id: iam-250
    q: "An IAM Allow uses `ForAllValues:StringEquals` on `aws:TagKeys` to limit tag keys. A request without any tag succeeds. Why, and what fixes it?"
    a: "`ForAllValues` is true when there are no values to test.\nAdd a `Null` condition with `false` on the same key, so the key must be present."
    trap: true
    facts: [forallvalues-missing]
  - id: iam-251
    q: "An IAM condition uses `ArnLike` with `arn:aws:iam::111122223333:role/app-*`, but only the role `app-web` should match. What should change?"
    a: "Remove the wildcard and write the full ARN of `app-web`.\nChanging to `ArnEquals` alone does not help, because it accepts the same wildcards."
    trap: true
    facts: [arn-wildcards]
  - id: iam-252
    q: "A resource policy must accept calls only from AWS CloudTrail. Can `aws:PrincipalType` test for `cloudtrail.amazonaws.com`?"
    a: "No. `aws:PrincipalType` holds a category, such as `User` or `AssumedRole`.\nName the service in `Principal`, or test `aws:PrincipalServiceName`."
    facts: [principal-type-values, principal-service-name]
---

A condition compares a key in the request with a value in the policy. Two mistakes cause most surprises: testing the wrong kind of tag, and forgetting what happens when the key is not in the request at all.

### How it works

1. Decide where the tag is: on the caller, on the resource, or in the request that creates or tags something.
2. Pick the key that reads that place, and check that the action supports it.
3. Ask what the operator does when the key is missing.

| Key | Reads | Typical use |
| --- | --- | --- |
| `aws:PrincipalTag/key` | Tags of the caller | Attribute-based access |
| `aws:ResourceTag/key`, `ec2:ResourceTag/key` | Tags already on the resource | Stop or terminate tagged instances |
| `aws:RequestTag/key` | Tags sent in the request | Require a tag at creation |
| `aws:TagKeys` | Tag keys sent in the request | Limit which keys can be used |

| Key missing from the request | Result |
| --- | --- |
| `StringEquals`, `ArnLike` | Does not match |
| `StringNotEquals`, `ArnNotLike` | Matches |
| `ForAllValues:` operators | True |

### Exam cues

- If the question says existing instances with a tag, think `aws:ResourceTag` or `ec2:ResourceTag`, because the tag is on the resource and not in the request.
- If the question says every new instance must have a tag, think `aws:RequestTag` on `ec2:RunInstances` plus `ec2:CreateTags` limited by `ec2:CreateAction`, because a launch with tags needs both permissions.
- If the question says launch in one VPC only, think `ec2:Vpc` on the subnet, because the launch names a subnet and not a VPC.

### Remember

- `ec2:CreateTags` is checked only when the create request carries tags.
- `ForAllValues` in an Allow needs a `Null` check set to `false`.
- `ArnEquals` and `ArnLike` treat wildcards the same way.

> **Trap:** A Deny with `StringNotEquals` also hits requests that do not carry the key.
