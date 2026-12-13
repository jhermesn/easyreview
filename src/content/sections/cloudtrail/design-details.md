---
title: "PLACEHOLDER cloudtrail/design-details"
level: associate
order: 110
facts:
  - id: s3-redelivery
    text: CloudTrail retries delivery to a misconfigured S3 destination for 30 days, and attempted deliveries are subject to standard CloudTrail charges.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-working-with-log-files.html#cloudtrail-working-with-log-files
  - id: delivery-errors
    text: GetTrailStatus reports S3 errors in LatestDeliveryError and CloudWatch Logs errors in LatestCloudWatchLogsDeliveryError; the S3 field does not report request timeouts.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-troubleshooting.html#event-delivery-failure-optin
  - id: free-copy
    text: "One copy of ongoing management events delivered to S3 by a trail is free; additional copies of management events, data events and network activity events are charged, and S3 storage is billed separately."
    source: https://aws.amazon.com/cloudtrail/pricing/
  - id: integrity-purpose
    text: CloudTrail log file integrity validation detects modification or deletion after delivery.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html#cloudtrail-log-file-validation-intro
  - id: hash-algorithm
    text: CloudTrail integrity validation uses SHA-256 hashes for log files.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html#cloudtrail-log-file-validation-intro
  - id: digest-delivery
    text: CloudTrail delivers a digest file each hour containing references and hashes for delivered log
      files.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html#cloudtrail-log-file-validation-intro
  - id: digest-signature
    text: CloudTrail signs digests using SHA-256 with RSA and a different private key for each Region;
      the matching public key verifies the signature. Each digest includes the previous digest
      signature when one exists.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html#cloudtrail-log-file-validation-intro-how-it-works
  - id: cli-validation
    text: The validate-logs CLI command checks digest files and referenced log files for modification or
      deletion.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-cli.html#cloudtrail-log-file-validation-cli
cards:
  - id: cloudtrail-047
    q: A CloudTrail trail cannot deliver logs because its S3 bucket policy is incorrect. What happens while delivery remains misconfigured?
    a: CloudTrail retries S3 delivery for 30 days, and attempted deliveries are subject to standard CloudTrail charges. Repair the bucket policy.
    facts:
      - s3-redelivery
      - delivery-errors
  - id: cloudtrail-052
    q: "An organization trail already logs management events, and each account also creates its own trail for them. What does that cost?"
    a: "The extra trails deliver additional copies of management events, which are charged; only one copy is free. S3 storage is billed too."
    trap: true
    facts: [free-copy]
  - id: cloudtrail-015
    q: How can auditors detect whether CloudTrail files changed after delivery?
    a: Enable log file integrity validation, retain hourly signed digests, then run validate-logs. Log
      hashes use SHA-256 and digest signatures use SHA-256 with RSA.
    facts:
      - integrity-purpose
      - hash-algorithm
      - digest-delivery
      - digest-signature
      - cli-validation
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
