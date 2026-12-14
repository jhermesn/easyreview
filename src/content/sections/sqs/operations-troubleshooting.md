---
title: Amazon SQS operations and troubleshooting
level: associate
order: 60
facts:
  - id: queue-available
    text: GetQueueAttributes returns ApproximateNumberOfMessages as an estimate of messages available for retrieval.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_GetQueueAttributes.html#API_GetQueueAttributes_RequestParameters
  - id: queue-delayed-inflight
    text: GetQueueAttributes reports delayed messages with ApproximateNumberOfMessagesDelayed and in-flight messages
      with ApproximateNumberOfMessagesNotVisible.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_GetQueueAttributes.html#API_GetQueueAttributes_RequestParameters
cards:
  - id: sqs-031
    q: "Which SQS queue attributes distinguish available, delayed and in-flight messages?"
    a: "Use ApproximateNumberOfMessages, ApproximateNumberOfMessagesDelayed and ApproximateNumberOfMessagesNotVisible, respectively."
    facts: [queue-available, queue-delayed-inflight]
---
Amazon SQS queue attributes distinguish messages available for retrieval from delayed and in-flight messages. Use the separate counts to inspect queue state.

### How it works

1. Query GetQueueAttributes for the message counts.
2. Read ApproximateNumberOfMessages for an estimate of messages available for retrieval.
3. Read ApproximateNumberOfMessagesDelayed for delayed messages and ApproximateNumberOfMessagesNotVisible for in-flight messages.

### Exam cues

- If the question says inspect messages available for retrieval, think ApproximateNumberOfMessages, because it estimates the available count.
- If the question says distinguish delayed from in-flight messages, think ApproximateNumberOfMessagesDelayed and ApproximateNumberOfMessagesNotVisible, because GetQueueAttributes reports them separately.

### Remember

- Available: ApproximateNumberOfMessages.
- Delayed: ApproximateNumberOfMessagesDelayed.
- In flight: ApproximateNumberOfMessagesNotVisible.

> **Trap:** The available-message estimate is not a combined count of available, delayed and in-flight messages. Read the separate attributes.
