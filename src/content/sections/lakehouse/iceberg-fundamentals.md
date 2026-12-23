---
title: Apache Iceberg fundamentals
level: associate
order: 10
facts:
  - id: format
    text: "Iceberg is an open table format that manages collections of data files as large analytical tables, with schema and partition evolution."
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg.html
  - id: atomic
    text: Iceberg supports atomic commits and concurrent writers, so a commit becomes visible as a complete change.
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-iceberg.html
  - id: snapshots
    text: Each Athena data modification transaction creates a snapshot that historical queries can read.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-updating-iceberg-table-data.html
  - id: schema
    text: "Iceberg schema updates (add, drop, rename, reorder, and widening int to bigint, float to double or decimal precision) change metadata only, not data files."
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-evolving-table-schema.html
  - id: locking
    text: Athena requires Glue optimistic locking for Iceberg writes; using another locking implementation risks broken transactions and data loss.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg.html
  - id: athena-deletes
    text: Athena uses merge-on-read positional deletes for Iceberg UPDATE, MERGE and DELETE, even when table properties request copy-on-write.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-updating-iceberg-table-data.html
  - id: transforms
    text: "Iceberg partition specifications derive values with transforms such as day or bucket, and partition fields reference source columns by schema ID."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-create.html
  - id: hidden
    text: "Hidden partitioning prunes partitions without extra filters, partition evolution changes the layout as a metadata-only operation, and version rollback reverts a table to an earlier state."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/introduction-to-apache-iceberg-on-aws.html
  - id: catalog
    text: "The Iceberg catalog holds the pointer to the current table metadata file and makes commits atomic; on AWS the Glue Data Catalog is the usual default."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/introduction-to-apache-iceberg-on-aws.html
  - id: hive
    text: "Hive-format tables support writes only for whole files, which makes updates and deletes costly and lacks ACID concurrency guarantees."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/introduction-to-apache-iceberg-on-aws.html
  - id: hudi
    text: "Apache Hudi targets record-level upserts and incremental processing; its Copy on Write tables rewrite files and suit reads, while Merge on Read tables log changes and suit heavy writes."
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-hudi.html
  - id: delta
    text: "Athena reads Delta Lake tables registered in Glue, but supports neither write statements nor Delta time travel."
    source: https://docs.aws.amazon.com/athena/latest/ug/delta-lake-tables.html
cards:
  - id: lakehouse-001
    q: What does Apache Iceberg add to a collection of analytical data files in Amazon S3?
    a: An open table format that manages the files as a table.
    facts: [format]
  - id: lakehouse-002
    q: What prevents an Apache Iceberg reader from seeing half of a committed write?
    a: Atomic commits. A commit becomes visible as a complete change.
    facts: [atomic]
  - id: lakehouse-003
    q: An Athena Iceberg table needs a column renamed without rewriting its data files. Which feature fits?
    a: Schema evolution. Renaming changes the table metadata.
    facts: [schema]
  - id: lakehouse-006
    q: Athena and another engine will modify the same Iceberg table. What locking constraint must they respect?
    a: Use compatible Glue optimistic locking. Athena warns that other lock implementations can break transactions.
    facts: [locking]
  - id: lakehouse-007
    q: An Athena Iceberg table requests copy-on-write through table properties. How will Athena perform DELETE?
    a: With merge-on-read positional deletes. Athena ignores the copy-on-write setting for this operation.
    trap: true
    facts: [athena-deletes]
  - id: lakehouse-008
    q: What allows Athena to read an Iceberg table as it existed before a data modification transaction?
    a: The table's snapshots. Each data modification transaction creates a new one.
    facts: [snapshots]
  - id: lakehouse-033
    q: An Iceberg table needs daily partitions derived from a timestamp column. What partition feature fits?
    a: A day transform on the timestamp column. The partition field references the source column by its schema ID.
    facts: [transforms]
  - id: lakehouse-034
    q: "Users filter an Iceberg table on a timestamp and do not know it is partitioned by day. Must they add a partition column to the query?"
    a: "No. Hidden partitioning prunes partitions without extra filters.\nThe layout can also evolve as a metadata change."
    facts: [hidden, transforms]
    trap: true
  - id: lakehouse-035
    q: "A data lake on Hive-format tables needs frequent row corrections while several jobs write. What does moving to Apache Iceberg address?"
    a: "Row-level changes with atomic commits and concurrent writers.\nHive-format tables write only whole files."
    facts: [hive, atomic, catalog]
  - id: lakehouse-036
    q: "A team must upsert and delete records in a table through Amazon Athena SQL. Is a Delta Lake table a suitable choice?"
    a: "No. Athena only reads Delta Lake tables.\nAn Iceberg or a Hudi based design has to be considered for writes, depending on the engine."
    facts: [delta]
    trap: true
---
Apache Iceberg manages analytical data files as tables. Atomic commits and versioned snapshots let engines query consistent table states while data changes.

### How it works

1. Choose an Iceberg-compatible engine and catalog integration.
2. Commit changes atomically. An Athena data modification transaction produces a new snapshot, a version of the table.
3. Evolve the schema through metadata changes. Partition specifications can evolve too.
4. Use compatible locking when several engines write to a shared table.

| Need | Iceberg feature | Boundary |
|---|---|---|
| Rename a column | Metadata-only schema evolution | No data file rewrite for the rename |
| Widen a type | Supported type promotion | Integer to bigint, float to double, or increased decimal precision |
| Change the partition layout | Partition evolution | Metadata-only operation |

A partition transform derives a partition value from a source column. For example, a day transform groups timestamps by day, and a bucket transform distributes values into buckets. Partition fields identify their source columns by schema ID.

### Exam cues

- If the question says rename an Iceberg column without a file rewrite, think schema evolution, because the change lives in metadata.
- If the question says several engines write to an Athena Iceberg table, think compatible Glue optimistic locking, because another lock implementation can break transactions.
- If the question says read an earlier table state, think snapshots, because data modification transactions preserve versions for historical queries.
- If the question says frequent record-level upserts and incremental pulls, think Apache Hudi, because it is built around them.
- If the question says Athena must write to the table, do not pick Delta Lake, because Athena only reads it.

### Remember

- Iceberg is designed for large analytical datasets.
- Schema evolution and partition evolution are separate capabilities.
- Athena's row modifications use merge-on-read positional deletes.

> **Trap:** Setting copy-on-write table properties does not change Athena's update strategy. Athena continues to use merge-on-read.
