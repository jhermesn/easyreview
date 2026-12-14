---
title: Amazon Kinesis Data Streams operations and troubleshooting
level: associate
order: 900
facts:
  - id: shard-sequence
    text: "Kinesis Data Streams sequence numbers are ordered within a shard and do not establish order across shards."
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecord.html
  - id: strict-order
    text: "PutRecord can use the previous sequence number to guarantee strictly increasing sequence numbers for the same client and partition key."
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecord.html
cards:
  - id: kinesis-data-streams-031
    q: "Do Amazon Kinesis Data Streams sequence numbers establish a global order across shards?"
    a: "No. Sequence numbers are specific to a shard."
    facts: [shard-sequence]
  - id: kinesis-data-streams-032
    q: "How can a Kinesis Data Streams producer guarantee increasing sequence numbers for one partition key?"
    a: "Write serially and pass the previous sequence number in SequenceNumberForOrdering."
    facts: [strict-order]
---
Amazon Kinesis Data Streams stores records in shards for processing.

### How it works

1. A producer writes records to a stream.
2. Kinesis assigns each record a shard and sequence number.

### Exam cues

- If the question says compare ordering across Kinesis shards, think separate shard order, because sequence numbers are shard-specific.

### Remember

- Strict producer ordering requires serial writes and SequenceNumberForOrdering.

> **Trap:** Sequence numbers do not establish order across shards.
