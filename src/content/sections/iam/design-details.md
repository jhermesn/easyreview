---
title: Password timing, MFA limits, and PowerUserAccess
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
Four small IAM details show up in design questions: when a password policy change reaches existing users, how many MFA devices one identity can hold, how to give the sign-in URL a readable name, and which managed policy gives broad service access without IAM administration. Each one is a short rule you can recall on sight.

### How it works

1. **Password policy changes.** If an administrator changes the length or character requirements, existing users are held to them when they next change their password. Expiration settings take effect immediately.
2. **MFA devices.** The root user and each IAM user can register up to eight MFA devices of any type. Only one is needed to sign in.
3. **Account alias.** An alias replaces the numeric account ID in the IAM user sign-in URL with an easier name.
4. **PowerUserAccess.** This AWS managed policy grants broad access across AWS services but leaves out most IAM, Organizations and Account management actions.

### Exam cues

- If the question says password length or character rules were tightened, think they apply at each user's next password change, because existing passwords are not forced to change at once.
- If the question says password expiration was changed, think immediate effect, because expiration settings apply right away.
- If the question says how many MFA devices a user can have, think up to eight, because the root user and IAM users can register that many.
- If the question says a user lost one of several MFA devices, think any one registered device still works, because only one is needed to sign in.
- If the question says an easier-to-remember sign-in URL, think account alias, because it replaces the account ID in the URL.
- If the question says broad service access but no IAM, Organizations or Account management, think `PowerUserAccess`, because it excludes most of those actions.

### Remember

- Length and character changes: apply at the next password change.
- Expiration changes: apply immediately.
- MFA: up to eight devices per root user or IAM user, one needed to sign in.
- An account alias replaces the account ID in the sign-in URL.
- `PowerUserAccess` excludes most IAM, Organizations and Account management actions.

> **Trap:** A tighter password policy does not lock out or reset existing users right away. Only the expiration settings act immediately; length and character rules wait for the next password change.
