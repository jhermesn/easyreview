---
title: Rolling out SCPs and RCPs safely
level: professional
order: 100
facts:
  - id: organizations-rollout-staging
    text: AWS recommends a Policy Staging OU to test broadly impacting policy changes, then applying a tested change to a single account in the target OU before the whole OU.
    source: https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/procedural-ous.html
  - id: organizations-rollout-evidence
    text: Before restricting a service with an SCP, you can check IAM service last accessed data for the organization entity or CloudTrail logs to see whether accounts use it.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: organizations-rollout-limits
    text: An SCP holds at most 10,240 characters and an RCP at most 5,120.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_limits.html
  - id: organizations-rollout-attach
    text: Up to 10 SCPs and 5 RCPs can be attached directly to a root, OU or account, RCPFullAWSAccess counts toward the 5, and inherited policies do not count.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_limits.html
  - id: organizations-rollout-disable
    text: Disabling the SCP policy type in a root detaches all SCPs, and enabling it again restores only FullAWSAccess, so earlier attachments must be redone manually.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: organizations-rollout-deputy
    text: An RCP can block cross-service confused deputy access by denying AWS service principals whose aws:SourceOrgID is not your organization, limited to requests that carry aws:SourceAccount through a Null condition.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html
  - id: organizations-rollout-kms-managed
    text: RCPs do not apply to AWS managed KMS keys.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html
  - id: organizations-rollout-denied
    text: Access denied messages can name the policy type, such as a service control policy or resource control policy, and when several policy types deny a request only one of them is named.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html
  - id: organizations-rollout-decode
    text: Some operations return an encoded authorization message that sts DecodeAuthorizationMessage decodes for a user who has permission to call it.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_DecodeAuthorizationMessage.html
  - id: organizations-rollout-simulator
    text: The IAM policy simulator evaluates SCPs but does not support RCPs.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html
  - id: organizations-rollout-exception
    text: A guardrail can exempt privileged IAM principals from a Deny by using a principal tag.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-a-data-perimeter-on-aws/perimeter-implementation.html
  - id: organizations-rollout-delegate
    text: The management account can use a resource-based delegation policy to let chosen member accounts perform Organizations policy actions.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_delegate_policies.html
  - id: organizations-rollout-public-ip
    text: "An SCP can deny ec2:RunInstances when ec2:AssociatePublicIpAddress is true, so launches must set the value to false whatever the subnet type is."
    source: https://docs.aws.amazon.com/eks/latest/userguide/auto-controls.html
  - id: organizations-rollout-instance-type
    text: "The ec2:InstanceType condition key filters EC2 permissions by instance type."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_ec2.html
  - id: organizations-rollout-db-class
    text: "The rds:DatabaseClass condition key filters RDS permissions by DB instance class."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_rds.html
  - id: organizations-rollout-statement
    text: "An SCP can have only one Statement keyword; several statements go in a JSON array under it."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_syntax.html
cards:
  - id: organizations-052
    q: A new SCP in AWS Organizations will eventually apply to a whole production OU. It passed tests in the Policy Staging OU. What is the recommended next step?
    a: "Apply it to **one account** in the target OU and validate it.\nThen apply it to the OU and remove the temporary account attachment."
    facts: [organizations-rollout-staging]
  - id: organizations-053
    q: Before an AWS Organizations SCP denies a service in an OU, how can you find out whether its accounts use that service?
    a: "Check **IAM service last accessed data** for the OU, or the **CloudTrail** logs."
    facts: [organizations-rollout-evidence]
  - id: organizations-054
    q: An administrator disables the SCP policy type in an AWS Organizations root for a test and enables it again. Do the old SCPs apply again?
    a: "No. Every SCP was detached, and only `FullAWSAccess` comes back.\nThe other attachments must be recreated by hand."
    trap: true
    facts: [organizations-rollout-disable]
  - id: organizations-055
    q: An OU in AWS Organizations needs more restrictions than its directly attached SCP slots can hold. How many SCPs fit, and what helps?
    a: "Ten per root, OU or account, each up to 10,240 characters.\nCombine statements into fewer policies, or attach some at another level, since inherited policies do not count."
    facts: [organizations-rollout-attach, organizations-rollout-limits]
  - id: organizations-056
    q: An RCP must stop AWS services from reaching S3 buckets on behalf of accounts outside the organization, without blocking service calls that send no source context. Which conditions does the deny statement need?
    a: "Deny when `aws:PrincipalIsAWSService` is true, `aws:SourceOrgID` differs from your organization, and a `Null` check shows `aws:SourceAccount` is present.\nTesting the account key also covers sources that belong to no organization."
    facts: [organizations-rollout-deputy]
  - id: organizations-057
    q: An AWS Organizations team wants to check a new RCP with the IAM policy simulator before attaching it. Will that work?
    a: "No. The simulator evaluates SCPs but not RCPs.\nTest the RCP on a test account and watch for access denied errors."
    trap: true
    facts: [organizations-rollout-simulator, organizations-rollout-staging]
  - id: organizations-058
    q: An access denied error in a member account names only an SCP. After the SCP is fixed, can another AWS policy type still deny the same request?
    a: "Yes. When several policy types deny a request, the message includes only one of them."
    trap: true
    facts: [organizations-rollout-denied]
  - id: organizations-059
    q: An EC2 launch in an AWS account fails with an encoded authorization message. How do you read why it was denied?
    a: "Call `sts:DecodeAuthorizationMessage` with a principal allowed to use it."
    facts: [organizations-rollout-decode]
  - id: organizations-060
    q: A security team must manage SCPs in AWS Organizations from its own account without using the management account daily. What enables this?
    a: "A **resource-based delegation policy** created in the management account that allows the chosen policy actions to that member account."
    facts: [organizations-rollout-delegate]
  - id: organizations-070
    q: "No member account in AWS Organizations may launch EC2 instances with a public IP address. Which SCP condition enforces it?"
    a: "Deny `ec2:RunInstances` when `ec2:AssociatePublicIpAddress` is `true`.\nLaunches must then set the value to false, even in a public subnet."
    facts: [organizations-rollout-public-ip]
  - id: organizations-071
    q: "An organization wants development accounts to create only small EC2 instances and small RDS databases. How can one SCP enforce both?"
    a: "Deny the create actions unless the size is on an approved list: `ec2:InstanceType` for EC2 and `rds:DatabaseClass` for RDS.\nUse two statements in one `Statement` array, because each service has its own condition key."
    facts: [organizations-rollout-instance-type, organizations-rollout-db-class, organizations-rollout-statement]
---

A new service control policy (SCP) or resource control policy (RCP) can break working applications in many accounts at once. A safe rollout tests it on a small scope, uses usage data to predict the effect, and knows how to read the resulting denials.

### How it works

1. Check what accounts really use, with IAM service last accessed data and CloudTrail.
2. Write the policy within its size limit and attachment quota. Exempt a privileged role where an exception is needed, for example by principal tag.
   One policy has one `Statement` key; put several statements in an array under it.

   Common conditions for resource guardrails:
   - `ec2:AssociatePublicIpAddress` blocks launches with a public IP address.
   - `ec2:InstanceType` limits EC2 sizes.
   - `rds:DatabaseClass` limits RDS sizes.

3. Test it in a **Policy Staging OU** that holds test accounts.
4. Attach it to one account in the target OU, validate, then attach it to the OU and remove the account attachment.
5. Read access denied messages and CloudTrail for denials, and widen one OU at a time.

The management account makes these changes, or a member account that received a resource-based delegation policy.

| Tool | Helps with | Limit |
| --- | --- | --- |
| Service last accessed data | Which allowed services are used | Shows use, not the effect of the new policy |
| IAM policy simulator | Testing SCP logic without real requests | No RCP support |
| Access denied message | Which policy type blocked | Names only one type |
| Encoded message decoding | Detail on a failed request | Only some operations return it |

A common RCP guardrail protects against the confused deputy problem, where an AWS service is tricked into acting on your resource for someone else. It denies service principals whose `aws:SourceOrgID` is not yours, only when the request carries source account context.

### Exam cues

- If the question says test an SCP before it reaches production accounts, think Policy Staging OU and then a single account, because a root attachment affects everything at once.
- If the question says which services in an OU are unused, think service last accessed data, because it reports attempts by service.
- If the question says RCP test with the policy simulator, think it cannot, because the simulator does not support RCPs.
- If the question says policies too large or too many for one OU, think consolidating statements or using another level, because direct attachments are limited.
- If the question says let another account manage organization policies, think resource-based delegation policy, because it grants policy actions to a member account.
- If the question says limit instance sizes in member accounts, think an SCP with a condition key of that service, because budgets only alert after the cost appears.

### Remember

- SCP: 10,240 characters, 10 per target. RCP: 5,120 characters, 5 per target including `RCPFullAWSAccess`.
- RCPs do not apply to AWS managed KMS keys.
- Disabling the SCP policy type loses all custom attachments.

> **Trap:** Fixing the policy named in a denial does not prove the request will now pass. Another policy type can deny it too.
