---
title: Iterators, adapters, and key mapping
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
Some Kinesis Data Streams details are easy to assume and wrong. This section covers four of them: how far the typical enhanced fan-out delay can be trusted, what the DynamoDB Streams Kinesis Adapter really changes, where a low-level reader resumes, and whether a producer can steer a record to a shard.

### How it works

1. Enhanced fan-out propagation delay is described by AWS as typically averaging 70 ms. Treat it as an average, not a promise for each record.
2. The DynamoDB Streams Kinesis Adapter directs KCL API calls to DynamoDB Streams. The source stays DynamoDB Streams, which retains change records for 24 hours, so the adapter gives no Kinesis retention.
3. A low-level reader gets a shard iterator, a read-position token that expires 5 minutes after creation. `GetRecords` returns `NextShardIterator` for the following read.
4. To resume from a known sequence number, `AT_SEQUENCE_NUMBER` includes that record and `AFTER_SEQUENCE_NUMBER` starts immediately after it.
5. On the write side, Kinesis maps a record to a shard by taking an MD5 hash of the partition key. The same key maps to the same shard unless that default is explicitly overridden.

### Exam cues

- If the question says a guaranteed per-record latency from enhanced fan-out, think no, because 70 ms is a typical average propagation delay.
- If the question says the Kinesis adapter gives DynamoDB change records longer retention, think 24 hours from DynamoDB Streams, because the adapter changes the consumer interface, not the source.
- If the question says resume right after a known sequence number, think `AFTER_SEQUENCE_NUMBER`, because `AT_SEQUENCE_NUMBER` reads that record again.
- If the question says a producer must place a record on a particular shard, think an explicit override of the partition key mapping, because Kinesis normally maps the key hash to a shard hash range.

### Remember

- Enhanced fan-out propagation delay: typically averages 70 ms.
- DynamoDB Streams retention: 24 hours, also through the Kinesis Adapter.
- Shard iterator: expires after 5 minutes; continue with `NextShardIterator`.
- `AT_SEQUENCE_NUMBER` includes the record; `AFTER_SEQUENCE_NUMBER` starts after it.
- Partition key mapping: MD5 hash to a shard hash range, same key to same shard by default.

> **Trap:** The adapter lets KCL code read DynamoDB Streams, but it does not turn that source into Kinesis Data Streams. Retention stays at 24 hours.
