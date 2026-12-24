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
  - id: skipped-records
    text: "When a KCL application skips records, the most common cause is an unhandled exception in processRecords: the KCL absorbs it, does not send that batch again and goes on with the next one."
    source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html#records-skipped
  - id: two-processors
    text: "If a KCL worker loses its network connection, other workers take over its shards after the failover time, 10 seconds by default. For a short time the old and the new processor can handle the same shard."
    source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html#records-belonging-to-the-same-shard
  - id: empty-get
    text: "GetRecords can return no records while the shard has data in it, when there is none near the position of the shard iterator. Keep calling with the returned iterator."
    source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html#getrecords-returns-empty
  - id: get-throttled
    text: "When GetRecords returns ProvisionedThroughputExceededException, the API reference says to reduce the frequency or size of the requests, and points to retries with exponential backoff."
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_GetRecords.html
  - id: shared-read-limit
    text: "When several consumer applications together read more from Kinesis Data Streams than the shard limits allow, add shards to the stream."
    source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html#consumer-app-reading-slower
  - id: own-throughput
    text: "An enhanced fan-out consumer gets its own read throughput of up to 2 MB per second per shard, while other consumers share one 2 MB per second limit."
    source: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html
  - id: control-limits
    text: "Control plane calls have account limits per Region, for example 5 CreateStream and 10 DescribeStream calls per second."
    source: https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html#kds-api-limits-control
cards:
  - id: kinesis-data-streams-031
    q: "Do Amazon Kinesis Data Streams sequence numbers establish a global order across shards?"
    a: "No. Sequence numbers are specific to a shard."
    facts: [shard-sequence]
  - id: kinesis-data-streams-066
    q: "A KCL application on Kinesis Data Streams misses some records, and its log shows exceptions in `processRecords`. Why are they not retried?"
    a: "The KCL absorbs the exception and goes on with the next batch. Catch errors in `processRecords`, and retry or store the failed records there."
    trap: true
    facts: [skipped-records]
  - id: kinesis-data-streams-067
    q: "A Kinesis Data Streams consumer calls GetRecords and gets an empty list, although producers are writing. Has the consumer reached the end of the shard?"
    a: "Not necessarily. There may be no data near the iterator. Call again with the returned iterator."
    trap: true
    facts: [empty-get]
  - id: kinesis-data-streams-068
    q: "Several consumer applications read one Kinesis data stream and get ProvisionedThroughputExceededException on GetRecords, even after retries with backoff and smaller reads. What gives them more read capacity?"
    a: "More shards, or enhanced fan-out.\nShared consumers divide 2 MB per second per shard, and enhanced fan-out gives each consumer its own 2 MB per second per shard."
    facts: [get-throttled, shared-read-limit, own-throughput]
  - id: kinesis-data-streams-069
    q: "A Kinesis Data Streams producer calls DescribeStream before every write and gets throttled although the shards are idle. What is the fix?"
    a: "Stop calling it for each record. DescribeStream is a control plane call limited to 10 per second for the account. Describe once and reuse the result."
    facts: [control-limits]
  - id: kinesis-data-streams-070
    q: "Two KCL workers process the same Kinesis Data Streams shard for a few seconds after a network problem. Is that a fault in the lease table?"
    a: "No. The old worker can still be running when another one takes over after the failover time. Tune that time and keep processing idempotent."
    facts: [two-processors]
---
Amazon Kinesis Data Streams accepts records through PutRecord. Each call writes one record and returns its assigned shard ID and sequence number.

### How it works

1. PutRecord writes one record to the stream.
2. The call returns the record's assigned shard ID and sequence number.
3. A consumer calls `GetRecords` in a loop, each time with the iterator from the last response. An empty response is normal.
4. A KCL application gets batches in `processRecords`. Errors there are its own to handle.

| Symptom | Likely cause | Response |
|---|---|---|
| Records missing in a KCL application | Unhandled exception in `processRecords` | Handle errors in the code |
| Empty `GetRecords` result | No data near the iterator | Continue with the next iterator |
| Reads throttled | Too many or too large requests | Back off, then add shards or enhanced fan-out |
| `DescribeStream` throttled | Account limit on control calls | Call it once and reuse the answer |
| Same shard on two workers for a moment | Worker lost its connection | Tune failover time, process idempotently |

### Exam cues

- If the question says compare ordering across Kinesis shards, think separate shard order, because sequence numbers are shard-specific.
- If the question says guarantee strictly increasing sequence numbers for puts from the same client and partition key, think serial writes with SequenceNumberForOrdering, because each put must name the preceding PutRecord result.

- If the question says KCL and skipped records, think an unhandled exception, because the KCL does not send the failed batch again.
- If the question says `GetRecords` returns nothing although data is being written, think normal behavior, because the iterator may point to a part of the shard without data.

### Remember

- KCL failover time: 10 seconds by default.
- Control calls: 5 `CreateStream` and 10 `DescribeStream` per second for each account and Region.
- For puts from the same client and partition key, strict ordering requires serial writes and setting SequenceNumberForOrdering to the preceding PutRecord result.

> **Trap:** Sequence numbers do not establish order across shards.
