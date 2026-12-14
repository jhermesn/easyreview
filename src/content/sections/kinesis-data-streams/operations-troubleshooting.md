---
title: Amazon Kinesis Data Streams operations and troubleshooting
level: associate
order: 900
facts:
  - id: shard-sequence
    text: "Kinesis Data Streams sequence numbers are ordered within a shard and do not establish order across shards."
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecord.html
  - id: strict-order
    text: "For puts from the same client and partition key, write serially and set SequenceNumberForOrdering to the preceding PutRecord result to guarantee strictly increasing sequence numbers."
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecord.html
  - id: putrecord-result
    text: "PutRecord writes one record to a stream and returns its assigned shard ID and sequence number."
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecord.html
cards:
  - id: kinesis-data-streams-031
    q: "Do Amazon Kinesis Data Streams sequence numbers establish a global order across shards?"
    a: "No. Sequence numbers are specific to a shard."
    facts: [shard-sequence]
  - id: kinesis-data-streams-032
    q: An operator compares Amazon Kinesis Data Streams sequence numbers from different shards to reconstruct
      record order. Is this a valid approach?
    a: No. Compare sequence numbers only within a shard; they do not establish order across shards.
    facts:
    - shard-sequence
---
Amazon Kinesis Data Streams accepts records through PutRecord. Each call writes one record and returns its assigned shard ID and sequence number.

### How it works

1. PutRecord writes one record to the stream.
2. The call returns the record's assigned shard ID and sequence number.

### Exam cues

- If the question says compare ordering across Kinesis shards, think separate shard order, because sequence numbers are shard-specific.
- If the question says guarantee strictly increasing sequence numbers for puts from the same client and partition key, think serial writes with SequenceNumberForOrdering, because each put must name the preceding PutRecord result.

### Remember

- For puts from the same client and partition key, strict ordering requires serial writes and setting SequenceNumberForOrdering to the preceding PutRecord result.

> **Trap:** Sequence numbers do not establish order across shards.
