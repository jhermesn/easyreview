---
title: Log delivery and encryption
level: associate
order: 40
facts:
  - id: s3-delivery
    text: CloudTrail typically delivers logs to S3 about 5 minutes after an API call on average;
      delivery time is not guaranteed.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/get-and-view-cloudtrail-log-files.html#get-and-view-cloudtrail-log-files
  - id: cw-delivery
    text: CloudTrail typically delivers events to CloudWatch Logs in about 5 minutes on average, without
      a guaranteed delivery time.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#viewing-events-in-cloudwatch
  - id: event-order
    text: CloudTrail events in log files are not in a guaranteed order.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-events
  - id: event-time
    text: The eventTime field records when the API request completed in UTC.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html#cloudtrail-event-reference-record-contents
  - id: console-time
    text: The CloudWatch console Time UTC column for delivered CloudTrail events shows delivery time,
      not the original event time.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#viewing-events-in-cloudwatch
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
  - id: cw-org-admin
    text: Only the management account configures organization trail CloudWatch Logs integration in the
      console; a delegated administrator uses the CLI or API.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#send-cloudtrail-events-to-cloudwatch-logs
  - id: forwarding-cutoff
    text: CloudTrail does not forward events larger than 256 KB to CloudWatch Logs or EventBridge.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#send-cloudtrail-events-to-cloudwatch-logs-limitations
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
  - id: s3-redelivery
    text: CloudTrail retries delivery to a misconfigured S3 destination for 30 days, and attempted deliveries are subject to standard CloudTrail charges.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-working-with-log-files.html#cloudtrail-working-with-log-files
  - id: delivery-errors
    text: GetTrailStatus reports S3 errors in LatestDeliveryError and CloudWatch Logs errors in LatestCloudWatchLogsDeliveryError; the S3 field does not report request timeouts.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-troubleshooting.html#event-delivery-failure-optin
  - id: free-copy
    text: "One copy of ongoing management events delivered to S3 by a trail is free; additional copies of management events, data events and network activity events are charged, and S3 storage is billed separately."
    source: https://aws.amazon.com/cloudtrail/pricing/
  - id: s3-prefix-policy
    text: When a CloudTrail trail uses or changes an S3 log file prefix, the S3 bucket policy Resource ARN must include the same prefix so CloudTrail keeps s3:PutObject permission.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create-s3-bucket-policy-for-cloudtrail.html
  - id: cw-event-types
    text: A trail configured with CloudWatch Logs can deliver management, data, and Insights events that the trail is configured to log.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html
  - id: stop-trail
    text: "StopLogging suspends API call recording and log delivery for the specified CloudTrail trail."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/APIReference/API_StopLogging.html
  - id: s3-log-format
    text: "CloudTrail trail log objects delivered to Amazon S3 use gzip-compressed JSON, identified by the json.gz file suffix."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-examples.html#cloudtrail-log-filename-format
cards:
  - id: cloudtrail-010
    q: How soon should a CloudTrail event reach S3 or CloudWatch Logs, and which time should
      investigators use?
    a: About 5 minutes on average, without a guarantee. Use eventTime for request completion time; the
      CloudWatch console delivery time and file ordering do not establish event order.
    facts:
      - s3-delivery
      - cw-delivery
      - event-time
      - console-time
      - event-order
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
  - id: cloudtrail-012
    q: Which large CloudTrail events are not forwarded to CloudWatch Logs or EventBridge?
    a: Events larger than 256 KB. This is the documented CloudTrail forwarding cutoff.
    facts:
      - forwarding-cutoff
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
  - id: cloudtrail-033
    q: A delegated administrator cannot configure CloudWatch Logs for a CloudTrail organization trail in
      the console. What supported route should it use?
    a: Use the AWS CLI or CloudTrail CreateTrail or UpdateTrail API. Only the management account
      configures this integration in the console.
    facts:
      - cw-org-admin
  - id: cloudtrail-034
    q: What encryption does the CloudTrail creation console select by default, and what happens if that
      option is disabled?
    a: SSE-KMS is enabled by default. Disabling it uses SSE-S3 for log and digest files.
    facts:
      - console-encryption
  - id: cloudtrail-047
    q: A CloudTrail trail cannot deliver logs because its S3 bucket policy is incorrect. What happens while delivery remains misconfigured?
    a: CloudTrail retries S3 delivery for 30 days, and attempted deliveries are subject to standard CloudTrail charges. Repair the bucket policy.
    facts:
      - s3-redelivery
      - delivery-errors
  - id: cloudtrail-048
    q: A CloudTrail organization trail delivers to S3 but not CloudWatch Logs. Which status field helps identify the CloudWatch failure?
    a: Inspect LatestCloudWatchLogsDeliveryError with GetTrailStatus, then repair the CloudWatch Logs role policy.
    facts:
      - delivery-errors
      - cw-permissions
  - id: cloudtrail-052
    q: "An organization trail already logs management events, and each account also creates its own trail for them. What does that cost?"
    a: "The extra trails deliver additional copies of management events, which are charged; only one copy is free. S3 storage is billed too."
    trap: true
    facts: [free-copy]
  - id: cloudtrail-063
    q: A team changes the S3 key prefix on an existing CloudTrail trail, and log delivery to S3 stops. What must be updated?
    a: Update the S3 bucket policy `Resource` ARN so its prefix matches the trail's new S3 prefix, preserving `s3:PutObject` access.
    facts:
      - s3-prefix-policy
  - id: cloudtrail-067
    q: "An AWS CloudTrail administrator calls StopLogging on a trail during an incident. What happens to that trail?"
    a: "API call recording and log file delivery stop for that trail."
    facts: [stop-trail]
  - id: cloudtrail-068
    q: "A security tool must parse AWS CloudTrail trail files delivered to Amazon S3. Which file format should it handle?"
    a: "Gzip-compressed JSON (`.json.gz`)."
    facts: [s3-log-format]
---
CloudTrail sends audit logs to S3 and can also send selected events to CloudWatch Logs for monitoring. Server-side encryption means the destination encrypts stored files: SSE-KMS uses an AWS KMS key, while SSE-S3 uses keys managed by S3.

### How it works

1. Configure the trail destination and encryption. The trail creation console enables SSE-KMS by default; disabling it selects SSE-S3.
2. For SSE-KMS, choose a key in the bucket Region and authorize CloudTrail to generate data keys and describe the key. Readers need S3 read access and KMS decrypt permission. A disabled key or incorrect key policy blocks delivery.
3. For CloudWatch Logs, select a log group in the current account and trail home Region. A log group holds related event streams. Give CloudTrail a role it can assume with `logs:CreateLogStream` and `logs:PutLogEvents` on those streams, and include organization stream permissions for an organization trail. The trail delivers the management, data, and Insights events it is configured to log.
4. Allow for delivery delay and inspect `eventTime` when reconstructing events. CloudTrail files have no guaranteed event order. The CloudWatch console time column shows delivery time.
5. If delivery fails, inspect `GetTrailStatus`. `LatestDeliveryError` reports S3 errors, while `LatestCloudWatchLogsDeliveryError` reports CloudWatch Logs errors. The S3 error field does not report request timeouts.

### Exam cues

- If the question says S3 access works but encrypted audit files cannot be read, think KMS decrypt permission, because reading the bucket and decrypting its files are separate permissions.
- If the question says delivery stopped after a key was disabled, think restore the KMS configuration, because encrypted log delivery depends on an available, authorized key.
- If the question says a delegated administrator needs organization trail log integration, think CLI or API, because console configuration is limited to the management account.
- If the question says S3 delivery failed after changing a trail prefix, think update the S3 bucket policy `Resource` ARN prefix, because `s3:PutObject` is scoped to the old prefix.

### Remember

- Trail files in S3 are gzip-compressed JSON (`.json.gz`).
- `StopLogging` stops recording and delivery for the specified trail.

- S3 and CloudWatch Logs delivery average about 5 minutes; neither timing is guaranteed.
- CloudTrail does not forward events larger than 256 KB to CloudWatch Logs or EventBridge.
- The KMS key Region follows the S3 bucket Region.
- CloudTrail retries delivery to a misconfigured S3 destination for 30 days; attempted deliveries are subject to standard CloudTrail charges.

> **Trap:** A multi-Region trail does not let its S3 encryption key reside in any Region. The key must match the destination bucket Region.
