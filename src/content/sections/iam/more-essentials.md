---
title: IAM policy types and review tools
level: foundational
order: 120
facts:
  - id: access-analyzer-generation
    text: "IAM Access Analyzer can create a policy template based on CloudTrail activity for an IAM user or role."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-generation.html
  - id: aws-managed
    text: AWS managed policies are standalone policies created and administered by AWS; customers can't modify them, and they can be attached to many identities.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html#access_policies_managed-vs-inline
  - id: customer-managed
    text: Customer managed policies are standalone policies that you create for specific use cases, change as often as you like, and attach to many identities.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html#access_policies_managed-vs-inline
  - id: inline
    text: An inline policy is created for a single user, group or role and keeps a strict one-to-one relationship with that identity.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html#access_policies_managed-vs-inline
  - id: group-rules
    text: A user group can contain many users and a user can belong to multiple groups; groups can't be nested, and no default group includes all users.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html#id_groups
  - id: group-change-job
    text: When a person changes jobs, an administrator can remove the user from the old groups and add them to the new ones instead of editing the user's permissions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html#id_groups
  - id: credential-report
    text: The IAM credential report lists all users in the account and the status of their passwords, access keys and MFA devices.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html
  - id: last-accessed
    text: IAM last accessed information shows which services an identity or policy has actually used, to remove unused permissions and keep least privilege.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_last-accessed.html
  - id: groups-flat
    text: "IAM user groups cannot be nested: a group contains only users, and one user can belong to several groups, up to an account quota."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html#id_groups
  - id: policy-simulator
    text: "The IAM policy simulator tests identity-based policies, permissions boundaries, SCPs and resource-based policies against a simulated request, without sending a real request to any service."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html#access_policies_testing-policies
  - id: external-zone
    text: An external analyzer uses an account or organization as its zone of trust and reports supported
      resources shared outside it.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html#what-is-access-analyzer-resource-identification
  - id: external-region
    text: External access analysis covers resources in the analyzer Region; create analyzers in each Region with
      supported resources.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html#what-is-access-analyzer-resource-identification
  - id: billing-console-gate
    text: "For Billing console pages governed by Activate IAM Access, the root user enables that account setting when needed and the caller must have suitable IAM permissions; accounts created as AWS Organizations members have the setting enabled by default."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/control-access-billing.html#ControllingAccessWebsite-Activate
  - id: server-certs
    text: "ACM is the preferred place for SSL/TLS server certificates; IAM can also store server certificates, and must be used in Regions that ACM does not support."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html#id_credentials_server-certs
cards:
  - id: iam-131
    q: "Which IAM feature can generate a policy template from a user or role CloudTrail activity?"
    a: "IAM Access Analyzer policy generation."
    facts: [access-analyzer-generation]
  - id: iam-079
    q: What are the three kinds of identity-based policies in IAM?
    a: "- AWS managed: created and maintained by AWS, can't be edited\n- Customer managed: you create and edit them, reusable\n- Inline: embedded in one user, group or role"
    facts: [aws-managed, customer-managed, inline]
  - id: iam-081
    q: A company needs a reusable policy it can edit, attached to several roles. Which IAM policy type fits?
    a: A customer managed policy.
    facts: [customer-managed]
  - id: iam-082
    q: Can one IAM user group contain another group?
    a: No. Groups can't be nested; they contain only users.
    trap: true
    facts: [group-rules]
  - id: iam-084
    q: An employee moves from the support team to the finance team. How should an administrator change the employee's IAM permissions?
    a: Remove the user from the support group and add them to the finance group, instead of editing the user's own permissions.
    facts: [group-change-job]
  - id: iam-095
    q: An auditor needs a list of all IAM users with the status of their passwords, access keys and MFA. Which IAM feature provides it?
    a: The IAM credential report.
    facts: [credential-report]
  - id: iam-096
    q: An administrator wants to see which permitted services an IAM role never uses, to trim its permissions. Which IAM feature helps?
    a: IAM last accessed information, which shows when each service was last used.
    facts: [last-accessed]
  - id: iam-104
    q: "Which is true of IAM user groups: they can be nested, a user can be in several groups, or every account has a default group with all users?"
    a: "A user can belong to several groups. Groups cannot be nested, and there is no default group that holds every user."
    trap: true
    facts: [groups-flat]
  - id: iam-105
    q: "Which IAM feature tests whether policies would allow an action without making the real request?"
    a: "The IAM policy simulator. It evaluates identity-based policies, permissions boundaries, SCPs and resource-based policies against a simulated request."
    facts: [policy-simulator]
  - id: iam-026
    q: A security team wants to find supported AWS resources shared outside its account or organization. What
      should it configure?
    a: IAM Access Analyzer external access analyzers, using that account or organization as the zone of trust, in
      each Region with supported resources.
    facts:
      - external-zone
      - external-region
  - id: iam-117
    q: "An IAM role has billing permissions but cannot open Billing console pages governed by Activate IAM Access. What account setting should the administrator check?"
    a: "Activate IAM Access. The root user enables the setting when needed; the role also needs appropriate IAM permissions. Organizations-created member accounts enable the setting by default."
    facts: [billing-console-gate]
  - id: iam-107
    q: "Where should a team store a server certificate in an AWS Region that ACM does not support?"
    a: "Use IAM to store the server certificate in that Region. ACM is preferred where supported."
    facts: [server-certs]
revised:
  - date: 2026-11-23
    note: Two cards now cover the account alias and server certificate storage.
    cards: [iam-107]
---
IAM offers different policy types and tools to manage and review permissions. User groups help administrators organize users as their jobs change.

### How it works

1. Choose a policy type for the identity.
2. Place users in groups. When someone changes jobs, remove the user from the old groups and add them to the new ones.
3. Review credential status with the credential report, and use last accessed information to identify unused permissions.
4. Test a simulated request with the IAM policy simulator, without sending a real request to a service.
5. For Billing console pages governed by **Activate IAM Access**, the root user turns that account setting on and the caller still needs IAM permissions. Accounts created as AWS Organizations members start with it enabled.

| Policy type | Managed by | Attachment |
|---|---|---|
| AWS managed | AWS; customers cannot modify it | Many identities |
| Customer managed | You create and edit it | Many identities |
| Inline | You create it | One user, group or role |

### Exam cues

- If the question says build a policy from recorded user or role activity, think IAM Access Analyzer policy generation, because it uses CloudTrail activity.
- If the question says a reusable policy you can edit, think customer managed policy, because it can be attached to many identities.
- If the question says a person changes jobs, think changing their group memberships, because an administrator can move the user from the old groups to the new ones.
- If the question says audit users' passwords, access keys and MFA, think credential report, because it lists their status for all account users.
- If the question says remove unused service permissions, think last accessed information, because it shows service usage for an identity or policy.
- If the question says test whether a request would be allowed, think policy simulator, because it evaluates a simulated request.
- If the question says a role with billing permissions still cannot open some Billing console pages, think **Activate IAM Access**, because the root user must enable it in addition to IAM permissions.

### Remember

- A user can belong to multiple groups; groups contain only users and cannot be nested.
- There is no default group containing all users.
- The policy simulator can test identity-based policies, permissions boundaries, service control policies and resource-based policies.
- Billing console pages behind Activate IAM Access need the account setting plus IAM permissions.
- IAM stores server certificates in Regions where ACM is not available; ACM is preferred elsewhere.

> **Trap:** An AWS managed policy cannot be edited by customers. For an editable policy shared by multiple identities, use a customer managed policy.
