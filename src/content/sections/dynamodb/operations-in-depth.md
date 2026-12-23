---
title: "Operational diagnosis, restores and table class"
level: professional
order: 80
facts:
  - id: metrics
    text: "WriteThrottleEvents counts throttled write events; ReadThrottleEvents distinguishes read throttles, and index metrics use TableName with GlobalSecondaryIndexName."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/metrics-dimensions.html
  - id: gsi
    text: "Insufficient GSI write capacity can throttle base table writes through back-pressure, identified by IndexWriteProvisionedThroughputExceeded."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-provisioned-capacity-exceeded-mitigation.html
  - id: mode-switch
    text: "A table can change from provisioned to on-demand capacity at most four times per rolling 24-hour period; the reverse change is allowed at any time."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html
  - id: topology
    text: "MRSC needs exactly three Regions, using three replicas or two replicas and a witness that cannot serve application reads or writes."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html
  - id: limits
    text: "MRSC does not support TTL, LSIs, or DynamoDB transaction operations."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html
  - id: mrec-streams
    text: "MREC replication reads changes from DynamoDB Streams, which are enabled by default on every replica and cannot be disabled there."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/global-tables-mrec.html#global-tables-mrec.streams
  - id: readers
    text: "DynamoDB Streams supports up to two simultaneous readers per shard; exceeding this can throttle reads."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/streamsmain.html
  - id: adapter
    text: "The DynamoDB Streams Kinesis Adapter lets Kinesis Client Library applications read DynamoDB Streams without changing the underlying service."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html
  - id: kinesis
    text: "Kinesis Data Streams for DynamoDB is a separate change-capture option with retention up to one year and enhanced fan-out."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/streamsmain.html
  - id: lambda
    text: "AWS recommends at most two simultaneous Lambda functions per shard for single-Region tables and one for global tables."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html
  - id: table-quota
    text: "By default a DynamoDB table is limited to 40,000 read units and 40,000 write units per second, in either capacity mode; the quota is adjustable."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ServiceQuotas.html
  - id: warm-meaning
    text: "Warm throughput is the number of reads and writes per second a DynamoDB table or global secondary index can support instantly; it grows with use and can be raised in advance for a planned peak."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/warm-throughput.html
  - id: warm-limits
    text: "Raising warm throughput (pre-warming) has a charge, does not change the capacity mode or throughput settings, cannot be lowered afterwards, and can go up to the table or index quota."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/warm-throughput.html
  - id: warm-hot-partition
    text: "Requests can throttle below the warm throughput value when traffic concentrates on one partition, which is limited to 3,000 read units and 1,000 write units per second."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/warm-throughput-scenarios.html
  - id: warm-new-table
    text: "A new on-demand DynamoDB table starts with warm throughput of 12,000 read units and 4,000 write units per second."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/warm-throughput-scenarios.html
  - id: restore-options
    text: "Restoring an on-demand DynamoDB backup can target the same or another Region, exclude some or all secondary indexes and use a different encryption mode, but cannot create new indexes."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Restore.Tutorial.html
  - id: emr-live-query
    text: "Hive on Amazon EMR can query live DynamoDB data with SQL-like HiveQL statements, join it with other data, and import data from Amazon S3 into DynamoDB."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/EMRforDynamoDB.html
  - id: partiql
    text: "DynamoDB supports a subset of PartiQL for SQL-compatible statements that select, insert, update and delete items."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ql-reference.html#ql-reference.what-is
  - id: class-indexes
    text: "All secondary indexes of a DynamoDB table use the table class of that table, and the class can be changed later."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.TableClasses.html
cards:
  - id: dynamodb-034
    q: "A DynamoDB write consumer is falling behind. Which metric distinguishes write throttling from read throttling?"
    a: "WriteThrottleEvents. Compare ReadThrottleEvents and inspect table/index dimensions and exception reasons to locate the affected resource."
    facts: [metrics, gsi]
  - id: dynamodb-050
    q: "A team switched a DynamoDB table from provisioned to on-demand and back several times today; the next switch to on-demand is rejected. Why?"
    a: "Provisioned-to-on-demand switches are limited to **four per rolling 24 hours**. Switching from on-demand to provisioned has no such limit."
    facts: [mode-switch]
  - id: dynamodb-030
    q: "A DynamoDB MRSC design needs only two full replicas. What else is required?"
    a: "A witness in a third Region. MRSC needs exactly three Regions; the witness cannot serve application reads or writes."
    facts: [topology]
  - id: dynamodb-031
    q: "Can a DynamoDB MRSC table use TTL, local secondary indexes, and transactions?"
    a: "No. MRSC does not support those features."
    trap: true
    facts: [limits]
  - id: dynamodb-041
    q: "A team wants to disable DynamoDB Streams on an MREC global table replica. Is that supported?"
    a: "No. MREC replication reads changes from DynamoDB Streams, which are enabled by default and cannot be disabled on its replicas."
    trap: true
    facts: [mrec-streams]
  - id: dynamodb-018
    q: "Several DynamoDB Streams consumers throttle on one shard. Does the Kinesis Adapter remove that limit?"
    a: "No. It still reads DynamoDB Streams. Reduce direct readers, distribute records downstream, or choose Kinesis Data Streams with enhanced fan-out."
    trap: true
    facts: [readers, adapter, kinesis]
  - id: dynamodb-020
    q: "How many simultaneous Lambda readers should a team plan per DynamoDB Streams shard?"
    a: "Up to two functions for a single-Region table; AWS recommends one for a global table to avoid throttling."
    facts: [lambda]
  - id: dynamodb-151
    q: "A new on-demand DynamoDB table must accept 60,000 writes per second of 1 KB items from the first minute of a launch. What should be prepared?"
    a: "Request a higher table throughput quota, then **pre-warm** the table by raising its warm throughput.\nThe default quota is 40,000 write units per table, and a new on-demand table starts at 4,000 warm write units per second."
    facts: [table-quota, warm-meaning, warm-limits, warm-new-table]
  - id: dynamodb-152
    q: "A pre-warmed DynamoDB table still throttles writes well below its warm throughput value. What is the likely cause?"
    a: "A hot partition. One partition supports only 1,000 write units per second, whatever the table value is.\nSpread writes over more partition key values instead of raising warm throughput again."
    trap: true
    facts: [warm-hot-partition]
  - id: dynamodb-153
    q: "A DynamoDB on-demand backup must be restored in another Region as quickly and cheaply as possible, and queries there need no secondary indexes. What should the restore request do?"
    a: "Restore into the target Region and exclude the secondary indexes.\nThe restore can also set a different encryption mode, but it cannot add new indexes."
    facts: [restore-options]
  - id: dynamodb-145
    q: "Analysts must join live Amazon DynamoDB data with other large datasets through SQL-like queries on a cluster. Which AWS service supports this?"
    a: "Hive on **Amazon EMR**. HiveQL can query live DynamoDB data and join it.\nPartiQL reads and writes DynamoDB items; it is an item interface, not a cluster engine for joins with other datasets."
    facts: [emr-live-query, partiql]
  - id: dynamodb-146
    q: "Can a DynamoDB table stay on the Standard table class while one of its global secondary indexes uses Standard-IA?"
    a: "No. Every secondary index uses the table class of its table.\nEvaluate storage and throughput cost for the table and its indexes together."
    trap: true
    facts: [class-indexes]
---
DynamoDB operations involve table and index capacity, global table configuration, stream consumers, and restores.

### How it works

1. Compare `WriteThrottleEvents` and `ReadThrottleEvents` to distinguish write and read throttling. For index metrics, use both `TableName` and `GlobalSecondaryIndexName`. An `IndexWriteProvisionedThroughputExceeded` reason can point to GSI write back-pressure throttling base table writes.
2. Check the capacity mode switch limit before switching from provisioned to on-demand. The reverse switch is allowed at any time.
3. Before a planned peak, compare it with the table quota and the warm throughput, the rate the table can support instantly. Raise the quota first if needed, then raise the warm throughput to pre-warm the table.

### Exam cues

- If the question says a write consumer is falling behind, think `WriteThrottleEvents`, because it counts write throttles separately from read throttles.
- If the question says table writes throttle due to a GSI, think index write capacity, because back-pressure can affect base table writes.
- If the question says a known launch will multiply traffic at once, think pre-warming, because warm throughput sets what the table supports instantly without changing its capacity mode.
- If the question says restore a backup without its secondary indexes, think the restore options, because a restore can exclude some or all of them.
- If the question says join live DynamoDB data with other datasets in SQL-like queries, think Hive on Amazon EMR, because PartiQL works on DynamoDB items only.

### Remember

- A table can change from provisioned to on-demand capacity at most four times per rolling 24-hour period; the reverse change is allowed at any time.
- MRSC needs exactly three Regions: three replicas, or two replicas plus a witness that serves no application reads or writes.
- MRSC does not support TTL, local secondary indexes or transactions.
- Default table quota: 40,000 read and 40,000 write units per second, adjustable.
- A new on-demand table starts at 12,000 read and 4,000 write units per second of warm throughput. A raised value cannot be lowered.
- MREC replication reads DynamoDB Streams, which stay enabled on every replica.
- Restoring an on-demand backup: same or another Region, a different encryption mode if needed, and no new indexes.
- Every secondary index uses the table class of its table.
- DynamoDB Streams: plan at most two simultaneous readers per shard; the Kinesis Adapter changes the client interface, not those limits.

> **Trap:** A DynamoDB Streams Kinesis Adapter still reads DynamoDB Streams and does not remove its reader limits.
