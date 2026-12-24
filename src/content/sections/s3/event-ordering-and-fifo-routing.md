---
title: "Event ordering and FIFO routing"
level: associate
order: 155
facts:
  - id: sequencer-compare
    text: "For two S3 events on the same object key, the one with the greater sequencer happened later; left-pad the shorter value with zeros and compare as text."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-content-structure.html
  - id: sequencer-scope
    text: "The S3 event sequencer can't order events of different object keys."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-content-structure.html
  - id: sequencer-store
    text: "To keep a database or index of S3 objects, AWS recommends storing the sequencer and comparing it for each event notification."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-content-structure.html
  - id: conditional-write
    text: "A DynamoDB condition expression lets a write succeed only when the stored item meets the condition."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html
  - id: fifo-content-dedup
    text: "An SQS FIFO queue that is the target of an EventBridge rule must have content-based deduplication enabled."
    source: https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_Target.html
  - id: fifo-group
    text: "An EventBridge rule sets the message group ID for a FIFO queue target in its SQS parameters (MessageGroupId)."
    source: https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_SqsParameters.html
cards:
  - id: s3-424
    q: "An index of S3 objects in DynamoDB sometimes goes back to old data when event notifications arrive late. How can stale events be rejected?"
    a: "Store the `sequencer` with each item. Write with a condition that the new value is greater.\nPad the shorter sequencer with zeros before the comparison."
    facts: [sequencer-compare, sequencer-store, conditional-write]
  - id: s3-425
    q: "Can the `sequencer` of S3 event notifications tell which of two different objects was uploaded first?"
    a: "No. It orders events of the same object key only."
    trap: true
    facts: [sequencer-scope]
  - id: s3-406
    q: "An Amazon EventBridge rule sends S3 events to an SQS FIFO queue. Which two settings make the target work?"
    a: "Content-based deduplication on the queue, and a message group ID in the SQS parameters of the target."
    trap: true
    facts: [fifo-content-dedup, fifo-group]
---
Amazon S3 can deliver event notifications twice or out of order. A consumer that keeps an index of objects must detect old events, and a workflow that needs ordered messages must send them to a FIFO queue in the right way.

### How it works

1. Save the highest `sequencer` seen for each object key.
2. On each event, pad the values to the same length and compare them. Write only when the new one is greater, with a conditional write.
3. For ordered processing, turn on EventBridge for the bucket and target an SQS FIFO queue. Turn on content-based deduplication and set `MessageGroupId`.

### Exam cues

- If the question says late or duplicate S3 events corrupt an index, think the `sequencer` with a conditional write, because the condition rejects older values.
- If the question says S3 events must reach a FIFO queue, think EventBridge, because it accepts a FIFO queue as a rule target.

### Remember

- `sequencer`: same object key only, zero-padded comparison.
- FIFO rule target: content-based deduplication plus `MessageGroupId`.

> **Trap:** Arrival order is not event order. Compare the `sequencer`, not the delivery time.
