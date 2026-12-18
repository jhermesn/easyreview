---
title: "SQS basics"
level: foundational
order: 5
facts:
  - id: delete-queue
    text: SQS DeleteQueue removes the queue even if it still contains messages.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_DeleteQueue.html
  - id: purge-queue
    text: SQS PurgeQueue removes messages from a queue, including in-flight messages, while keeping the queue.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_PurgeQueue.html
  - id: remove-permission
    text: SQS RemovePermission revokes queue policy permissions matching the specified label.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_RemovePermission.html
  - id: backlog-unlimited
    text: An SQS queue can store an unlimited backlog of messages.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-queues.html
  - id: decouple
    text: "Amazon SQS is a hosted queue for decoupling software components; it stores messages across multiple servers and provides redundant infrastructure for availability."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html#sqs-benefits
cards:
  - id: sqs-037
    q: How many messages can an SQS queue hold in its backlog?
    a: The stored backlog has no fixed message count limit.
    facts: [backlog-unlimited]
  - id: sqs-030
    q: "A web tier must hand jobs to a worker tier that sometimes falls behind, without losing jobs. Which service fits?"
    a: "Amazon SQS, a queue between the two tiers."
    facts: [decouple]
  - id: sqs-040
    q: "An application buffers jobs in Amazon SQS and must tolerate a queue storage server failing. Who provides the redundant storage?"
    a: "No. SQS stores messages across multiple servers and provides redundant queue infrastructure."
    facts: [decouple]
revised:
  - date: 2026-12-17
    note: "SQS provides redundant queue infrastructure and stores messages across multiple servers."
    cards: []
---
Amazon SQS is a message queue: producers add messages and consumers process them at their own pace.

### How it works

1. A producer sends a message to the queue.
2. SQS stores the message across multiple servers and provides redundant infrastructure for queue availability.
3. A consumer polls, processes and deletes it.

### Exam cues

- If the question says clear queued messages but retain the SQS queue, think PurgeQueue, because DeleteQueue removes the queue itself.
- If the question says revoke a labeled SQS queue policy permission, think RemovePermission, because it selects the permission by label.
- If the question says decouple components or buffer work, think SQS.

### Remember

- The stored message backlog is unlimited.
- Hosted queue with messages stored across multiple servers.

> **Trap:** SQS consumers pull messages; SNS pushes them to subscribers.
