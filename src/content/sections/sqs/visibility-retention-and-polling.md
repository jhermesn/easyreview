---
title: Visibility, retention, and polling
level: associate
order: 20
facts:
  - id: queue-delay-attribute
    text: The queue DelaySeconds attribute sets the initial message delivery delay.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_CreateQueue.html#API_CreateQueue_RequestParameters
  - id: queue-retention-attribute
    text: The MessageRetentionPeriod attribute sets how long SQS retains messages in a queue.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_CreateQueue.html#API_CreateQueue_RequestParameters
  - id: receive-no-selection
    text: An SQS receive request cannot target a specific message in the queue.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/step-receive-delete-message.html
  - id: visibility-hides
    text: Receiving an SQS message leaves it in the queue but hides it for the visibility timeout.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html#sqs-visibility-timeout
  - id: visibility-values
    text: The SQS queue visibility timeout defaults to 30 seconds and accepts 0 through 43,200 seconds, or 12 hours.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html#quotas-messages
  - id: visibility-redelivery
    text: If a received SQS message is not deleted before visibility timeout expires, it becomes available for another receive.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html#configuring-visibility-timeout
  - id: visibility-change
    text: ChangeMessageVisibility changes the timeout for a received message; setting it to zero makes the message available immediately.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html#changing-terminating-visibility-timeout
  - id: visibility-ceiling
    text: Extending SQS visibility does not reset the 12-hour maximum measured from the initial receipt.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html#visibility-timeout-best-practices
  - id: retention-values
    text: SQS retains messages for four days by default, configurable from one minute through fourteen days.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html#quotas-messages
  - id: retention-expiry
    text: SQS deletes messages that remain in a queue beyond the configured retention period.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_DeleteMessage.html#API_DeleteMessage
  - id: delay-values
    text: A queue delay hides newly sent messages before their first receive, defaults to zero, and can be up to fifteen minutes.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-delay-queues.html#sqs-delay-queues
  - id: delay-retroactive
    text: Changing queue delay affects messages already queued for FIFO but not for standard queues.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-delay-queues.html#sqs-delay-queues
  - id: short-poll
    text: Short polling is the default; it samples some servers and returns immediately even if no message is found.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-short-and-long-polling.html#sqs-short-and-long-polling
  - id: long-poll
    text: Long polling queries all servers and waits for an available message or expiration of its wait time, reducing empty and false-empty responses.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-short-and-long-polling.html#sqs-short-and-long-polling
  - id: poll-values
    text: ReceiveMessage WaitTimeSeconds greater than zero enables long polling, up to twenty seconds; queue ReceiveMessageWaitTimeSeconds defaults to zero.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_CreateQueue.html#API_CreateQueue
  - id: receive-size
    text: ReceiveMessage retrieves up to ten messages per request.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_ReceiveMessage.html#API_ReceiveMessage
  - id: message-size
    text: The maximum SQS message size is 1,048,576 bytes, or 1 MiB.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html#quotas-messages
  - id: queue-action-arns
    text: "SQS policies can scope SendMessage, ReceiveMessage and DeleteMessage permissions to selected queue ARNs."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-api-permissions-reference.html
  - id: queue-arn-attribute
    text: "GetQueueAttributes can return QueueArn to identify the queue."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_GetQueueAttributes.html#API_GetQueueAttributes_RequestParameters
  - id: inflight
    text: An in-flight SQS message has been received but not yet deleted.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html#inflight-messages
  - id: inflight-standard-limit
    text: Standard queues allow approximately 120,000 in-flight messages depending on traffic and backlog.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-queues.html#quotas-queues
  - id: inflight-polling
    text: At the in-flight limit, short polling returns OverLimit while long polling returns no new messages until in-flight count drops.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html#inflight-messages
  - id: request-billing
    text: "Every Amazon SQS API action counts as a request for billing, including a receive that returns no messages."
    source: https://aws.amazon.com/sqs/pricing/#How_are_Amazon_SQS_charges_metered.3F
  - id: visibility-no-guarantee
    text: "The visibility timeout does not guarantee a single delivery: with at-least-once delivery, a message can arrive more than once even inside the timeout."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html
  - id: oldest-age
    text: "The CloudWatch metric ApproximateAgeOfOldestMessage shows the age of the oldest unprocessed message in an SQS queue."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html
diagrams:
  - id: sqs-message-visibility-lifecycle
    title: Receiving hides a message until deletion or visibility expiry
    width: 900
    height: 330
    nodes:
      - id: queue
        label: Available
        icon: simple-queue-service
        x: 40
        y: 40
        w: 170
        h: 72
        tone: integration
      - id: work
        label: Consumer
        icon: res-client
        x: 350
        y: 40
        w: 170
        h: 72
        tone: user
      - id: delete
        label: Delete message
        icon: simple-queue-service
        x: 660
        y: 40
        w: 170
        h: 72
        tone: integration
      - id: retry
        label: Visible again
        icon: simple-queue-service
        x: 350
        y: 220
        w: 170
        h: 72
        tone: integration
    edges:
      - from: queue
        to: work
        step: 1
        label: receive and hide
      - from: work
        to: delete
        step: 2
        label: success
      - from: work
        to: retry
        step: 3
        label: timeout expires
      - from: retry
        to: queue
        step: 4
    steps:
      - ReceiveMessage starts the processing visibility window.
      - After processing succeeds, delete with the latest receipt handle.
      - Without deletion, expiration of visibility makes the message available again.
      - An available message can be received for another attempt.
cards:
  - id: sqs-035
    q: Can an SQS consumer request a particular queued message by its identity?
    a: No. A receive request cannot target a specific message.
    facts: [receive-no-selection]
  - id: sqs-036
    q: Which SQS queue attributes control initial delivery delay and message lifetime?
    a: DelaySeconds controls the initial delay. MessageRetentionPeriod controls retention.
    facts: [queue-delay-attribute, queue-retention-attribute]
  - id: sqs-003
    q: What SQS timer, polling, and message limits should a consumer design account for?
    a: Visibility defaults to 30 seconds, with a 0-to-12-hour range. Retention defaults to four days, with a one-minute-to-fourteen-day range. Initial delay is at most fifteen minutes; long polling waits at most twenty seconds. Messages are at most 1 MiB and a receive returns up to ten.
    facts:
      - visibility-values
      - retention-values
      - delay-values
      - poll-values
      - message-size
      - receive-size
  - id: sqs-010
    q: An SQS worker is still processing when its message becomes visible and another worker receives it. Which setting should it adjust?
    a: Increase visibility timeout or extend it using ChangeMessageVisibility while processing. Delete the message after success. Changing initial delay does not protect work already received.
    facts:
      - visibility-redelivery
      - visibility-change
      - delay-values
  - id: sqs-011
    q: An SQS application makes many receive calls with empty results even while some messages exist. What should it enable?
    a: Enable long polling with a positive WaitTimeSeconds, up to twenty seconds. It queries all servers and reduces empty and false-empty responses.
    facts:
      - long-poll
      - poll-values
  - id: sqs-015
    q: A worker repeatedly extends SQS message visibility. Does each extension begin a new twelve-hour allowance?
    a: No. The twelve-hour maximum is measured from initial receipt; extending visibility does not reset it.
    trap: true
    facts:
      - visibility-ceiling
  - id: sqs-032
    q: "How can an IAM policy restrict SQS message operations to a particular queue?"
    a: "Specify the required message actions and the queue ARN as the resource."
    facts: [queue-action-arns]
  - id: sqs-014
    q: An SQS standard queue has many received messages and long polling returns no new work without OverLimit. What should the team investigate?
    a: Check the in-flight message limit and deletion rate. At that limit, long polling stops returning new messages without returning the short-poll OverLimit error.
    facts:
      - inflight
      - inflight-standard-limit
      - inflight-polling
  - id: sqs-041
    q: "An Amazon SQS worker repeatedly receives empty short-poll responses. Why can long polling reduce request charges?"
    a: "It reduces empty receive calls. Each API action counts as a request even when a receive returns no messages; long polling waits for available work."
    facts: [request-billing, short-poll, long-poll]
  - id: sqs-042
    q: "Every Amazon SQS standard queue consumer finishes well inside the visibility timeout. Can the team then drop its duplicate handling?"
    a: "No. Standard queues deliver at least once, so a second copy can arrive even during the visibility timeout.\nKeep the processing idempotent, so a repeat has no extra effect."
    trap: true
    facts: [visibility-no-guarantee]
  - id: sqs-054
    q: "Messages in an Amazon SQS queue must be processed within a time limit. Which metric shows that the consumers are falling behind?"
    a: "`ApproximateAgeOfOldestMessage`.\nAn alarm on it can add consumers before the limit is reached."
    facts: [oldest-age]
---
SQS separates when a message becomes available, how long a consumer can process it while hidden, and when it expires. Delay is the wait before the first receive. Visibility timeout is the processing window after a receive. Retention is the message's lifetime in the queue.

### How it works

1. A producer sends a message. Queue delay hides new messages before their first receive.
2. The consumer calls `ReceiveMessage`. Short polling samples some servers and responds immediately. Long polling queries all servers and waits for an available message or its wait deadline, reducing empty results and false-empty results, where messages exist but the response contains none. Each API action counts as a request, including empty receives, so reducing empty calls can reduce request charges.
3. Receiving leaves the message in the queue but starts visibility timeout. Process and delete the message after success.
4. If processing needs longer, call `ChangeMessageVisibility`. Extensions do not reset the maximum allowance measured from initial receipt. Set visibility to 0 to release the message immediately. An undeleted message becomes available again when visibility expires.
5. SQS deletes messages after retention expires. A delay or a longer visibility timeout is not a replacement for choosing enough retention.

| Control | Starts when | Default | Range or maximum |
|---|---|---|---|
| Visibility timeout | Message is received | 30 seconds | 0 seconds through 12 hours |
| Retention | Message enters the queue | 4 days | 1 minute through 14 days |
| Queue delay | Message is sent | 0 seconds | Up to 15 minutes |
| Receive wait | Receive request waits | 0 seconds, short polling | Up to 20 seconds |

### Exam cues

- If the question says configure initial delay or retention, think `DelaySeconds` or `MessageRetentionPeriod`, because each controls a different part of the message lifetime.
- If the question says receive a particular queued message, think redesign the selection, because SQS cannot target a specific message on receive.
- If the question says restrict SQS message operations to one queue, think action permissions scoped to its queue ARN, because each action supports a queue resource.
- If the question says two workers repeat work while one is still processing, think visibility timeout and safe duplicate handling, because the processing window may have expired.
- If the question says reduce empty receive calls and their request charges, think long polling, because it waits and queries all servers.
- If the question says postpone a new message, think delay, because visibility only starts after receiving it.
- If the question says long polling returns nothing while many messages are in flight, think the in-flight limit and the deletion rate, because at that limit long polling stops returning work without an OverLimit error.
- If the question says duplicates appear although the visibility timeout is long enough, think idempotent processing, because a standard queue delivers at least once.

### Remember

- Maximum visibility is 12 hours from initial receipt, including extensions.
- `WaitTimeSeconds > 0` enables long polling. The queue default `ReceiveMessageWaitTimeSeconds` is 0.
- `ReceiveMessage` returns up to 10 messages. Individual message maximum: 1 MiB (1,048,576 bytes).
- Changing queue delay applies to already queued FIFO messages, but not to already queued standard messages.
- A longer visibility timeout makes duplicates less likely; it does not rule them out.

> **Trap:** Receiving a message does not delete it. Visibility hides it temporarily, and an undeleted message becomes available again when visibility expires.
