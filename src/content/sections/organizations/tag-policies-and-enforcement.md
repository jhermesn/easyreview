---
title: Tag policies, SCP conditions and bulk remediation
level: professional
order: 110
facts:
  - id: organizations-tagging-scope
    text: Basic compliance rules in a tag policy can enforce tag key capitalization and allowed values on chosen resource types, but do not stop resources created without the tag.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies-enforcement.html
  - id: organizations-tagging-iac
    text: The Required tag key capability of tag policies checks CloudFormation, Terraform and Pulumi deployments for missing tags and can warn or block them.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/enforce-required-tag-keys-iac.html
  - id: organizations-tagging-operators
    text: In tag policy inheritance, @@assign overwrites inherited values, @@append adds to them and @@remove deletes chosen ones.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/policy-operators.html
  - id: organizations-tagging-lock
    text: Setting @@operators_allowed_for_child_policies to @@none in a parent policy stops child OUs and accounts from changing that value.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/policy-operators.html
  - id: organizations-tagging-null
    text: An SCP can deny ec2:RunInstances when a required tag is absent from the request, using a Null condition on aws:RequestTag.
    source: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/implementing-and-enforcing-tagging.html
  - id: organizations-tagging-keys
    text: The aws:TagKeys condition key controls which tag keys a request can use, and is in the request context only if the operation supports passing tags.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-tagkeys
  - id: organizations-tagging-ec2-create
    text: Only some EC2 resource-creating actions accept tags at creation, and those that do also need permission for ec2:CreateTags, which can be limited with ec2:CreateAction.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/supported-iam-actions-tagging.html
  - id: organizations-tagging-protect
    text: An SCP can deny tagging actions such as ec2:CreateTags and ec2:DeleteTags when the principal's tag does not match, so users cannot change tags used for authorization.
    source: https://aws.amazon.com/blogs/security/securing-resource-tags-used-for-authorization-using-service-control-policy-in-aws-organizations/
  - id: organizations-tagging-report
    text: Tag policy compliance reports omit resources that never had a tag, and Resource Explorer finds untagged resources with the query tag:none.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies-report-tagging-compliance.html
  - id: organizations-tagging-config
    text: The AWS Config required-tags rule checks up to 6 tags, does not prevent creation, and cannot use the AWS-SetRequiredTags document as remediation.
    source: https://docs.aws.amazon.com/config/latest/developerguide/required-tags.html
  - id: organizations-tagging-org-rule
    text: Organization Config rules deploy a rule to all accounts, including new ones, one Region at a time, through the API or CLI.
    source: https://docs.aws.amazon.com/config/latest/developerguide/config-rule-multi-account-deployment.html
  - id: organizations-tagging-editor
    text: Tag Editor searches for resources with or without a tag and adds, changes or deletes tags in bulk.
    source: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/implementing-and-enforcing-tagging.html
  - id: organizations-tagging-forall
    text: "ForAllValues with aws:TagKeys is true when every tag key in the request is in the policy list, and also when the request has no tag keys, so an Allow should add a Null check."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-single-vs-multi-valued-context-keys.html
  - id: organizations-tagging-forany
    text: "ForAnyValue is true when at least one key in the request matches a value in the policy."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-single-vs-multi-valued-context-keys.html
cards:
  - id: organizations-061
    q: An AWS Organizations tag policy enforces allowed values for CostCenter on EC2. Can a user still launch an instance with no CostCenter tag?
    a: "Yes. Basic compliance rules check tags that are supplied.\nAdd an SCP that denies the launch when the tag is missing."
    trap: true
    facts: [organizations-tagging-scope, organizations-tagging-null]
  - id: organizations-062
    q: Teams deploy with CloudFormation and Terraform. Which AWS Organizations tag policy capability warns or blocks deployments that lack mandatory tags, before resources are created?
    a: "**Required tag key** checks for infrastructure as code."
    facts: [organizations-tagging-iac]
  - id: organizations-063
    q: A root tag policy in AWS Organizations defines allowed values, and child OUs must not change them. How do you lock them?
    a: "Set `@@operators_allowed_for_child_policies` to `[\"@@none\"]` on that setting."
    facts: [organizations-tagging-lock]
  - id: organizations-064
    q: A child OU tag policy in AWS Organizations must add one allowed value without dropping the inherited ones. Which operator does this?
    a: "`@@append`.\n`@@assign` would replace the inherited list."
    facts: [organizations-tagging-operators]
  - id: organizations-065
    q: An SCP denies an EC2 create action unless the request carries a tag. One creating action cannot accept tags at creation. What happens to calls to that action?
    a: "They are denied: the request has no tag, so the `Null` condition matches.\nScope the statement to actions that accept tags on create, and test each one."
    trap: true
    facts: [organizations-tagging-null, organizations-tagging-ec2-create]
  - id: organizations-066
    q: Access in AWS depends on a resource tag. How do you stop member-account users from retagging resources to gain access?
    a: "An **SCP** that denies the tagging actions unless the principal's authorization tag matches."
    facts: [organizations-tagging-protect]
  - id: organizations-067
    q: An AWS Organizations tag policy report shows no violations, but some resources have never been tagged. How do you find them?
    a: "Search **AWS Resource Explorer** with `tag:none`.\nThe report omits resources that never had a tag."
    trap: true
    facts: [organizations-tagging-report]
  - id: organizations-068
    q: "The AWS Config required-tags rule must run in every account of an organization in two Regions, including accounts added later. How is it deployed?"
    a: "As an **organization Config rule**, created with the API or CLI.\nEach deployment covers one Region, so repeat it in the second one."
    facts: [organizations-tagging-org-rule]
  - id: organizations-069
    q: Hundreds of existing AWS resources need the same tag added by hand-driven selection. Which console tool does this in bulk?
    a: "**Tag Editor**."
    facts: [organizations-tagging-editor]
  - id: organizations-074
    q: "An IAM policy uses `ForAllValues:StringEquals` on `aws:TagKeys` with two mandatory keys. Does it force each request to carry both tags?"
    a: "No. It only checks that the request has no other keys, and it is also true for a request with no tags.\nTo require a tag, test `aws:RequestTag/<key>` with a `Null` condition, one for each mandatory key."
    trap: true
    facts: [organizations-tagging-forall, organizations-tagging-null]
---

Tags drive cost reports and tag-based access, so they need to be consistent and present. No single tool does both: tag policies standardize, service control policies (SCPs) require and protect, and search and Config tools fix what already exists.

### How it works

1. Write a tag policy with the key's capitalization and allowed values. Review the compliance report before turning on enforcement for chosen resource types.
2. Shape inheritance: parents set values and decide which operators children may use.
3. Require the tag at creation with an SCP, using a `Null` condition on `aws:RequestTag`, and limit keys with `aws:TagKeys`.
   `aws:TagKeys` has many values, so it needs a set operator. `ForAllValues` means no key outside the list, and `ForAnyValue` means at least one key from the list. Neither requires every listed key.
4. Protect tags that control access or cost by denying the tagging actions to everyone but the intended principals.
5. Give early feedback in infrastructure as code with Required tag key checks.
6. Find and repair existing resources with Resource Explorer, Tag Editor and Config rules.

| Need | Tool |
| --- | --- |
| Consistent spelling and values | Tag policy |
| Block creation without a tag | SCP condition |
| Warn or block in a deployment pipeline | Required tag key checks |
| Detect missing tags across accounts | Organization Config rule |
| Bulk fix | Tag Editor |

### Exam cues

- If the question says standardize tag values across accounts, think tag policy, because it defines capitalization and allowed values.
- If the question says no resource may be created without a tag, think SCP with a `Null` condition, because tag policy basic rules ignore missing tags.
- If the question says stop users editing access tags, think an SCP on the tagging actions, because identity policies in each account can be changed locally.
- If the question says untagged resources, think Resource Explorer `tag:none`, because the tag policy report skips them.

### Remember

- Operators: `@@assign` replaces, `@@append` adds, `@@remove` deletes, `@@none` locks.
- `required-tags` checks up to 6 tags and needs a custom remediation document.
- `ForAllValues` is also true when the request has no tag keys.
- Organization Config rules are created per Region by API or CLI.

> **Trap:** Enforcement in a tag policy does not make a tag mandatory on ordinary API calls. It rejects wrong tags, not absent ones.
