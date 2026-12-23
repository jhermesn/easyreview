---
title: Change data capture from databases to a lakehouse
level: associate
order: 300
facts:
  - id: cdc
    text: "AWS DMS can capture ongoing changes by reading the source database's transaction logs, during a full load or after it."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: zero-etl
    text: "A zero-ETL integration loads data into Amazon Redshift and then replicates changes without a pipeline to maintain, for supported sources such as Aurora, RDS, DynamoDB and some self-managed databases."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html
  - id: kds-target
    text: "With a Kinesis target, DMS publishes each update to a record as one data record, and the partition key can be the table name, the primary key, the transaction ID or a constant."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html
  - id: no-dedup
    text: "Kinesis Data Streams does not deduplicate, so applications that consume DMS changes must handle duplicate records."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html
  - id: partition-key
    text: "Kinesis Data Streams uses the partition key of a record to choose its shard."
    source: https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html
  - id: s3-order
    text: "By default, DMS writes CDC files to an S3 target per table without regard to transaction order; a timestamp column or transaction-order settings let you reconstruct it."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: merge
    text: "Athena MERGE INTO updates, deletes and inserts rows of an Iceberg table in one statement, and fails when one target row matches more than one source row."
    source: https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html
  - id: glue-iceberg
    text: "AWS Glue 3.0 and later supports reading and writing Iceberg tables."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format-iceberg.html
  - id: firehose-iceberg
    text: "Firehose can deliver streaming records to Iceberg tables and apply inserts, updates and deletes."
    source: https://docs.aws.amazon.com/firehose/latest/dev/apache-iceberg-destination.html
  - id: firehose-errors
    text: "Firehose sends records to the S3 error bucket when their column names or data types do not match the Iceberg table."
    source: https://docs.aws.amazon.com/firehose/latest/dev/apache-iceberg-considerations.html
  - id: flink
    text: "Amazon Managed Service for Apache Flink runs Flink applications and handles provisioning, scaling and checkpoints."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html
  - id: registry
    text: "Glue Schema Registry lets you manage and enforce schemas of data streams, including Kinesis and MSK."
    source: https://docs.aws.amazon.com/glue/latest/dg/schema-registry.html
  - id: evolution
    text: "Iceberg schema changes such as adding, dropping or renaming a column are metadata only; no data files are rewritten."
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-evolving-table-schema.html
  - id: retention
    text: "A Kinesis data stream keeps records for 24 hours by default and up to 365 days, so consumers can recover before data expires."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html
  - id: latency
    text: "The DMS metrics CDCLatencySource and CDCLatencyTarget help locate lag: a target value well above the source value points to the target side."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Monitoring.html
  - id: iterator
    text: "IteratorAgeMilliseconds is the age of the last record that GetRecords calls read from a Kinesis stream."
    source: https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html
  - id: validation
    text: "DMS data validation compares each source row with its target row, for the full load and for incremental changes."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html
  - id: resume
    text: "Starting a full load and CDC task with resume-processing continues replication from the last stop position, while reload-target loads all tables again."
    source: https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html
  - id: federated
    text: "Redshift federated queries read live data in RDS and Aurora PostgreSQL and MySQL databases without an ETL pipeline."
    source: https://docs.aws.amazon.com/redshift/latest/dg/federated-overview.html
diagrams:
  - id: change-data-capture-to-a-lakehouse
    title: Database changes flow through DMS and a stream into Iceberg tables, with restart and replay
    facts: [cdc, zero-etl, kds-target, no-dedup, partition-key, s3-order, merge, glue-iceberg, firehose-iceberg, firehose-errors, registry, retention, latency, iterator, resume]
    width: 1240
    height: 750
    groups:
      - { label: On premises, x: 20, y: 180, w: 200, h: 160, tone: neutral, icon: group-corporate-data-center }
      - { label: Region, x: 260, y: 20, w: 960, h: 710, tone: neutral, icon: group-region }
    nodes:
      - { id: source, label: Source database, sub: transaction logs, x: 40, y: 220, w: 160, h: 86, tone: database, icon: res-database }
      - { id: alarm, label: CloudWatch alarm, sub: lag, x: 300, y: 60, w: 160, h: 86, tone: mgmt, icon: res-cloudwatch-alarm }
      - { id: registry, label: Schema registry, sub: stream schemas, x: 540, y: 60, w: 160, h: 86, tone: integration, icon: glue }
      - { id: athena, label: Athena, sub: queries, x: 1020, y: 60, w: 160, h: 86, tone: database, icon: athena }
      - { id: dms, label: AWS DMS, sub: full load and CDC, x: 300, y: 220, w: 160, h: 86, tone: integration, icon: database-migration-service }
      - { id: stream, label: Kinesis stream, sub: key per row, x: 540, y: 220, w: 160, h: 86, tone: integration, icon: kinesis-data-streams, info: "Amazon MSK is the Kafka alternative." }
      - { id: firehose, label: Firehose, sub: applies changes, x: 780, y: 220, w: 160, h: 86, tone: integration, icon: data-firehose, info: "A Flink application fits when changes need stateful processing first." }
      - { id: lake, label: Iceberg tables, sub: S3 lakehouse, x: 1020, y: 220, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: files, label: CDC files, sub: S3 bucket, x: 300, y: 390, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: glue, label: Glue job, sub: dedupe and merge, x: 780, y: 390, w: 160, h: 86, tone: compute, icon: glue }
      - { id: errors, label: Error prefix, sub: rejected records, x: 1020, y: 390, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: operator, label: Operator, sub: resume and replay, x: 540, y: 480, w: 160, h: 86, tone: user, icon: res-users }
      - { id: aurora, label: Aurora, sub: supported source, x: 300, y: 620, w: 160, h: 86, tone: database, icon: aurora }
      - { id: redshift, label: Redshift, sub: zero-ETL target, x: 780, y: 620, w: 160, h: 86, tone: database, icon: redshift }
    edges:
      - { from: source, to: dms, step: 1 }
      - { from: dms, to: stream, step: 2 }
      - { from: stream, to: registry, step: 3 }
      - { from: stream, to: firehose, step: 4 }
      - { from: firehose, to: lake, step: 5 }
      - { from: firehose, to: errors, step: 6, dashed: true }
      - { from: dms, to: files, step: 7 }
      - { from: files, to: glue, step: 8 }
      - { from: glue, to: lake, step: 9 }
      - { from: lake, to: athena, step: 10 }
      - { from: aurora, to: redshift, step: 11 }
      - { from: dms, to: alarm, step: 12 }
      - { from: stream, to: alarm, step: 13 }
      - { from: operator, to: dms, step: 14, dashed: true }
      - { from: operator, to: stream, step: 15, dashed: true }
    steps:
      - "DMS copies the existing rows, then reads changes from the source transaction logs."
      - "Each row change becomes one record, partitioned by primary key so changes to a row share a shard."
      - "A schema registry lets you manage and enforce the schema of the stream records."
      - "Firehose reads the stream."
      - "It applies inserts, updates and deletes to Iceberg tables."
      - "Records that do not match the table go to an error prefix for repair."
      - "For batch needs, DMS writes change files to S3 instead of a stream."
      - "A Glue job reads the files and keeps the latest change per key, using the commit timestamp."
      - "It merges the result into the Iceberg tables."
      - "Athena queries the current tables."
      - "For a supported source, zero-ETL replicates to Redshift with no pipeline of your own."
      - "Latency metrics show whether the source or the target side lags."
      - "Iterator age shows that consumers of the stream are falling behind."
      - "After a failure, the task resumes from where it stopped."
      - "A repaired consumer rereads retained records from the stream."
cards:
  - id: reference-architectures-478
    q: "Changes from an on-premises database must reach a data lake continuously without altering the application. What captures them?"
    a: "**AWS DMS** with full load plus CDC, which reads the source transaction logs."
    facts: [cdc]
  - id: reference-architectures-479
    q: "Aurora data must be analyzed in Amazon Redshift in near real time with the least pipeline work. What fits?"
    a: "A **zero-ETL integration**.\nDMS or Glue would be a pipeline you operate."
    facts: [zero-etl]
  - id: reference-architectures-480
    q: "DMS sends row changes to Kinesis Data Streams. How do you keep changes of the same row on one shard?"
    a: "Use the **primary key as partition key**.\nThe key decides the shard. A constant key orders everything but sends all records to one partition."
    facts: [kds-target, partition-key]
  - id: reference-architectures-481
    q: "A consumer of a DMS to Kinesis pipeline sometimes writes the same change twice. Will a Kinesis setting remove duplicates?"
    a: "No. Kinesis does not deduplicate, so the **consumer** has to handle it, for example by merging on the key."
    trap: true
    facts: [no-dedup]
  - id: reference-architectures-482
    q: "Firehose applies a change stream to an Iceberg table. After a column was renamed in the source, new rows stop reaching the table. Where are they, and what fixes the table?"
    a: "In the **S3 error bucket** of the Firehose stream.\n- Firehose sends records there when column names or types do not match.\n- Rename the column in the Iceberg table. It changes only metadata."
    facts: [firehose-errors, evolution]
  - id: reference-architectures-483
    q: "DMS writes CDC files to S3, and a job must apply changes to each row in commit order. What should the files carry?"
    a: "The **commit timestamp** column, or use the transaction-order settings.\nBy default, order across tables and transactions is not preserved."
    trap: true
    facts: [s3-order]
  - id: reference-architectures-484
    q: "A source table gains a column, and the Iceberg target must add it without rewriting history. Is that possible?"
    a: "Yes. Iceberg **schema evolution** changes only metadata."
    facts: [evolution]
  - id: reference-architectures-485
    q: "A stream consumer had a bug for three days, and the Kinesis stream uses default retention. Can it replay them?"
    a: "No. The default is **24 hours**.\nRetention must be raised beforehand, up to 365 days."
    trap: true
    facts: [retention]
  - id: reference-architectures-486
    q: "A DMS task shows CDCLatencyTarget far above CDCLatencySource. Where is the bottleneck?"
    a: "On the **target** side."
    facts: [latency]
  - id: reference-architectures-487
    q: "Changes flow from AWS DMS through Kinesis Data Streams to Iceberg tables, and the tables are late. Both DMS CDC latency metrics are low. Which metric do you check next?"
    a: "**IteratorAgeMilliseconds** of the stream.\nIt is the age of the last record read, so a high value points to the consumer and not to DMS."
    facts: [latency, iterator]
---
Analytics needs current data without loading the operational database with queries. Change data capture ships each row change and applies it to lake tables.

### How it works

1. DMS does a full load, then follows the transaction logs.
2. Changes go to a stream or to S3 files.
3. A consumer applies upserts to Iceberg tables, removing duplicates by key.
4. Lag metrics, validation and retention cover monitoring and recovery.

| Path | Fits when |
|---|---|
| Zero-ETL | Source is supported and the target is Redshift |
| DMS to S3 files | Batch delay is acceptable; simple and cheap to reprocess |
| DMS to a stream | Low delay or several consumers |
| Redshift federated query | Occasional joins with live RDS or Aurora data, no copy |

| Consumer | Fits when |
|---|---|
| Firehose | Apply inserts, updates and deletes with little code |
| Flink | Stateful processing, joins or windows before writing |
| Glue | Spark transformations on files or streams |

Use DMS data validation to compare source and target rows.

### Exam cues

- If the question says ongoing replication from an existing database, think DMS with CDC.
- If the question says no pipeline to manage into Redshift, think zero-ETL.
- If the question says order per record, think partition key on the primary key.
- If the question says upsert in a data lake, think Iceberg with merge.

### Remember

- Kinesis: 24 hours by default, up to 365 days; no deduplication.
- MERGE needs one source row per target row.
- Iceberg schema changes are metadata only.

> **Trap:** A change stream is not a clean table. It can hold several versions and duplicates of a row, so apply it by key and commit time.
