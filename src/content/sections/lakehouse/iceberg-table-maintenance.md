---
title: Iceberg table maintenance
level: associate
order: 30
facts:
  - id: overhead
    text: Many small Iceberg files increase processing overhead, and applying row-level delete files adds query work.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-data-optimization.html
  - id: strategies
    text: Glue offers binpack compaction for combining small files, sort for ordered filter columns, and Z-order for queries filtering several dimensions; Iceberg's default strategy is binpack.
    source: https://docs.aws.amazon.com/glue/latest/dg/table-optimizers.html
  - id: optimize
    text: Athena OPTIMIZE table REWRITE DATA USING BIN_PACK rewrites files and incorporates delete files; WHERE can restrict the data selected for compaction.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-data-optimization.html
  - id: vacuum
    text: Athena VACUUM expires snapshots and removes orphan files subject to table retention settings.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-data-optimization.html
  - id: retention
    text: Glue snapshot retention removes expired versions and files unique to them; historical queries can use only the snapshots that remain.
    source: https://docs.aws.amazon.com/glue/latest/dg/snapshot-retention-management.html
  - id: orphan
    text: An Iceberg orphan file has no reference in the table metadata; failed ETL jobs can leave these files behind.
    source: https://docs.aws.amazon.com/glue/latest/dg/table-optimizers.html
  - id: managed
    text: Glue Data Catalog can automate compaction, snapshot retention and orphan cleanup, with catalog-level configuration and individual table controls.
    source: https://docs.aws.amazon.com/glue/latest/dg/table-optimizers.html
  - id: parquet
    text: Glue Data Catalog managed compaction supports Parquet tables and runs without interrupting concurrent queries.
    source: https://docs.aws.amazon.com/glue/latest/dg/compaction-management.html
  - id: s3-managed
    text: S3 Tables enables compaction, snapshot management and unreferenced file removal by default, with configurable maintenance settings.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-maintenance-overview.html
  - id: lifecycle
    text: "S3 Lifecycle expiration rules on an Iceberg table location can delete manifest and data files that active snapshots still reference; exclude the table path from such rules."
    source: https://docs.aws.amazon.com/glue/latest/dg/optimizer-notes.html
  - id: cold
    text: "Compaction that excludes actively written partitions with a predicate avoids data conflicts between writers and the compaction job."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/self-managed-maintenance.html
cards:
  - id: lakehouse-017
    q: An Athena Iceberg table has many small files and accumulated delete files. Which maintenance command addresses the read overhead?
    a: OPTIMIZE table REWRITE DATA USING BIN_PACK. It rewrites data files and incorporates deletes.
    facts: [overhead, optimize]
  - id: lakehouse-018
    q: What is the difference between Athena OPTIMIZE and VACUUM for Iceberg tables?
    a: OPTIMIZE rewrites files for reads. VACUUM expires snapshots and removes orphan files according to retention.
    facts: [optimize, vacuum]
  - id: lakehouse-019
    q: An Iceberg audit requires older table states. What must be considered before reducing Glue snapshot retention?
    a: The required history window. Expired snapshots are no longer available to historical queries.
    facts: [retention]
  - id: lakehouse-020
    q: What makes an Iceberg file an orphan in AWS Glue?
    a: No table metadata references it. Failed ETL jobs can leave such files behind.
    facts: [orphan]
  - id: lakehouse-021
    q: Which Glue Iceberg compaction strategy fits filters across several dimensions?
    a: Z-order. Sort targets ordered columns, while binpack primarily combines small files.
    facts: [strategies]
  - id: lakehouse-022
    q: Which Iceberg maintenance tasks can AWS Glue Data Catalog automate?
    a: Compaction, snapshot retention and orphan file removal.
    facts: [managed]
  - id: lakehouse-023
    q: Can AWS Glue Data Catalog managed compaction be assumed to support every Iceberg data file format?
    a: No. The documented managed compaction support is for Parquet tables.
    trap: true
    facts: [parquet]
  - id: lakehouse-024
    q: Must an operator enable each basic S3 Tables maintenance operation manually?
    a: No. Compaction, snapshot management and unreferenced file removal are enabled by default.
    facts: [s3-managed]
  - id: lakehouse-042
    q: "Old rows of an Iceberg table must be removed to save storage. Is an S3 Lifecycle expiration rule on the table path suitable?"
    a: "No. It can delete files that active snapshots still reference.\nDelete the rows in SQL, then expire the old snapshots."
    facts: [lifecycle, vacuum]
    trap: true
  - id: lakehouse-043
    q: "Compaction of an Iceberg table keeps conflicting with a streaming writer. What change helps?"
    a: "Limit compaction with a predicate to partitions that are no longer being written."
    facts: [cold]
---
Iceberg maintenance controls file overhead and historical storage. Rewriting small files improves reads; removing expired snapshots determines how much history remains.

### How it works

1. Diagnose whether query overhead comes from small files or row-level delete processing.
2. Compact files with Athena OPTIMIZE or a managed optimizer.
3. Set retention to preserve the history needed for audits and recovery.
4. Expire old snapshots and remove files the metadata no longer references.

| Task | Athena operation | Managed alternative |
|---|---|---|
| Rewrite files and apply deletes | OPTIMIZE | Glue compaction or S3 Tables maintenance |
| Expire historical versions | VACUUM | Glue snapshot retention or S3 Tables snapshot management |
| Remove unreferenced files | VACUUM | Glue orphan cleanup or S3 Tables bucket maintenance |

### Exam cues

- If the question says Athena scans many small Iceberg files, think OPTIMIZE, because it consolidates files and incorporates deletes.
- If the question says reclaim unused history, think snapshot expiration, because files unique to expired snapshots can be removed.
- If the question says a failed ETL job left unreferenced files, think orphan cleanup, because the files have no table metadata references.
- If the question says expire old data with a bucket Lifecycle rule, reject it, because the Iceberg metadata would still point to the deleted files.

### Remember

- Compaction and snapshot expiration solve different problems.
- Glue managed compaction supports Parquet.
- S3 Tables enables its basic maintenance operations by default.

> **Trap:** Shortening snapshot retention also shortens the available history. Compaction alone does not set the time travel window.
