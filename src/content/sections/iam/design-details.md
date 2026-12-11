---
title: "PLACEHOLDER iam/design-details"
level: associate
order: 150
facts:
  - id: password-policy-timing
    text: "Changed IAM password length and character requirements apply when users next change their passwords; expiration settings take effect immediately."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_account-policy.html#password-policy-rules
  - id: eight-devices
    text: The root user and each IAM user can register up to eight MFA devices of any type, and need only one to sign in.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html#id_credentials_mfa
  - id: account-alias
    text: "An account alias replaces the numeric account ID in the IAM user sign-in URL with an easier name."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/console-account-alias.html#console-account-alias
  - id: power-user-access
    text: The PowerUserAccess AWS managed policy grants broad access across AWS services while excluding most IAM, Organizations, and Account management actions.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/PowerUserAccess.html
cards:
  - id: iam-135
    q: "When do changed IAM password length and character requirements affect existing user passwords?"
    a: "At the next password change. Password expiration settings take effect immediately."
    facts: [password-policy-timing]
  - id: iam-099
    q: "How many MFA devices can an AWS root user or IAM user register, and how many are needed to sign in?"
    a: "Up to eight devices can be registered; one is needed to sign in."
    facts: [eight-devices]
  - id: iam-106
    q: "How can an administrator make an IAM user sign-in URL easier to remember?"
    a: "Create an account alias to replace the numeric account ID in the sign-in URL."
    facts: [account-alias]
  - id: iam-148
    q: Which AWS managed policy grants full access to AWS services while excluding most IAM, Organizations, and Account management operations?
    a: "`PowerUserAccess`. It uses `NotAction` to exclude those management namespaces while allowing limited read and service-linked role actions."
    facts: [power-user-access]
revised:
  - date: 2026-11-23
    note: The MFA card now tests device registration and sign-in limits.
    cards: [iam-099]
  - date: 2026-11-23
    note: Two cards now cover the account alias and server certificate storage.
    cards: [iam-106]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
