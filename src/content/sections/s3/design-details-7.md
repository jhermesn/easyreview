---
title: S3 versioning states and public policy limits
level: associate
order: 310
facts:
  - id: bpa-restrict
    text: "When an S3 bucket policy is public, RestrictPublicBuckets limits access to AWS service principals and authorized identities in the owner account; other cross-account grants in that policy are also blocked."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html#access-control-block-public-access-options
  - id: old-null
    text: "Objects written before S3 Versioning is enabled have a null version ID; enabling versioning leaves those objects unchanged, while later writes receive new version IDs."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html#versioning-states
  - id: suspend-versions
    text: "Suspending S3 Versioning preserves previously stored object versions."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/AddingObjectstoVersionSuspendedBuckets.html
  - id: suspend-null
    text: "A write to a versioning-suspended S3 bucket receives the null version ID and replaces any existing null version of the same key; earlier non-null versions remain."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/AddingObjectstoVersionSuspendedBuckets.html
  - id: versioning-state
    text: "Once S3 Versioning is enabled, it can be suspended but the bucket cannot return to an unversioned state."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html#versioning-states
cards:
  - id: s3-335
    q: "An Amazon S3 bucket policy contains a public grant and a separate grant to another AWS account. What happens to the latter when RestrictPublicBuckets applies?"
    a: "It is blocked too. With a public policy, this setting restricts access to AWS service principals and authorized identities in the owner account."
    facts: [bpa-restrict]
  - id: s3-344
    q: "What version ID does an Amazon S3 object written before versioning was enabled have after versioning is turned on?"
    a: "null. Enabling versioning does not change that existing object; subsequent writes receive new version IDs."
    facts: [old-null]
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
Versioning states and Block Public Access settings decide which object versions exist and which grants in a bucket policy still work. Both have effects that exam options often get wrong.

### How it works

1. Objects written before versioning is turned on keep a null version ID. Turning versioning on does not change them; later writes get new version IDs.
2. Once enabled, versioning can only be suspended. The bucket never returns to an unversioned state.
3. Suspending versioning keeps every version already stored. New writes while suspended get the null version ID and replace any existing null version of that key; older non-null versions stay.
4. When a bucket policy is public, `RestrictPublicBuckets` limits access to AWS service principals and authorized identities in the bucket owner account. Cross-account grants in the same policy are blocked too.

### Exam cues

- If the question asks what version ID an object written before versioning has, think null.
- If the question asks whether suspending versioning deletes versions, the answer is no.
- If the question asks how to turn versioning off completely, the only option is suspension.
- If a public bucket policy also grants another account and `RestrictPublicBuckets` applies, expect that grant to stop working as well.

### Remember

- Suspended writes overwrite only the null version.
- `RestrictPublicBuckets` affects the whole public policy, not only its public statement.

> **Trap:** `RestrictPublicBuckets` does not keep the cross-account part of a public policy working; it limits access to the owner account and AWS service principals.
