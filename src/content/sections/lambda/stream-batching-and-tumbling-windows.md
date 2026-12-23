---
title: Stream batches, windows and filters in Lambda
level: associate
order: 950
facts:
  - id: batch-triggers
    text: "A Lambda event source mapping invokes the function when the batching window expires, the batch size is met or the payload reaches 6 MB; for Kinesis the window defaults to 0 and can be set up to 300 seconds."
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html#invocation-eventsourcemapping-batching
  - id: batch-defaults
    text: "For a Kinesis mapping, BatchSize defaults to 100 with a maximum of 10,000, and TumblingWindowInSeconds can be at most 900."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-parameters.html
  - id: start-position
    text: "A Kinesis mapping requires a StartingPosition: TRIM_HORIZON, LATEST or AT_TIMESTAMP, the last one with a StartingPositionTimestamp."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-parameters.html
  - id: position-meaning
    text: "In Kinesis, TRIM_HORIZON starts at the oldest untrimmed record of a shard, LATEST just after the most recent one, and AT_TIMESTAMP at a chosen time."
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_GetShardIterator.html
  - id: partial-response
    text: "With ReportBatchItemFailures enabled on the mapping, a stream function returns the sequence number of the first failed record, and Lambda retries from that checkpoint."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-batchfailurereporting.html
  - id: window-state
    text: "A tumbling window passes state from one invocation to the next and sets isFinalInvokeForWindow on the last one. State is limited to 1 MB per shard, and a larger state ends the window early."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-windows.html#streams-tumbling-processing
  - id: window-shard
    text: "Window boundaries come from the time records were inserted into the stream, and aggregation does not support resharding: child shards start a new window with fresh state."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-windows.html
  - id: flink-time-keys
    text: "Amazon Managed Service for Apache Flink applications can process by event time, the time each event occurred on its producing device."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-time.html
  - id: filter-before-invoke
    text: "Event filtering discards non-matching records before the function is invoked, which reduces requests and can lower cost; a Kinesis mapping can filter only on the data key."
    source: https://aws.amazon.com/blogs/compute/filtering-event-sources-for-aws-lambda-functions/
  - id: stream-lag-scale
    text: "IteratorAge measures the time between a stream receiving a record and the event source mapping sending it to the function."
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html
  - id: more-shards
    text: "Adding shards to a Kinesis stream raises processing speed, because more batches are processed at once."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html
  - id: shared-files
    text: "A Lambda function can mount Amazon EFS or Amazon S3 Files, which exposes S3 objects as files, but not both."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html
  - id: ddb-retries
    text: "For a DynamoDB Streams mapping, Lambda retries a failed batch until its records expire or reach the maximum age or retry count set on the mapping; with default settings one bad record can block its shard for up to one day."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html
  - id: index-consumer
    text: "A Lambda function triggered by DynamoDB Streams can run custom code that indexes each table change in an OpenSearch Service domain."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations-dynamodb.html
  - id: index-consumer-kinesis
    text: "Lambda can also read a Kinesis data stream and index its records in OpenSearch Service with custom code."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations-kinesis.html
  - id: firehose-index
    text: "Data Firehose buffers incoming records, then indexes them in OpenSearch Service with bulk requests."
    source: https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html
cards:
  - id: lambda-162
    q: "A Lambda function reads a Kinesis stream with a large BatchSize and a 60 second batching window. Can it be invoked before either the record count or the window is reached?"
    a: "**Yes.** The batch also closes when the payload reaches 6 MB. The first of the three limits triggers the invocation."
    trap: true
    facts: [batch-triggers]
  - id: lambda-163
    q: "A new Lambda mapping on a Kinesis stream must also process the records already retained in the stream. Which StartingPosition fits?"
    a: "`TRIM_HORIZON`. It starts at the oldest untrimmed record.\n`LATEST` starts after the newest one, so it skips the backlog."
    facts: [start-position, position-meaning]
  - id: lambda-164
    q: "A Lambda Kinesis consumer fails on the 80th record of a 100 record batch and should not rerun the first 79. What is needed?"
    a: "Enable `ReportBatchItemFailures` on the mapping and return that record's sequence number. Lambda retries from that checkpoint."
    facts: [partial-response]
  - id: lambda-165
    q: "A Lambda function must total the values arriving on each Kinesis shard every 5 minutes without an external database. What fits?"
    a: "A tumbling window of 300 seconds. State passes between invocations, and `isFinalInvokeForWindow` marks the one that publishes the total."
    facts: [window-state, batch-defaults]
  - id: lambda-166
    q: "A Lambda tumbling window on a Kinesis stream keeps one entry per customer, and the state of a shard can reach 5 MB. What happens?"
    a: "The window ends early, because state is limited to 1 MB per shard. Keep less state, or use a stream processing engine or an external store."
    facts: [window-state]
  - id: lambda-167
    q: "A stream aggregation must group data by the time each event happened on the device, not when it reached Kinesis. Is a Lambda tumbling window the right choice?"
    a: "**No.** Lambda sets window boundaries from stream insertion time. Use Managed Service for Apache Flink, which can process by event time."
    trap: true
    facts: [window-shard, flink-time-keys]
  - id: lambda-168
    q: "A Kinesis stream is resharded while a Lambda tumbling window is open. Does the aggregate carry over to the child shards?"
    a: "**No.** Tumbling windows do not support resharding. Child shards start their own window with fresh state."
    trap: true
    facts: [window-shard]
  - id: lambda-169
    q: "A Lambda function reading Kinesis returns at once for most records because only a few have a matching field in the JSON data. How can cost drop?"
    a: "Add an event filter on `data` to the mapping. Non-matching records are discarded before the function is invoked, so there are fewer requests."
    facts: [filter-before-invoke]
  - id: lambda-170
    q: "Which CloudWatch metric shows how old stream records are when a Lambda mapping delivers them, and which stream change adds parallel batches?"
    a: "`IteratorAge` shows the delay. Adding shards raises the number of batches processed at once."
    facts: [stream-lag-scale, more-shards]
  - id: lambda-171
    q: "A Lambda function must read large S3 objects through ordinary file paths without downloading each one to /tmp. Which mount fits?"
    a: "**Amazon S3 Files**, which exposes bucket objects as files. A function cannot mount it together with EFS."
    facts: [shared-files]
  - id: lambda-199
    q: "Every change in a DynamoDB table must reach an Amazon OpenSearch Service index after custom processing. Which consumer fits, and which setting stops one bad record from blocking its shard?"
    a: "A Lambda function on **DynamoDB Streams** with an event source mapping.\nSet a retry limit and a maximum record age. By default Lambda retries until the records expire, up to one day."
    facts: [index-consumer, ddb-retries]
  - id: lambda-200
    q: "Records in a Kinesis data stream must be indexed in Amazon OpenSearch Service. When does a Lambda consumer fit better than Data Firehose?"
    a: "When each record needs custom indexing code without waiting for a Firehose buffer to fill.\nFirehose needs no consumer code: it buffers records and sends bulk requests."
    facts: [index-consumer-kinesis, firehose-index]
---
A stream mapping decides how records reach your function: how many per call, from which point, and what happens to failures. It can also filter records and keep a running total per shard.

### How it works

1. Set where reading starts when you create the mapping: `TRIM_HORIZON` (oldest retained), `LATEST` (new records) or `AT_TIMESTAMP`.
2. The mapping drops records that fail the filter, then collects a batch until the window, the batch size or 6 MB is reached.
3. The function processes the batch. With `ReportBatchItemFailures`, it returns the first failed sequence number.
4. With a tumbling window, it also returns state. The next batch of the shard receives it.
5. The last call of a window has `isFinalInvokeForWindow` set, and that is where you publish the result.

| Need | Choose | Because |
|---|---|---|
| Sum or count per shard over a few minutes | Tumbling window | No database, state is passed along |
| Grouping by event time, or state above 1 MB per shard | Managed Service for Apache Flink | A stream engine, not per-shard function state |
| Skip records the code would ignore | Event filtering | Fewer invocations |
| Custom indexing of each change in OpenSearch Service | Lambda consumer | Your code runs on the stream records |
| Buffered delivery to OpenSearch Service with no consumer code | Data Firehose | It buffers and sends bulk requests |

A function that needs shared files can mount EFS or S3 Files, but not both.

### Exam cues

- If the question says earlier records in a batch must not run again, think `ReportBatchItemFailures`, because retries restart at the failed record.
- If the question says process data already in the stream, think `TRIM_HORIZON`, because `LATEST` skips it.
- If the question says per-shard totals with no database, think tumbling windows, because state moves between invocations.
- If the question says event time, think Flink, because Lambda windows use stream insertion time.
- If the question says rising `IteratorAge`, think more processing capacity such as more shards, because records are waiting.
- If the question says one bad DynamoDB Streams record blocks a shard, think a retry limit and a maximum record age, because the default keeps retrying until the records expire.
- If the question says most records are irrelevant, think event filtering, because discarded records do not invoke the function.

### Remember

- Kinesis `BatchSize`: 100 by default, 10,000 maximum. Batching window: 0 by default, 300 seconds maximum.
- Payload trigger: 6 MB.
- Tumbling window: up to 900 seconds, state up to 1 MB per shard, no resharding support.
- Kinesis filters work on the `data` key.
- A function mounts EFS or S3 Files, not both.

> **Trap:** A tumbling window aggregates one shard. It is not a total across the whole stream, and a reshard starts fresh state.
