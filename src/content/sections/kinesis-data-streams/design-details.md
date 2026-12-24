---
title: Producer and consumer operations
level: associate
order: 910
facts:
  - id: kinesis-agent
    text: "Kinesis Agent is a Java application for Linux servers that watches log files and sends new lines to a Kinesis data stream."
    source: https://docs.aws.amazon.com/streams/latest/dev/writing-with-agents.html#writing-with-agents
  - id: agent-firehose
    text: Kinesis Agent can send monitored file data to an Amazon Data Firehose delivery stream.
    source: https://docs.aws.amazon.com/streams/latest/dev/writing-with-agents.html
  - id: kcl-shard-assignment
    text: Within one KCL application, each shard lease has one worker owner, and a worker can hold multiple leases.
    source: https://docs.aws.amazon.com/streams/latest/dev/kcl-concepts.html
  - id: kcl-standby
    text: KCL worker instances can exceed the shard count for failure standby, though extra workers need not process shards.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-scaling.html
  - id: kcl-failover
    text: KCL assigns a shard lease to another worker when its owner stops or fails.
    source: https://docs.aws.amazon.com/streams/latest/dev/kcl-concepts.html
  - id: kcl-worker-sizing
    text: AWS recommends testing larger workers or adding workers up to the open shard count to increase KCL processing parallelism.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-scaling.html
  - id: putrecord-throttle
    text: PutRecord can return ProvisionedThroughputExceededException when a shard lacks write capacity.
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecord.html
  - id: putrecords-throttle
    text: A failed PutRecords entry can report ProvisionedThroughputExceededException when its shard is throttled.
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecords.html
  - id: producer-backoff
    text: AWS recommends exponential backoff and retries for Kinesis throughput exceptions.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-fis-provisioned-throughput.html
  - id: kpl-retry
    text: Kinesis Producer Library returns failed records to its buffer for retry without a backoff algorithm.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-producer-adv-retries-rate-limiting.html
  - id: kpl-rate-limit
    text: Kinesis Producer Library limits the throughput sent by a producer to each shard.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-producer-adv-retries-rate-limiting.html
  - id: parent-records
    text: Records in a closed parent shard remain readable until their retention period expires.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-after-resharding.html
  - id: child-records
    text: After resharding, records formerly routed to a parent shard go to its child shards.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-after-resharding.html
  - id: shard-batch-order
    text: PutRecords can partially succeed and does not guarantee record ordering; retry failed entries
      rather than assuming the whole request succeeded.
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecords.html#API_PutRecords
  - id: agent-preprocess
    text: "Kinesis Agent can preprocess records before it sends them: join multi-line records into one line and convert delimited or common log formats to JSON. It also handles file rotation, checkpointing and retries."
    source: https://docs.aws.amazon.com/streams/latest/dev/writing-with-agents.html
cards:
  - id: kinesis-data-streams-038
    q: Which destinations can receive monitored file data from Kinesis Agent?
    a: A Kinesis data stream or an Amazon Data Firehose delivery stream.
    facts: [kinesis-agent, agent-firehose]
  - id: kinesis-data-streams-032
    q: How does KCL assign Kinesis Data Streams shards to workers in one application?
    a: Each shard lease has one owner, while a worker can hold multiple leases. Extra workers can act as standby.
    facts: [kcl-shard-assignment, kcl-standby]
  - id: kinesis-data-streams-033
    q: A Kinesis Data Streams consumer worker fails. How does KCL resume ownership of its shard?
    a: KCL assigns the lease to another worker.
    facts: [kcl-failover]
  - id: kinesis-data-streams-034
    q: A Kinesis Data Streams application exhausts consumer compute. What scaling options should be tested?
    a: Try larger workers or more workers up to the open shard count, and assess standby needs.
    facts: [kcl-worker-sizing, kcl-standby]
  - id: kinesis-data-streams-035
    q: How should a Kinesis Data Streams producer handle throughput exceptions in individual PutRecords entries?
    a: Retry failed entries with exponential backoff. Successful entries need not be retried.
    facts: [putrecord-throttle, putrecords-throttle, producer-backoff]
  - id: kinesis-data-streams-036
    q: How does the Kinesis Producer Library retry failed records and limit retry pressure?
    a: It buffers failed records for retry without backoff and applies per-shard rate limits.
    facts: [kpl-retry, kpl-rate-limit]
  - id: kinesis-data-streams-037
    q: After resharding a Kinesis data stream, where can consumers read old records and where do new records go?
    a: Read retained records from closed parent shards. New records go to child shards.
    facts: [parent-records, child-records]
  - id: kinesis-data-streams-012
    q: What should a Kinesis Data Streams producer retry after a PutRecords request partially succeeds?
    a: Retry the failed entries rather than assuming the entire request succeeded.
    facts: [shard-batch-order]
  - id: kinesis-data-streams-072
    q: "Server log files contain multi-line CSV-style entries that must arrive in Kinesis Data Streams as JSON. What does this without a custom producer?"
    a: "Kinesis Agent with preprocessing. It joins multi-line records and converts delimited text to JSON before sending."
    facts: [agent-preprocess]
revised:
  - date: 2026-11-23
    note: The producer card now tests retries after partial success.
    cards: [kinesis-data-streams-012]
---
Kinesis producer and consumer behavior determines how records enter a stream and how processing recovers. Think of producer retries as handling failed writes and KCL leases as assigning shard work to workers.

### How it works

1. Kinesis Agent watches log files on Linux servers and sends new lines to a Kinesis data stream or an Amazon Data Firehose delivery stream. It can first join multi-line records and convert CSV or log formats to JSON.
2. In one KCL application, each shard lease has one worker owner, while a worker can hold multiple leases. If a worker stops or fails, KCL assigns its lease to another worker.
3. To increase KCL processing parallelism, test larger workers or add workers up to the open shard count. More workers than shards can provide standby capacity, but extra workers need not process shards.
4. A shard without write capacity can throttle `PutRecord` or individual `PutRecords` entries. AWS recommends exponential backoff and retries for throughput exceptions. Kinesis Producer Library buffers failed records for retry without backoff and limits each producer's throughput per shard.
5. After resharding, consumers can read records retained in closed parent shards until their retention expires. New records go to child shards.
6. `PutRecords` can partially succeed and does not guarantee record ordering. Retry failed entries rather than treating the entire request as failed.

### Exam cues

- If the question says a Linux server must send monitored log lines to a stream or Firehose, think Kinesis Agent, because it watches files and supports both destinations.
- If the question says how KCL assigns shard work, think one lease owner per shard, because a worker can hold multiple shard leases.
- If the question says a KCL worker fails, think lease reassignment, because KCL assigns the shard to another worker.
- If the question says a KCL application needs more processing capacity, think testing larger workers or adding workers up to the open shard count, because KCL parallelism is tied to shard work.
- If the question says `PutRecord` or a `PutRecords` entry is throttled, think retry with exponential backoff, because the shard lacks write capacity.
- If the question says Kinesis Producer Library handles a failed record, think buffered retry and per-shard rate limiting, because KPL retries without backoff and limits producer throughput.
- If the question says resharding completed but old records remain unread, think closed parent shards, because their records remain readable until retention expires.
- If the question says some entries in `PutRecords` failed, think retry only those entries, because the request can partially succeed and does not guarantee ordering.

- If the question says convert log lines to JSON at the source, think Kinesis Agent preprocessing, because it needs no producer code.

### Remember

- One KCL shard lease has one worker owner; a worker can hold several leases.
- Extra KCL workers can provide standby capacity, but they need not process shards.
- Retry throughput exceptions with exponential backoff; KPL buffered retries do not use backoff.
- `PutRecords` can partially succeed and does not guarantee ordering.

> **Trap:** Do not treat `PutRecords` as an all-or-nothing, ordered write. Check individual entries and retry the failures.
