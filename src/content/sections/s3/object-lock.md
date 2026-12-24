---
title: Object Lock
level: associate
order: 80
facts:
  - id: lock-worm
    text: S3 Object Lock uses write-once-read-many protection against deletion or overwrite of object
      versions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock
  - id: lock-versioning
    text: Object Lock requires S3 Versioning and protects individual versions rather than the object
      name.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock
  - id: lock-writes
    text: A protected version does not prevent new versions or delete markers from being added to the
      same key.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock
  - id: lock-governance
    text: Governance retention can be bypassed with s3:BypassGovernanceRetention and the
      x-amz-bypass-governance-retention:true request header.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-modes
  - id: lock-compliance
    text: Compliance retention prevents any user, including root, from deleting the protected version or
      shortening its retention.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-modes
  - id: lock-extend
    text: An authorized user can extend an object retention period.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-periods
  - id: lock-legal
    text: A legal hold has no expiry and remains until a caller with s3:PutObjectLegalHold removes it.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-legal-holds
  - id: lock-independent
    text: Legal holds and retention periods are independent, and a version can have both.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-legal-holds
  - id: lock-default
    text: A bucket default retention duration can be specified in days or years and applies to new
      object versions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-periods
  - id: lock-individual
    text: Explicit per-version retention settings override the bucket default for that version.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-periods
  - id: lock-enable-existing
    text: Object Lock can be enabled on an existing bucket.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock-configure.html#object-lock-configure
  - id: lock-permanent-setting
    text: After enabling Object Lock, it cannot be disabled and versioning cannot be suspended on that
      bucket.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock-managing.html#object-lock-managing
  - id: lock-delete-response
    text: An ordinary DELETE of a protected object can succeed by adding a delete marker while the
      protected version remains locked.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-how-deletes-work
  - id: retain-date
    text: "An individual S3 Object Lock fixed retention setting can specify a retain-until date for an object version."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-periods
  - id: lock-batch
    text: "An S3 Batch Operations job can set Object Lock retention, in governance or compliance mode, on many existing objects listed in a manifest. Versioning and Object Lock must already be configured on the bucket."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/batch-ops-retention-date.html
  - id: lock-batch-versions
    text: "A Batch Operations retention job acts on the latest version of each object unless the manifest names a version ID. For versions in compliance mode it can only extend retention."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/batch-ops-retention-date.html
  - id: lock-per-version
    text: "S3 Object Lock stores its settings with each object version, and a request protects only the version it names, so versions of one object can have different retention."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
cards:
  - id: s3-019
    q: What distinguishes S3 Object Lock governance and compliance retention modes?
    a: Governance permits bypass with s3:BypassGovernanceRetention plus the bypass header. Compliance
      prevents even root from deleting the protected version or shortening retention. Both protect
      individual versions in a versioning-enabled bucket.
    facts:
      - lock-governance
      - lock-compliance
      - lock-versioning
  - id: s3-020
    q: An S3 audit has no known end date. Which Object Lock control keeps selected versions protected
      until an authorized person releases them?
    a: A legal hold. It has no expiry and requires s3:PutObjectLegalHold to remove. It is independent of
      a retention period, so both can protect the same version.
    facts:
      - lock-legal
      - lock-independent
  - id: s3-032
    q: An S3 backup must resist deletion by a compromised administrator, including root, for a fixed
      retention period. What design fits?
    a: Object Lock compliance mode with versioning and a bucket default retention for the required
      period. Compliance retention cannot be shortened by root.
    facts:
      - lock-compliance
      - lock-versioning
      - lock-default
  - id: s3-055
    q: An S3 version protected by Object Lock disappears from ordinary GET requests after a successful
      DELETE. Was the locked data removed?
    a: Not necessarily. A DELETE without a version ID can add a delete marker while leaving the
      protected version intact.
    trap: true
    facts:
      - lock-delete-response
      - lock-writes
  - id: s3-056
    q: An S3 team enabled Object Lock on an existing bucket and wants to suspend versioning. Is this
      supported?
    a: No. Once Object Lock is enabled, it cannot be disabled and versioning cannot be suspended.
    trap: true
    facts:
      - lock-enable-existing
      - lock-permanent-setting
  - id: s3-276
    q: "An S3 bucket needs a default retention period, but one object version needs a specific expiry date. What settings fit?"
    a: "Set a bucket default in days or years and specify a retain-until date on the individual version."
    facts: [lock-default, retain-date]
  - id: s3-387
    q: "An S3 bucket has just enabled Object Lock with a default retention. Millions of versions, some noncurrent, were stored before that. How can they all get compliance retention?"
    a: "Run an S3 Batch Operations retention job over a manifest that includes version IDs.\nThe bucket default covers new versions only, and without version IDs the job touches only the latest version."
    trap: true
    facts: [lock-batch, lock-batch-versions, lock-default]
  - id: s3-409
    q: "A retention period was set on the current version of an S3 object. Are its older versions protected too?"
    a: "No. The setting applies only to the version named in the request. Each version has its own retention."
    trap: true
    facts: [lock-per-version]
---
S3 Object Lock prevents protected object versions from being overwritten or deleted. Its write-once-read-many model means data can be read repeatedly while the saved version remains protected.

### How it works

1. Enable Object Lock and versioning. You can enable Object Lock on an existing bucket, but cannot later disable it or suspend versioning.
2. Choose a retention mode. Governance allows an explicit authorized bypass; compliance protects the version even from the root user.
3. Apply a bucket default in days or years, or explicit retention to individual versions. Individual settings override the default for that version.
4. Use a legal hold when the release date is unknown. Removing a hold does not remove an independent retention period.
5. For data stored before the default was set, run an S3 Batch Operations retention job over a manifest. Add version IDs to reach noncurrent versions.
6. Keep the version ID for recovery. A new write or ordinary delete can change what an ordinary read sees while leaving the locked version protected.

| Control | Release condition |
|---|---|
| Governance retention | Expiry or authorized explicit bypass |
| Compliance retention | Retention expiry; no user bypass |
| Legal hold | Explicit removal by an authorized caller |

### Exam cues

- If the question says a version needs a particular retention expiry, think an individual retain-until date, because bucket defaults use a duration.

- If the question says even the S3 account root user must not delete a backup version during retention, think compliance mode, because it has no governance-style bypass.
- If the question says S3 audit data must remain locked until an investigator releases it, think legal hold, because it has no expiry.
- If the question says many existing objects need retention, think an S3 Batch Operations retention job, because a bucket default covers only new versions.
- If the question says a successful S3 delete appears to defeat Object Lock, think delete marker, because hiding a key does not delete its protected version.

### Remember

- Governance bypass needs both `s3:BypassGovernanceRetention` and the explicit bypass header.
- Retention can be extended; compliance retention cannot be shortened.
- Legal hold removal requires `s3:PutObjectLegalHold`.
- Retention belongs to one object version, not to the key.

> **Trap:** Object Lock protects versions, so it does not prevent another version or delete marker from becoming current.
