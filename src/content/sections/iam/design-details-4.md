---
title: "Role profiles and policy validation"
level: associate
order: 220
revised:
  - date: 2026-12-17
    note: "The policy syntax card now asks about single-value lists, as the policy grammar states."
    cards: [iam-178]
facts:
  - id: cli-role-profile
    text: "An AWS CLI named profile can specify role_arn and a credential source, and --profile selects that profile."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-role.html#cli-role-overview
  - id: describe-instances-dryrun
    text: "EC2 DescribeInstances DryRun checks authorization and returns DryRunOperation when authorized or UnauthorizedOperation otherwise."
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html
  - id: policy-json-syntax
    text: "In IAM policy grammar, a list that holds a single value is written without a trailing comma."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html
  - id: self-password-policy
    text: "The AWS managed IAMUserChangePassword policy lets an IAM user update their own password."
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/IAMUserChangePassword.html
  - id: source-profile-region
    text: "A role profile in the AWS CLI config file can point source_profile at the profile that holds the starting credentials. The CLI then calls sts:AssumeRole by itself, and the role profile can set its own region."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-role.html#cli-role-overview
cards:
  - id: iam-187
    q: "How can the AWS CLI select a configured IAM role for a command?"
    a: "Create a named profile with role_arn and a credential source, then select it with --profile."
    facts: [cli-role-profile]
  - id: iam-188
    q: "What do EC2 DescribeInstances DryRunOperation and UnauthorizedOperation mean?"
    a: "DryRunOperation means the permission check succeeded; UnauthorizedOperation means it did not."
    facts: [describe-instances-dryrun]
  - id: iam-178
    q: "How is an IAM policy list that holds a single value written?"
    a: "Without a trailing comma after that value."
    facts: [policy-json-syntax]
  - id: iam-192
    q: "Which AWS managed IAM policy lets an IAM user change their own console password?"
    a: "IAMUserChangePassword."
    facts: [self-password-policy]
  - id: iam-236
    q: "An AWS CLI profile has the `role_arn` of a role in another account. How does the CLI know which credentials to use to assume that role?"
    a: "From `source_profile`, which names the profile with the starting credentials.\nThe CLI then calls `sts:AssumeRole` by itself. The role profile can also set its own `region`."
    facts: [source-profile-region]
---
An AWS CLI named profile can select a configured role. EC2 DryRun results and IAM policy JSON syntax help interpret authorization checks and policy validation.

### How it works

1. Put `role_arn` and a credential source in a named AWS CLI profile, then select that profile with `--profile`.
2. EC2 `DescribeInstances` DryRun checks authorization. `DryRunOperation` means the check succeeded; `UnauthorizedOperation` means it did not.
3. IAM policy JSON uses commas between members and has no trailing comma after the last member.

### Exam cues

- If the question says select a configured IAM role for an AWS CLI command, think a named profile with `role_arn` and a credential source, because `--profile` selects it.
- If the question says interpret an EC2 `DescribeInstances` DryRun response, think `DryRunOperation` for an authorized check and `UnauthorizedOperation` for an unauthorized check, because the response reports whether authorization succeeded.
- If the question says an IAM policy fails JSON syntax validation, think commas between members and no trailing comma after the last member.

### Remember

- `--profile` selects a configured named profile.
- `DryRunOperation` means the authorization check succeeded; `UnauthorizedOperation` means it failed.
- Separate JSON policy members with commas, but do not add a comma after the last member.
- `source_profile` names a profile with credentials; `credential_source` names where an instance or container gets them.

> **Trap:** `UnauthorizedOperation` does not mean the authorization check succeeded; it means the check failed.
