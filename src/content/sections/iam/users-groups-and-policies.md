---
title: Users, groups, and policies
level: foundational
order: 2
facts:
  - id: resource-wildcards
    text: "Wildcards in an IAM Resource ARN can match multiple resources."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_resource.html#reference_policies_elements_resource_wildcards
  - id: group
    text: An IAM user group is a collection of IAM users; policies attached to the group give its permissions to every user in it.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html#id_groups
  - id: least-privilege
    text: Least-privilege permissions grant only the permissions required for a task, by defining the actions allowed on specific resources under specific conditions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html#grant-least-privilege
  - id: start-managed
    text: AWS recommends starting with AWS managed policies for common use cases and moving toward least privilege with customer managed policies, because AWS managed policies may grant more than a specific use case needs.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html#bp-use-aws-defined-policies
  - id: temporary
    text: AWS recommends that human users and workloads use temporary credentials, such as IAM roles, instead of IAM users with long-term passwords and access keys.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html#root-user-best-practices
  - id: best-practices
    text: IAM best practices include requiring MFA for IAM users and the root user, updating access keys when long-term credentials are needed, and regularly removing unused users, roles, permissions and credentials.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
  - id: action-element
    text: "An IAM Action value joins a service namespace to an operation name, for example s3:GetObject; a wildcard can match multiple operations."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_action.html
  - id: account-alias
    text: "An account alias replaces the numeric account ID in the IAM user sign-in URL with an easier name."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/console-account-alias.html#console-account-alias
  - id: alias-signin-pattern
    text: "An IAM account alias can appear in a sign-in URL in the form https://<alias>.signin.aws.amazon.com/console/."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/console-account-alias.html
  - id: administrator-managed-policy
    text: "AdministratorAccess is an AWS managed policy that grants every action on every AWS service and resource."
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/AdministratorAccess.html
  - id: admin-root-distinction
    text: "An IAM administrator still needs root user access for tasks reserved for the AWS account root user."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-tasks.html#root-user-tasks
cards:
  - id: iam-140
    q: "Why should a team review wildcard resource ARNs in an IAM policy?"
    a: "A wildcard can match resources beyond the intended resource."
    facts: [resource-wildcards]
  - id: iam-078
    q: Ten developers need the same permissions in AWS. What is the simplest way to manage them in IAM?
    a: Put the developers in an IAM user group and attach the policy to the group. Every user in it gets the permissions.
    facts: [group]
  - id: iam-080
    q: What does the principle of least privilege mean for IAM permissions?
    a: Grant only the permissions a task needs, on specific resources and under specific conditions.
    facts: [least-privilege]
  - id: iam-083
    q: Do AWS managed policies always give least-privilege permissions?
    a: No. They cover common use cases and may grant more than a specific task needs. Move to customer managed policies for least privilege.
    trap: true
    facts: [start-managed]
  - id: iam-100
    q: Which IAM best practices apply when a company still needs IAM users with long-term credentials?
    a: Require MFA, update (rotate) their access keys, and regularly remove unused users and credentials.
    facts: [best-practices]
  - id: iam-119
    q: "An IAM author needs to recognize an operation such as s3:GetObject and the scope of s3:*. What do these Action values mean?"
    a: "`s3:GetObject` names a service and an operation. `s3:*` matches the actions in that service namespace."
    facts: [action-element]
  - id: iam-106
    q: "How can an administrator make an IAM user sign-in URL easier to remember?"
    a: "Create an account alias to replace the numeric account ID in the sign-in URL."
    facts: [account-alias]
  - id: iam-189
    q: "What is the IAM user sign-in URL pattern for an AWS account alias?"
    a: "https://<alias>.signin.aws.amazon.com/console/."
    facts: [alias-signin-pattern]
  - id: iam-190
    q: "Which AWS managed IAM policy allows every action on every AWS resource?"
    a: "AdministratorAccess. It grants broad administrative access, so use narrower permissions when a task needs less."
    facts: [administrator-managed-policy, least-privilege]
revised:
  - date: 2026-11-23
    note: Two cards now cover the account alias and server certificate storage.
    cards: [iam-106]
---
IAM controls access to AWS resources. User groups collect IAM users and pass group policy permissions to them. Least privilege limits permissions to what a task requires.

### How it works

1. Create identities. AWS prefers roles with temporary credentials; an IAM user has long-term credentials.
2. Collect users in a group when they need the same group permissions.
3. Attach a policy to the group to give its permissions to every user in it.
4. Start from AWS managed policies, then narrow them into customer managed policies that give only what each job needs.

`AdministratorAccess` allows every action on every resource, but root-only tasks still require root user access. `IAMUserChangePassword` is a narrower AWS managed policy for users to change their own passwords.

### Exam cues

- If the question says construct an IAM account alias sign-in URL, think `<alias>.signin.aws.amazon.com/console/`, because the alias replaces the account ID.
- If the question says an IAM resource wildcard grants access too broadly, think multiple matching resources, because an ARN wildcard can extend the scope.
- If the question says many users need the same permissions, think IAM group, because a group policy gives its permissions to each user in the group.
- If the question says only the permissions needed for a task, think least privilege, because it limits actions on specific resources under specific conditions.

### Remember

- Prefer temporary credentials (roles) over long-term IAM user keys.
- For IAM users with long-term credentials, require MFA, update access keys and remove unused users and credentials.

> **Trap:** AWS managed policies do not always grant least privilege. They cover common use cases and can grant more than a specific task needs.
