---
title: Log integrity and protection
level: associate
order: 50
facts:
  - id: integrity-purpose
    text: CloudTrail log file integrity validation detects modification or deletion after delivery.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html#cloudtrail-log-file-validation-intro
  - id: digest-location
    text: Digest files arrive in the same S3 bucket as logs but in a separate folder.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html#cloudtrail-log-file-validation-intro
  - id: validation-separate
    text: Enabling integrity validation creates digest files but does not itself validate delivered
      files.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html#cloudtrail-log-file-validation-intro
  - id: cli-validation
    text: The validate-logs CLI command checks digest files and referenced log files for modification or
      deletion.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-cli.html#cloudtrail-log-file-validation-cli
  - id: object-lock
    text: S3 Object Lock uses write-once-read-many storage to protect object versions against deletion
      or overwrite for a retention period or legal hold.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock
  - id: mfa-delete
    text: AWS recommends S3 MFA Delete as an additional security measure for stored CloudTrail digest
      files.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html#cloudtrail-log-file-validation-intro
cards:
  - id: cloudtrail-016
    q: Does enabling CloudTrail integrity validation stop audit log deletion?
    a: No. It provides evidence for detecting changes or deletion. Protect stored versions separately
      with S3 Object Lock retention or legal holds.
    trap: true
    facts:
      - integrity-purpose
      - object-lock
  - id: cloudtrail-022
    q: An audit archive needs tamper detection and protection against permanent deletion of stored
      CloudTrail versions. Which controls address both needs?
    a: Use integrity validation with validate-logs for detection, and S3 Object Lock retention or legal
      holds for version protection.
    facts:
      - integrity-purpose
      - cli-validation
      - object-lock
  - id: cloudtrail-035
    q: A team enables CloudTrail integrity validation but never runs a validator. Has CloudTrail already
      validated its archive?
    a: No. Enabling the feature delivers digest files. Validate the files separately with the CLI or a
      custom validator.
    trap: true
    facts:
      - validation-separate
      - cli-validation
---
CloudTrail log file integrity validation helps auditors detect changes or deletion after delivery. S3 Object Lock protects stored object versions against deletion or overwrite.

### How it works

1. Enable integrity validation. CloudTrail delivers digest files in the same S3 bucket as the logs, in a separate folder.
2. Validate separately. `validate-logs` checks the digests and the log files they reference for modification or deletion.
3. Apply storage protection as well. S3 Object Lock uses write-once-read-many storage to protect object versions against deletion or overwrite for a retention period or legal hold.

### Exam cues

- If the question says check audit files for changes, think integrity validation followed by `validate-logs`, because the command checks digest files and referenced logs.
- If the question says prevent permanent deletion of retained versions, think S3 Object Lock, because a digest supplies detection evidence rather than a storage lock.
- If the question says validation was enabled but no validator ran, think separate validation, because digest delivery alone does not validate the files.

### Remember

- Enabling digest delivery and running validation are separate actions.
- MFA Delete adds protection for digest files.

> **Trap:** Integrity validation detects changes or deletion; it does not prevent deletion. Use storage protection as well.
