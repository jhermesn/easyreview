---
title: AWS Directory Service operations and troubleshooting
level: associate
order: 900
facts:
  - id: managed-ad-trust
    text: "AWS Managed Microsoft AD can trust a self-managed Active Directory in one direction or in both directions."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_setup_trust.html
  - id: identity-sync
    text: "IAM Identity Center synchronizes users, groups and memberships from Active Directory but not passwords."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source-ad.html#provision-users-from-ad
cards:
  - id: directory-service-019
    q: "How can AWS Managed Microsoft AD connect with a self-managed Active Directory?"
    a: "Configure a supported trust relationship between the directories."
    facts: [managed-ad-trust]
  - id: directory-service-020
    q: "Does IAM Identity Center copy Active Directory passwords when it synchronizes users?"
    a: "No. It synchronizes users, groups and memberships without synchronizing passwords."
    facts: [identity-sync]
---
AWS Directory Service connects managed directories to existing identity systems.

### How it works

1. Configure a trust between AWS Managed Microsoft AD and a self-managed directory when users need access across directories.
2. Connect an Active Directory identity source to IAM Identity Center when assigning access to AWS resources.

### Exam cues

- If the question says connect AWS Managed Microsoft AD to an existing directory, think a trust relationship, because the service supports one-way and two-way trusts.
- If the question says synchronize Active Directory users to IAM Identity Center, think users and groups without passwords, because passwords are not synchronized.

### Remember

- Trust direction depends on the access relationship.

> **Trap:** IAM Identity Center does not synchronize Active Directory passwords.
