---
title: "Deny conditions for tags and exceptions"
level: associate
order: 45
facts:
  - id: request-tag-values
    text: "The aws:RequestTag/key condition key compares the tag value passed in a request with the values in a policy, so a Deny can block values outside an approved set."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-requesttag
  - id: tag-support
    text: "aws:RequestTag is in the request context only when tags are passed in the request, so a condition on it works only for actions that support tags."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-requesttag
  - id: negated-missing-key
    text: "A negated condition operator, such as StringNotEquals, is also true when its condition key is missing from the request."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html
  - id: tag-policy-no-key
    text: "Enforcement of basic tag policy rules checks the values and capitalization of tags that are present; it does not block a resource created without the tag key."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies-enforcement.html
  - id: exempt-role
    text: "A Deny in an SCP can exempt a chosen role with a negated condition, such as StringNotLike, on aws:PrincipalArn."
    source: https://aws.amazon.com/blogs/security/how-to-use-service-control-policies-to-set-permission-guardrails-across-accounts-in-your-aws-organization/
  - id: conditions-and
    text: "All condition operators and keys in one policy statement are combined with a logical AND, so the statement applies only when every one of them matches."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-logic-multiple-context-keys-or-values.html
  - id: protect-tags
    text: "The ec2:DeleteTags action supports the aws:TagKeys condition key, so a Deny can protect a chosen tag key on EC2 resources."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ExamplePolicies_EC2.html
cards:
  - id: organizations-075
    q: "New EC2 instances may use only two values for the `Environment` tag. How can a service control policy block other values?"
    a: "Deny `ec2:RunInstances` with `StringNotEquals` on `aws:RequestTag/Environment` and the approved values.\nA launch without the tag is denied too, because a negated operator matches a missing key."
    facts: [request-tag-values, negated-missing-key]
  - id: organizations-076
    q: "The `CostCenter` tag must be mandatory on new resources and hold only approved values. Is enforcement of an AWS Organizations tag policy enough?"
    a: "No. Basic enforcement checks the values and capitalization of tags that are present, so it covers only the second need.\nAdd an SCP that denies creation when `aws:RequestTag/CostCenter` is null."
    trap: true
    facts: [tag-policy-no-key]
  - id: organizations-077
    q: "An SCP denies a change to security settings for everyone, but one central role must still make it. How is the role exempted?"
    a: "Add a condition to the Deny that excludes its ARN, with a negated operator on `aws:PrincipalArn`."
    facts: [exempt-role]
  - id: organizations-078
    q: "One SCP Deny statement has two conditions: the Region is not approved, and the instance type is not approved. A launch in an approved Region with an unapproved type succeeds. Why?"
    a: "Conditions in one statement are combined with AND, so both must match.\nWrite one Deny statement for each rule."
    trap: true
    facts: [conditions-and]
  - id: organizations-079
    q: "Teams must not remove the `DataOwner` tag from EC2 resources in member accounts. What can the organization use?"
    a: "An SCP that denies `ec2:DeleteTags` when `aws:TagKeys` contains `DataOwner`."
    facts: [protect-tags]
---
A service control policy (SCP) in AWS Organizations usually works through Deny statements with conditions. A small mistake in the condition lets a request through or blocks everyone. This section covers conditions on tags, exceptions for one role, and rules that must each be enforced.

### How it works

1. Write one Deny statement for each rule. Every condition in a statement must match before it denies.
2. To control tag values, compare `aws:RequestTag/<key>` with the approved values. To require the key, test it for null.
3. To protect a tag later, deny the action that removes it for that tag key.
4. To allow an exception, exclude the ARN of the role from the Deny.

### Exam cues

- If the question says resources are created without a required tag although a tag policy exists, think an SCP with a `Null` condition, because basic tag policy rules don't require keys.
- If the question says block a request that breaks any of several rules, think separate Deny statements, because conditions in one statement are combined with AND.
- If the question says only an administration role may do it, think `aws:PrincipalArn` in the Deny, because it excludes that role.

### Remember

- Conditions in one statement: AND. Several rules: several Deny statements.
- Tag policy: value and capitalization. SCP with `Null`: the key must exist.
- Exception for a role: negated `aws:PrincipalArn` in the Deny.

> **Trap:** Two negated conditions in one Deny do not mean "either one". The request is denied only when both are broken.
