---
title: Replication limits and MFA delete
level: associate
order: 280
facts:
  - id: replication-exclusions
    text: Live replication does not copy replicas created by another rule.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html#replication-what-is-not-replicated
  - id: replication-requester-pays
    text: A cross-account replication destination cannot be a Requester Pays bucket.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html#replication-requirements
  - id: replication-encryption-default
    text: Replicas of SSE-S3, SSE-KMS or DSSE-KMS source objects use the source encryption type rather than the destination bucket default.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-config-for-kms-objects.html#replication-default-encryption
  - id: mfa-root
    text: Only the bucket owner root account can enable MFA delete.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiFactorAuthenticationDelete.html#MultiFactorAuthenticationDelete
  - id: mfa-root-interface
    text: MFA delete is configured through the CLI or API, not the console.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiFactorAuthenticationDelete.html#MultiFactorAuthenticationDelete
  - id: mfa-actions
    text: MFA delete requires an authentication code for permanent version deletion and changes to the
      bucket versioning state.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiFactorAuthenticationDelete.html#MultiFactorAuthenticationDelete
  - id: mfa-lifecycle
    text: MFA delete cannot be used with lifecycle configurations.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiFactorAuthenticationDelete.html#MultiFactorAuthenticationDelete
cards:
  - id: s3-038
    q: An S3 design replicates bucket A to B and B to C, but objects from A never reach C. What should
      change?
    a: Configure A to replicate directly to the required destinations. Live replication does not copy
      replicas created by another rule.
    trap: true
    facts:
      - replication-exclusions
  - id: s3-090
    q: Can a cross-account S3 replication destination use Requester Pays?
    a: No. Cross-account destination buckets cannot be Requester Pays buckets.
    trap: true
    facts:
      - replication-requester-pays
  - id: s3-107
    q: An SSE-S3 encrypted S3 object is replicated to a bucket whose default encryption is SSE-KMS. Which encryption type does the replica use?
    a: SSE-S3. Replicas of encrypted objects use the source encryption type, not the destination default.
    trap: true
    facts:
      - replication-encryption-default
  - id: s3-037
    q: An S3 team wants an MFA code required before permanently deleting object versions. Who enables
      this protection, and how?
    a: The bucket owner root account enables MFA delete through the CLI or API. It also protects changes
      to versioning state and cannot be combined with lifecycle configurations.
    facts:
      - mfa-root
      - mfa-root-interface
      - mfa-actions
      - mfa-lifecycle
---
S3 replication and MFA delete each carry limits that decide whether a copy or a deletion behaves as expected. Check which bucket, account, or object an operation affects before choosing a setting.

### How it works

1. A cross-account replication destination cannot use Requester Pays.
2. Replicas use the source object's encryption type, not the destination bucket's default encryption.
3. Live replication does not copy replicas that another rule created.
4. The bucket owner's root account configures MFA delete through the CLI or API. It requires an authentication code for permanent version deletion and for changes to the versioning state, and it cannot be used with lifecycle configurations.

### Exam cues

- If a replica's encryption differs from the destination bucket default, think the source encryption type, because the replica uses that type.
- If permanent version deletion or a versioning-state change must require MFA, think MFA delete, because those are the protected actions.

### Remember

- A cross-account replication destination cannot be Requester Pays.
- MFA delete is configured by the bucket owner's root account through the CLI or API, and it does not work with lifecycle configurations.

> **Trap:** Do not assume a replica uses the destination bucket's default encryption. It uses the source object's encryption type.
