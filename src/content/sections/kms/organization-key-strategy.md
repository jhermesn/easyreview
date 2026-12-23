---
title: Key strategy for an organization
level: professional
order: 140
facts:
  - id: models
    text: "In a multi-account organization, KMS keys can be kept in each account that uses them, or in one or a few central accounts that own their lifecycle and permissions while other accounts only perform cryptographic operations."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/key-management.html#key-management-model
  - id: default-decentralized
    text: "AWS guidance recommends starting with decentralized keys unless there is a clear need for central keys, which can reduce the risk that delegated administrators delete keys or escalate privileges."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/key-management.html#key-management-model
  - id: cross-both
    text: "Cross-account use of a KMS key needs permission in the key policy of the owning account and in an IAM policy of the calling account."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html
  - id: cross-ops
    text: "Cross-account permissions work only for cryptographic, grant and a few read operations; permission for lifecycle actions such as ScheduleKeyDeletion has no effect from another account."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html
  - id: quota-caller
    text: "For a cross-account request, KMS applies the request quota to the account that makes the request, not to the account that owns the key."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/requests-per-second.html#rps-cross-account
  - id: asg-slr
    text: "The Amazon EC2 Auto Scaling service-linked role has no access to customer managed keys by default, so launching encrypted volumes needs key policy statements, and a key in another account also needs a grant."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/key-policy-requirements-EBS-encryption.html
  - id: aws-managed
    text: "An AWS managed key can be used only through its service and only by principals of the account that contains it."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/key-management.html#key-management-types
  - id: per-class
    text: "AWS guidance suggests at least one KMS key for each data classification level, and more keys can separate services or data sets."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/data-protection-encryption.html
  - id: s3-enforce
    text: "New S3 objects are encrypted with SSE-S3 by default; requiring SSE-KMS takes a bucket policy with conditions."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/data-protection-encryption.html
  - id: ebs-default
    text: "EBS encryption by default is a setting for each Region that encrypts new volumes and snapshot copies and does not change existing ones."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/encryption-by-default.html
  - id: guard-delete
    text: "AWS guidance recommends IAM policies or service control policies (SCPs) that prevent deletion of important keys, and CloudWatch alarms that warn about key deletion."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/monitoring.html
  - id: detect
    text: "AWS Config rules, such as encrypted-volumes for EBS, can check that services using KMS have the expected encryption settings."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/monitoring.html
cards:
  - id: kms-095
    q: "Workload accounts must encrypt with AWS KMS keys, but only a security team may change key policies or delete keys. Which design gives the clearest separation?"
    a: "Keep the keys in a central security account and grant workload accounts use-only actions.\nLifecycle permissions granted to another account have no effect."
    facts: [models, cross-ops]
  - id: kms-096
    q: "A central account's AWS KMS key policy allows another account to decrypt, yet a role in that account gets AccessDenied. What is the most likely missing piece?"
    a: "An IAM policy on the role that allows the action on the key ARN.\nCross-account use needs both sides."
    facts: [cross-both]
  - id: kms-097
    q: "An application in account A makes heavy use of an AWS KMS key owned by central account B. Whose KMS request quota is consumed?"
    a: "Account A, the caller.\nCentralizing keys does not by itself pool all callers into the key owner's request quota."
    trap: true
    facts: [quota-caller]
  - id: kms-098
    q: "A company without a special requirement asks whether all its AWS KMS keys should live in one central account. What does AWS guidance suggest?"
    a: "**Start with keys in the accounts that use them**.\nCentral keys need a clear reason, such as reducing the risk that delegated administrators delete keys or escalate privileges."
    trap: true
    facts: [default-decentralized, models]
  - id: kms-099
    q: "Data encrypted with the AWS managed key for a service must now be readable by another account. Can the AWS KMS key policy be changed to allow it?"
    a: "No. Use a customer managed key for data that must be shared.\nAn AWS managed key serves only principals of its own account."
    trap: true
    facts: [aws-managed]
  - id: kms-100
    q: "An organization wants to stop member account administrators from deleting important AWS KMS keys, even with full IAM permissions in their account. What should it use?"
    a: "An SCP that denies the deletion actions on those keys, plus alarms on deletion events."
    facts: [guard-delete]
  - id: kms-101
    q: "All uploads to an S3 bucket must use SSE-KMS. Does the default encryption that Amazon S3 applies to new objects satisfy this?"
    a: "No. The base default is SSE-S3.\nUse a bucket policy with conditions that require SSE-KMS."
    trap: true
    facts: [s3-enforce]
  - id: kms-102
    q: "A company enabled EBS encryption by default in one Region and now expects every existing and future volume in the account to use its AWS KMS key. What is wrong?"
    a: "The setting is per Region and affects only new volumes and snapshot copies.\nEnable it in each Region and migrate existing volumes."
    trap: true
    facts: [ebs-default]
---
An organization has to decide where its KMS keys live, who manages them and how other accounts use them. The mental model is that the key's account controls its life, and each caller's account pays for its own requests in quota.

### How it works

1. Sort data by classification and give at least each level its own customer managed key. More keys per team or data set narrow who can decrypt what.
2. Choose where keys live. Many organizations mix both models by data class.
3. For central keys, the key policy lets local administrators manage the key and lets member accounts use it. Members add an IAM policy that names the key ARN.
4. Some services need more than a policy. Auto Scaling with a key from another account needs a grant for its service-linked role, a role tied to that service.
5. Narrow use with conditions: `kms:ViaService` (through one service), `aws:PrincipalOrgID` (callers in your organization), `kms:CallerAccount` and encryption context (non-secret pairs bound to the ciphertext).
6. Enforce with guardrails: bucket policies, SCPs and EBS encryption by default. Use AWS Config rules to detect what slips through.

| Model | Fits when | Cost of choosing it |
| --- | --- | --- |
| Keys in each account | Teams manage their own data and you can deploy policies by pipeline | Many keys and administrators to govern |
| Central keys | One team must own lifecycle and permissions | Cross-account policies everywhere; lifecycle actions stay central |
| Mixed by data class | Only some data needs central control | Two sets of rules to maintain |

### Exam cues

- If the question says workload teams must use keys but never manage them, think central keys with use-only permissions, because other accounts cannot run lifecycle actions.
- If the question says each team owns its data and permissions, think keys in the workload accounts, because local administrators understand who needs access.
- If the question says throttling with central keys, think the caller's quota, because KMS counts the request against the calling account. Adding central keys does not change that.
- If the question says protect keys from account administrators, think SCP on deletion actions, because an IAM allow cannot override it.

### Remember

- Cross-account use needs the key policy and an IAM policy.
- AWS managed keys cannot be shared.
- The KMS request quota is charged to the calling account.
- EBS encryption by default is per Region and only for new volumes and snapshot copies.

> **Trap:** Moving keys to a central account does not move the callers' request load there.
