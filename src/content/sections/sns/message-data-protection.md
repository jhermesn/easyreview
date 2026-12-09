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
cards:
  - id: sns-036
    q: Application teams may accidentally publish credit card numbers to an Amazon SNS topic. Which SNS feature scans and blocks or masks them without code changes?
    a: Message data protection, using a data protection policy with the deny or de-identify operation.
    facts: [purpose, actions]
  - id: sns-037
    q: Does SNS message data protection work on FIFO topics?
    a: No. It supports standard topics only.
    trap: true
    facts: [standard-only]
  - id: sns-038
    q: Which SNS data protection operation masks sensitive values but keeps the message flowing to subscribers?
    a: De-identify. Deny blocks the message, and audit only reports.
    facts: [actions]
---
SNS data protection policies inspect data in motion on a topic and act on sensitive findings. They complement encryption, which protects data but does not inspect it.

### How it works

1. Attach a data protection policy to a standard topic.
2. Choose managed or custom data identifiers.
3. Pick audit, de-identify or deny for inbound publishes or outbound deliveries.
4. Send audit findings to CloudWatch Logs, S3 or Firehose.

### Exam cues

- If the question says mask sensitive data in messages, think SNS message data protection or CloudWatch Logs data protection policies.
- If the question says encrypt messages, think SSE-KMS instead.

### Remember

- Operations: audit, de-identify, deny.
- Standard topics only.

> **Trap:** Encryption at rest does not hide sensitive values from subscribers. Masking does.
