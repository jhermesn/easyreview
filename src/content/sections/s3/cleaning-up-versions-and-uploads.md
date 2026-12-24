---
title: "Cleaning up old versions and unfinished uploads"
level: associate
order: 145
facts:
  - id: expiration-not-uploads
    text: "S3 object expiration rules don't remove incomplete multipart uploads; that needs the AbortIncompleteMultipartUpload lifecycle action."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html
  - id: abort-deletes-parts
    text: "AbortIncompleteMultipartUpload stops an S3 multipart upload that is not completed in the given number of days and deletes its parts; it applies to existing and later uploads."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html
  - id: noncurrent-days
    text: "NoncurrentDays in an S3 Lifecycle rule counts the days since a version became noncurrent, not the days since it was created."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html
  - id: keep-newer-versions
    text: "NewerNoncurrentVersions in an S3 Lifecycle rule keeps 1 to 100 newer noncurrent versions; it needs a Filter element, and both this count and NoncurrentDays must be exceeded before a version is deleted."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html
  - id: listing-parts
    text: "S3 creates the object only after a multipart upload is completed; in-progress uploads and their parts have list operations of their own."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html
cards:
  - id: s3-420
    q: "An S3 Lifecycle rule expires objects after 30 days, but storage from unfinished multipart uploads keeps growing. Why, and what is missing?"
    a: "Expiration doesn't remove incomplete uploads.\nAdd `AbortIncompleteMultipartUpload`, which stops the upload and deletes its parts."
    trap: true
    facts: [expiration-not-uploads, abort-deletes-parts]
  - id: s3-421
    q: "An S3 object version was created a year ago and replaced yesterday. `NoncurrentVersionExpiration` has `NoncurrentDays` of 30. When can the version be deleted?"
    a: "About 30 days after it was replaced.\nThe count starts when the version becomes noncurrent."
    trap: true
    facts: [noncurrent-days]
  - id: s3-422
    q: "An S3 bucket must keep the 3 latest noncurrent versions and delete older ones after 60 days. What goes in the lifecycle rule?"
    a: "`NoncurrentVersionExpiration` with `NoncurrentDays` 60, `NewerNoncurrentVersions` 3 and a `Filter` element.\nBoth limits must be exceeded before a version is deleted."
    facts: [keep-newer-versions]
  - id: s3-423
    q: "An S3 bucket lists no objects under a prefix, yet a client uploaded parts there. How can the leftover parts be found?"
    a: "List the in-progress multipart uploads and their parts. No object exists until the upload is completed."
    trap: true
    facts: [listing-parts]
---
Old object versions and unfinished multipart uploads cost money, and a normal expiration rule does not remove them. S3 Lifecycle has a separate action for each one.

### How it works

1. For current objects, use an expiration rule.
2. For old versions, use `NoncurrentVersionExpiration` with `NoncurrentDays`, and `NewerNoncurrentVersions` to keep some of them.
3. For unfinished uploads, use `AbortIncompleteMultipartUpload` with a number of days.

### Exam cues

- If the question says pay for uploads that never finished, think `AbortIncompleteMultipartUpload`, because expiration works on objects.
- If the question says keep the last few versions, think `NewerNoncurrentVersions`, because a number of days alone does not keep a count.
- If the question says an old version was not deleted on time, think of the day it became noncurrent, because `NoncurrentDays` starts there.

### Remember

- `NoncurrentDays` counts from the day a version became noncurrent.
- `NewerNoncurrentVersions`: 1 to 100, with a `Filter`.
- Unfinished uploads need `AbortIncompleteMultipartUpload`.

> **Trap:** An object expiration rule does not clean up incomplete multipart uploads.
