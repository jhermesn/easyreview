---
title: Delivery costs and digest validation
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
CloudTrail trail delivery has costs and failure behavior to consider. Log file integrity validation also helps auditors detect changes or deletion after delivery.

### How it works

1. If an S3 destination is misconfigured, CloudTrail retries delivery for 30 days. Attempted deliveries are subject to standard CloudTrail charges.
2. Check `GetTrailStatus` for delivery errors. `LatestDeliveryError` reports S3 errors, except request timeouts; `LatestCloudWatchLogsDeliveryError` reports CloudWatch Logs errors.
3. Enable integrity validation. CloudTrail uses SHA-256 hashes for log files and delivers an hourly digest with references and hashes for delivered logs. A hash is a fingerprint of a file.
4. CloudTrail signs each digest with SHA-256 and RSA using a Region-specific private key. The matching public key verifies the signature, and each digest includes the previous digest signature when one exists. Run `validate-logs` to check digest files and referenced log files for modification or deletion.

### Exam cues

- If the question says a bucket policy prevents delivery, think 30 days of retries, because CloudTrail attempts redelivery to a misconfigured S3 destination.
- If the question says account trails duplicate an organization trail's management events, think additional charges, because only one copy of ongoing management events delivered to S3 by a trail is free.
- If the question says detect changes to delivered log files, think integrity validation and `validate-logs`, because signed digests contain references and hashes for the logs.

### Remember

- Additional management event copies, data events and network activity events are charged. S3 storage is billed separately.
- Digest delivery is hourly. Log hashes use SHA-256; digest signatures use SHA-256 with RSA.

> **Trap:** A free copy of management events does not make every trail copy free. Additional copies are charged, and S3 storage is billed separately.
