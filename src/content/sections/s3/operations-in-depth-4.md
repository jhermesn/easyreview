---
title: Integrity checks, log processing, ACLs and versioned cleanup
level: professional
order: 260
facts:
  - id: upload-etag-multipart
    text: Multipart upload ETags are not MD5 digests of the entire object, regardless of encryption.
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_Object.html#AmazonS3-Type-Object-ETag
  - id: upload-checksum
    text: A checksum is a calculated value for detecting data changes; S3 compares uploaded checksums
      and rejects mismatches with BadDigest.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity-upload.html#checking-object-integrity-upload
  - id: upload-download-check
    text: Stored S3 checksums can be requested during downloads to verify integrity.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity-upload.html#checking-object-integrity-upload
  - id: log-lambda
    text: S3 arrival events can invoke Lambda code that reads and parses a log object and indexes
      records into OpenSearch Service.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations-s3-lambda.html#integrations-s3-lambda
  - id: log-cloudwatch
    text: PutLogEvents uploads log-event batches to a specified CloudWatch Logs log stream.
    source: https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html#API_PutLogEvents
  - id: log-notifications
    text: "S3 arrival notifications carry JSON information identifying the bucket and object, including a URL-encoded object key that a log-processing consumer can decode to locate the file."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-content-structure.html

  - id: sse-kms-header
    text: "An S3 object upload can explicitly request SSE-KMS by setting x-amz-server-side-encryption to aws:kms."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/specifying-kms-encryption.html
  - id: logging-cost
    text: "Enabling S3 server access logging and delivering logs to an S3 bucket add no delivery charge; normal storage and access transfer charges apply."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html
  - id: acl-bucket-control
    text: "S3 bucket ACL WRITE_ACP permits changing the bucket ACL; FULL_CONTROL includes READ, WRITE, READ_ACP and WRITE_ACP."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#permissions
  - id: acl-owner-grant
    text: "With S3 ACLs enabled, an object owner with permission to write its ACL can grant the bucket owner access using PutObjectAcl."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObjectAcl.html
  - id: ownership-writer
    text: "With Object writer ownership, the uploading account owns the object and manages its ACL grants. Access requires permission from that object owner, and an explicit deny in the bucket policy still applies."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-s3-evaluates-access-control.html
  - id: acl-canned-grants
    text: "The S3 public-read canned ACL grants public read access, while bucket-owner-full-control grants the bucket owner full control."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl
  - id: acl-canned-policy
    text: "An S3 bucket policy can grant named accounts object upload or ACL actions only when the request uses a specified canned ACL."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html#example-bucket-policies-acl-1
  - id: empty-versions
    text: "Before deleting a versioned S3 bucket, remove all object versions and delete markers."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html
  - id: force-versioned
    text: "The AWS CLI s3 rb --force option does not delete versioned objects."
    source: https://docs.aws.amazon.com/cli/latest/reference/s3/rb.html
  - id: many-versions
    text: "An S3 object with millions of versions can cause bucket request throttling and 503 errors on PUT or DELETE requests."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshooting-versioning.html#performance-degradation
  - id: expected-owner
    text: "An S3 request can specify the expected bucket owner account ID; a mismatch causes access to be denied."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-owner-condition.html#bucket-owner-condition-use
cards:
  - id: s3-074
    q: An S3 team compares a multipart upload ETag with a local full-file MD5 and sees a mismatch. Is
      that proof of corruption?
    a: No. A multipart ETag is not the full-object MD5. Use S3 checksum validation and request stored
      checksums during download.
    trap: true
    facts:
      - upload-etag-multipart
      - upload-checksum
      - upload-download-check
  - id: s3-076
    q: How can custom processing forward parsed S3 log records into CloudWatch Logs?
    a: Read and parse the arriving S3 object in Lambda, then use PutLogEvents to upload batches into a
      destination log stream with the required access. This is custom forwarding code.
    facts:
      - log-lambda
      - log-cloudwatch
  - id: s3-261
    q: "A Lambda function processes log objects delivered to Amazon S3. How can it locate the file from an S3 arrival notification?"
    a: "Use the notification's bucket information and object key. Decode the URL-encoded key before retrieving the log object."
    facts: [log-notifications]
  - id: s3-281
    q: "Which S3 upload header explicitly requests SSE-KMS?"
    a: "Set x-amz-server-side-encryption to aws:kms."
    facts: [sse-kms-header]
  - id: s3-277
    q: "What charges apply when S3 server access logs are delivered to an S3 bucket?"
    a: "There is no enablement or delivery charge. Normal storage and access transfer charges apply."
    facts: [logging-cost]
  - id: s3-286
    q: "What do S3 bucket ACL WRITE_ACP and FULL_CONTROL permit?"
    a: "WRITE_ACP permits changing the bucket ACL. FULL_CONTROL also includes READ, WRITE and READ_ACP."
    facts: [acl-bucket-control]
  - id: s3-287
    q: "With S3 ACLs enabled and Object writer ownership, how can an object owner grant the bucket owner access?"
    a: "Use PutObjectAcl to grant the bucket owner the needed object permission."
    facts: [acl-owner-grant, ownership-writer]
  - id: s3-288
    q: "How do S3 public-read and bucket-owner-full-control canned ACLs differ?"
    a: "public-read grants public read access; bucket-owner-full-control grants the bucket owner full control."
    facts: [acl-canned-grants]
  - id: s3-292
    q: "How can an S3 bucket policy restrict named accounts to uploads that use a particular canned ACL?"
    a: "Grant the object actions with a condition on the request canned ACL."
    facts: [acl-canned-policy]
  - id: s3-278
    q: "An S3 bucket still contains object versions and delete markers. Is aws s3 rb --force enough to delete it?"
    a: "No. Delete every object version and delete marker first; the force option does not delete versioned objects."
    facts: [empty-versions, force-versioned]
  - id: s3-279
    q: "A versioned S3 bucket receives 503 responses for PUT and DELETE requests. What versioning issue can cause this?"
    a: "An object with millions of versions can cause S3 to throttle bucket requests."
    facts: [many-versions]
  - id: s3-280
    q: "An S3 request specifies an expected bucket owner. What does S3 do if the account ID differs?"
    a: "It denies the request; the parameter verifies bucket ownership."
    facts: [expected-owner]
---
S3 operations at this depth cover proving that uploads arrived intact, processing log objects as they land, granting access through ACLs when they are still enabled, and emptying versioned buckets safely.

### How it works

1. Verify uploads with checksums rather than ETags. A multipart upload ETag is not the MD5 of the whole object. S3 compares a supplied checksum and rejects a mismatch with `BadDigest`, and a download can request the stored checksum.
2. Process arriving log objects with code. An S3 notification carries the bucket and a URL-encoded object key that the consumer decodes; Lambda can then parse the object and index records into OpenSearch Service or upload batches to CloudWatch Logs with `PutLogEvents`.
3. Request SSE-KMS on an upload with `x-amz-server-side-encryption: aws:kms`. Server access logging adds no delivery charge; normal storage and transfer charges apply.
4. With ACLs enabled and Object writer ownership, the uploading account owns the object; it can grant the bucket owner access with `PutObjectAcl` or the `bucket-owner-full-control` canned ACL. A bucket policy can require a specific canned ACL for named accounts.
5. Before deleting a versioned bucket, remove every object version and delete marker; `aws s3 rb --force` does not delete versioned objects. Millions of versions on one object can throttle the bucket with 503 errors.
6. Add the expected bucket owner to requests so S3 denies them when the bucket belongs to another account.

### Exam cues

- If the question says a multipart upload ETag does not match a local MD5, think S3 checksums, because a multipart ETag is not a whole-object digest.
- If the question says a log consumer cannot find the object from a notification, think URL-decoding the object key, because S3 encodes it in the event.
- If the question says an uploader's object is unreadable by the bucket owner under Object writer ownership, think `bucket-owner-full-control` or `PutObjectAcl`, because the uploader owns the object.
- If the question says a versioned bucket returns 503 on PUT or DELETE, think an object with millions of versions, because that can throttle the bucket.

### Remember

- `WRITE_ACP` changes an ACL; `FULL_CONTROL` includes `READ`, `WRITE`, `READ_ACP` and `WRITE_ACP`.
- Explicit denies in a bucket policy still apply to objects owned by the uploader.
- An expected bucket owner mismatch is denied.

> **Trap:** `aws s3 rb --force` looks like a one-step delete, but it leaves object versions and delete markers behind, so a versioned bucket must be emptied version by version first.
