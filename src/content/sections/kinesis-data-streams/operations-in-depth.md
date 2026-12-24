---
title: Producer batching and ordering
level: associate
order: 40
facts:
  - id: shard-kpl-aggregation
    text: KPL aggregation combines multiple application records into one Kinesis record to reduce the
      service-record rate and improve producer throughput. A shard accepts up to 1,000 Kinesis records
      per second or 1 MB/s, so small application records can reach the record limit first.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html#kinesis-kpl-concepts-aggretation
  - id: shard-kpl-collection
    text: KPL collection uses PutRecords to send multiple Kinesis records in one request; aggregation
      and collection are independently configurable and enabled by default.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html#kinesis-kpl-concepts-batching
  - id: consumer-tables
    text: KCL 3.x uses lease, worker metrics, and coordinator state DynamoDB tables by default; KCL 3.5
      supports consolidating metadata into one lease table.
    source: https://docs.aws.amazon.com/streams/latest/dev/kcl-dynamoDB.html#kcl-dynamoDB
  - id: consumer-single
    text: New migrations from KCL 2.x to KCL 3.5 use single table format by default; existing KCL 3.x
      applications require a migration to consolidate tables.
    source: https://docs.aws.amazon.com/streams/latest/dev/kcl-single-table-format.html#kcl-single-table-format
  - id: kcl-metrics
    text: The KCL publishes CloudWatch metrics under the application name, including MillisBehindLatest per shard, which shows how far consumers lag.
    source: https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-kcl.html
  - id: shard-order
    text: For strict write ordering, write PutRecord calls serially to one shard and use
      SequenceNumberForOrdering; sequence numbers do not establish order across shards.
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecord.html#API_PutRecord
  - id: kpl-buffering-delay
    text: "The KPL can delay a record by up to RecordMaxBufferedTime: larger values pack records more efficiently, and applications that cannot accept the delay should call the AWS SDK instead."
    source: https://docs.aws.amazon.com/streams/latest/dev/developing-producers-with-kpl.html
  - id: deaggregation-checkpoint
    text: KCL automatically unpacks KPL aggregates; direct GetRecords consumers must unpack them, and checkpoints can include a subsequence number to distinguish subrecords.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-consumer-deaggregation.html
  - id: lambda-deaggregation
    text: Lambda with enhanced fan-out decodes aggregated Kinesis events; without enhanced fan-out, matching inner and outer partition keys are needed for partition-key ordering.
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html
  - id: producer-key-distribution
    text: SDK producers should use substantially more distinct partition keys than shards and keep traffic for each key below shard capacity.
    source: https://docs.aws.amazon.com/streams/latest/dev/developing-producers-with-sdk.html
  - id: cross-account-log-destination
    text: Cross-account CloudWatch Logs subscriptions use a destination pointing to Kinesis, a role allowing stream writes and an access policy authorizing senders; each sender account needs subscription filters.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions-Kinesis.html
  - id: redshift-aggregation-parsing
    text: Redshift streaming ingestion stores KPL aggregates as binary protocol buffer data and does not parse the enclosed records.
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html
  - id: kpl-async
    text: "A put into the KPL returns at once, before the record is sent to the stream or confirmed, so the application is not blocked."
    source: https://docs.aws.amazon.com/streams/latest/dev/developing-producers-with-kpl.html
  - id: kpl-metrics
    text: "The KPL sends throughput, error and other producer metrics to CloudWatch, at stream, shard or producer level."
    source: https://docs.aws.amazon.com/streams/latest/dev/developing-producers-with-kpl.html
  - id: kpl-retries
    text: "The KPL retries failed writes automatically, in a way you can configure, and batches records into PutRecords calls."
    source: https://docs.aws.amazon.com/streams/latest/dev/developing-producers-with-kpl.html
cards:
  - id: kinesis-data-streams-020
    q: Are Kinesis Producer Library aggregation and collection enabled by default, and can they be configured separately?
    a: Both are enabled by default and can be configured independently.
    facts: [shard-kpl-collection]
  - id: kinesis-data-streams-008
    q: A Kinesis producer sends many tiny application records and reaches the shard record-rate limit
      before its byte limit. Which KPL feature helps?
    a: Aggregation. It packs multiple application records into one Kinesis record, reducing the number
      of service records written. Collection also reduces request overhead by using PutRecords.
    facts:
      - shard-kpl-aggregation
      - shard-kpl-collection
  - id: kinesis-data-streams-019
    q: A KCL application has three metadata tables. Does every KCL 3.5 application always require all
      three?
    a: No. KCL 3.5 supports consolidating metadata into one lease table. New migrations from 2.x use the
      single table format by default; existing 3.x applications must migrate.
    trap: true
    facts:
      - consumer-tables
      - consumer-single
  - id: kinesis-data-streams-024
    q: Which KCL metric shows how far a Kinesis consumer application lags behind the stream, to scale the consumer fleet?
    a: MillisBehindLatest.
    facts: [kcl-metrics]
  - id: kinesis-data-streams-053
    q: A Kinesis Data Streams producer cannot accept the extra send delay of Kinesis Producer Library buffering. What should it consider?
    a: Writing with the AWS SDK directly. The KPL can hold records for up to `RecordMaxBufferedTime` to pack them more efficiently.
    facts: [kpl-buffering-delay]
  - id: kinesis-data-streams-040
    q: A direct GetRecords consumer receives KPL aggregates from Kinesis Data Streams. How does it recover individual application records?
    a: Deaggregate the returned records, for example with UserRecord.deaggregate. KCL does this automatically.
    facts: [deaggregation-checkpoint]
  - id: kinesis-data-streams-041
    q: A KCL consumer checkpoints halfway through an aggregated Kinesis record. What distinguishes its completed subrecord?
    a: The subsequence number, stored with the sequence number in the checkpoint.
    facts: [deaggregation-checkpoint]
  - id: kinesis-data-streams-042
    q: Several AWS accounts must send CloudWatch Logs into a central Kinesis Data Streams stream. What connects the accounts?
    a: A CloudWatch Logs destination with a stream-write role and a sender access policy. Configure subscription filters in each sender account.
    facts: [cross-account-log-destination]
  - id: kinesis-data-streams-043
    q: Will Amazon Redshift streaming ingestion parse individual events inside a KPL aggregate from Kinesis Data Streams?
    a: No. It stores the aggregate as binary protocol buffer data. Disable aggregation when Redshift must parse individual events.
    trap: true
    facts: [redshift-aggregation-parsing]
  - id: kinesis-data-streams-044
    q: Does every Lambda consumer of aggregated Kinesis Data Streams events need a separate deaggregation library?
    a: No. Lambda with enhanced fan-out decodes the aggregated event into individual events.
    trap: true
    facts: [lambda-deaggregation]
  - id: kinesis-data-streams-071
    q: "A producer needs high throughput to Kinesis Data Streams, automatic retries and producer metrics in CloudWatch without custom code. Which option fits?"
    a: "The Kinesis Producer Library. It sends asynchronously, retries and publishes its own metrics.\nWith the AWS SDK you build batching and metrics yourself."
    facts: [kpl-async, kpl-metrics, kpl-retries]
revised:
  - date: 2026-11-23
    note: The producer card now tests batching defaults and configuration.
    cards: [kinesis-data-streams-020]
  - date: 2026-11-23
    note: The producer card now tests retries after partial success.
    cards: []
---
Kinesis Data Streams producer batching reduces request overhead when sending many small events. Kinesis Producer Library (KPL) aggregation packs application records together; collection sends several Kinesis records in one request.

### How it works

1. Use aggregation when small records exhaust the shard record rate before its byte rate. Collection reduces request overhead and can be configured separately. The KPL may hold a record for up to `RecordMaxBufferedTime`: raise it for packing efficiency, lower it for less delay. A put returns at once, so the application keeps running while the KPL sends and retries.
2. Spread producer traffic across many partition keys. For SDK writes, keep each key below shard capacity. For strict ordering, send serial `PutRecord` calls with `SequenceNumberForOrdering`; sequence numbers do not order different shards.
3. Match consumers to the producer format. KCL unpacks aggregates automatically. A direct `GetRecords` consumer must deaggregate them. Use a subsequence checkpoint when progress ends inside an aggregate.
4. For cross-account log fan-in, configure a CloudWatch Logs destination with its stream-write role and sender policy, then subscription filters in the sending accounts.

| Consumer | Aggregation consideration |
| --- | --- |
| KCL | Automatic deaggregation; subsequence checkpoints distinguish enclosed records. |
| Direct GetRecords | Explicitly deaggregate the returned records. |
| Lambda | Enhanced fan-out decodes aggregates; shared reads need matching inner and outer keys for partition-key ordering. |
| Redshift streaming ingestion | Aggregates remain binary data rather than parsed events. |

### Exam cues

- If the question says tiny records exhaust the record rate, think aggregation, because several events share a Kinesis record.
- If the question says the producer cannot wait for buffering, think the AWS SDK, because the KPL adds delay to fill batches.
- If the question says centralized logs from several accounts, think a CloudWatch Logs destination policy and sender subscription filters, because these authorize and route cross-account delivery.
- If the question says checkpoint inside an aggregate, think subsequence number, because its subrecords share a sequence number.

- If the question says producer metrics and retries without extra code, think the KPL, because it sends throughput and error metrics to CloudWatch.

### Remember

- Per shard: up to 1,000 Kinesis records/s or 1 MB/s of writes.
- Aggregation and collection are independently configurable and enabled by default.
- KCL publishes `MillisBehindLatest` per shard under the application name.
- KCL 3.x uses lease, worker metrics and coordinator state tables by default; KCL 3.5 supports consolidation into one lease table. New migrations from 2.x use that format by default; existing 3.x applications need a migration.

> **Trap:** Redshift ingestion accepting an aggregate does not mean it parses the enclosed events. Disable producer aggregation when those events must be parsed there.
