---
title: Message data protection policies
level: associate
order: 95
facts:
  - id: purpose
    text: SNS message data protection uses data protection policies to audit, mask, redact or block sensitive information such as PII and PHI that moves through a topic.
    source: https://docs.aws.amazon.com/sns/latest/dg/message-data-protection.html
  - id: actions
    text: A data protection policy statement can audit the sensitive data found, de-identify it by masking or redacting without interrupting delivery, or deny the message.
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-message-data-protection-policies.html
  - id: standard-only
    text: Message data protection is supported for SNS standard topics only.
    source: https://docs.aws.amazon.com/sns/latest/dg/message-data-protection.html
  - id: identifiers
    text: Policies select sensitive data with managed data identifiers, such as names, addresses and credit card numbers, or with custom data identifiers you define.
    source: https://docs.aws.amazon.com/sns/latest/dg/message-data-protection.html
  - id: availability
    text: "New customers can no longer enable SNS message data protection."
    source: https://docs.aws.amazon.com/sns/latest/dg/message-data-protection.html
  - id: logs-masking
    text: CloudWatch Logs data protection policies detect selected sensitive fields in newly ingested log events and mask them in query and subscription output; logs:Unmask allows access to the original values.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
cards:
  - id: sns-036
    q: A new AWS customer cannot enable Amazon SNS message data protection. Its application sends credit card numbers to CloudWatch Logs. Which policy can mask these fields in future log query and subscription output?
    a: A CloudWatch Logs data protection policy. It masks selected sensitive fields in log output; logs:Unmask permits viewing originals. SNS message data protection is closed to new customers.
    facts: [availability, logs-masking]
  - id: sns-037
    q: Does SNS message data protection work on FIFO topics?
    a: No. It supports standard topics only.
    trap: true
    facts: [standard-only]
  - id: sns-038
    q: An existing customer already uses Amazon SNS message data protection. Which operation masks sensitive values while allowing delivery to subscribers?
    a: De-identify. Deny blocks the message, and audit only reports.
    facts: [actions]
---
SNS data protection policies inspect data in motion on a topic and act on sensitive findings. The feature is closed to new customers. CloudWatch Logs data protection policies can mask sensitive log output.

### How it works

1. For a customer that already has the feature, attach a data protection policy to a standard topic.
2. Choose managed or custom data identifiers.
3. Pick audit, de-identify or deny for inbound publishes or outbound deliveries.
4. Send audit findings to CloudWatch Logs, S3 or Firehose.

### Exam cues

- If the question says a new customer needs sensitive log fields masked, think CloudWatch Logs data protection policies, because SNS message data protection is closed to new customers.
- If the question says an existing customer already uses SNS message data protection, think de-identify to mask topic messages while allowing delivery.
- If the question says encrypt messages, think SSE-KMS instead.

### Remember

- Operations: audit, de-identify, deny.
- Standard topics only.
- Closed to new customers.

> **Trap:** Encryption at rest does not hide sensitive values from subscribers. Masking does.
