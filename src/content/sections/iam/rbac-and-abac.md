---
title: RBAC and ABAC
level: associate
order: 100
facts:
  - id: terminate-resource-tag
    text: "An IAM policy can use an instance resource tag to restrict the ec2:TerminateInstances action."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ExamplePolicies_EC2.html#iam-example-instances-specific
  - id: rbac-definition
    text: Role-based access control defines permissions by job function and attaches the corresponding policies to
      identities.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html#introduction_attribute-based-access-control_compare-rbac
  - id: abac-definition
    text: Attribute-based access control can authorize supported operations when principal and resource tags match.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html#introduction_attribute-based-access-control
  - id: abac-keys
    text: Use aws:PrincipalTag/tag-key and the supported resource-tag condition key to compare principal and
      resource attributes.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-principaltag
  - id: abac-service-support
    text: ABAC requires the selected service and action to support the relevant tag conditions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html#introduction_attribute-based-access-control
  - id: abac-session-tags
    text: SAML and OIDC providers can pass identity attributes as STS session tags.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html#id_session-tags_operations
  - id: home-policy-variable
    text: An IAM user home-directory policy can use ${aws:username} in S3 object ARNs and s3:prefix conditions on
      s3:ListBucket.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_s3_home-directory-console.html#reference_policies_examples_s3_home-directory-console
  - id: permission-set-definition
    text: A permission set is a collection of IAM policies used to assign account access in IAM Identity Center.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html#permissionsetsconcept
  - id: tag-guard
    text: A policy can limit the tag values a request may set with the aws:RequestTag condition key, and the tag keys it may use with aws:TagKeys.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html
  - id: untag-deny
    text: The AWS ABAC tutorial denies the untag action on the tag keys used for access control, because removing those tags might remove permissions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_attribute-based-access-control.html
  - id: assume-role-by-tag
    text: "An identity policy can allow sts:AssumeRole only on roles whose tags equal those of the caller, by comparing iam:ResourceTag/key with aws:PrincipalTag/key."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_attribute-based-access-control.html#tutorial_abac_step1
  - id: policy-tags-metadata
    text: "Tags on a customer managed policy describe the policy itself, such as its department or environment."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags_customer-managed-policies.html
  - id: session-tag-override
    text: "A session tag passed in AssumeRole replaces a role tag that has the same key for that session."
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html#API_AssumeRole_RequestParameters
  - id: tag-session-control
    text: "A caller must be allowed sts:TagSession before it can pass session tags, and conditions on that action can limit the tag keys and values it passes."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html#id_session-tags_permissions-required
cards:
  - id: iam-133
    q: "How can an IAM policy allow EC2 termination only for instances with a specified tag?"
    a: "Use a resource tag condition on ec2:TerminateInstances."
    facts: [terminate-resource-tag]
  - id: iam-021
    q: How do RBAC and ABAC differ when designing IAM permissions?
    a: RBAC assigns permissions by job function. ABAC compares attributes such as principal and resource tags for
      supported operations. Provider attributes can become session tags.
    facts:
      - rbac-definition
      - abac-definition
      - abac-service-support
      - abac-session-tags
  - id: iam-057
    q: An IAM team wants project members to access new resources without adding each resource ARN to a job policy.
      What pattern fits?
    a: ABAC with matching principal and resource project tags, where the service and action support those
      conditions.
    facts:
      - abac-definition
      - abac-keys
      - abac-service-support
  - id: iam-227
    q: An IAM policy lets teams manage only EC2 instances whose team tag matches theirs. A user retags the instance of another team and gains access to it. What is missing?
    a: "Control over the tags themselves.\nAllow tagging only with the matching value through `aws:RequestTag`, limit keys with `aws:TagKeys`, and deny removal of the access tags."
    trap: true
    facts: [tag-guard, untag-deny]
  - id: iam-242
    q: "One IAM policy must let every engineer assume only the roles of their own project, without a list of role ARNs. How?"
    a: "Tag the roles and the engineers, and allow `sts:AssumeRole` when `iam:ResourceTag/project` equals `${aws:PrincipalTag/project}`.\nA new role with the right tag is covered at once."
    facts: [assume-role-by-tag]
  - id: iam-243
    q: "In an IAM ABAC design, a role is tagged `team=blue`. A user who assumes it gets access to the resources of team red. How is that possible, and what prevents it?"
    a: "The user passed a session tag `team=red`, and a session tag wins over the role tag with the same key.\nLimit `sts:TagSession` and the tag values it accepts."
    trap: true
    facts: [session-tag-override, tag-session-control]
  - id: iam-244
    q: "An administrator tags a customer managed IAM policy with `env=dev` and expects its statements to reach only dev resources. Does that work?"
    a: "No. The tag only describes the policy.\nTo limit the resources, add a resource tag condition to the statement."
    trap: true
    facts: [policy-tags-metadata, abac-keys]
---

Role-based access control (RBAC) assigns permissions by job function. Attribute-based access control (ABAC) uses attributes, represented as key-value tags in AWS. A tag such as `project=payments` can connect an identity's access to the resources it should use.

### How it works

1. With RBAC, attach the policies for each job function to the relevant identities. With ABAC, define a comparison between principal attributes and resource attributes.
2. For supported operations, compare `aws:PrincipalTag/project` with `aws:ResourceTag/project`, or the service's supported resource-tag key. Check support for the selected service and action.
3. A SAML or OIDC provider can pass identity attributes as session tags.
4. Protect the tags that decide access. Limit who can set or remove them.

### Exam cues

- If the question says allow termination only for tagged EC2 instances, think a resource tag condition, because EC2 termination supports that restriction.
- If the question says project resources grow frequently, think ABAC tag matching, because matching resources can be covered without listing each new ARN.
- If the question says each IAM user gets an S3 home path, think a policy variable such as `${aws:username}` in the object ARN plus `s3:prefix` on `s3:ListBucket`, because listing and object access use different resource scopes.
- If the question says users may assume only the roles of their project, think `iam:ResourceTag` compared with `aws:PrincipalTag` on `sts:AssumeRole`, because one policy then covers every tagged role.

### Remember

- A job function in RBAC is not the same thing as an IAM role.
- Provider attributes can become temporary session tags.
- A session tag beats a role tag with the same key, so control `sts:TagSession` as well as the tags on the role.

> **Trap:** ABAC works only where the service and action support the tag conditions you use.
