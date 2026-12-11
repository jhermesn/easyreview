---
title: "PLACEHOLDER s3/design-details-2"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
