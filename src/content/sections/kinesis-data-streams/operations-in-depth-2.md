---
title: "PLACEHOLDER kinesis-data-streams/operations-in-depth-2"
level: professional
order: 50
facts:
  - id: consumer-latency
    text: AWS describes enhanced fan-out message propagation delay as typically averaging 70
      milliseconds.
    source: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html#enhanced-consumers
  - id: replay-adapter
    text: The DynamoDB Streams Kinesis Adapter directs KCL API calls to DynamoDB Streams; it does not
      change that source into Kinesis Data Streams.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.KCLAdapter.html#Streams.KCLAdapter
  - id: replay-ddb-retention
    text: DynamoDB Streams retains change records for 24 hours.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html#Streams
  - id: replay-sequence
    text: AT_SEQUENCE_NUMBER includes the specified sequence number; AFTER_SEQUENCE_NUMBER starts
      immediately after it.
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_GetShardIterator.html#API_GetShardIterator_RequestParameters
  - id: replay-iterator
    text: A shard iterator is a read-position token that expires 5 minutes after creation; GetRecords
      returns NextShardIterator for the following read.
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_GetShardIterator.html#API_GetShardIterator
  - id: shard-hash
    text: Kinesis uses an MD5 hash of the partition key to map records to a shard hash range; the same
      key maps to the same shard unless explicitly overridden.
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecords.html#API_PutRecords
cards:
  - id: kinesis-data-streams-022
    q: Does the typical 70 ms enhanced fan-out propagation figure describe a guaranteed per-record
      latency?
    a: No. AWS describes 70 ms as a typical average propagation delay.
    trap: true
    facts:
      - consumer-latency
  - id: kinesis-data-streams-017
    q: Does the DynamoDB Streams Kinesis Adapter provide Kinesis Data Streams retention for DynamoDB
      change records?
    a: No. It directs KCL calls to DynamoDB Streams, whose retention is 24 hours. The adapter changes
      the interface used by the consumer, not the underlying source.
    trap: true
    facts:
      - replay-adapter
      - replay-ddb-retention
  - id: kinesis-data-streams-018
    q: A low-level Kinesis consumer needs to resume immediately after a known sequence number. Which
      iterator type should it use?
    a: AFTER_SEQUENCE_NUMBER. AT_SEQUENCE_NUMBER includes that record. Continue subsequent reads with
      NextShardIterator from GetRecords.
    facts:
      - replay-sequence
      - replay-iterator
  - id: kinesis-data-streams-002
    q: Can a Kinesis Data Streams producer override the default partition key mapping to a shard?
    a: Yes. The default MD5 partition key mapping can be explicitly overridden.
    facts: [shard-hash]
revised:
  - date: 2026-11-23
    note: The partition key card now tests whether the default shard mapping can be overridden.
    cards: [kinesis-data-streams-002]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
