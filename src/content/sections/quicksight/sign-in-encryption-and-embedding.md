---
title: "Sign-in, encryption and embedding"
level: associate
order: 25
facts:
  - id: identity-once
    text: "You choose the identity method when you sign up for Quick, and you cannot change it afterwards."
    source: https://docs.aws.amazon.com/quick/latest/userguide/identity.html
  - id: identity-idc
    text: "AWS recommends IAM Identity Center for new Quick accounts: people sign in with their workforce identities."
    source: https://docs.aws.amazon.com/quick/latest/userguide/identity.html
  - id: identity-others
    text: "The other methods are IAM federation with a SAML 2.0 or OpenID Connect provider, users created in Quick itself, and Microsoft Active Directory."
    source: https://docs.aws.amazon.com/quick/latest/userguide/identity.html
  - id: identity-ad
    text: "Quick Enterprise edition connects to AWS Managed Microsoft AD, or to an existing directory through AD Connector."
    source: https://docs.aws.amazon.com/quick/latest/userguide/aws-directory-service.html
  - id: spice-encrypted
    text: "Data in SPICE is encrypted at rest; when no customer managed key applies, AWS owns and manages the keys."
    source: https://docs.aws.amazon.com/quick/latest/userguide/data-encryption.html
  - id: cmk
    text: "You can register a customer managed KMS key for Quick data; it needs an Enterprise subscription and a symmetric key in the same account and Region."
    source: https://docs.aws.amazon.com/quick/latest/userguide/customer-managed-keys.html
  - id: cmk-lock
    text: "With a customer managed key, revoking access to the key locks the data at once, and CloudTrail records each use of the key."
    source: https://docs.aws.amazon.com/quick/latest/userguide/customer-managed-keys.html
  - id: embed-allow-list
    text: "In Enterprise edition, the domain of an application must be on the Quick allow list before it can host an embedded dashboard; static domains must use HTTPS."
    source: https://docs.aws.amazon.com/quick/latest/userguide/manage-domains.html
  - id: embed-runtime
    text: "The AllowedDomains parameter of the embed URL API calls allows up to three domains at runtime and overrides the static list."
    source: https://docs.aws.amazon.com/quick/latest/userguide/manage-domains.html
cards:
  - id: quicksight-044
    q: "Which sign-in method does AWS recommend for a new AWS Quick account, and can it be changed later?"
    a: "**IAM Identity Center**.\nThe method is chosen at sign-up and cannot be changed later, so decide before you create the account."
    facts: [identity-idc, identity-once]
  - id: quicksight-045
    q: "Employees must open AWS Quick Sight with their existing on-premises Microsoft Active Directory accounts. Which edition and connection fit?"
    a: "**Enterprise edition** with **AD Connector**, which passes the sign-in requests to the existing directory.\nThe method must be chosen at sign-up."
    facts: [identity-ad, identity-once]
  - id: quicksight-046
    q: "Which identity methods can AWS Quick use besides IAM Identity Center?"
    a: "IAM federation with SAML 2.0 or OpenID Connect, users created in Quick, and Microsoft Active Directory."
    facts: [identity-others]
  - id: quicksight-047
    q: "An auditor wants AWS Quick Sight data in SPICE under a key that the company controls and can revoke. What do you set up?"
    a: "Register a **customer managed KMS key** in Quick.\nIt must be symmetric and in the same account and Region. By default, AWS owns the keys."
    facts: [cmk, cmk-lock, spice-encrypted]
  - id: quicksight-048
    q: "A web page shows an error instead of an embedded AWS Quick Sight dashboard after it moves to a new domain. Which setting do you check?"
    a: "The **allow list of domains** in Quick.\nAdd the new HTTPS domain there, or pass it in `AllowedDomains` when you create the embed URL."
    facts: [embed-allow-list, embed-runtime]
  - id: quicksight-049
    q: "An application creates AWS Quick Sight embed URLs for customers whose domains change often. How can it allow a domain without editing the console list?"
    a: "Pass **`AllowedDomains`** in the call that creates the embed URL.\nIt takes up to three domains and overrides the static list."
    facts: [embed-runtime]
---
Before anyone sees a dashboard, Quick needs three decisions from an administrator: how people sign in, which key protects the stored data, and which web pages may show an embedded dashboard.

### How it works

1. At sign-up you choose the identity method. It stays for the life of the account.
2. Data imported into SPICE is encrypted at rest. Register your own KMS key if you must control it.
3. To embed a dashboard, publish it, share it and allow the domain of the page that shows it.

| Situation | Identity method |
|---|---|
| New account | IAM Identity Center |
| Existing SAML 2.0 or OpenID Connect provider | IAM federation |
| Existing Microsoft Active Directory | Active Directory, Enterprise edition |
| A few users with no directory | Users created in Quick |

### Exam cues

- If the question says users must sign in with Active Directory, think Enterprise edition, because it is the edition that connects to a directory.
- If the question says control or revoke the encryption key of SPICE data, think a customer managed KMS key, because the default keys belong to AWS.
- If the question says an embedded dashboard fails on one website only, think the domain allow list, because Quick blocks domains that are not approved.

### Remember

- The identity method cannot be changed after sign-up.
- KMS key: symmetric, same account, same Region.
- `AllowedDomains`: up to three domains for each call.

> **Trap:** Sharing a dashboard with a user does not approve the website that embeds it. The domain needs its own entry in the allow list.
