---
title: Consumer lag and read throttling
level: associate
order: 920
facts:
  - id: read-age
    text: "GetRecords.IteratorAgeMilliseconds measures elapsed time since the last record returned by a read was written; its Maximum statistic helps expose lagging consumers."
    source: https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html
  - id: retention-stopgap
    text: "Iterator age beyond half the retention period signals expiration risk; increasing retention is a stopgap while investigating slow consumers."
    source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html
  - id: shared-read-budget
    text: "Shared GetRecords consumers compete for 2 MB/s and five read calls per second per shard; ReadProvisionedThroughputExceeded measures throttled calls."
    source: https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html
  - id: large-read-cooldown
    text: "GetRecords can return 10 MB; after a response of that size, calls during the following five seconds are throttled."
    source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html
  - id: polling-budget
    text: "AWS recommends polling each shard once per second per application for most workloads; faster polling can exhaust the shared five-call budget."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-low-latency.html
  - id: efo-isolation
    text: "Enhanced fan-out gives each registered consumer its own read throughput of up to 2 MB/s per shard."
    source: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html
  - id: processing-diagnosis
    text: "Gradual lag growth points to insufficient resources or processing logic that does not scale; processRecords timing helps identify blocking calls and processing bottlenecks."
    source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html
  - id: shard-metrics
    text: "Enhanced shard metrics include IncomingBytes, IncomingRecords and WriteProvisionedThroughputExceeded, allowing investigation below stream-level totals."
    source: https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html
  - id: iterator-diagnosis
    text: "Iterators can expire after more than five minutes without GetRecords or after a restart; immediate expiration can indicate insufficient DynamoDB lease-table write capacity."
    source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html
  - id: read-scale
    text: "When applications together exceed per-shard read limits, more shards can help; processing parallelism and adequate CPU and memory also matter."
    source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html
  - id: read-response-count
    text: A GetRecords response contains at most 10,000 records and at most 10 MB from one shard.
    source: https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html
  - id: lambda-processing-parallelism
    text: Lambda ParallelizationFactor permits concurrent batches from a Kinesis shard while preserving processing order at the partition-key level.
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html
cards:
  - id: kinesis-data-streams-045
    q: "Kinesis Data Streams iterator age is approaching retention. What protects unread data while a slow consumer is repaired?"
    a: "Increase retention as a stopgap, then fix the consumer bottleneck."
    facts: [retention-stopgap]
  - id: kinesis-data-streams-046
    q: "Three Kinesis Data Streams applications read a shard once per second. Does the application count alone prove they will be throttled?"
    a: "No. Compare their combined bytes and calls with the shared 2 MB/s and five calls/s budget."
    facts: [shared-read-budget]
    trap: true
  - id: kinesis-data-streams-047
    q: "A Kinesis Data Streams GetRecords call returns 10 MB. Why do immediate follow-up reads fail?"
    a: "The shard has a five-second read cooldown after a 10 MB response."
    facts: [large-read-cooldown]
  - id: kinesis-data-streams-048
    q: "A Kinesis Data Streams consumer has growing lag but no read throttling. Its processRecords time is rising. What should be investigated?"
    a: "Processing logic, blocking calls and CPU or memory capacity. Reading faster alone may leave the processing bottleneck."
    facts: [processing-diagnosis]
  - id: kinesis-data-streams-049
    q: "A Kinesis Data Streams iterator expires immediately. Which KCL resource can be responsible?"
    a: "The DynamoDB lease table may lack write capacity. Check it rather than assuming a five-minute idle gap."
    facts: [iterator-diagnosis]
    trap: true
  - id: kinesis-data-streams-050
    q: "Kinesis Data Streams writes throttle despite low stream totals. Which metrics reveal whether one shard carries the load?"
    a: "Enhanced shard-level IncomingBytes, IncomingRecords and WriteProvisionedThroughputExceeded."
    facts: [shard-metrics]
  - id: kinesis-data-streams-051
    q: "How should a Kinesis Data Streams consumer reduce read-call throttling caused by aggressive polling?"
    a: "Reduce polling frequency. AWS recommends one poll per second per shard per application for most workloads."
    facts: [polling-budget]
  - id: kinesis-data-streams-052
    q: A Lambda consumer of Kinesis Data Streams has high iterator age from slow batch processing. Which setting increases concurrency within a shard while keeping partition-key order?
    a: ParallelizationFactor. It allows concurrent batches per shard while preserving order for each partition key.
    facts: [lambda-processing-parallelism]
---
Kinesis Data Streams consumer lag measures how far reads trail incoming events. Diagnose expiration risk, shared read limits and slow processing separately before changing capacity.

### How it works

1. Monitor the Maximum of `GetRecords.IteratorAgeMilliseconds`. If age passes half of retention, increase retention while investigating the consumer.
2. Check `ReadProvisionedThroughputExceeded`. All shared consumers draw from the same per-shard bytes and call budgets. Reduce excessive polling, consider enhanced fan-out for independent throughput, or add shards when aggregate demand exceeds capacity.
3. Compare lag with `processRecords` timing and resource use. Remove blocking calls and provide processing parallelism and resources. Lambda can use `ParallelizationFactor` for concurrent batches while keeping partition-key order; more read capacity cannot remove a slow processing step.
4. For write throttling hidden by stream totals, enable shard metrics and compare `IncomingBytes`, `IncomingRecords` and throttled writes across shards.

### Exam cues

- If the question says unread records may expire, think increased retention first, because it buys time to repair processing.
- If the question says read throttling with frequent small polls, think fewer polls, because calls have a separate budget from bytes.
- If the question says gradual lag growth without throttling, think processing time and resources, because the consumer may not process as fast as records arrive.
- If the question says immediate iterator expiration, think lease-table write capacity, because idle time is not the only cause.

### Remember

- Shared reads: 2 MB/s and five calls/s per shard across applications.
- A response contains up to 10,000 records or 10 MB. A 10 MB response requires five seconds before another successful read.
- Enhanced fan-out provides up to 2 MB/s per shard for each consumer.
- More than five minutes between reads can expire an iterator.

> **Trap:** Three or four consumer applications do not automatically cause throttling. Their combined read bytes and polling rate determine contention.
