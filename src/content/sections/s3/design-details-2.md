---
title: "Audit trails, CORS, and small-object billing"
level: associate
order: 200
facts:
  - id: audit-data
    text: CloudTrail S3 data events record object-level API activity such as reads and writes.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/cloudtrail-logging-s3-info.html#cloudtrail-logging-s3-info
  - id: audit-default
    text: CloudTrail does not log data events by default; they must be enabled and incur additional
      charges.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/cloudtrail-logging-s3-info.html#cloudtrail-logging-s3-info
  - id: inventory-purpose
    text: "S3 Inventory produces daily or weekly object and metadata listings for an entire bucket or for keys with a selected prefix."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-inventory.html#storage-inventory-buckets
  - id: cors-browser
    text: "S3 cross-origin resource sharing permits configured browser applications to access resources across origins."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/cors.html
  - id: mfa-simple-delete
    text: "An S3 delete request that does not specify a version can succeed without an MFA token in an MFA-enabled bucket."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjects.html
  - id: simple-delete-marker
    text: "Deleting without a version ID in a versioning-enabled S3 bucket creates a delete marker instead of permanently deleting the object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjects.html
  - id: ia-minimum-size
    text: "S3 Standard-IA charges for at least 128 KB per object and at least 30 days of storage."
    source: https://aws.amazon.com/s3/pricing/
cards:
  - id: s3-034
    q: An S3 audit needs object reads recorded while a scheduled job lists bucket contents. Which
      features fit?
    a: Enable CloudTrail S3 data events for object activity and S3 Inventory for the listing. Data
      events are not logged by default; Inventory lists objects and metadata rather than access
      calls.
    trap: true
    facts:
      - audit-data
      - audit-default
      - inventory-purpose
  - id: s3-214
    q: "What controls browser access to an Amazon S3 resource from a different origin?"
    a: "Configure S3 cross-origin resource sharing (CORS)."
    facts: [cors-browser]
  - id: s3-240
    q: "Does a simple Amazon S3 delete request need an MFA token when MFA Delete is enabled?"
    a: "A delete request without a version ID can succeed without an MFA token and create a delete marker."
    facts: [mfa-simple-delete, simple-delete-marker]
  - id: s3-208
    q: "What minimum storage billing applies to an Amazon S3 Standard-IA object?"
    a: "At least 128 KB per object and 30 days of storage."
    facts: [ia-minimum-size]
---
S3 questions often turn on small details: what an audit trail captures, how a browser reaches another origin, what a delete request does under MFA Delete, and what the smallest bill for an infrequent-access object is. Each has one fact to remember.

### How it works

1. For object-level audit records, enable CloudTrail data events for S3. They record object API activity such as reads and writes. CloudTrail does not log them by default, and they cost extra.
2. For a listing of what is stored, use S3 Inventory. It produces daily or weekly lists of objects and metadata for a whole bucket or for keys under a chosen prefix. It lists objects; it does not record who called the API.
3. For browser applications that load S3 resources from a different origin, configure S3 cross-origin resource sharing (CORS).
4. In an MFA-enabled bucket, a delete request that names no version can succeed without an MFA token. In a versioning-enabled bucket it creates a delete marker and does not permanently delete the object.
5. S3 Standard-IA bills at least 128 KB per object and at least 30 days of storage.

### Exam cues

- If the question says record object reads or writes for an audit, think CloudTrail S3 data events, because they capture object-level API activity.
- If the question says the audit shows no object reads, think data events were never enabled, because they are off by default and billed separately.
- If the question says list every object and its metadata on a schedule, think S3 Inventory, because it produces daily or weekly listings.
- If the question says a browser app on another origin cannot use an S3 resource, think CORS, because it permits configured cross-origin access.
- If the question says a delete with no version ID worked without MFA, think delete marker, because a simple delete needs no token and removes nothing permanently.
- If the question says small or short-lived objects cost more in Standard-IA, think the 128 KB and 30 day minimums, because those are the least billed.

### Remember

- CloudTrail data events: object-level activity, off by default, extra charges.
- S3 Inventory: daily or weekly, whole bucket or one prefix.
- CORS is the S3 feature for browser access across origins.
- Delete without a version ID: no MFA token needed, delete marker created in a versioned bucket.
- Standard-IA minimums: 128 KB per object and 30 days.

> **Trap:** S3 Inventory is not an access log. It lists objects and metadata, so it cannot show who read them. Object reads appear only if CloudTrail data events were turned on.
