---
title: IAM operations and troubleshooting
level: associate
order: 180
facts:
  - id: date-window
    text: DateGreaterThan and DateLessThan with aws:CurrentTime can bound access to a time window.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html#Conditions_Date
  - id: denied-action-name
    text: "An IAM policy names each action with the prefix of its service, a colon and the action name, such as iam:ChangePassword or ec2:StartInstances, so the actions of one service do not cover those of another."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_action.html
  - id: create-queue-action
    text: "Creating an Amazon SQS queue needs sqs:CreateQueue, which is classified as a Write action."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_sqs.html
  - id: access-level-meaning
    text: "Each IAM action has an access level: List, Read, Write, Permissions management or Tagging. The level shows whether the action can only look at resources or can change them."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html#actions_table
  - id: create-role-action
    text: "The IAM CreateRole operation makes a new role in the account and takes its trust policy as input."
    source: https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html
  - id: policy-versions
    text: "IAM keeps up to five versions of a customer managed policy and marks one of them as the default, which is the version in effect. Changing the default to an earlier version rolls the policy back."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-versioning.html
  - id: simulator-role-limit
    text: "The IAM policy simulator API SimulatePrincipalPolicy does not simulate resource-based policies for IAM roles; one resource-based policy can be added only when the simulated caller is an IAM user."
    source: https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulatePrincipalPolicy.html
cards:
  - id: iam-176
    q: "An IAM policy must allow access only during a scheduled maintenance window. Which condition should the operator configure?"
    a: "Use date conditions with aws:CurrentTime to bound access to the window, such as DateGreaterThan and DateLessThan."
    facts: [date-window]
  - id: iam-230
    q: "An automation role can describe its resources, but a call that creates an Amazon SQS queue returns AccessDenied. The policy allows only `Describe*`, `Get*` and `List*` actions. What fixes it with least privilege?"
    a: "Allow `sqs:CreateQueue` on that queue.\nRead and List actions never cover a create or an update. The missing permission is the service prefix plus the operation that failed."
    facts: [create-queue-action, access-level-meaning, denied-action-name]
  - id: iam-231
    q: "A user has `lambda:InvokeFunction` and gets an authorization error when creating the execution role for a new Lambda function. Which IAM permission is missing?"
    a: "`iam:CreateRole`.\nCreating a role is an IAM operation, so a Lambda action does not cover it."
    trap: true
    facts: [denied-action-name, create-role-action]
  - id: iam-232
    q: "An edit to a customer managed IAM policy broke access for many roles. What is the fastest way back?"
    a: "Set the previous policy version as the default.\nIAM keeps up to five versions, and the default one is in effect for every attached identity. Inline policies have no versions."
    facts: [policy-versions]
  - id: iam-233
    q: "An IAM role is denied by an S3 bucket policy, but the policy simulator shows an Allow. Why can the simulator miss the cause for a role?"
    a: "`SimulatePrincipalPolicy` does not evaluate resource-based policies for IAM roles.\nRead the bucket policy itself, or check the real request in CloudTrail."
    trap: true
    facts: [simulator-role-limit]
---
Most IAM problems in operations come down to three questions: which action the failed call needs, which policy version is in effect, and which condition the request must meet. Date conditions, for example, can restrict access to a maintenance window by comparing the request time with configured bounds.

### How it works

1. Use aws:CurrentTime as the time value for the condition.
2. Use DateGreaterThan and DateLessThan to bound the access window.

### Exam cues

- If the question says configure IAM access during a maintenance window, think date conditions on aws:CurrentTime, because DateGreaterThan and DateLessThan can bound access to that window.
- If the question says a call fails with AccessDenied, think the action that authorizes the failed operation, which usually has the same name, because a Describe or List permission does not allow a create, update or invoke.
- If the question says a managed policy change must be undone, think the default policy version, because IAM keeps earlier versions of a customer managed policy.

### Remember

- DateGreaterThan sets the lower time bound.
- DateLessThan sets the upper time bound.
- Both conditions compare against aws:CurrentTime.
- Permission name: service prefix, a colon and the operation, such as `sqs:CreateQueue` or `iam:CreateRole`.
- A customer managed policy keeps up to five versions; one is the default.

> **Trap:** A maintenance window has two bounds. Configure both the start and end date conditions.

> **Trap:** The policy simulator does not cover resource-based policies for an IAM role, so an Allow there does not clear a bucket or queue policy.
