---
title: "S3 configuration edge cases"
level: associate
order: 280
facts:
  - id: acl-permission-scope
    text: "S3 ACLs offer READ, WRITE, READ_ACP, WRITE_ACP, and FULL_CONTROL. Bucket READ lists objects; object READ retrieves data and metadata. Bucket WRITE allows object creation, while WRITE does not apply to object ACLs."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#permissions
  - id: replication-exclusions
    text: Live replication does not copy replicas created by another rule.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html#replication-what-is-not-replicated
  - id: replication-lock
    text: Replication from an Object Lock bucket requires Object Lock on the destination and source
      permissions s3:GetObjectRetention and s3:GetObjectLegalHold.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html#replication-requirements
  - id: replication-versions
    text: Both source and destination buckets must have versioning enabled.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html#replication-requirements
  - id: replication-requester-pays
    text: A cross-account replication destination cannot be a Requester Pays bucket.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html#replication-requirements
  - id: replication-config-permission
    text: Setting a replication configuration requires s3:PutReplicationConfiguration and iam:PassRole for the caller.
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketReplication.html#API_PutBucketReplication
  - id: replication-encryption-default
    text: Replicas of SSE-S3, SSE-KMS or DSSE-KMS source objects use the source encryption type rather than the destination bucket default.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-config-for-kms-objects.html#replication-default-encryption
  - id: suspend-versions
    text: Suspending versioning leaves existing versions unchanged.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/VersionSuspendedBehavior.html#VersionSuspendedBehavior
  - id: suspend-null
    text: New writes in a versioning-suspended bucket have the null version ID and replace an existing
      null version.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/AddingObjectstoVersionSuspendedBuckets.html#AddingObjectstoVersionSuspendedBuckets
  - id: versioning-state
    text: Once enabled, bucket versioning can be suspended but cannot return to the unversioned state.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html#versioning-states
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
  - id: s3-254
    q: "A legacy Amazon S3 application can list a bucket through an ACL READ grant. Does that grant also authorize reading each object?"
    a: "No. Bucket READ authorizes listing; object READ authorizes retrieving object data and metadata. Bucket WRITE permits creating objects."
    facts: [acl-permission-scope]
  - id: s3-038
    q: An S3 design replicates bucket A to B and B to C, but objects from A never reach C. What should
      change?
    a: Configure A to replicate directly to the required destinations. Live replication does not copy
      replicas created by another rule.
    trap: true
    facts:
      - replication-exclusions
  - id: s3-039
    q: An S3 team copies immutable object versions into a recovery account. What must be enabled on the
      destination?
    a: Object Lock and versioning. The replication role also needs source s3:GetObjectRetention and
      s3:GetObjectLegalHold permissions.
    facts:
      - replication-lock
      - replication-versions
  - id: s3-090
    q: Can a cross-account S3 replication destination use Requester Pays?
    a: No. Cross-account destination buckets cannot be Requester Pays buckets.
    trap: true
    facts:
      - replication-requester-pays
  - id: s3-105
    q: An administrator cannot configure an S3 replication role for a bucket. Which permissions must the caller have?
    a: The caller needs s3:PutReplicationConfiguration and iam:PassRole.
    facts:
      - replication-config-permission
  - id: s3-107
    q: An SSE-S3 encrypted S3 object is replicated to a bucket whose default encryption is SSE-KMS. Which encryption type does the replica use?
    a: SSE-S3. Replicas of encrypted objects use the source encryption type, not the destination default.
    trap: true
    facts:
      - replication-encryption-default
  - id: s3-005
    q: Does suspending S3 bucket versioning erase existing versions?
    a: No. Existing versions remain. New writes use the null version ID and can replace that null
      version. You can suspend versioning after enabling it, but cannot return to an unversioned
      bucket.
    trap: true
    facts:
      - suspend-versions
      - suspend-null
      - versioning-state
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
S3 ACL permissions, replication requirements, suspended versioning, and MFA delete each have specific limits. Check which resource, account, or version an operation affects before choosing a setting.

### How it works

1. ACL permissions depend on whether the grant applies to a bucket or an object. Bucket `READ` lists objects; object `READ` retrieves data and metadata. Bucket `WRITE` permits object creation, but does not apply to object ACLs.
2. Replication requires versioning on both buckets. An Object Lock source also requires Object Lock on the destination and source permissions to read retention and legal-hold settings. A cross-account destination cannot use Requester Pays.
3. The caller configuring replication needs `s3:PutReplicationConfiguration` and `iam:PassRole`. Replicas use the source encryption type, not the destination bucket's default. Live replication does not copy replicas created by another rule.
4. Suspending versioning keeps existing versions. New writes use the `null` version ID and can replace an existing null version. A bucket that has enabled versioning cannot return to the unversioned state.
5. The bucket owner's root account configures MFA delete through the CLI or API. It requires an authentication code for permanent version deletion and changes to the bucket versioning state, and it cannot be used with lifecycle configurations.

### Exam cues

- If a bucket ACL `READ` grant lets a client list a bucket, think object-level `READ` for retrieving each object's data and metadata, because bucket and object permissions have different scopes.
- If an Object Lock source bucket is replicated, think Object Lock on the destination plus source retention and legal-hold permissions, because the required source permissions cover those settings.
- If a team configures replication, think `s3:PutReplicationConfiguration` and `iam:PassRole` for the caller, because both are required to set the configuration.
- If a replica's encryption differs from the destination bucket default, think the source encryption type, because the replica uses that type.
- If versioning is suspended and a null version already exists, think that a new write can replace that null version, because suspended-versioning writes use the null ID.
- If permanent version deletion or a versioning-state change must require MFA, think MFA delete, because those are the protected actions.

### Remember

- Both replication buckets need versioning enabled.
- A cross-account replication destination cannot be Requester Pays.
- Versioning can be suspended after it is enabled, but cannot return to the unversioned state.
- MFA delete is configured by the bucket owner's root account through the CLI or API.

> **Trap:** Do not assume a replica uses the destination bucket's default encryption. It uses the source object's encryption type.
