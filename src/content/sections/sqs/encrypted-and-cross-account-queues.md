---
title: "Encrypted queues and cross-account access"
level: associate
order: 35
facts:
  - id: xacct-both-policies
    text: "Cross-account access to an SQS queue combines IAM permissions for the caller with a queue policy that allows the external principal; identity-based policies alone are not enough."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-overview-of-managing-access.html
  - id: producer-kms
    text: "A producer that sends to an SQS queue encrypted with SSE-KMS needs kms:GenerateDataKey and kms:Decrypt on the key, next to sqs:SendMessage."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-key-management.html
  - id: producer-decrypt-why
    text: "A producer to an SSE-KMS queue needs kms:Decrypt because Amazon SQS verifies the integrity of a new data key before it uses the key."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-key-management.html
  - id: consumer-kms
    text: "A consumer needs kms:Decrypt on every KMS key that encrypts messages in the SQS queue; for a dead-letter queue, this includes the keys of the source queue."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-key-management.html
  - id: encryption-not-retroactive
    text: "Turning on SQS encryption affects only messages sent afterwards, and an encrypted message stays encrypted when queue encryption is turned off."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-server-side-encryption.html
  - id: old-key-kept
    text: "After an SQS queue changes to another KMS key, messages already in the queue stay encrypted with the old key, so that key must stay enabled until they are processed."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-key-management.html
cards:
  - id: sqs-047
    q: "A role in another AWS account has an IAM policy with `sqs:SendMessage` on an Amazon SQS queue and is still denied. What is missing?"
    a: "A queue policy that allows that principal.\nCross-account access needs the caller's IAM permission and the queue policy."
    facts: [xacct-both-policies]
  - id: sqs-048
    q: "A producer only sends messages to an Amazon SQS queue encrypted with a customer managed key. Which AWS KMS permissions does it need?"
    a: "`kms:GenerateDataKey` and `kms:Decrypt`.\nDecrypt is needed too, because SQS verifies a new data key before it uses it."
    trap: true
    facts: [producer-kms, producer-decrypt-why]
  - id: sqs-049
    q: "A consumer can read messages from an Amazon SQS queue but gets a KMS error on its dead-letter queue. Which permission should be checked?"
    a: "`kms:Decrypt` on the key of the source queue as well as the dead-letter queue.\nMoved messages keep the encryption of the source queue."
    facts: [consumer-kms]
  - id: sqs-050
    q: "An Amazon SQS queue now uses a new KMS key. When can the old key be disabled?"
    a: "After every message encrypted with the old key is processed and removed.\nChanging queue encryption does not encrypt existing messages again."
    trap: true
    facts: [old-key-kept, encryption-not-retroactive]
---
A client of an Amazon SQS queue may need two kinds of permission: one on the queue, and one on the AWS KMS key that encrypts its messages. When the client is in another account, the queue owner must also allow it. This section shows which permission is missing when a call is denied.

### How it works

1. Give the caller an IAM permission for the queue action, such as `sqs:SendMessage` or `sqs:ReceiveMessage`.
2. For a caller in another account, add a statement for that principal to the queue policy.
3. For an SSE-KMS queue, add the key permissions: `kms:GenerateDataKey` and `kms:Decrypt` for producers, `kms:Decrypt` for consumers.
4. When the key changes, keep the old key until the queue holds no message encrypted with it.

### Exam cues

- If the question says a producer in the same account gets a KMS access denied error, think `kms:GenerateDataKey` and `kms:Decrypt`, because a producer needs both.
- If the question says an external role has the right IAM policy and is denied, think the queue policy, because the owner must allow the principal.
- If the question says older messages in the queue stay unencrypted, think the date of the setting, because it applies to new messages only.

### Remember

- Producer: `kms:GenerateDataKey` and `kms:Decrypt`. Consumer: `kms:Decrypt`.
- Cross-account: IAM permission plus queue policy.
- Encryption changes apply to new messages only.

> **Trap:** A send-only producer still needs `kms:Decrypt` on an SSE-KMS queue.
