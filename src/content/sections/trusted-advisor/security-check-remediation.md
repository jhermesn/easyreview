---
title: Security check remediation
level: associate
order: 45
facts:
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
PLACEHOLDER
