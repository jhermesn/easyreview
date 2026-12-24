---
title: IAM Roles Anywhere
level: associate
order: 95
facts:
  - id: purpose
    text: IAM Roles Anywhere lets workloads outside AWS authenticate with X.509 certificates, assume an IAM role and receive temporary credentials.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html
  - id: trust-anchor
    text: A trust anchor establishes trust with your certificate authority and references either AWS Private CA or an external CA certificate.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/getting-started.html
  - id: role-trust
    text: The IAM role trust policy must trust the IAM Roles Anywhere service so that workloads outside AWS can assume the role.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/getting-started.html
  - id: profile
    text: A profile scopes down what a workload can do with the temporary credentials by applying IAM managed policies.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/getting-started.html
  - id: effective
    text: Session policies narrow the permissions granted by a role's identity policies; an action must be allowed by both.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html
  - id: policy-limits
    text: Applicable permissions boundaries and organization SCPs further restrict identity permissions, and an explicit deny overrides an allow.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
  - id: credential-process
    text: "The IAM Roles Anywhere credential helper returns temporary credentials in the JSON format that the credential_process setting of the shared AWS config file expects, so the AWS CLI and SDKs can use them through a profile."
    source: https://docs.aws.amazon.com/sdkref/latest/guide/access-rolesanywhere.html#use-ira
cards:
  - id: iam-141
    q: On-premises servers need AWS access without long-term access keys, and the company already runs a private PKI. Which service fits?
    a: IAM Roles Anywhere. Servers present X.509 certificates from a trusted CA and get temporary credentials.
    facts: [purpose, trust-anchor]
  - id: iam-142
    q: What do you create in IAM Roles Anywhere to trust a certificate authority?
    a: A trust anchor, which references AWS Private CA or an external CA certificate.
    facts: [trust-anchor]
  - id: iam-143
    q: An on-premises workload using IAM Roles Anywhere fails to assume a role even with a valid certificate. What must the role's trust policy contain?
    a: A statement that trusts the IAM Roles Anywhere service principal.
    trap: true
    facts: [role-trust]
  - id: iam-144
    q: What must an IAM role trust policy allow for an on-premises workload to use IAM Roles Anywhere with its certificate?
    a: It must trust the IAM Roles Anywhere service to assume the role. The workload can then receive temporary credentials.
    facts: [role-trust, purpose]
  - id: iam-235
    q: "A program on an on-premises server uses the AWS SDK with an access key in a profile. IAM Roles Anywhere must replace the key without a code change. How?"
    a: "Set `credential_process` in the shared config profile to the Roles Anywhere credential helper.\nThe SDK and the CLI run the helper and use the temporary credentials it returns."
    facts: [credential-process]
revised:
  - date: 2026-12-13
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [iam-144]
---
IAM Roles Anywhere gives workloads outside AWS the same temporary-credential model as roles inside AWS, using certificates instead of stored keys.

### How it works

1. Create a trust anchor for your CA (AWS Private CA or an external CA).
2. Create a role whose trust policy trusts the IAM Roles Anywhere service.
3. Create a profile that lists the roles and optional session policies.
4. The workload signs a request with its certificate private key and receives temporary credentials.

### Exam cues

- If the question says on-premises server, no IAM user keys, think Roles Anywhere with X.509 certificates.
- If the question says limit the session further, think profile session policies.
- If the question says keep the code and drop the stored access key on an on-premises server, think the Roles Anywhere helper in `credential_process`, because the SDK and the CLI read it from the profile.

### Remember

- Trust anchor, role trust policy, profile.
- Permissions are an intersection and SCPs and boundaries still apply.

> **Trap:** The certificate must come from a CA registered as a trust anchor. A self-chosen certificate is not trusted.
