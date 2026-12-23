---
title: AWS Snow Family operations and troubleshooting
level: associate
order: 900
facts:
  - id: edge-import
    text: "For a Snowball Edge import job, copy data onto the device and return it to AWS; AWS then imports the data into Amazon S3."
    source: https://docs.aws.amazon.com/snowball/latest/developer-guide/how-it-works.html
  - id: lifecycle-archive
    text: "S3 Lifecycle can transition objects to archival storage classes."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html
  - id: new-customers
    text: "AWS Snowball Edge is unavailable to new customers."
    source: https://docs.aws.amazon.com/snowball/latest/developer-guide/snowball-edge-availability-change.html
  - id: support-end
    text: "AWS stops supporting Snowball Edge in commercial Regions on December 31, 2026."
    source: https://aws.amazon.com/snowball/
cards:
  - id: snow-family-009
    q: "How can an existing AWS Snowball Edge customer archive imported data in S3?"
    a: "Import the data into S3, then configure an S3 Lifecycle transition to an archive class."
    facts: [edge-import, lifecycle-archive]
  - id: snow-family-010
    q: "An existing AWS Snowball Edge customer has returned an import device. What must happen before S3 Lifecycle can archive the imported data?"
    a: "AWS must import the device data into Amazon S3. S3 Lifecycle can then transition the objects to an archive storage class."
    facts: ["edge-import", "lifecycle-archive"]
---
AWS Snowball Edge supports physical data transfer for existing customers until December 31, 2026 in commercial Regions.

### How it works

1. Copy data onto a Snowball Edge device and return it to AWS.
2. AWS imports the data to S3, where lifecycle rules can transition it to archive storage.

### Exam cues

- If the question says archive data after an existing Snowball Edge import, think S3 Lifecycle, because the import writes data to S3.

### Remember

- Snowball Edge is unavailable to new customers, and its support ends on December 31, 2026 in commercial Regions.

> **Trap:** Snowball Edge is unavailable to new customers.
