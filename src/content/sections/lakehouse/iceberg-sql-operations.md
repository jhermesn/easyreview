---
title: Writing and querying Iceberg tables
level: associate
order: 20
facts:
  - id: dml
    text: Athena supports INSERT, UPDATE, DELETE and MERGE INTO for Iceberg tables.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-updating-iceberg-table-data.html
  - id: glue-enable
    text: To use the bundled Iceberg framework in a Glue job, set --datalake-formats to iceberg and configure the Spark extensions and catalog.
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format-iceberg.html
  - id: redshift-writes
    text: As of December 2026, Redshift documents multi-statement DML transactions against a single Iceberg table and read-only time travel with AS OF TIMESTAMP.
    source: https://docs.aws.amazon.com/redshift/latest/dg/querying-iceberg.html
  - id: redshift-import
    text: Redshift can import Iceberg query results into local tables with INSERT INTO or CREATE TABLE AS, but not COPY.
    source: https://docs.aws.amazon.com/redshift/latest/dg/querying-iceberg.html
  - id: retained-data
    text: Snapshot expiration removes data files only when retained snapshots no longer reference them, so deleting current rows does not itself clear historical snapshots.
    source: https://docs.aws.amazon.com/glue/latest/dg/snapshot-retention-management.html
  - id: timetravel
    text: "Athena reads history with FOR TIMESTAMP AS OF (UTC when no zone is given) or FOR VERSION AS OF with a bigint snapshot ID."
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-time-travel-and-version-travel-queries.html
  - id: create
    text: "Athena creates an Iceberg table with TBLPROPERTIES 'table_type'='ICEBERG' and a LOCATION; CREATE EXTERNAL TABLE fails for Iceberg."
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-creating-tables.html
  - id: merge
    text: "Athena MERGE INTO works only on Iceberg tables, combines update, delete and insert, and raises an error when one target row matches more than one source row."
    source: https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html
  - id: firehose
    text: "Data Firehose delivers streams into Iceberg tables and can apply insert, update and delete operations to records."
    source: https://docs.aws.amazon.com/firehose/latest/dev/apache-iceberg-destination.html
  - id: conflicts
    text: "Iceberg uses optimistic concurrency: appends have no data conflicts, but overlapping updates, deletes, merges or compaction can fail and need application retries."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/handling-write-concurrency.html
  - id: in-place
    text: "In-place migration builds Iceberg metadata over existing Parquet, ORC or Avro files with procedures such as migrate and add_files; migrate does not work with the Glue Data Catalog."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/in-place-migration-to-self-managed-iceberg-on-s3.html
  - id: rewrite
    text: "Full migration rewrites data into an independent Iceberg table, typically with CREATE TABLE AS SELECT, from any source format and with a new layout."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/table-migration.html
cards:
  - id: lakehouse-010
    q: An Athena investigation needs an Iceberg table's state at a known time. Which clause fits?
    a: FOR TIMESTAMP AS OF followed by the timestamp.
    facts: [timetravel]
  - id: lakehouse-013
    q: What enables the bundled Apache Iceberg framework in an AWS Glue Spark job?
    a: Set --datalake-formats to iceberg and configure the Spark Iceberg extensions and catalog.
    facts: [glue-enable]
  - id: lakehouse-014
    q: Is Amazon Redshift limited to SELECT statements on Iceberg tables?
    a: No. Redshift documents multi-statement DML transactions against one Iceberg table. Its historical time travel queries are read-only.
    trap: true
    facts: [redshift-writes]
  - id: lakehouse-015
    q: A Redshift job must load an Iceberg table into local storage. Should it use COPY?
    a: Use INSERT INTO or CREATE TABLE AS. COPY cannot ingest the Iceberg table's contents.
    trap: true
    facts: [redshift-import]
  - id: lakehouse-016
    q: Does deleting a row from the current Iceberg table guarantee that historical snapshots no longer contain it?
    a: No. Files referenced by retained snapshots remain until retention permits their removal.
    trap: true
    facts: [retained-data]
  - id: lakehouse-037
    q: "An Athena CREATE EXTERNAL TABLE statement for a new Iceberg table fails. What should the statement look like?"
    a: "Use CREATE TABLE without EXTERNAL, with a LOCATION and 'table_type'='ICEBERG' in TBLPROPERTIES."
    facts: [create]
  - id: lakehouse-038
    q: "An Athena MERGE of a change feed into an Iceberg table fails because several source rows share a key. What is the fix?"
    a: "Keep one source row per target row, such as the latest change, before the MERGE.\nA target row matched twice raises an error."
    facts: [merge]
  - id: lakehouse-039
    q: "Streaming records carry inserts, updates and deletes for an Iceberg table, and no custom streaming job is wanted. Which service fits?"
    a: "Amazon Data Firehose with an Iceberg table destination.\nIt can apply all three operations."
    facts: [firehose]
  - id: lakehouse-040
    q: "Two jobs that update the same rows of an Iceberg table sometimes fail at commit. Is relying on the library retries enough?"
    a: "No. Overlapping changes are data conflicts that the application must handle and retry.\nAppends alone do not cause them."
    facts: [conflicts]
    trap: true
  - id: lakehouse-041
    q: "A very large Parquet table must become Iceberg without rewriting its files. What approach fits, and what limit applies to the migrate procedure with AWS Glue Data Catalog?"
    a: "In-place migration that builds metadata over the files, for example with add_files.\nThe migrate procedure does not work with the Glue Data Catalog."
    facts: [in-place]
---
Iceberg operations depend on the engine running the SQL. Select the engine's supported write commands and historical query syntax before building a pipeline.

### How it works

1. Enable the Iceberg integration in the chosen engine. Glue's bundled framework needs both a job parameter and Spark configuration.
2. Modify Athena Iceberg data with INSERT, UPDATE, DELETE or MERGE INTO. Deduplicate the source before a MERGE.
3. Read historical data with the engine's time travel clause.
4. Plan snapshot expiration separately from row deletion when historical data must also be removed.

| Engine and need | Syntax or operation | Boundary |
|---|---|---|
| Athena, known time | FOR TIMESTAMP AS OF | Missing time zone means UTC |
| Athena, known snapshot | FOR VERSION AS OF | Supply the snapshot ID as bigint |
| Redshift, known time | AS OF TIMESTAMP | Historical query is read-only |
| Redshift, local copy | INSERT INTO or CREATE TABLE AS | COPY cannot load the Iceberg table |

### Exam cues

- If the question says Athena has a snapshot ID, think FOR VERSION AS OF, because it selects a specific version.
- If the question says load Iceberg data into Redshift storage, think INSERT INTO or CREATE TABLE AS, because COPY does not support this import.
- If the question says remove data from historical Iceberg states too, think snapshot retention, because current-row deletion leaves older referenced files in place.
- If the question says convert a large Parquet table without copying data, think in-place migration, and think full rewrite when the source is CSV or the layout must change.
- If the question says concurrent updates fail at commit, think application retries for data conflicts.

### Remember

- Athena and Redshift use different time travel clauses.
- As of December 2026, Redshift documents Iceberg DML transactions on one table.
- Glue's --datalake-formats parameter does not replace Spark catalog configuration.

> **Trap:** A successful DELETE changes the current table state. Retained snapshots can still reference files containing the deleted data.
