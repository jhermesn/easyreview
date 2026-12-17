---
title: ACL scopes, replication prerequisites and suspended versioning
level: associate
order: 300
facts:
  - id: acl-permission-scope
    text: "S3 ACLs offer READ, WRITE, READ_ACP, WRITE_ACP, and FULL_CONTROL. Bucket READ lists objects; object READ retrieves data and metadata. Bucket WRITE allows object creation, while WRITE does not apply to object ACLs."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#permissions
  - id: replication-lock
    text: Replication from an Object Lock bucket requires Object Lock on the destination and source
      permissions s3:GetObjectRetention and s3:GetObjectLegalHold.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html#replication-requirements
  - id: replication-versions
    text: Both source and destination buckets must have versioning enabled.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html#replication-requirements
  - id: replication-config-permission
    text: Setting a replication configuration requires s3:PutReplicationConfiguration and iam:PassRole for the caller.
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketReplication.html#API_PutBucketReplication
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
cards:
  - id: s3-254
    q: "A legacy Amazon S3 application can list a bucket through an ACL READ grant. Does that grant also authorize reading each object?"
    a: "No. Bucket READ authorizes listing; object READ authorizes retrieving object data and metadata. Bucket WRITE permits creating objects."
    facts: [acl-permission-scope]
  - id: s3-039
    q: An S3 team copies immutable object versions into a recovery account. What must be enabled on the
      destination?
    a: Object Lock and versioning. The replication role also needs source s3:GetObjectRetention and
      s3:GetObjectLegalHold permissions.
    facts:
      - replication-lock
      - replication-versions
  - id: s3-105
    q: An administrator cannot configure an S3 replication role for a bucket. Which permissions must the caller have?
    a: The caller needs s3:PutReplicationConfiguration and iam:PassRole.
    facts:
      - replication-config-permission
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
---
Legacy ACL grants, replication prerequisites and suspended versioning each have exact rules about what an operation reaches. Knowing whether a permission or setting applies to the bucket or to its objects avoids surprises during access and recovery work.

### How it works

1. ACL permissions are READ, WRITE, READ_ACP, WRITE_ACP and FULL_CONTROL, and their effect depends on the target. Bucket `READ` lists objects; object `READ` returns object data and metadata. Bucket `WRITE` allows creating objects.
2. Replication needs versioning on both buckets. Replicating from an Object Lock bucket also needs Object Lock on the destination and source permissions for the retention and legal-hold settings.
3. The caller who sets a replication configuration needs `s3:PutReplicationConfiguration` and `iam:PassRole`.
4. Suspending versioning keeps existing versions. New writes get the `null` version ID and can replace an existing null version. A bucket that has had versioning enabled cannot return to the unversioned state.

### Exam cues

- If a bucket ACL `READ` grant lets a client list a bucket, think object-level `READ` to retrieve objects, because bucket and object grants have different scopes.
- If an Object Lock bucket must replicate, think Object Lock on the destination plus source retention and legal-hold permissions, because replication requires both.
- If a caller cannot save a replication configuration, think `s3:PutReplicationConfiguration` and `iam:PassRole`, because both are required.
- If versioning is suspended and a null version exists, think a new write can replace it, because suspended writes use the null ID.

### Remember

- Both replication buckets need versioning enabled.
- Versioning can be suspended after it is enabled, never turned back off completely.

> **Trap:** Suspending versioning does not erase existing versions. It only changes how new writes are versioned.
