---
title: Versioning and delete markers
level: associate
order: 10
facts:
  - id: versions
    text: S3 Versioning preserves separate versions of objects to recover from accidental overwrites or
      deletions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html#Versioning
  - id: versioning-default
    text: Buckets start unversioned.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html#versioning-states
  - id: new-version
    text: A write in a versioning-enabled bucket creates a version with a unique version ID.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html#versioning-states
  - id: delete-marker
    text: A DELETE without a version ID in a versioning-enabled bucket adds a delete marker as the
      current version.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html#DeletingObjectVersions
  - id: recover-marker
    text: Permanently deleting the current delete marker by its version ID exposes the preceding version.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html#DeletingObjectVersions
  - id: permanent-delete
    text: A DELETE with a version ID permanently removes that version when authorized.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html#DeletingObjectVersions
  - id: version-cost
    text: Each stored version is a full object and incurs normal storage charges.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html#Versioning
  - id: object-key
    text: An object key is the name used to identify an object in a bucket.
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_Object.html#AmazonS3-Type-Object-Key
  - id: current-noncurrent
    text: The current version is returned by default; a previous version becomes noncurrent when a newer
      version becomes current.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html#versioning-workflows
  - id: strong-consistency
    text: "S3 provides strong read-after-write consistency for object writes and deletes."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#ConsistencyModel
  - id: object-lock-versioning
    text: S3 Object Lock requires versioning and protects individual object versions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
  - id: object-lock-default-duration
    text: An S3 bucket default retention period is expressed in days or years.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-periods
  - id: object-lock-retain-date
    text: Fixed retention for an individual S3 object version can specify a retain-until date.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-periods
  - id: object-lock-new-versions
    text: An S3 Object Lock retention period or legal hold does not prevent new versions or delete markers for the same key.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
  - id: object-lock-compliance
    text: S3 Object Lock compliance mode prevents all users, including root, from deleting a protected version during its retention period.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-modes
  - id: object-lock-governance
    text: S3 Object Lock governance mode can be bypassed with the bypass permission and request header.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-modes
  - id: object-lock-legal-hold
    text: An S3 Object Lock legal hold remains in place until it is removed.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-legal-holds
  - id: expected-bucket-owner
    text: An S3 request can specify the expected bucket owner account ID and fails if it does not match.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-owner-condition.html
  - id: bucket-versioning-scope
    text: "S3 Versioning applies to every object in a bucket, not a selected prefix."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html#versioning-states
  - id: object-list-delete
    text: "After a successful S3 object deletion, a subsequent object list reflects that deletion."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#ConsistencyModel
  - id: bucket-list-delete
    text: "A recently deleted S3 bucket can still appear temporarily in a bucket listing."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#ConsistencyModel
  - id: legal-hold-status
    text: "S3 GetObjectLegalHold returns the current legal hold status of an object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObjectLegalHold.html
  - id: console-old-versions
    text: "The S3 console shows and downloads earlier versions of an object; versions older than the latest 300 need the AWS CLI or the URL of the object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html
  - id: enable-wait
    text: "After S3 Versioning is enabled for the first time on a bucket, AWS recommends waiting 15 minutes before PUT or DELETE requests, because GET requests can return 404 NoSuchKey for new objects until then."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html
diagrams:
  - id: s3-delete-marker-recovery
    title: Recovering from an ordinary versioned delete
    width: 1000
    height: 230
    nodes:
      - id: saved
        label: Saved version
        icon: res-simple-storage-service-bucket
        tone: storage
        x: 30
        y: 80
        w: 210
        h: 72
      - id: hidden
        label: Delete marker
        icon: res-simple-storage-service-bucket
        tone: storage
        x: 360
        y: 80
        w: 210
        h: 72
      - id: visible
        label: Version visible
        icon: res-simple-storage-service-bucket
        tone: storage
        x: 690
        y: 80
        w: 210
        h: 72
    edges:
      - from: saved
        to: hidden
        step: 1
      - from: hidden
        to: visible
        step: 2
    steps:
      - A DELETE without a version ID adds a delete marker and hides the saved object.
      - Deleting the current marker by its version ID exposes the preceding version.
cards:
  - id: s3-298
    q: An Amazon S3 object was deleted without a version ID in a versioning-enabled bucket. How should an operator
      expose the preceding version?
    a: Permanently delete the current delete marker by its version ID. This exposes the preceding object version.
    facts:
    - delete-marker
    - recover-marker
  - id: s3-293
    q: Can an Amazon S3 Object Lock protected version prevent a new version or delete marker for the same key?
    a: No. Object Lock protects the selected version; new versions and delete markers can still be created.
    trap: true
    facts: [object-lock-versioning, object-lock-new-versions]
  - id: s3-294
    q: How do S3 Object Lock compliance retention, governance retention and legal holds differ?
    a: Compliance blocks deletion even by root. Governance permits authorized bypass. A legal hold lasts until removed.
    facts: [object-lock-compliance, object-lock-governance, object-lock-legal-hold]
  - id: s3-004
    q: What happens when an S3 object is deleted without a version ID in a versioning-enabled bucket?
    a: S3 adds a delete marker. Earlier versions remain; deleting the current marker by its version ID
      exposes the preceding version. A version-specific delete permanently removes that version.
    facts:
      - delete-marker
      - recover-marker
      - permanent-delete
  - id: s3-035
    q: An S3 application overwrote a configuration file in a versioning-enabled bucket. What enables
      recovery?
    a: Retrieve a previous object version by its version ID. Versioning retains separate versions rather
      than replacing the earlier data.
    facts:
      - versions
      - new-version
  - id: s3-036
    q: An S3 object disappeared after a delete without a version ID in a versioning-enabled bucket. How
      can an operator restore normal reads?
    a: Delete the current delete marker by its version ID. This exposes the preceding object version.
    facts:
      - delete-marker
      - recover-marker
  - id: s3-291
    q: "What consistency does S3 provide after a successful object write or delete?"
    a: "Strong read-after-write consistency."
    facts: [strong-consistency]
  - id: s3-319
    q: "Can S3 Versioning be enabled for only one prefix in a bucket?"
    a: "No. Versioning applies to the whole bucket."
    facts: [bucket-versioning-scope]
  - id: s3-320
    q: "How do S3 object listings and bucket listings differ after deletion?"
    a: "An object listing reflects a successful object deletion. A deleted bucket can still appear temporarily in a bucket listing."
    facts: [object-list-delete, bucket-list-delete]
  - id: s3-331
    q: "What does the S3 GetObjectLegalHold operation return?"
    a: "The current legal hold status, not the object contents."
    facts: [legal-hold-status]
  - id: s3-410
    q: "S3 Versioning was just enabled on a bucket for the first time, and some new objects return 404 NoSuchKey. What does AWS recommend?"
    a: "Wait 15 minutes after enabling it before you write or delete objects. The change needs time to spread through S3."
    trap: true
    facts: [enable-wait]
  - id: s3-411
    q: "A user must recover the text of an S3 object as it was last week, without changing the current version. What is the simplest way?"
    a: "Open the object in the S3 console, choose Versions, and download the earlier version."
    facts: [console-old-versions]
revised:
  - date: 2026-12-17
    note: "Clarified suspended writes and retained non-null versions alongside the existing versioning notes."
    cards: []
  - date: 2026-12-17
    note: "Clarified null version IDs for objects written before versioning is enabled."
    cards: []
---
S3 Versioning keeps earlier copies when an object is overwritten or deleted. An object key is its name within a bucket; a version ID selects one saved copy of that name.

### How it works

1. Enable versioning on the bucket. Existing objects keep a `null` version ID; later writes create versions with unique IDs.
2. Overwrite a key to create a new current version. The earlier copy becomes noncurrent, meaning it is no longer the copy returned by an ordinary read.
3. Delete without a version ID to add a delete marker, a current version that hides the object. Delete that marker by its version ID to expose the preceding version.
4. Use a version ID to target permanent deletion of one version.

Suspending versioning preserves stored versions but changes new writes: they use the `null` version ID and replace an existing null version of the same key. Earlier non-null versions remain. Once enabled, versioning can be suspended but cannot return to an unversioned state.

### Exam cues

- If the question says an S3 overwrite happens after versioning is suspended, think replacement of the null version, because new writes no longer receive distinct version IDs.
- If the question says inspect a legal hold, think GetObjectLegalHold, because it returns the hold status.
- If the question says version only a prefix, think a separate bucket, because versioning applies to the whole bucket.
- If the question says an object was deleted, think a current object list, because object listings reflect successful deletions. A deleted bucket can still appear temporarily in a bucket listing.
- If the question says check the destination S3 bucket owner, think the expected bucket owner parameter, because S3 rejects an account mismatch.
- If the question says protect S3 object versions from deletion, think Object Lock, because it protects versions in a versioning-enabled bucket.
- If the question says an Object Lock bucket accepts a delete marker, think version protection, because a marker does not delete the protected version.
- If the question says prevent even root from deleting a retained version, think compliance mode, because governance mode permits authorized bypass.
- If the question says retention must last until explicitly lifted, think legal hold, because it has no automatic expiry.
- If the question says read an S3 object after a successful write or delete, think strong consistency, because later reads reflect that operation.
- If the question says verify the bucket account before a request, think expected bucket owner, because S3 rejects a mismatch.
- If the question says an overwritten S3 file must be recovered, think versioning and retrieval of the earlier version, because each write retains a separate copy.
- If the question says an S3 object vanished after an ordinary delete, think delete-marker removal, because the earlier versions remain.

### Remember

- Suspended writes replace the same-key null version; earlier non-null versions remain.
- A bucket default retention uses days or years. Fixed retention on a version can use a retain-until date.
- Versioning starts disabled.
- Every version incurs storage charges for a full object.
- First enable of S3 Versioning: wait 15 minutes before writes.

> **Trap:** Deleting a specific version permanently is different from placing a delete marker.
