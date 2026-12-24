---
title: Log delivery and encryption
level: associate
order: 40
facts:
  - id: cw-account
    text: A CloudTrail trail must use a CloudWatch Logs group in the current account; console
      configuration selects a group in the trail home Region.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#send-cloudtrail-events-to-cloudwatch-logs-console-create-log-group
  - id: cw-trust
    text: The delivery role trusts cloudtrail.amazonaws.com to assume it.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#send-cloudtrail-events-to-cloudwatch-logs-cli-create-role
  - id: cw-permissions
    text: The delivery role needs logs:CreateLogStream and logs:PutLogEvents on the intended log streams.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-required-policy-for-cloudwatch-logs.html#cloudtrail-required-policy-for-cloudwatch-logs
  - id: cw-org-policy
    text: An organization trail requires delivery role permissions for organization log streams.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#policy-cwl-org
  - id: console-encryption
    text: The trail creation console enables SSE-KMS by default; disabling it uses SSE-S3 encryption for
      log and digest files.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-create-a-trail-using-the-console-first-time.html#cloudtrail-create-a-trail-using-the-console-first-time
  - id: kms-region
    text: The KMS key for CloudTrail S3 log encryption must be in the same Region as the destination
      bucket.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/encrypting-cloudtrail-log-files-with-aws-kms.html#encrypting-cloudtrail-log-files-with-aws-kms
  - id: kms-encrypt
    text: The KMS key policy must authorize CloudTrail to generate data keys and describe the key.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create-kms-key-policy-for-cloudtrail.html#create-kms-key-policy-for-cloudtrail
  - id: kms-read
    text: Reading KMS-encrypted CloudTrail log and digest files requires S3 read access and KMS decrypt
      permission.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/encrypting-cloudtrail-log-files-with-aws-kms.html#encrypting-cloudtrail-log-files-with-aws-kms
  - id: kms-failure
    text: A disabled KMS key or a key policy that does not authorize CloudTrail prevents encrypted log
      delivery.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create-kms-key-policy-for-cloudtrail.html#create-kms-key-policy-for-cloudtrail
  - id: s3-prefix-policy
    text: When a CloudTrail trail uses or changes an S3 log file prefix, the S3 bucket policy Resource ARN must include the same prefix so CloudTrail keeps s3:PutObject permission.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create-s3-bucket-policy-for-cloudtrail.html
  - id: cw-event-types
    text: A trail configured with CloudWatch Logs can deliver management, data, and Insights events that the trail is configured to log.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html
  - id: stop-trail
    text: "StopLogging suspends API call recording and log delivery for the specified CloudTrail trail."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/APIReference/API_StopLogging.html
  - id: multi-account-bucket
    text: A bucket that receives CloudTrail logs from several accounts needs a policy that lets CloudTrail read the bucket ACL and put objects under the AWSLogs path of each account ID.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-set-bucket-policy-for-multiple-accounts.html
  - id: key-layout
    text: CloudTrail object keys start with the optional trail prefix, then AWSLogs, the account ID, CloudTrail, the Region and the date, so prefixes separate the logs of different trails.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html
cards:
  - id: cloudtrail-011
    q: A CloudTrail trail must deliver events to CloudWatch Logs. Which destination and IAM settings are
      needed?
    a: A log group in the current account and trail home Region, plus a role trusted by
      cloudtrail.amazonaws.com with logs:CreateLogStream and logs:PutLogEvents. Organization streams
      need matching policy permissions.
    facts:
      - cw-account
      - cw-trust
      - cw-permissions
      - cw-org-policy
  - id: cloudtrail-018
    q: An auditor can read the CloudTrail S3 bucket but cannot open its SSE-KMS log files. Which
      additional permission is required?
    a: KMS decrypt permission for the encryption key. S3 read permission alone is insufficient.
    trap: true
    facts:
      - kms-read
  - id: cloudtrail-032
    q: A multi-Region CloudTrail trail delivers to a bucket in one Region. Where must its S3 encryption
      KMS key be located?
    a: In the destination bucket Region. The trail collecting events from other Regions does not change
      that requirement.
    facts:
      - kms-region
  - id: cloudtrail-034
    q: What encryption does the CloudTrail creation console select by default, and what happens if that
      option is disabled?
    a: SSE-KMS is enabled by default. Disabling it uses SSE-S3 for log and digest files.
    facts:
      - console-encryption
  - id: cloudtrail-063
    q: A team changes the S3 key prefix on an existing CloudTrail trail, and log delivery to S3 stops. What must be updated?
    a: Update the S3 bucket policy `Resource` ARN so its prefix matches the trail's new S3 prefix, preserving `s3:PutObject` access.
    facts:
      - s3-prefix-policy
  - id: cloudtrail-067
    q: "An AWS CloudTrail administrator calls StopLogging on a trail during an incident. What happens to that trail?"
    a: "API call recording and log file delivery stop for that trail."
    facts: [stop-trail]
  - id: cloudtrail-087
    q: A second AWS account sends its CloudTrail logs to an existing central S3 bucket, and delivery fails. What is missing from the bucket policy?
    a: Write permission for CloudTrail on the `AWSLogs/<account ID>/` path of the second account.
    facts: [multi-account-bucket]
  - id: cloudtrail-088
    q: Two AWS CloudTrail trails write to one S3 bucket. How do you keep their files apart?
    a: "Give each trail its own prefix.\nThe prefix comes before `AWSLogs` in the object key."
    facts: [key-layout]
---
CloudTrail sends audit logs to S3 and can also send selected events to CloudWatch Logs for monitoring. Server-side encryption means the destination encrypts stored files: SSE-KMS uses an AWS KMS key, while SSE-S3 uses keys managed by S3.

### How it works

1. Configure the trail destination and encryption. The trail creation console enables SSE-KMS by default; disabling it selects SSE-S3.
2. For SSE-KMS, choose a key in the bucket Region and authorize CloudTrail to generate data keys and describe the key. Readers need S3 read access and KMS decrypt permission. A disabled key or incorrect key policy blocks delivery.
3. For CloudWatch Logs, select a log group in the current account and trail home Region. A log group holds related event streams. Give CloudTrail a role it can assume with `logs:CreateLogStream` and `logs:PutLogEvents` on those streams, and include organization stream permissions for an organization trail. The trail delivers the management, data, and Insights events it is configured to log.

### Exam cues

- If the question says S3 access works but encrypted audit files cannot be read, think KMS decrypt permission, because reading the bucket and decrypting its files are separate permissions.
- If the question says delivery stopped after a key was disabled, think restore the KMS configuration, because encrypted log delivery depends on an available, authorized key.
- If the question says S3 delivery failed after changing a trail prefix, think update the S3 bucket policy `Resource` ARN prefix, because `s3:PutObject` is scoped to the old prefix.

### Remember

- `StopLogging` stops recording and delivery for the specified trail.
- The KMS key Region follows the S3 bucket Region.

> **Trap:** A multi-Region trail does not let its S3 encryption key reside in any Region. The key must match the destination bucket Region.
