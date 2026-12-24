---
title: Running Identity Center for many accounts
level: professional
order: 20
facts:
  - id: delegated-admin
    text: IAM Identity Center administration can be delegated to a registered member account, which can then perform most administrative tasks while the instance stays in the management account.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/delegated-admin.html
  - id: management-only
    text: Only the management account can manage permission sets provisioned in the management account, delete the IAM Identity Center configuration, and register or deregister a delegated administrator.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-accounts.html
  - id: group-assignment
    text: AWS recommends assigning account access to groups rather than to individual users.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/assignusers.html
  - id: management-users
    text: For permission sets that grant access to the management account, AWS recommends assigning users directly, because anyone who can change a group's membership could change who reaches that account.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/delegated-admin.html
  - id: policies-first
    text: Customer managed policies and boundaries used by a permission set must already exist in each target account with matching name and path, or the assignment fails.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/howtocmp.html
  - id: cloudformation
    text: AWS CloudFormation can create permission sets and assign users to them.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/assignusers.html
  - id: account-events
    text: AWS Control Tower sends lifecycle events such as CreateManagedAccount to Amazon EventBridge, where a rule can start the next steps of an automation.
    source: https://docs.aws.amazon.com/controltower/latest/userguide/lifecycle-events.html
  - id: permission-set-quotas
    text: By default an instance allows 3,500 permission sets and each account 500 provisioned permission sets; both quotas can be increased.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/limits.html
  - id: replication
    text: An instance can be replicated to additional Regions with its identities, permission sets, assignments and sessions, so account access provisioned before a primary Region disruption stays available.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/multi-region-iam-identity-center.html
  - id: replication-needs
    text: Multi-Region support needs an organization instance, a multi-Region customer managed KMS key, and an external identity provider or the Identity Center directory; Active Directory sources are not supported.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/multi-region-iam-identity-center.html
  - id: assignment-required
    text: An application requires an assignment by default; when the requirement is turned off, all IAM Identity Center users have access to the application.
    source: https://docs.aws.amazon.com/singlesignon/latest/APIReference/API_PutApplicationAssignmentConfiguration.html
  - id: emergency-access
    text: AWS recommends an emergency access configuration for an IAM Identity Center disruption, such as SAML federation from the identity provider directly to individual accounts. Create it before a disruption and test it periodically.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/emergency-access.html
  - id: emergency-user
    text: An IAM user for emergency access is one of the recommended reasons to create an IAM user; it opens the account when the identity provider is not reachable.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/getting-started-emergency-iam-user.html
  - id: ad-two-way
    text: "IAM Identity Center can use a self-managed Active Directory in two ways: through AWS Managed Microsoft AD with a two-way trust, or through AD Connector. One-way trusts do not work, because Identity Center must read user and group data."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/connectonpremad.html
  - id: rdp-sign-on
    text: "Fleet Manager in Systems Manager can open a Remote Desktop connection to Windows Server instances, and a user signed in to the console through IAM Identity Center can connect with that identity. This Remote Desktop feature works only with Windows Server."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-remote-desktop-connections.html
  - id: member-admin-policy
    text: The AWS managed policy AWSSSOMemberAccountAdministrator grants full administration of IAM Identity Center, such as creating users, permission sets and assignments, to the identity it is attached to.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/security-iam-awsmanpol.html
cards:
  - id: iam-identity-center-019
    q: A security team wants to run daily IAM Identity Center administration without signing in to the AWS Organizations management account. What should be configured?
    a: "Register a member account as the IAM Identity Center delegated administrator.\nThe instance stays in the management account, and that account performs most tasks."
    facts: [delegated-admin]
  - id: iam-identity-center-020
    q: Can the IAM Identity Center delegated administrator account change a permission set that is provisioned in the AWS Organizations management account?
    a: "No. Only the management account can manage those permission sets.\nUse separate permission sets for the management account."
    trap: true
    facts: [management-only]
  - id: iam-identity-center-021
    q: In IAM Identity Center, AWS generally recommends group assignments. How should access to the AWS Organizations management account be assigned?
    a: "Directly to users.\nWith a group, whoever can edit its membership controls who reaches the management account."
    trap: true
    facts: [group-assignment, management-users]
  - id: iam-identity-center-022
    q: Assigning an IAM Identity Center permission set with a customer managed permissions boundary fails in one member account only. What is the likely cause?
    a: "The boundary policy does not exist in that account with the matching name and path.\nIdentity Center does not create it there."
    facts: [policies-first]
  - id: iam-identity-center-023
    q: New AWS Control Tower accounts need IAM Identity Center group assignments without a manual step. How can this be triggered?
    a: "Use an EventBridge rule on the `CreateManagedAccount` lifecycle event to start the automation.\nThe automation makes the assignments."
    facts: [account-events]
  - id: iam-identity-center-024
    q: A design creates a separate IAM Identity Center permission set for every team and project. Which default quotas should be checked?
    a: "3,500 permission sets per instance and 500 provisioned permission sets per account.\nBoth can be increased."
    facts: [permission-set-quotas]
  - id: iam-identity-center-025
    q: A workforce must still reach AWS accounts if IAM Identity Center has a disruption in its primary Region. Which Identity Center feature addresses this?
    a: "Replicate the organization instance to an additional Region.\nAccess provisioned before the disruption keeps working there."
    facts: [replication, replication-needs]
  - id: iam-identity-center-026
    q: An IAM Identity Center instance uses Active Directory as its identity source. Can it be replicated to an additional Region?
    a: "No. Multi-Region support does not cover Active Directory sources.\nIt works with an external identity provider or the Identity Center directory."
    trap: true
    facts: [replication-needs]
  - id: iam-identity-center-027
    q: Every IAM Identity Center user should be able to open an application without individual or group assignments. What is changed?
    a: "Turn off the application's assignment requirement.\nIt is on by default, and turning it off gives all users access."
    facts: [assignment-required]
  - id: iam-identity-center-028
    q: All workforce access to AWS goes through IAM Identity Center and one identity provider. What should exist in case that path fails?
    a: "An emergency access path that is set up and tested before a failure.\nExamples are an IAM user for emergency access, or SAML federation directly to the accounts."
    facts: [emergency-access, emergency-user]
  - id: iam-identity-center-049
    q: "AWS Managed Microsoft AD has a one-way trust with an on-premises Active Directory, and on-premises users do not appear in IAM Identity Center. What are the two valid setups?"
    a: "Make the trust **two-way**, or connect Identity Center through **AD Connector**.\nIdentity Center must read user and group data, which a one-way trust does not allow."
    trap: true
    facts: [ad-two-way]
  - id: iam-identity-center-050
    q: "Administrators should open Remote Desktop sessions to Windows Server EC2 instances with their IAM Identity Center sign-in. Which feature supports this, and does it cover Linux?"
    a: "**Fleet Manager Remote Desktop** in AWS Systems Manager. It works only with Windows Server instances."
    facts: [rdp-sign-on]
  - id: iam-identity-center-057
    q: A member account is registered as IAM Identity Center delegated administrator, but its users still cannot manage assignments. What do they need?
    a: Permissions of their own, such as the managed policy `AWSSSOMemberAccountAdministrator` in a permission set.
    trap: true
    facts: [member-admin-policy, delegated-admin]
---
In an organization, IAM Identity Center gives one place to grant workforce access to many accounts. Running it well means limiting who works in the management account, automating assignments, and planning for failures.

### How it works

1. Enable the instance in the management account and register a member account as delegated administrator. Keep separate permission sets for the management account.
2. Create any customer managed policies and boundaries in the target accounts before assigning a permission set that names them.
3. Assign groups to accounts and permission sets. CloudFormation can manage this, and account lifecycle events can start the automation.
4. Replicate the instance to another Region for continuity, and keep an emergency access path outside the normal sign-in flow.

| Task | Delegated administrator | Management account only |
|---|---|---|
| Manage permission sets not provisioned in the management account | Yes | |
| Manage permission sets provisioned in the management account | | Yes |
| Delete the Identity Center configuration | | Yes |
| Register or deregister the delegated administrator | | Yes |

### Exam cues

- If the question says reduce use of the management account, think delegated administrator, because a member account can do most Identity Center tasks.
- If the question says a permission set fails to provision in some accounts, think missing customer managed policy, because it must exist there first.
- If the question says assign access automatically to new accounts, think lifecycle events with infrastructure automation, because manual assignment does not scale.
- If the question says keep account access during a Regional disruption, think multi-Region replication, because identities and permission sets are copied.
- If the question says the identity provider itself is down, think emergency access, because replication does not replace the sign-in source.

### Remember

- 3,500 permission sets per instance and 500 provisioned per account, both adjustable.
- Replication: organization instance, multi-Region KMS key, no Active Directory source.
- Applications require assignment by default.
- Self-managed Active Directory: two-way trust or AD Connector.

> **Trap:** Delegated administration does not move the instance, and it cannot touch permission sets provisioned in the management account.
