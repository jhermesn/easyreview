---
title: Enhanced fan-out and checkpoints
level: associate
order: 30
facts:
  - id: consumer-shared
    text: Shared-throughput consumers poll GetRecords and share 2 MB per second of read throughput per
      shard.
    source: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html#enhanced-consumers
  - id: consumer-efo
    text: An enhanced fan-out consumer receives dedicated throughput up to 2 MB per second per shard,
      independent of other consumers.
    source: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html#enhanced-consumers
  - id: consumer-push
    text: Enhanced fan-out pushes records over HTTP/2 with SubscribeToShard instead of GetRecords
      polling.
    source: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html#enhanced-consumers
  - id: consumer-register
    text: Enhanced fan-out consumers are registered for a stream using RegisterStreamConsumer and
      subscribe to shards with SubscribeToShard.
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html#kinesis-polling-and-batching
  - id: consumer-limit
    text: On-demand Standard and Provisioned streams support up to 20 registered enhanced fan-out
      consumers per stream; On-demand Advantage supports up to 50 in supported Regions.
    source: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html#enhanced-consumers
  - id: consumer-date
    text: AWS announced support for 50 enhanced fan-out consumers on On-demand Advantage streams in
      November 2025.
    source: https://aws.amazon.com/about-aws/whats-new/2025/11/amazon-kinesis-data-streams-enhanced-fan-out-consumers/
  - id: consumer-lease
    text: KCL uses a DynamoDB lease table to track which worker processes a shard and the most recent
      checkpoint sequence number.
    source: https://docs.aws.amazon.com/streams/latest/dev/kcl-dynamoDB.html#kcl-dynamoDB
  - id: consumer-restart
    text: When a KCL processor restarts after worker failure, deployment, or resharding, it resumes from
      the last checkpoint and can repeat completed processing.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html#kinesis-record-processor-duplicates-consumer
  - id: consumer-checkpoint
    text: A checkpoint records completed progress; a crash after a side effect but before checkpointing
      can cause that side effect to be attempted again.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html#kinesis-record-processor-duplicates-consumer
  - id: consumer-idempotent
    text: Consumers should handle records more than once without unintended extra side effects; this is
      idempotent processing.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html#kinesis-record-processor-duplicates
  - id: lease-table-name
    text: "Each KCL application has its own lease table, named after the application by default. Application names must be unique so that two applications do not get the same table."
    source: https://docs.aws.amazon.com/streams/latest/dev/kcl-dynamoDB.html#kcl-leasetable
  - id: rebalance-restart
    text: "Record processors also restart from the last checkpoint when workers are added or removed, because shards are spread over the workers again."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html
  - id: propagation-delay
    text: "Records reach a shared-throughput consumer after about 200 ms on average with one consumer and about 1,000 ms with five. Enhanced fan-out averages about 70 ms with one or five."
    source: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html
  - id: fan-out-cost
    text: "Enhanced fan-out adds a charge for data retrieved and one for consumer-shard hours, which shared reads do not have."
    source: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html
cards:
  - id: kinesis-data-streams-021
    q: A consumer uses enhanced fan-out and then restarts after a failed deployment. Does dedicated
      throughput guarantee exactly-once side effects?
    a: No. Enhanced fan-out isolates read throughput. Restart from the last checkpoint can still repeat
      processing, so side effects must be idempotent.
    trap: true
    facts:
      - consumer-efo
      - consumer-restart
      - consumer-idempotent
  - id: kinesis-data-streams-006
    q: Five Kinesis Data Streams applications each need the full shard read rate without competing with
      the others. Which consumer model fits?
    a: Enhanced fan-out. Each registered consumer gets up to 2 MB/s per shard through SubscribeToShard
      over HTTP/2. Standard and Provisioned modes allow 20 consumers; On-demand Advantage allows 50
      in supported Regions.
    facts:
      - consumer-efo
      - consumer-push
      - consumer-limit
  - id: kinesis-data-streams-007
    q: How does KCL save Kinesis processing progress, and what happens if a worker crashes after
      processing but before checkpointing?
    a: KCL stores the checkpoint sequence number in a DynamoDB lease table. The replacement resumes from
      the last checkpoint, so completed processing can repeat. Make side effects idempotent.
    facts:
      - consumer-lease
      - consumer-restart
      - consumer-checkpoint
      - consumer-idempotent
  - id: kinesis-data-streams-063
    q: "Two different KCL applications read the same Kinesis data stream, and each one processes only some of the shards. What is the likely cause?"
    a: "Both use the same application name, so they share one DynamoDB lease table and split the shards. Give each application a unique name."
    trap: true
    facts: [lease-table-name, consumer-lease]
  - id: kinesis-data-streams-064
    q: "One consumer reads a Kinesis data stream and a delay of about 200 ms is acceptable. Is enhanced fan-out worth it?"
    a: "No. Shared reads fit and avoid the extra charges for data retrieved and consumer-shard hours. Choose enhanced fan-out for many consumers or lower delay."
    trap: true
    facts: [propagation-delay, fan-out-cost]
  - id: kinesis-data-streams-065
    q: "A KCL fleet for Kinesis Data Streams adds workers during a peak, and some records are processed twice although nothing failed. Why?"
    a: "Shards move to the new workers, which restart from the last checkpoint. Work done after that checkpoint is repeated, so processing must be idempotent."
    facts: [rebalance-restart, consumer-idempotent]
diagrams:
  - id: kinesis-independent-consumers
    title: Independent consumers keep separate read progress
    width: 900
    height: 360
    nodes:
      - id: stream
        label: Kinesis stream
        icon: kinesis-data-streams
        x: 40
        y: 130
        w: 160
        h: 72
        tone: integration
        info: Each enhanced fan-out consumer has dedicated throughput up to 2 MB/s per shard.
      - id: a
        label: KCL app A
        icon: res-generic-application
        x: 360
        y: 30
        w: 160
        h: 72
        tone: user
        info: This application independently processes the stream and checkpoints its progress.
      - id: b
        label: KCL app B
        icon: res-generic-application
        x: 360
        y: 230
        w: 160
        h: 72
        tone: user
        info: Another application can process the same records independently.
      - id: db
        label: Lease metadata
        icon: dynamodb
        x: 680
        y: 130
        w: 160
        h: 72
        tone: database
        info: Each KCL application maintains its own DynamoDB lease table with shard ownership and
          checkpoints.
    edges:
      - from: stream
        to: a
        label: push
        step: 1
      - from: stream
        to: b
        label: push
        step: 2
      - from: a
        to: db
        label: checkpoint A
        step: 3
      - from: b
        to: db
        label: checkpoint B
        step: 4
    steps:
      - Consumer A receives its own enhanced fan-out stream of records.
      - Consumer B independently receives the same records.
      - Application A saves completed progress in its own lease metadata.
      - Application B saves its own progress independently.
---

Enhanced fan-out gives each registered consumer its own shard read throughput. Kinesis Client Library, or KCL, coordinates workers and stores read progress. These solve separate problems: read isolation controls capacity, while checkpointing records completed work.

### How it works

1. Choose shared reads when applications can share the shard's 2 MB/s through `GetRecords` polling, meaning repeated requests for new records. Choose enhanced fan-out when each application needs dedicated read throughput.
2. Register the enhanced fan-out consumer with `RegisterStreamConsumer`. `SubscribeToShard` pushes records over HTTP/2 with up to 2 MB/s per consumer per shard.
3. If using KCL, let its workers coordinate shard ownership through a lease, the stored assignment of a shard to a worker. The DynamoDB lease table also stores each shard's checkpoint, its saved completed position.
4. Complete the processing side effect before checkpointing that progress. If the worker crashes between those operations, its replacement starts from the last checkpoint and can repeat the side effect.
5. Make processing idempotent so a repeated record has no unintended extra effect.

| | Shared reads | Enhanced fan-out |
|---|---|---|
| Throughput per shard | 2 MB/s for all consumers | Up to 2 MB/s for each consumer |
| Average delay | About 200 ms with one consumer, 1,000 ms with five | About 70 ms |
| Extra cost | None | Data retrieved and consumer-shard hours |

### Exam cues

- If the question says several consumers need the lowest delay, think enhanced fan-out, because its delay stays near 70 ms as consumers are added.
- If the question says few consumers and low cost, think shared reads, because enhanced fan-out adds charges.
- If the question says readers compete for the same shard throughput, think enhanced fan-out, because each registered consumer has independent capacity.
- If the question says processing completed before a worker crashed but checkpointing did not, think repeated processing after restart, because the saved position still points behind the completed work.

### Remember

- One KCL application name, one lease table. Two applications need two names.
- Repeats come from worker failure, scaling, resharding and deployments.
- Shared reads: 2 MB/s total per shard. Enhanced fan-out: up to 2 MB/s per consumer per shard.
- Standard and Provisioned: up to 20 registered enhanced fan-out consumers per stream.
- November 2025: AWS announced up to 50 for On-demand Advantage in supported Regions.

> **Trap:** Enhanced fan-out does not make processing exactly once. Dedicated read capacity and saved checkpoints still require duplicate-safe side effects.
