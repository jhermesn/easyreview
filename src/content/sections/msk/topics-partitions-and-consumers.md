---
title: "Topics, partitions and consumers"
level: associate
order: 20
facts:
  - id: topic-partitions
    text: "Each Kafka partition is an ordered log; within a consumer group only one consumer reads a partition at a time, so consumers beyond the partition count stay idle."
    source: https://aws.amazon.com/blogs/big-data/amazon-msk-service-101-how-many-partitions-does-an-amazon-msk-topic-need/
  - id: independent-readers
    text: "Kafka keeps records replayable for multiple subscribers, so independent applications can read the same data, each at its own rate."
    source: https://aws.amazon.com/what-is/apache-kafka/
  - id: reset-time
    text: "kafka-consumer-groups.sh can reset a group's offsets on an MSK topic to a point in time with --reset-offsets and --to-datetime."
    source: https://aws.amazon.com/blogs/compute/using-custom-consumer-group-id-support-for-the-aws-lambda-event-sources-for-msk-and-self-managed-kafka/
  - id: reset-offset
    text: "kafka-consumer-groups.sh can also reset a group to a chosen offset number for a partition with --to-offset."
    source: https://aws.amazon.com/blogs/big-data/back-up-and-restore-kafka-topic-data-using-amazon-msk-connect/
  - id: more-partitions
    text: "A topic's partition count can be increased later, but this can affect ordering guarantees and may require consumer changes; it does not fix slow processing."
    source: https://aws.amazon.com/blogs/big-data/amazon-msk-service-101-how-many-partitions-does-an-amazon-msk-topic-need/
  - id: key-move
    text: "Changing the partition count can move the records of one key or entity to a different partition."
    source: https://aws.amazon.com/blogs/architecture/retire-your-kafka-consumer-loop-with-amazon-msk-and-aws-lambda/
  - id: hot-key
    text: "Keys with few distinct values or an uneven spread overload some partitions; more partitions alone then do not raise throughput."
    source: https://aws.amazon.com/blogs/big-data/amazon-msk-service-101-how-many-partitions-does-an-amazon-msk-topic-need/
  - id: lag-metrics
    text: "Consumer lag metrics: MaxOffsetLag is the highest offset lag of any partition in a topic, SumOffsetLag adds all partitions, and EstimatedMaxTimeLag estimates the seconds needed to drain MaxOffsetLag."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/metrics-details.html
  - id: lag-response
    text: "Scaling or restarting slow or stuck consumers can help them catch up; lag metrics are emitted only for groups in STABLE or EMPTY state."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/consumer-lag.html
  - id: retention
    text: "Reading Kafka messages does not delete them; retention time or size removes old log segments, and topic settings override cluster settings."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html
  - id: commit-after
    text: "A Lambda event source mapping for MSK commits offsets after the function succeeds, which gives at-least-once delivery."
    source: https://aws.amazon.com/blogs/big-data/building-serverless-event-streaming-applications-with-amazon-msk-and-aws-lambda/
  - id: rebalance
    text: "To limit rebalance trouble, AWS advises a session.timeout.ms longer than application startup, a sticky or cooperative sticky assignor, and handling processing errors so consumers do not crash."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices-kafka-client.html
  - id: idempotent-producer
    text: "Kafka clients from version 3 are likely to use acks=all and enable.idempotence=true by default: all in-sync replicas acknowledge a write, and duplicate messages become less likely."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/version-upgrades-best-practices.html
  - id: entity-key
    text: "Kafka preserves order within a partition, so using the business entity as the partition key keeps the events of one entity in one partition and avoids concurrent processing of that entity."
    source: https://aws.amazon.com/blogs/architecture/retire-your-kafka-consumer-loop-with-amazon-msk-and-aws-lambda/
  - id: share-groups
    text: "Kafka share groups let several consumers process the same partition at once with an acknowledgment for each record, but they do not preserve the order within a partition."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-share-groups.html
  - id: share-groups-support
    text: "On Amazon MSK, share groups need Provisioned Standard brokers with Apache Kafka 4.2 or later."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-share-groups.html
  - id: share-groups-date
    text: "Amazon MSK added Apache Kafka 4.2, with production-ready queues, to Standard brokers on November 20, 2026."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-msk-standard-version-42/
cards:
  - id: msk-007
    q: "Which Amazon MSK consumer lag metric estimates how long, in seconds, a group needs to drain its worst lag?"
    a: "`EstimatedMaxTimeLag`.\n`MaxOffsetLag` and `SumOffsetLag` count offsets, not time."
    facts: ["lag-metrics"]
  - id: msk-010
    q: "An Amazon MSK consumer has read every retained record. Does that free broker log space?"
    a: "No. Reading records does not remove them. Retention controls removal of old log segments."
    facts: ["retention"]
    trap: true
  - id: msk-013
    q: "An Amazon MSK topic keys records by a field with very few values, and one partition is overloaded. Will adding partitions alone help?"
    a: "No. Choose a key that spreads records evenly.\nLow-cardinality keys create hot partitions."
    facts: ["hot-key"]
    trap: true
  - id: msk-056
    q: "An Amazon MSK topic has 6 partitions and one consumer group runs 10 consumers. How many can actively read?"
    a: "At most 6. A partition is read by only one consumer of the group at a time, so the others sit idle."
    facts: ["topic-partitions"]
    trap: true
  - id: msk-057
    q: "A second application must process the same Amazon MSK topic as an existing consumer, at its own pace. Must the producer write a second topic?"
    a: "No. Kafka lets independent applications read the same retained data, each at its own rate."
    facts: ["independent-readers"]
    trap: true
  - id: msk-058
    q: "An Amazon MSK consumer group must reprocess records from a given time that are still retained. What resets it?"
    a: "`kafka-consumer-groups.sh --reset-offsets` with `--to-datetime`.\nRetention limits how far back data exists."
    facts: ["reset-time", "retention"]
  - id: msk-059
    q: "Records of the same key must stay in order on Amazon MSK. What is the risk of adding partitions to the topic?"
    a: "A key can move to a different partition, which can affect ordering.\nConsumers may need changes."
    facts: ["more-partitions", "key-move"]
    trap: true
  - id: msk-060
    q: "An Amazon MSK consumer group already has one consumer per partition and lag keeps growing because each record is slow to process. What should improve?"
    a: "Processing speed. Extra consumers would be idle, and more partitions do not fix slow processing."
    facts: ["topic-partitions", "more-partitions"]
    trap: true
  - id: msk-061
    q: "A Lambda function reads Amazon MSK through an event source mapping. Can it rely on each record arriving exactly once?"
    a: "No. Offsets are committed after success, which gives at-least-once delivery. Make the processing safe to repeat."
    facts: ["commit-after"]
    trap: true
  - id: msk-062
    q: "Amazon MSK consumers that take long to start keep triggering rebalances. Which client timeout should be reviewed?"
    a: "`session.timeout.ms`. Set it longer than application startup time."
    facts: ["rebalance"]
  - id: msk-077
    q: "An application on Amazon MSK must process the events of each account in order, while different accounts run in parallel. How should the producer send the records?"
    a: "Use the **account ID as the partition key**. Kafka keeps order only within a partition.\nRead with a consumer group, because a share group does not preserve that order."
    facts: [entity-key, share-groups]
  - id: msk-078
    q: "Workers on Amazon MSK must take independent jobs from a topic, and there must be more workers than partitions. Which Kafka feature fits?"
    a: "A **share group**. Many consumers read the same partition and acknowledge each record.\nIt needs Provisioned Standard brokers with Kafka 4.2 or later, and it gives up order. In a consumer group, the extra workers would be idle."
    facts: [share-groups, share-groups-support, topic-partitions]
  - id: msk-079
    q: "A producer writes to Amazon MSK with an old Kafka client and sometimes creates duplicate records after a retry. Which client settings reduce this?"
    a: "`enable.idempotence=true` with `acks=all`. Kafka clients from version 3 are likely to have both by default.\nConsumers should still tolerate repeated records."
    facts: [idempotent-producer, commit-after]
---
Amazon MSK stores records in topics divided into partitions. Each consumer group tracks its own position, called an offset, in every partition it reads. The partition is both the unit of order and the unit of parallel work.

### How it works

1. Producers send records with a key. Keys with many well spread values balance the partitions.
   Use the business entity as the key when its events must stay in order. Enable the idempotent producer, with `acks=all`, to make duplicates less likely.
2. Within a group, each partition goes to one consumer at a time. The partition count caps the active consumers.
3. Consuming does not delete records, so other applications can read them at their own rate. A group can be reset to replay data that is still retained.
4. Watch lag, the distance between the newest data and the group's progress.
5. When order does not matter and you need more consumers than partitions, use a share group (Kafka 4.2 or later on Provisioned Standard brokers).

| Cause of growing lag | Response |
| --- | --- |
| Fewer consumers than partitions | Add consumers |
| Consumers already match partitions | Speed up processing, or add partitions when parallelism is the limit |
| One partition is hot | Improve the key |

### Exam cues

- If the question says extra consumers do nothing, think partition count, because it caps the active consumers in a group.
- If the question says reprocess from a time, think offset reset, because the group's position can be moved.
- If the question says duplicates from Lambda, think at-least-once, because offsets are committed after success.
- If the question says strict order for each entity, think the entity as the partition key and a consumer group. If it says work queue with more workers than partitions, think a share group.

### Remember

- Order is per partition log.
- Share groups do not preserve order. On MSK they need Kafka 4.2, available on Standard brokers since November 2026.
- `MaxOffsetLag`: worst partition. `SumOffsetLag`: all partitions. `EstimatedMaxTimeLag`: seconds.
- Lag metrics require a STABLE or EMPTY group.
- Partitions can be added, but keys may move.

> **Trap:** A missing lag metric is not zero lag. A rebalancing, unstable group emits none.
