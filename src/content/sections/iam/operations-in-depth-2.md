---
title: IAM limits, billing access, dates and certificates
level: professional
order: 160
facts:
  - id: groups-account-quota
    text: "IAM sets a quota for the number of user groups in an AWS account."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entities
  - id: billing-console-gate
    text: "For Billing console pages governed by Activate IAM Access, the root user enables that account setting when needed and the caller must have suitable IAM permissions; accounts created as AWS Organizations members have the setting enabled by default."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/control-access-billing.html#ControllingAccessWebsite-Activate
  - id: date-boundary
    text: DateGreaterThan and DateLessThan exclude their boundary timestamps, whereas DateGreaterThanEquals and DateLessThanEquals include them.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html
  - id: saml-cert-rotation
    text: When SAML response signature validation fails after an identity provider rotates its signing certificate, update the IAM SAML provider with the new metadata document.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_saml.html
  - id: server-certs
    text: "ACM is the preferred place for SSL/TLS server certificates; IAM can also store server certificates, and must be used in Regions that ACM does not support."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html#id_credentials_server-certs
  - id: eight-devices
    text: The root user and every IAM user can each hold as many as eight MFA devices, in any mix of types, and one device is enough to sign in.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html#id_credentials_mfa
cards:
  - id: iam-132
    q: "Does IAM limit the number of user groups in an AWS account?"
    a: "Yes. IAM sets an account quota for user groups."
    facts: [groups-account-quota]
  - id: iam-117
    q: "An IAM role has billing permissions but cannot open Billing console pages governed by Activate IAM Access. What account setting should the administrator check?"
    a: "Activate IAM Access. The root user enables the setting when needed; the role also needs appropriate IAM permissions. Organizations-created member accounts enable the setting by default."
    facts: [billing-console-gate]
  - id: iam-150
    q: In an IAM date condition, how do DateGreaterThan and DateLessThan treat the exact boundary timestamp compared with DateGreaterThanEquals and DateLessThanEquals?
    a: "`DateGreaterThan` and `DateLessThan` exclude the boundary timestamp. The `Equals` variants include it."
    facts: [date-boundary]
  - id: iam-153
    q: SAML federation users receive a signature validation error right after their identity provider rotated its signing certificate. What fixes it in IAM?
    a: Update the IAM SAML identity provider with the new metadata document containing the updated signing certificate.
    facts: [saml-cert-rotation]
  - id: iam-107
    q: "Where should a team store a server certificate in an AWS Region that ACM does not support?"
    a: "Use IAM to store the server certificate in that Region. ACM is preferred where supported."
    facts: [server-certs]
  - id: iam-099
    q: "How many MFA devices can an AWS root user or IAM user register, and how many are needed to sign in?"
    a: "Up to eight devices can be registered; one is needed to sign in."
    facts: [eight-devices]
revised:
  - date: 2026-11-23
    note: Two cards now cover the account alias and server certificate storage.
    cards: [iam-107]
  - date: 2026-11-23
    note: The MFA card now tests device registration and sign-in limits.
    cards: [iam-099]
---
Some IAM problems come from account settings and stored configuration, not from policy logic. A group quota, a billing console setting, a date boundary, an expired signing certificate or a missing ACM Region can each block work even when the policies look right.

### How it works

1. IAM sets a quota on the number of user groups in an account. Check the quota in the IAM quotas reference before planning many groups.
2. For Billing console pages governed by **Activate IAM Access**, the root user enables that account setting when needed. The caller also needs suitable IAM permissions. Accounts created as AWS Organizations members have the setting enabled by default.
3. In date conditions, `DateGreaterThan` and `DateLessThan` exclude the boundary timestamp. `DateGreaterThanEquals` and `DateLessThanEquals` include it.
4. When SAML federation fails signature validation after the identity provider rotates its signing certificate, update the IAM SAML provider with the new metadata document.
5. Store SSL/TLS server certificates in ACM where possible. IAM can also store them, and must be used in Regions that ACM does not support.

### Exam cues

- If the question says an account cannot create more groups, think the group quota, because IAM limits user groups per account.
- If the question says a role with billing permissions cannot open certain Billing pages, think **Activate IAM Access**, because the root user enables it and the caller also needs IAM permissions.
- If the question says a time window must include its exact end time, think the `Equals` date operators, because the plain ones exclude the boundary.
- If the question says SAML users fail signature validation after a certificate rotation, think updating the IAM SAML provider metadata, because the new signing certificate must reach IAM.
- If the question says a server certificate is needed in a Region without ACM, think IAM certificate storage, because IAM must be used there.

### Remember

- Group count is limited by an account quota.
- Organizations member accounts start with Activate IAM Access enabled.
- `DateGreaterThan` and `DateLessThan` exclude the boundary; the `Equals` forms include it.
- Fix SAML signature failures after rotation with the new metadata document.
- ACM is preferred for server certificates; IAM is the fallback in unsupported Regions.

> **Trap:** Billing permissions in a policy are not enough on their own. For pages governed by Activate IAM Access, the account setting must also be enabled.
