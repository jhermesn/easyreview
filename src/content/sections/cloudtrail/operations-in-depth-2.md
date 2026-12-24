---
title: Session correlation, delivery status, and digest verification
level: professional
order: 100
facts:
  - id: assume-role-correlation
    text: CloudTrail logs the STS AssumeRole responseElements and subsequent session userIdentity ARN
      and principalId, letting investigators correlate federated or assumed-role actions back to the
      caller.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/cloudtrail-integration.html
  - id: s3-delivery
    text: CloudTrail typically delivers logs to S3 about 5 minutes after an API call on average;
      delivery time is not guaranteed.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/get-and-view-cloudtrail-log-files.html#get-and-view-cloudtrail-log-files
  - id: cw-delivery
    text: CloudTrail typically delivers events to CloudWatch Logs in about 5 minutes on average, without
      a guaranteed delivery time.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#viewing-events-in-cloudwatch
  - id: event-time
    text: The eventTime field records when the API request completed in UTC.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html#cloudtrail-event-reference-record-contents
  - id: console-time
    text: The CloudWatch console Time UTC column for delivered CloudTrail events shows delivery time,
      not the original event time.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#viewing-events-in-cloudwatch
  - id: event-order
    text: CloudTrail events in log files are not in a guaranteed order.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-events
  - id: forwarding-cutoff
    text: CloudTrail does not forward events larger than 256 KB to CloudWatch Logs or EventBridge.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#send-cloudtrail-events-to-cloudwatch-logs-limitations
  - id: cw-org-admin
    text: Only the management account configures organization trail CloudWatch Logs integration in the
      console; a delegated administrator uses the CLI or API.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html#send-cloudtrail-events-to-cloudwatch-logs
  - id: delivery-errors
    text: GetTrailStatus reports S3 errors in LatestDeliveryError and CloudWatch Logs errors in LatestCloudWatchLogsDeliveryError; the S3 field does not report request timeouts.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-troubleshooting.html#event-delivery-failure-optin
  - id: cw-permissions
    text: The delivery role needs logs:CreateLogStream and logs:PutLogEvents on the intended log streams.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-required-policy-for-cloudwatch-logs.html#cloudtrail-required-policy-for-cloudwatch-logs
  - id: s3-log-format
    text: "CloudTrail trail log objects delivered to Amazon S3 use gzip-compressed JSON, identified by the json.gz file suffix."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-examples.html#cloudtrail-log-filename-format
  - id: digest-signature
    text: CloudTrail signs digests using SHA-256 with RSA and a different private key for each Region;
      the matching public key verifies the signature. Each digest includes the previous digest
      signature when one exists.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html#cloudtrail-log-file-validation-intro-how-it-works
  - id: creator-tagging
    text: A CloudTrail record of a create call holds userIdentity, who called, and responseElements, what the service returned.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html
  - id: api-call-events
    text: CloudTrail sends API calls to the default EventBridge bus with the detail-type AWS API Call via CloudTrail, so a rule can react to one of them.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-service-event-cloudtrail.html
  - id: state-change-fields
    text: The detail of an EC2 instance state-change event holds only the instance ID and the state, not the caller.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-instance-state-changes.html
cards:
  - id: cloudtrail-061
    q: A federated user assumed an IAM role and modified resources. How can investigators trace those
      actions in CloudTrail back to the original federation session?
    a: Correlate the assumed-role userIdentity ARN and session name in subsequent events with the
      preceding STS AssumeRole event and its responseElements.
    facts:
      - assume-role-correlation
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
  - id: cloudtrail-012
    q: Which large CloudTrail events are not forwarded to CloudWatch Logs or EventBridge?
    a: Events larger than 256 KB. This is the documented CloudTrail forwarding cutoff.
    facts:
      - forwarding-cutoff
  - id: cloudtrail-033
    q: A delegated administrator cannot configure CloudWatch Logs for a CloudTrail organization trail in
      the console. What supported route should it use?
    a: Use the AWS CLI or CloudTrail CreateTrail or UpdateTrail API. Only the management account
      configures this integration in the console.
    facts:
      - cw-org-admin
  - id: cloudtrail-048
    q: A CloudTrail organization trail delivers to S3 but not CloudWatch Logs. Which status field helps identify the CloudWatch failure?
    a: Inspect LatestCloudWatchLogsDeliveryError with GetTrailStatus, then repair the CloudWatch Logs role policy.
    facts:
      - delivery-errors
      - cw-permissions
  - id: cloudtrail-068
    q: "A security tool must parse AWS CloudTrail trail files delivered to Amazon S3. Which file format should it handle?"
    a: "Gzip-compressed JSON (`.json.gz`)."
    facts: [s3-log-format]
  - id: cloudtrail-071
    q: "A forensic team must verify a CloudTrail digest signature from a particular AWS Region. Which key should its validator use?"
    a: "The public key matching CloudTrail's signing key for that Region. CloudTrail signs with the private key; validation uses the public key."
    facts: [digest-signature]
  - id: cloudtrail-086
    q: An automation must tag every new EC2 instance with the name of its creator. Why is the EC2 instance state-change event not enough?
    a: "It holds only the instance ID and state.\nUse an EventBridge rule on the `RunInstances` call that CloudTrail records, which has `userIdentity` and `responseElements`."
    trap: true
    facts: [creator-tagging, api-call-events, state-change-fields]
---
CloudTrail investigation depends on connecting session identities, request times and delivered files. Delivery and signature details help investigators interpret the evidence and diagnose missing events.

### How it works

1. For an assumed role, correlate the subsequent event's `userIdentity` ARN and principal ID with the earlier STS `AssumeRole` response to trace actions back to the caller.
2. Read S3 trail files as gzip-compressed JSON. Use `eventTime`, the UTC request completion time, when reconstructing activity. Log file events are not guaranteed to be ordered.
3. For an organization trail, a delegated administrator configures CloudWatch Logs integration through the CLI or API. Check the delivery role for `logs:CreateLogStream` and `logs:PutLogEvents` on the intended streams.
4. Inspect `GetTrailStatus` for delivery errors. `LatestDeliveryError` reports S3 errors, while `LatestCloudWatchLogsDeliveryError` reports CloudWatch Logs errors. The S3 field does not report request timeouts.
5. Verify a digest signature with the public key matching CloudTrail's private signing key for that Region. A digest includes the previous digest signature when one exists.

### Exam cues

- If the question says a federated user assumed a role before making changes, think correlation with the STS response, because later session identity fields connect the actions to the caller.
- If the question says an organization trail reaches S3 but not CloudWatch Logs, think `LatestCloudWatchLogsDeliveryError` and the delivery role permissions, because the destinations have separate error fields.
- If the question says a delegated administrator cannot configure the integration in the console, think CLI or API, because only the management account can configure it there.
- If the question says a forensic validator needs a digest signature key, think the matching public key for the Region, because CloudTrail signs with a Region-specific private key.

### Remember

- Delivery to S3 and CloudWatch Logs averages about 5 minutes, with no guaranteed delivery time.
- The CloudWatch console's Time UTC column shows delivery time. The S3 file suffix is `.json.gz`.
- Events larger than 256 KB are not forwarded to CloudWatch Logs or EventBridge.
- Digest signatures use SHA-256 with RSA.

> **Trap:** CloudWatch console delivery time and the order of events in a log file do not establish when requests completed. Use `eventTime`.
