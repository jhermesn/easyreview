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
  - id: received-metric
    text: "The SQS NumberOfMessagesReceived metric counts messages returned by ReceiveMessage, including messages that later return to the queue."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html
cards:
  - id: sqs-031
    q: "Which SQS queue attributes distinguish available, delayed and in-flight messages?"
    a: "Use ApproximateNumberOfMessages, ApproximateNumberOfMessagesDelayed and ApproximateNumberOfMessagesNotVisible, respectively."
    facts: [queue-available, queue-delayed-inflight]
  - id: sqs-053
    q: "Which Amazon SQS metric shows how many messages wait in a queue: `NumberOfMessagesReceived` or `ApproximateNumberOfMessagesVisible`?"
    a: "`ApproximateNumberOfMessagesVisible`.\n`NumberOfMessagesReceived` counts what receive calls returned, and one message can be counted more than once."
    trap: true
    facts: [received-metric, queue-available]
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
- `NumberOfMessagesReceived` measures receive activity, not queue depth.

> **Trap:** The available-message estimate is not a combined count of available, delayed and in-flight messages. Read the separate attributes.
