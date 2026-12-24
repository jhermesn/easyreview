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
  - id: s3-check-scope
    text: The Amazon S3 Bucket Permissions check examines the ACL and the policy of each bucket for public access, and turns yellow or red; its criteria do not cover the ACLs of single objects.
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#amazon-s3-bucket-permissions
  - id: metrics
    text: When checks refresh, Trusted Advisor publishes check-result metrics to CloudWatch; alarms in US East (N. Virginia) can notify an SNS topic.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-metrics-ta.html
  - id: security-bucket-access
    text: Restrict unnecessary S3 public permissions and enable Block Public Access.
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#amazon-s3-bucket-permissions
  - id: open-ports-check
    text: "The check Security Groups - Specific Ports Unrestricted flags rules that open certain ports to 0.0.0.0/0. For SSH (22) and RDP (3389), AWS suggests Session Manager, which needs neither port open."
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#security-groups-specific-ports-unrestricted
  - id: exposed-keys-check
    text: "The Exposed Access Keys check looks in public code repositories for leaked keys and watches for irregular EC2 usage that a compromised key could cause."
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#exposed-access-keys
cards:
  - id: trusted-advisor-024
    q: Trusted Advisor flags root MFA. How does remediation differ for Organizations member accounts?
    a: Centrally remove member root credentials. Activate MFA on standalone or management accounts.
    facts: [security-root-mfa, security-member-root]
  - id: trusted-advisor-029
    q: A team relies on AWS Trusted Advisor to report the moment any single Amazon S3 object becomes public. Why is this not enough?
    a: "The check looks at bucket ACLs and bucket policies, not at the ACL of each object, and results appear only when checks refresh.\nBlock Public Access prevents the exposure instead of reporting it."
    trap: true
    facts: [s3-check-scope, metrics, security-bucket-access]
  - id: trusted-advisor-031
    q: "Trusted Advisor flags a security group that opens port 3389 to 0.0.0.0/0. What are two ways to fix it?"
    a: "- Limit the source of the rule to known addresses.\n- Remove the rule and connect with Session Manager, which needs no open inbound port."
    facts: [open-ports-check]
  - id: trusted-advisor-032
    q: "Trusted Advisor reports an exposed access key although no key was found in a public repository. What else does the check look at?"
    a: "Irregular EC2 usage that a compromised key could cause.\nTreat it as an incident: replace the key and look for resources that you did not create."
    trap: true
    facts: [exposed-keys-check]
---
Trusted Advisor root multi-factor authentication (MFA) warnings require a response based on the account's role. Standalone and management accounts need MFA activated. For AWS Organizations member accounts, centrally removing root credentials avoids having to manage root MFA for those accounts. Other security checks have limits in what they examine, so know the scope before you rely on a result.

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
- If the question says no S3 object may ever become public, think Block Public Access, because the Trusted Advisor check only reports, and it does not cover the ACLs of single objects.
- If the question says an AWS service noticed a leaked access key, think the Trusted Advisor Exposed Access Keys check, because it reads public repositories and usage.

### Remember

| Account role | Root MFA response |
|---|---|
| Standalone | Activate MFA |
| Organizations management | Activate MFA |
| Organizations member | Centrally remove root credentials |

- Human access: federation through IAM Identity Center.
- The security group specific ports check excludes IPv6 rules.
- The S3 Bucket Permissions check covers bucket ACLs and bucket policies.

> **Trap:** Do not apply the same root MFA response to every account. Central removal of root credentials addresses member accounts; standalone and management accounts need MFA activated.
