---
title: Stream windows and state
level: associate
order: 50
facts:
  - id: state
    text: "AWS Glue distinguishes stateless operations such as select, filter and map from stateful operations such as aggregation, joins, deduplication and windows."
    source: https://docs.aws.amazon.com/glue/latest/dg/streaming-chapter.html
  - id: tumbling
    text: "Lambda Kinesis tumbling windows are distinct intervals that carry state across invocations; records are assigned by approximate stream insertion time, not an application timestamp."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-windows.html
  - id: lambda-response
    text: "Lambda tumbling-window responses must include state; the final invocation is flagged by isFinalInvokeForWindow, and state is discarded after completion."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-windows.html
  - id: checkpoints
    text: "Managed Service for Apache Flink checkpoints back up a running application automatically and restore it after failure; snapshots restore state during updates and scaling, giving exactly-once processing when enabled."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-fault.html
  - id: micro-batches
    text: "Glue Structured Streaming normally processes micro-batches and commits a checkpoint each interval; in December 2026, Glue 6.0 and later also offer opt-in real-time mode with sub-second latency."
    source: https://docs.aws.amazon.com/glue/latest/dg/streaming-chapter.html
  - id: real-time-limits
    text: "Glue real-time mode needs Scala, a Kafka source, stateless operations and fixed capacity (no Kinesis, stateful windows, PySpark or auto scaling); it recovers at least once, and partitions without task slots go unprocessed."
    source: https://docs.aws.amazon.com/glue/latest/dg/streaming-chapter.html
  - id: lambda-limits
    text: "Lambda tumbling-window state is limited to 1 MB per shard, beyond which the window ends early, and processing is at least once, so records can be processed again."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-windows.html
  - id: window-length
    text: "A Lambda event source mapping tumbling window can be set from 0 to 900 seconds (15 minutes)."
    source: https://docs.aws.amazon.com/lambda/latest/api/API_CreateEventSourceMapping.html
  - id: window-types
    text: "Tumbling windows are fixed and do not overlap, sliding windows can overlap so one event counts in several, and a session window keeps expanding until no input arrives within a gap."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-streaming-advanced-concepts.html
  - id: watermark
    text: "Event time is when an event happened; a watermark sets how late data may be and still update a window, so state is kept that long, and older events are dropped."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-streaming-advanced-concepts.html
  - id: checkpoint-location
    text: "A stopped Glue streaming job resumes from its S3 checkpoint; deleting the checkpoint folder makes it reprocess the data."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job-streaming.html
  - id: flink-fit
    text: "Apache Flink is streaming-first and strong at low-latency stateful computation, while Spark started as a batch-first framework."
    source: https://aws.amazon.com/blogs/big-data/a-side-by-side-comparison-of-apache-spark-and-apache-flink-for-common-streaming-use-cases/
  - id: shared-code
    text: "Spark Streaming takes in data as mini-batches and lets the same application code serve batch and streaming analytics."
    source: https://aws.amazon.com/what-is/apache-spark/
diagrams:
  - id: lambda-window-state
    title: Lambda carries state within a window
    width: 900
    height: 190
    nodes:
      - { id: first, label: First invocation, sub: Records and state, x: 20, y: 45, w: 240, h: 70, tone: compute }
      - { id: next, label: Next invocation, sub: Updated aggregate, x: 330, y: 45, w: 240, h: 70, tone: compute }
      - { id: final, label: Final invocation, sub: Complete the window, x: 640, y: 45, w: 240, h: 70, tone: compute }
    edges:
      - { from: first, to: next, step: 1 }
      - { from: next, to: final, step: 2 }
    steps:
      - Return state so a later invocation in the window can continue the aggregation.
      - Process the aggregate when isFinalInvokeForWindow is true; completed window state is discarded.
    facts: [tumbling, lambda-response]
cards:
  - id: data-engineering-033
    q: "An AWS Glue streaming pipeline counts earlier records and removes duplicates. Is its processing stateless?"
    a: "No. Aggregation and deduplication are stateful operations, so they do not fit Glue real-time mode."
    facts: [state, real-time-limits]
  - id: data-engineering-034
    q: "A Lambda Kinesis aggregation needs totals across several invocations in a fixed window. What feature carries the partial result?"
    a: "Tumbling-window state. Return the state property so subsequent invocations can continue the aggregation."
    facts: [tumbling, lambda-response]
  - id: data-engineering-035
    q: "A Lambda Kinesis record contains an old application timestamp. Which timestamp determines its tumbling window?"
    a: "The approximate time it was inserted into the stream, not the custom application event time."
    trap: true
    facts: [tumbling]
  - id: data-engineering-037
    q: "Does a Lambda Kinesis tumbling window guarantee that every record contributes only once during recovery?"
    a: "No. Processing is at least once, and recovery can process records again."
    trap: true
    facts: [lambda-limits]
  - id: data-engineering-038
    q: "A Managed Service for Apache Flink application fails unexpectedly. Which enabled mechanism restores its running progress?"
    a: "Checkpointing. The application recovers from its latest automatic checkpoint."
    facts: [checkpoints]
  - id: data-engineering-039
    q: "An AWS Glue streaming job uses Kinesis and stateful window aggregation. Can Glue real-time mode provide sub-second processing for this job?"
    a: "No. Real-time mode needs Kafka and stateless operations. Keep micro-batch processing for this job."
    trap: true
    facts: [micro-batches, real-time-limits]
  - id: data-engineering-073
    q: "An AWS Glue streaming job must group each user's clicks into bursts that end after a period of inactivity. Which window type fits?"
    a: "A session window. It grows while input keeps arriving within the gap; tumbling and sliding windows have fixed sizes."
    facts: [window-types]
  - id: data-engineering-074
    q: "An AWS Glue streaming aggregation drops events that arrive late. Raising the watermark delay does what, and at what cost?"
    a: "More late events update their windows, but state must be kept longer before results are settled."
    facts: [watermark]
  - id: data-engineering-075
    q: "A team must reprocess the stream in an AWS Glue streaming job, but restarting it resumes where it stopped. What holds that position?"
    a: "The S3 checkpoint. Deleting the checkpoint folder makes the job reprocess the data."
    facts: [checkpoint-location]
  - id: data-engineering-107
    q: "A team already has batch logic in Apache Spark on AWS Glue and must apply it to a stream. Why can Spark be preferred over a second framework?"
    a: "The same application code can serve batch and streaming. Choose Flink instead when low-latency stateful processing matters most."
    facts: [shared-code, flink-fit]
---
State lets a stream operation remember earlier records. A filter can handle a record alone; a running count or duplicate check depends on prior data. Windows bound the records included in an aggregation.

Tumbling windows do not overlap, sliding windows can, and session windows end after a gap with no input. A watermark sets how long a window still accepts late events.

### How it works

1. Decide whether the transformation needs state. This determines whether Glue real-time mode is an option.
2. For Lambda Kinesis tumbling windows, use distinct time intervals. Records are assigned using approximate stream insertion time.
3. Return aggregation state between Lambda invocations. Process the completed aggregate when the final-invocation flag is set.
4. Preserve recovery state. Managed Service for Apache Flink uses automatic checkpoints for running applications and snapshots for state restoration across other lifecycle operations.

| Execution choice | Fit | Boundary |
|---|---|---|
| Lambda tumbling window | Aggregation across invocations in a fixed interval | Per-shard state limit and at-least-once processing |
| Glue micro-batches | Stateful processing or Kinesis input | Accumulates records between intervals |
| Glue real-time mode | Stateless Scala processing from Kafka | Fixed capacity; no stateful windows |
| Flink for low-latency stateful streams | Streaming-first engine | Spark began as batch-first |
| Flink checkpoints and snapshots | Recover application state | Enable and configure the relevant backup mechanism |

### Exam cues

- If the question says bursts of activity separated by idle time, think session window, because its length follows the input.
- If the question says late events are missing from results, think watermark, because data older than it is dropped.
- If the question says Lambda partial totals across batches, think tumbling-window state, because invocations share the current window's aggregate.
- If the question says Glue windowed deduplication with Kinesis, think micro-batches, because real-time mode excludes that source and stateful work.
- If the question says recover a running Flink application after failure, think checkpoint, because it backs up running progress.
- If the question says reuse batch code for a stream, think Spark, because one code base serves both.

### Remember

- Lambda window state has a 1 MB limit per shard, and a window lasts at most 900 seconds.
- Deleting a Glue streaming checkpoint reprocesses the data.
- Return a state property even before the final invocation.
- Glue 6.0 and later support opt-in real-time mode, only for stateless Scala jobs that read from Kafka.
- Glue real-time recovery is at least once.

> **Trap:** A checkpoint does not make every streaming path exactly once. Lambda windows and Glue real-time recovery explicitly allow record reprocessing.
