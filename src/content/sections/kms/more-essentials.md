---
title: Encryption defaults and key ownership
level: foundational
order: 70
facts:
  - id: s3-default
    text: Since January 5, 2023, Amazon S3 automatically encrypts all new object uploads with SSE-S3 (AES-256) at no additional cost and with no performance impact.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html#default-encryption-faq
  - id: cloudtrail-default
    text: CloudTrail log files delivered to S3 are encrypted by default with SSE-S3, or with SSE-KMS if you choose a KMS key.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/encrypting-cloudtrail-log-files-with-aws-kms.html
  - id: storage-gateway-default
    text: AWS Storage Gateway encrypts data in transit with TLS and, by default, encrypts the data it stores in Amazon S3 with SSE-S3.
    source: https://docs.aws.amazon.com/filegateway/latest/files3/encryption.html
  - id: efs-at-create
    text: From December 2026 onward, new Amazon EFS file systems are encrypted by default. Encryption is fixed when a file system is created, so an unencrypted one must be replicated to an encrypted one.
    source: https://docs.aws.amazon.com/efs/latest/ug/encryption-at-rest.html
  - id: redshift-default
    text: Since January 10, 2025, new Amazon Redshift provisioned clusters are encrypted by default; clusters restored from snapshots are not affected.
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/behavior-changes.html#encryption-by-default
  - id: key-types
    text: KMS keys are customer managed keys (you create and control them), AWS managed keys (created in your account by a service, a legacy type) and AWS owned keys (owned by a service, used for encryption by default).
    source: https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html
  - id: managed-policy-read-only
    text: "Customers can inspect an AWS managed key policy but cannot edit it; the integrated service controls that policy."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-key
  - id: key-charges
    text: "Customer managed KMS keys have storage and usage charges; AWS managed keys have no key-storage charge, but their API requests can still incur charges."
    source: https://aws.amazon.com/kms/pricing/
  - id: managed-service-scope
    text: "An AWS managed KMS key belongs to the customer account but can be used only through its associated AWS service; aliases such as aws/redshift identify that service."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-key
cards:
  - id: kms-041
    q: A company uploads new objects to Amazon S3 without configuring encryption. Are they stored unencrypted?
    a: No. Since January 5, 2023, S3 encrypts all new uploads with SSE-S3 (AES-256) automatically, at no extra cost.
    trap: true
    facts: [s3-default]
  - id: kms-044
    q: "Which of these encrypt data by default: CloudTrail log files, Storage Gateway data in S3, or a new Amazon EFS file system created through the API?"
    a: CloudTrail log files (SSE-S3), Storage Gateway data (SSE-S3, plus TLS in transit), and all new EFS file systems (starting December 2026). EFS encryption cannot be changed after creation.
    trap: true
    facts: [cloudtrail-default, storage-gateway-default, efs-at-create]
  - id: kms-045
    q: Are new Amazon Redshift provisioned clusters encrypted by default?
    a: Yes, since January 10, 2025, unless they are restored from a snapshot.
    facts: [redshift-default]
  - id: kms-046
    q: Which three kinds of KMS keys exist, and which one does a customer fully control?
    a: Customer managed keys (full control), AWS managed keys (created by a service in your account) and AWS owned keys (owned by the service).
    facts: [key-types]
  - id: kms-075
    q: "A team needs to customize the key policy for an AWS managed KMS key used by a storage service. Can it edit that policy?"
    a: "No. Customers may view the policy, but the service manages it. Use a customer managed key when you need control of its policy."
    trap: true
    facts: [managed-policy-read-only]
  - id: kms-076
    q: "A team compares AWS managed and customer managed AWS KMS keys. Does an AWS managed key eliminate all KMS charges?"
    a: "No. AWS managed keys avoid key-storage charges, but requests can still be charged. Customer managed keys have storage and usage charges."
    trap: true
    facts: [key-charges]
  - id: kms-077
    q: "Does Amazon S3 charge an extra fee or add performance overhead when it applies default SSE-S3 encryption to new object uploads?"
    a: "No. Since January 5, 2023, Amazon S3 encrypts all new object uploads with SSE-S3 (AES-256) at no additional cost and with no performance impact."
    trap: true
    facts: [s3-default]
revised:
  - date: 2026-12-03
    note: New EFS file systems are encrypted by default since September 4, 2026, and existing unencrypted systems must be replicated to add encryption.
    cards: [kms-044]
  - date: 2026-12-09
    note: The EFS documentation now dates default encryption of new file systems to December 2026, not September 4, 2026.
    cards: [kms-044]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [kms-077]
---
AWS services offer encryption defaults and settings for stored data. Knowing which service applies a default and who controls a key helps you choose the right setting. S3 defaults · KMS keys

### How it works

1. Amazon S3 automatically encrypts new object uploads with server-side encryption using S3 managed keys (SSE-S3). CloudTrail log files delivered to S3 use SSE-S3 by default, or server-side encryption with a KMS key (SSE-KMS) when you choose a key. S3 · CloudTrail
2. AWS Storage Gateway uses TLS for data in transit and SSE-S3 by default for data it stores in S3. New Amazon Redshift provisioned clusters are encrypted by default, except that the change does not affect clusters restored from snapshots. Storage Gateway · Redshift
3. From December 2026 onward, new EFS file systems are encrypted by default. Encryption cannot be changed after creation; replicate an unencrypted file system to an encrypted one.
4. Choose a KMS key type by who controls it. You create and control customer managed keys; an AWS service creates AWS managed keys in your account and owns AWS owned keys.

An AWS managed key is in your account but is used only through its associated service, identified by an alias such as `aws/redshift`. You can view its key policy but cannot change it. AWS managed keys have no key-storage charge, though API requests can still be charged; customer managed keys have storage and usage charges.

### Exam cues

- If the question says new S3 uploads without an encryption setting, think SSE-S3, because S3 encrypts new uploads automatically.
- If the question says full control of a KMS key, think customer managed key, because you create and control it.
- If the question says encrypt an existing unencrypted EFS file system, think replication to a new encrypted file system, because its encryption setting cannot be changed after creation.

### Remember

- Since January 5, 2023, S3 encrypts new uploads with SSE-S3 using AES-256, at no extra cost or performance impact.
- Since January 10, 2025, new Redshift provisioned clusters are encrypted by default; the change does not affect clusters restored from snapshots.
- AWS managed keys are a legacy type; AWS owned keys are used by services for encryption by default.

> **Trap:** New EFS file systems are encrypted by default, but an existing unencrypted file system must be replicated to add encryption.
