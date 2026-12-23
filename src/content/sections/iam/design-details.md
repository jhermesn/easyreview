---
title: Password timing, MFA limits, and PowerUserAccess
level: associate
order: 150
facts:
  - id: password-policy-timing
    text: "Changed IAM password length and character requirements apply when users next change their passwords; expiration settings take effect immediately."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_account-policy.html#password-policy-rules
  - id: power-user-access
    text: The PowerUserAccess AWS managed policy grants broad access across AWS services while excluding most IAM, Organizations, and Account management actions.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/PowerUserAccess.html
  - id: system-admin-passrole
    text: SystemAdministrator allows iam:PassRole only for the role names that the policy lists.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_job-functions.html
cards:
  - id: iam-135
    q: "When do changed IAM password length and character requirements affect existing user passwords?"
    a: "At the next password change. Password expiration settings take effect immediately."
    facts: [password-policy-timing]
  - id: iam-148
    q: Which AWS managed policy grants full access to AWS services while excluding most IAM, Organizations, and Account management operations?
    a: "`PowerUserAccess`. It uses `NotAction` to exclude those management namespaces while allowing limited read and service-linked role actions."
    facts: [power-user-access]
revised:
  - date: 2026-11-23
    note: The MFA card now tests device registration and sign-in limits.
    cards: []
---
IAM design questions can cover when password policy changes affect users and which managed policy grants broad service access without IAM administration.

### How it works

1. **Password policy changes.** If an administrator changes the length or character requirements, existing users are held to them when they next change their password. Expiration settings take effect immediately.
2. **PowerUserAccess.** This AWS managed policy grants broad access across AWS services but leaves out most IAM, Organizations and Account management actions.

### Exam cues

- If the question says password length or character rules were tightened, think they apply at each user's next password change, because existing passwords are not forced to change at once.
- If the question says password expiration was changed, think immediate effect, because expiration settings apply right away.
- If the question says broad service access but no IAM, Organizations or Account management, think `PowerUserAccess`, because it excludes most of those actions.

### Remember

- Length and character changes: apply at the next password change.
- Expiration changes: apply immediately.
- `PowerUserAccess` excludes most IAM, Organizations and Account management actions.

> **Trap:** A tighter password policy does not lock out or reset existing users right away. Only the expiration settings act immediately; length and character rules wait for the next password change.
