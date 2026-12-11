---
title: Security check remediation
level: associate
order: 45
facts:
  - id: sg-ipv6-skip
    text: "The Trusted Advisor security group specific ports check does not evaluate security group rules for IPv6 traffic."
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html
  - id: security-human-access
    text: Trusted Advisor recommends federation through IAM Identity Center for human access.
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#iam-password-policy
  - id: security-root-mfa
    text: For a root MFA warning, activate MFA on standalone or management accounts.
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#mfa-root-account
  - id: security-member-root
    text: For Organizations member accounts, centrally removing root credentials avoids managing their root MFA.
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#mfa-root-account
cards:
  - id: trusted-advisor-024
    q: Trusted Advisor flags root MFA. How does remediation differ for Organizations member accounts?
    a: Centrally remove member root credentials. Activate MFA on standalone or management accounts.
    facts: [security-root-mfa, security-member-root]
---
Trusted Advisor root multi-factor authentication (MFA) warnings require a response based on the account's role. Standalone and management accounts need MFA activated. For AWS Organizations member accounts, centrally removing root credentials avoids having to manage root MFA for those accounts.

### How it works

1. Identify whether the root MFA warning concerns a standalone account, an Organizations management account, or an Organizations member account. The remediation differs between these account roles.
2. Activate MFA for a standalone or management account. For member accounts, centrally remove root credentials to avoid managing their root MFA.
3. For human access, follow the recommendation to use federation through IAM Identity Center.
4. Account for the scope of the security group specific ports check during review. It does not evaluate security group rules for IPv6 traffic.

### Exam cues

- If the question says a standalone or management account has a root MFA warning, think activate MFA, because that is the recommended response for those account roles.
- If the question says Organizations member accounts need root MFA remediation, think centrally remove root credentials, because that avoids managing member root MFA.
- If the question says choose the recommended approach for human access, think IAM Identity Center federation, because Trusted Advisor recommends it.
- If the question says the specific ports check proves IPv6 rules are safe, think a coverage gap, because that check does not evaluate IPv6 traffic rules.

### Remember

| Account role | Root MFA response |
|---|---|
| Standalone | Activate MFA |
| Organizations management | Activate MFA |
| Organizations member | Centrally remove root credentials |

- Human access: federation through IAM Identity Center.
- The security group specific ports check excludes IPv6 rules.

> **Trap:** Do not apply the same root MFA response to every account. Central removal of root credentials addresses member accounts; standalone and management accounts need MFA activated.
