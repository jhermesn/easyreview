---
title: Replayable and idempotent pipelines
level: associate
order: 30
facts:
  - id: kinesis-window
    text: Kinesis Data Streams retains records for 24 hours by default and can be configured for up to 365 days; recovery must read records before they expire.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html
  - id: dynamodb-window
    text: DynamoDB Streams removes change records after 24 hours, so it cannot supply older changes for a backfill.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html
  - id: kafka-reprocessing
    text: MSK tiered storage supports retaining Kafka topic data longer and reprocessing old records through existing Kafka APIs.
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-tiered-storage.html
  - id: source-backup
    text: "Firehose can back up untransformed source records to S3; for Direct PUT, failed delivery to S3 is retried for up to 24 hours and then the data is discarded."
    source: https://aws.amazon.com/firehose/faqs/
  - id: bookmark-output
    text: Rewinding or resetting a Glue bookmark does not remove target files; separate output targets can avoid duplicates when reprocessing source data.
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html
  - id: insert-residue
    text: Athena INSERT INTO writes new files, and a failed INSERT INTO or CTAS can leave orphaned files that later queries read; a manifest helps locate them.
    source: https://docs.aws.amazon.com/athena/latest/ug/insert-into.html
  - id: keyed-merge
    text: Redshift MERGE uses a match condition to update or delete matching target rows and insert unmatched rows; multiple source matches for a target row can cause an error.
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_MERGE.html
  - id: run-parameters
    text: Glue jobs accept named script parameters whose default values can be overridden by triggers or individual job runs.
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job.html
  - id: duplicate-effects
    text: Kinesis producer and consumer retries can repeat records; an embedded primary key can support deduplication, and idempotent processing makes repeated processing have the same observable effect.
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html
  - id: retry-controls
    text: Step Functions Retry supports increasing delays and FULL jitter to spread retries; Catch can route a remaining task failure to recovery states.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
  - id: cdc-checkpoint
    text: A DMS change data capture recovery checkpoint identifies a recovery position and can start another ongoing replication task at that position.
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: conditional-write
    text: "DynamoDB PutItem overwrites an item with the same primary key unless a condition expression rejects the write when the item already exists."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html
cards:
  - id: data-pipelines-017
    q: A pipeline must replay two days of changes after an outage. How do Kinesis Data Streams and DynamoDB Streams differ for this recovery?
    a: Kinesis can retain two days if configured before expiration; DynamoDB Streams retains only 24 hours. Confirm the source's actual retention before promising a replay.
    facts: [kinesis-window, dynamodb-window]
  - id: data-pipelines-018
    q: An AWS Glue backfill rewinds its bookmark and writes to the original target. Does the rewind remove the previous output?
    a: No. Glue leaves target files in place. Use a separate reprocessing target or explicitly manage the old output to avoid duplicates.
    trap: true
    facts: [bookmark-output]
  - id: data-pipelines-019
    q: An Athena INSERT INTO fails before a pipeline retries it. What must recovery inspect before treating the load as absent?
    a: Inspect the data location for orphaned files using the manifest. Failed writes can leave data that later queries read.
    trap: true
    facts: [insert-residue]
  - id: data-pipelines-020
    q: "A Redshift pipeline retries the same daily changes. Which loading shape can update existing keys rather than blindly append them?"
    a: "Load the changes into a separate table, then MERGE on the record key. Ensure a target row does not match several source rows."
    facts: [keyed-merge]
  - id: data-pipelines-021
    q: How can an AWS Glue pipeline select an old logical processing date for a backfill without editing its script for every date?
    a: Define a named date parameter and override it for the backfill run. A logical date identifies the data interval the run should process.
    facts: [run-parameters]
  - id: data-pipelines-022
    q: A Kinesis pipeline receives the same source event twice with different stream sequence numbers. Which identity should support deduplication?
    a: An embedded source event key. Producer retries can create duplicate payloads with different stream sequence numbers.
    facts: [duplicate-effects]
  - id: data-pipelines-023
    q: A Step Functions pipeline retries many failed tasks at the same intervals. Which Retry control spreads the next attempts over time?
    a: FULL jitter. Combine randomized retry intervals with increasing delays, then route remaining failures through Catch.
    facts: [retry-controls]
  - id: data-pipelines-024
    q: A replacement AWS DMS change data capture task must continue from a known recovery position. What saved value can it use?
    a: A CDC recovery checkpoint. It identifies a change-stream position that another ongoing replication task can use.
    facts: [cdc-checkpoint]
  - id: data-pipelines-057
    q: "A redelivered event must not overwrite the Amazon DynamoDB item its first delivery created. How is the write made safe?"
    a: "Add a condition expression that writes only if the key does not exist. A plain PutItem overwrites."
    facts: [conditional-write]
  - id: data-pipelines-058
    q: "Can a pipeline replay last week's input from Amazon Data Firehose itself after a transformation bug?"
    a: "No. It discards undelivered data after its retry period and is not a replay store. Reload from the source record backup in S3, if it was enabled."
    trap: true
    facts: [source-backup]
---

Replay reads earlier input again. Idempotent processing produces the same observable result when that input repeats. A recoverable pipeline needs both an available input history and output writes that tolerate repeated work.

### How it works

1. Check the source recovery window. Keep source backups in S3 when using a supported Firehose backup configuration.
2. Select the intended input interval. A Glue run parameter can carry a logical processing date; a DMS checkpoint selects a change-stream recovery position.
3. Keep reprocessing output separate until it is ready to merge. For Redshift, load a staging table and match records by key. For DynamoDB, use a condition expression when a repeat must not overwrite.
4. Inspect partial output before retrying. Use Step Functions retry delays and jitter, then Catch for failures that remain.

| Recovery dependency | What to check |
| --- | --- |
| Kinesis history | Actual configured retention, not just the service maximum |
| DynamoDB Streams history | Changes expire after 24 hours |
| Kafka history on MSK | Retained topic records; tiered storage can extend retention |
| Glue bookmark rewind | Old target files remain |
| Athena failed insert | Orphaned files can still be queried |
| Redshift keyed merge | Source rows must not ambiguously match a target row |
| Firehose source backup | Only what was backed up can be reloaded |
| DynamoDB repeated write | PutItem overwrites unless a condition blocks it |

### Exam cues

- If the question says a backfill must process an old date, think a parameterized Glue run, because each run can override named arguments.
- If the question says retries created duplicate Kinesis output, think source event identity and idempotent writes, because stream sequence numbers can differ for duplicate payloads.
- If the question says a Glue rewind should undo the destination, think explicit output management, because bookmarks do not clean target files.

### Remember

- Kinesis retention defaults to 24 hours and can reach 365 days.
- DynamoDB Streams retains changes for 24 hours.
- CDC means change data capture. A recovery checkpoint records a position in that change stream.
- A bookmark tracks processing progress; it does not reverse destination writes.

> **Trap:** A retry policy cannot make an append operation idempotent. Choose the output identity and recovery behavior as well as the retry interval.
