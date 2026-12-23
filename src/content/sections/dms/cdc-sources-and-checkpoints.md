---
title: Change capture sources and restart points
level: associate
order: 40
facts:
  - id: mysql-logs
    text: "MySQL CDC uses row-based binary logs with binlog_format=ROW and binlog_row_image=FULL; RDS sources need adequate binary log retention."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html
  - id: postgres-logical
    text: "An AWS-managed PostgreSQL source needs rds.logical_replication=1 and a reboot for that static setting to take effect."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html
  - id: postgres-slot-storage
    text: "PostgreSQL replication slots retain unread WAL and can increase disk usage; DMS drops slots it created when the task is deleted, other unused slots need cleanup, and a task fails if max_slot_wal_keep_size removes WAL it still needs."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html
  - id: oracle-logging
    text: "Oracle CDC requires ARCHIVELOG mode plus minimal database supplemental logging and supplemental logging on replicated tables."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html
  - id: cdc-position
    text: "DMS can start CDC at supported native positions or recovery checkpoints; timestamp start support depends on the engine and is unavailable for PostgreSQL."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: checkpoint-retention
    text: "A DMS recovery checkpoint can seed another CDC task; DescribeReplicationTasks checkpoint information is lost when its task is deleted, while an enabled target recovery table persists."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: target-reload
    text: "The reload-target start option restarts full load or full load plus CDC from the beginning and applies TargetTablePrepMode before loading tables again."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: stream-change-records
    text: "A DMS Kinesis target emits JSON change records independently of source transactions; object mappings set the partition key, and the transaction-id type sends all records of a transaction to the same partition."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html
  - id: kinesis-no-batch
    text: "DMS BatchApply is unsupported for Kinesis targets and can cause task failure and data loss."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html
  - id: kafka-change-records
    text: "A DMS Kafka target serializes source rows as JSON, includes operation and table metadata in change messages, and supports partition keys based on schema and table or source attributes."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html
  - id: ddl-policy
    text: "DMS change-processing DDL settings control propagation of source table drops, truncation and alterations; supported statements depend on the endpoint."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.DDLHandling.html
  - id: resume-or-reload
    text: "For a full-load-and-CDC task, resume-processing replicates changes from the last stop position, while reload-target loads all tables again and then captures changes."
    source: https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html
cards:
  - id: dms-025
    q: "An AWS DMS task must capture MySQL updates reliably. Which binary log settings and retention concern matter?"
    a: "Use ROW format and FULL row images. Retain binary logs long enough for DMS to read them."
    facts: [mysql-logs]
  - id: dms-026
    q: "An AWS DMS PostgreSQL task has stopped, but source disk usage keeps growing. What should be checked?"
    a: "Check replication slots retaining unread WAL. Clean up unused slots; stopping a task does not itself delete its slot."
    facts: [postgres-slot-storage]
  - id: dms-027
    q: "Can an AWS DMS PostgreSQL CDC task start from an arbitrary timestamp?"
    a: "No. Use a supported native position or recovery checkpoint; PostgreSQL does not support custom CDC start times."
    facts: [cdc-position]
    trap: true
  - id: dms-028
    q: "An AWS DMS task will be deleted but its recovery point must survive. Where can it be preserved?"
    a: "Enable the target recovery table or save the checkpoint before deletion. The task API loses its checkpoint when the task is deleted."
    facts: [checkpoint-retention]
  - id: dms-029
    q: "Does starting an AWS DMS full-load-plus-CDC task with reload-target merely continue from its previous position?"
    a: "No. It starts the load again and applies the configured target preparation mode."
    facts: [target-reload]
    trap: true
  - id: dms-030
    q: "Can AWS DMS BatchApplyEnabled safely improve change throughput into Kinesis Data Streams?"
    a: "No. Batch apply is unsupported for Kinesis and can cause failure and data loss."
    facts: [kinesis-no-batch]
    trap: true
  - id: dms-031
    q: "Which source logging must be enabled before AWS DMS captures Oracle changes?"
    a: "ARCHIVELOG, minimal database supplemental logging and supplemental logging on replicated tables."
    facts: [oracle-logging]
  - id: dms-032
    q: "An AWS DMS source table is truncated. Which task policy decides whether to truncate its relational target table?"
    a: "HandleSourceTableTruncated in the change-processing DDL policy. Check endpoint support for the operation."
    facts: [ddl-policy]
  - id: dms-065
    q: "A stopped AWS DMS full-load-plus-CDC task should continue from where it stopped. Which start type fits?"
    a: "`resume-processing`. It replicates changes from the last stop position. `reload-target` loads all tables again."
    facts: [resume-or-reload]
  - id: dms-066
    q: "An AWS DMS task writes to Kinesis Data Streams and all records of one source transaction must share a partition. Which partition key type fits?"
    a: "`transaction-id`, set through object mapping. It sends the records of a transaction to the same partition."
    facts: [stream-change-records]
---
AWS Database Migration Service change data capture reads engine-specific logs. Reliable restart depends on retaining those logs and preserving a recovery point that matches the target data.

### How it works

1. Prepare the source logs before CDC begins. MySQL needs row-based binlogs with full row images; AWS-managed PostgreSQL needs logical replication enabled; Oracle needs archive and supplemental logging.
2. Retain logs until DMS consumes them. PostgreSQL slots preserve unread write-ahead log (WAL) files, which can increase disk usage. If configured limits remove required WAL, the task fails.
3. Choose a supported start point. A native position identifies an engine log location. A recovery checkpoint stores DMS progress and can start another CDC task. PostgreSQL cannot map an arbitrary start timestamp for DMS.
4. Preserve checkpoints before deleting tasks. Resume a stopped task with `resume-processing`. Use the target recovery table when checkpoint information must outlive the task. Treat `reload-target` as a new load, with the target preparation policy applied again.
5. Configure stream message mappings and DDL handling for the actual endpoint. Kinesis emits changes independently of source transactions; Kafka JSON carries operation and table metadata. Choose schema-table, attribute or transaction ID partition keys to group related records.

| Source | CDC preparation |
| --- | --- |
| MySQL | `binlog_format=ROW`, `binlog_row_image=FULL`, adequate binlog retention. |
| AWS-managed PostgreSQL | `rds.logical_replication=1`, reboot, monitor slot storage. |
| Oracle | `ARCHIVELOG` and supplemental logging at database and table levels. |

### Exam cues

- If the question says PostgreSQL logs consume storage after a task stops, think retained WAL in a replication slot, because stopping does not remove it.
- If the question says reuse a DMS recovery point for another target, think a saved checkpoint, because it records where to restart CDC.
- If the question says Kinesis target throughput, reject batch apply, because that endpoint does not support it.

### Remember

- PostgreSQL custom CDC start times are unsupported.
- `resume-processing` continues from the last stop position.
- `reload-target` restarts the initial load; it is not a continuation from a checkpoint.
- DDL policies cover table drop, truncation and alteration, subject to endpoint support.

> **Trap:** Deleting a DMS task can remove both its API checkpoint information and a PostgreSQL slot it created. Preserve the recovery point and plan slot cleanup before deletion.
