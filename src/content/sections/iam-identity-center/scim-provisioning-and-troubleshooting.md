---
title: SCIM provisioning and its failure modes
level: professional
order: 30
facts:
  - id: token-expiry
    text: SCIM access tokens are valid for one year, with reminders from 90 days before expiry; an expired token stops the synchronization from the identity provider.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-automatically.html
  - id: two-tokens
    text: IAM Identity Center supports up to two SCIM access tokens at a time, so a new token can be configured and tested before the old one is deleted.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/rotate-token.html
  - id: user-attributes
    text: Every SCIM user needs a username, first name, last name and display name, and attributes with multiple values, such as two email addresses, fail to synchronize.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-automatically.html
  - id: nameid-match
    text: For SCIM users, the SAML NameID sent by the identity provider must be the same attribute that is mapped to the username, or sign-in fails.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-automatically.html
  - id: idp-assignment
    text: Users and groups are synchronized only when they are assigned to the application that represents the identity provider's connection to IAM Identity Center.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-automatically.html
  - id: nested-groups
    text: Microsoft Entra ID provisioning does not read users from nested groups; only immediate members of an explicitly assigned group are provisioned.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/idp-microsoft-entra.html
  - id: duplicates
    text: Synchronization fails with a duplicate resource error when users or groups repeat a value that must be unique in IAM Identity Center, such as the primary email address.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/troubleshooting.html
  - id: scim-throttle
    text: SCIM write APIs are limited to 25 requests per second, and each membership change in a group call also counts against a separate membership limit.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/limits.html
  - id: source-change
    text: Changing the identity source to Active Directory deletes users, groups and assignments, while changing between the Identity Center directory and an external provider keeps them.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source-considerations.html
  - id: disabled-still-assigned
    text: A disabled user with an active access portal session can keep assuming new roles until the user's access assignments are removed.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/revoke-user-permissions.html
  - id: scim-cloudtrail
    text: AWS CloudTrail records IAM Identity Center SCIM calls, including successful operations and errors.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/scim-logging-using-cloudtrail.html
  - id: ad-sync
    text: With Active Directory as the source, IAM Identity Center configurable AD sync defines which users and groups are synchronized.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-users-from-ad-configurable-ADsync.html
cards:
  - id: iam-identity-center-029
    q: Automatic provisioning from an external identity provider into IAM Identity Center worked for about a year and then stopped making updates. What should be checked first?
    a: "The SCIM access token.\nIt is valid for one year, and an expired token stops synchronization."
    facts: [token-expiry]
  - id: iam-identity-center-030
    q: How can an IAM Identity Center SCIM access token be replaced without a gap in provisioning?
    a: "Create a second token, configure and test it in the identity provider, then delete the old one.\nTwo tokens can exist at once."
    facts: [two-tokens]
  - id: iam-identity-center-031
    q: A few users from an external identity provider fail to synchronize to IAM Identity Center through SCIM. Their records hold two email addresses. What is the fix?
    a: "Send a single value for the attribute in the provisioning mapping.\nIdentity Center's SCIM does not accept multiple values, and first, last, user and display names are also required."
    facts: [user-attributes]
  - id: iam-identity-center-032
    q: SCIM shows a user in IAM Identity Center, but SAML sign-in from the external identity provider fails. Which mapping should be checked?
    a: "The SAML NameID against the SCIM username.\nBoth must come from the same attribute."
    trap: true
    facts: [nameid-match]
  - id: iam-identity-center-033
    q: Microsoft Entra ID provisions a group into IAM Identity Center, but people who belong to it only through a child group are missing. Why?
    a: "Entra ID provisioning does not read nested groups.\nMake them immediate members of an assigned group."
    facts: [nested-groups]
  - id: iam-identity-center-034
    q: SCIM creation of one new user in IAM Identity Center is refused as a duplicate, although the username is new. What can cause this?
    a: "Another value that must be unique is already used, for example the primary email address."
    facts: [duplicates]
  - id: iam-identity-center-035
    q: An administrator plans to switch IAM Identity Center from an external identity provider to Active Directory. What happens to existing assignments?
    a: "They are deleted, along with users and groups.\nBack up the configuration and plan to reapply the assignments."
    trap: true
    facts: [source-change]
  - id: iam-identity-center-036
    q: A compromised user is disabled but still has an active IAM Identity Center access portal session. Is disabling enough to stop new role sessions?
    a: "No. Also remove the user's assignments and delete the active sessions.\nOtherwise the user can keep assuming new roles."
    trap: true
    facts: [disabled-still-assigned]
  - id: iam-identity-center-037
    q: Where can an administrator see which SCIM requests an identity provider sent to IAM Identity Center and which ones failed?
    a: "In AWS CloudTrail, which records the SCIM calls and their errors."
    facts: [scim-cloudtrail]
  - id: iam-identity-center-038
    q: IAM Identity Center uses Active Directory as its identity source. How is the set of synchronized users and groups controlled?
    a: "With configurable AD sync, which defines the sync scope.\nThis source does not use a SCIM token."
    facts: [ad-sync]
---
With an external identity provider, IAM Identity Center needs its own copy of users and groups before it can assign access. SCIM keeps that copy current, separately from the SAML sign-in.

### How it works

1. Enable automatic provisioning in IAM Identity Center and copy the SCIM endpoint and access token into the identity provider.
2. Assign users and groups to the provider's application for Identity Center. The provider sends creates, updates and group memberships.
3. At sign-in, SAML identifies the user, who must match a provisioned username.
4. Rotate the token before it expires and watch CloudTrail for failed calls.

| Symptom | Likely cause |
|---|---|
| All updates stop | Expired access token |
| One user never appears | Missing name field, multiple values, or a duplicate unique value |
| Group members missing | Nested group, or no assignment at the provider |
| User exists but cannot sign in | NameID differs from the username |
| Large sync is slowed | SCIM throttling |

### Exam cues

- If the question says provisioning stopped about a year after setup, think SCIM token expiry, because tokens last one year.
- If the question says rotate the token with no interruption, think a second token, because two can exist together.
- If the question says sign-in works for some users only, think provisioning errors or the NameID mapping, because SAML does not create users.
- If the question says stop a user quickly, think removing assignments and sessions, because disabling alone can leave an open portal session.

### Remember

- One-year token, two tokens at most, reminders from 90 days.
- Required: username, first name, last name, display name. Single values only.
- SCIM writes: 25 requests per second.
- Switching the source to Active Directory deletes assignments.

> **Trap:** A working SAML connection does not mean users are provisioned. SAML signs in; SCIM synchronizes.
