---
title: "PLACEHOLDER iam/operations-in-depth-2"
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
revised:
  - date: 2026-11-23
    note: Two cards now cover the account alias and server certificate storage.
    cards: [iam-107]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
