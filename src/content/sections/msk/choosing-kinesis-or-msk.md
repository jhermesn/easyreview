---
title: "Choosing Kinesis or MSK"
level: associate
order: 60
facts:
  - id: kafka-clients
    text: "MSK Serverless accepts compatible Apache Kafka producer and consumer applications and manages cluster capacity."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/serverless.html
  - id: kinesis-capacity
    text: "Kinesis on-demand mode manages shards automatically; provisioned mode requires a shard count and charges for shard-hours."
    source: https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html
  - id: kinesis-retention
    text: "Kinesis retention has a maximum of 365 days; increasing it beyond 24 hours adds retention charges."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html
  - id: msk-retention
    text: "MSK tiered-topic retention.ms can be set to -1 for indefinite retention."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-default-configuration.html
  - id: kinesis-record-size
    text: "Kinesis Data Streams accepts record payloads up to 10 MiB before base64 encoding, and handles records of 1 to 10 MiB as intermittent bursts."
    source: https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html
  - id: integrations
    text: "Kinesis consumers can use Lambda, Firehose and Managed Service for Apache Flink."
    source: https://docs.aws.amazon.com/streams/latest/dev/building-consumers.html
  - id: kinesis-queues
    text: "Since November 2026, Kinesis Data Streams has queue consumers for independent stateless processing, with at-least-once delivery and no ordering guarantee."
    source: https://docs.aws.amazon.com/streams/latest/dev/introduction.html
  - id: kinesis-queues-mode
    text: "Queues in Kinesis Data Streams are available for streams in on-demand capacity mode."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/kinesis-data-streams-queues/
  - id: connect-ecosystem
    text: "MSK Connect runs existing Kafka Connect connectors, including third-party connectors for external databases and search indexes."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-connect.html
  - id: kafka-settings
    text: "MSK lets you raise the largest record batch size (message.max.bytes) and choose the compact cleanup policy, which keeps the latest value for each key."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-configuration-express-read-write.html
  - id: transactions
    text: "MSK delivery is at least once, or exactly once with Kafka transactions; Kinesis Data Streams delivery is at least once."
    source: https://aws.amazon.com/blogs/database/build-zero-downtime-write-architectures-for-amazon-neptune/
  - id: pricing
    text: "Kinesis is priced by shard hours and PUT payload units, while MSK is priced by broker hours and storage."
    source: https://aws.amazon.com/compare/kinesis-and-msk/
  - id: private-access
    text: "An interface VPC endpoint (PrivateLink) keeps traffic between a VPC and Kinesis Data Streams on the Amazon network."
    source: https://docs.aws.amazon.com/streams/latest/dev/vpc.html
  - id: serverless-billing
    text: "MSK Serverless bills an hourly rate for each cluster and each partition, plus the storage used and each GB written and read, with no broker hours."
    source: https://aws.amazon.com/msk/pricing/
  - id: kinesis-reshard
    text: "Kinesis shards can be split to add capacity and merged to reduce capacity and cost."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-resharding.html
  - id: kafka-add-partitions
    text: "Kafka capacity for a topic is scaled by moving or adding partitions."
    source: https://aws.amazon.com/blogs/startups/the-tale-of-two-messaging-platforms-apache-kafka-and-amazon-kinesis/
cards:
  - id: msk-040
    q: "A Kafka application also needs managed database connectors. Which Amazon MSK capabilities preserve its client and connector model?"
    a: "Compatible Kafka clients on MSK, plus MSK Connect for existing Kafka Connect connectors."
    facts: ["kafka-clients", "connect-ecosystem"]
  - id: msk-042
    q: "An event stream must keep its records for more than a year, without extra brokers only for history. Does Amazon Kinesis Data Streams fit, or Amazon MSK?"
    a: "**Amazon MSK** with tiered storage and a suitable total retention.\nKinesis retention ends at 365 days."
    facts: [kinesis-retention, msk-retention]
  - id: msk-043
    q: "A producer sometimes sends 2 MiB events. Does the record size alone rule out Amazon Kinesis Data Streams in favor of Amazon MSK?"
    a: "No. Kinesis accepts payloads up to 10 MiB.\nRecords above 1 MiB are meant to come in intermittent bursts."
    trap: true
    facts: [kinesis-record-size]
  - id: msk-044
    q: "A Kinesis pipeline needs Lambda processing, Firehose delivery and Flink analytics. Must it switch to Amazon MSK to access those services?"
    a: "No. Kinesis Data Streams integrates with all three services."
    facts: ["integrations"]
  - id: msk-045
    q: "Workers must process independent items from an Amazon Kinesis data stream in parallel, and order does not matter. Is a move to Amazon MSK needed for this?"
    a: "No. Kinesis **queue consumers** suit independent stateless work.\nDelivery is at least once with no ordering guarantee, and the stream must use on-demand mode."
    trap: true
    facts: [kinesis-queues, kinesis-queues-mode]
  - id: msk-070
    q: "A consumer must rebuild state from a topic that keeps only the latest value of each key. Which Amazon MSK setting fits?"
    a: "The `compact` cleanup policy."
    facts: ["kafka-settings"]
  - id: msk-071
    q: "A design requires exactly-once delivery with Kafka transactions. Does Amazon Kinesis Data Streams provide it?"
    a: "No. Kinesis delivery is at least once.\nMSK offers exactly once with Kafka transactions."
    facts: [transactions]
  - id: msk-072
    q: "A Provisioned Amazon MSK cluster and Kinesis Data Streams are compared for cost. What does each mainly bill?"
    a: "MSK: broker hours and storage. Kinesis: shard hours and PUT payload units."
    facts: ["pricing"]
  - id: msk-073
    q: "Applications in a private VPC must reach Kinesis Data Streams without internet or NAT. Is moving to Amazon MSK needed?"
    a: "No. Create an interface VPC endpoint for Kinesis Data Streams."
    facts: ["private-access"]
    trap: true
  - id: msk-084
    q: "What does Amazon MSK Serverless bill in place of the broker hours of a Provisioned cluster?"
    a: "**Cluster hours and partition hours**, plus storage and the data written and read.\nMany idle partitions still cost money."
    facts: [serverless-billing]
  - id: msk-085
    q: "Traffic has dropped for good, and the team wants to pay for less stream capacity. How does a provisioned Kinesis data stream allow this, compared with a topic in Amazon MSK?"
    a: "**Merge shards** in Kinesis. Merging lowers capacity and cost.\nA Kafka topic scales by adding or moving partitions, so plan its partition count with care."
    facts: [kinesis-reshard, kafka-add-partitions]
---
Choose between Amazon MSK and Amazon Kinesis Data Streams using compatibility, capacity and retention requirements. Record size or work distribution alone does not settle the choice.

### How it works

1. Identify whether standard Kafka clients and existing Kafka Connect connectors are requirements. MSK supports that ecosystem.
2. Compare the operational units each option exposes.

| Choice | Capacity responsibility | Fits when |
| --- | --- | --- |
| Kinesis provisioned | Choose a shard count | Shards are the intended capacity unit |
| Kinesis on-demand | Service manages shards | Automatic throughput capacity is required |
| MSK Standard | Plan brokers, partitions and storage | Kafka configuration control is needed |
| MSK Express | Plan brokers and partitions | Kafka needs managed storage |
| MSK Serverless | Service manages capacity | Kafka needs automatic capacity scaling |

3. Compare retention requirements. Kinesis has a bounded retention window; MSK tiered retention can be configured indefinitely.
4. Compare semantics, access and billing. MSK offers Kafka transactions and compaction; Kinesis integrates with Lambda, Firehose and Flink and can be reached through a VPC endpoint.

### Exam cues

- If the question says Kafka Connect connector reuse, think MSK Connect, because it runs existing connectors.
- If the question says retained history beyond 365 days, think MSK retention options, because Kinesis stops at that boundary.
- If the question says keep the latest value per key, think Kafka compaction, because the compact policy retains it.
- If the question says Kafka transactions, think MSK, because Kinesis delivery is at least once.
- If the question says stream capacity must go down as well as up, think Kinesis, because its shards can be merged as well as split.

### Remember

- Kinesis supports up to 365 days of stream retention.
- Kinesis accepts payloads up to 10 MiB, with records above 1 MiB using burst capacity.
- Kafka retention can be indefinite with the appropriate configuration.
- MSK bills broker hours and storage; Kinesis bills shard hours and PUT payload units.
- Kinesis queue consumers (November 2026, on-demand streams) provide at-least-once delivery without guaranteed order.
- MSK Serverless bills cluster hours, partition hours, storage and data in and out.

> **Trap:** A record larger than 1 MiB does not rule out Kinesis by itself. Check burst behavior as well as the payload maximum.
