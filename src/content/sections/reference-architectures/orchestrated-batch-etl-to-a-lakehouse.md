---
title: Orchestrated batch ETL into Iceberg tables
level: associate
order: 290
facts:
  - id: s3-events
    text: "With EventBridge enabled on a bucket, S3 sends it events that rules can route to targets."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html
  - id: sfn-glue
    text: "Step Functions has an optimized integration that starts an AWS Glue job run from a task state."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-glue.html
  - id: bookmarks
    text: "Glue job bookmarks keep state about processed data, so a later run does not reprocess old data; they cover JDBC sources and some S3 source formats."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html
  - id: bookmark-reset
    text: "To reprocess all the data with the same Glue job, you reset its job bookmark."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html
  - id: quality
    text: "AWS Glue Data Quality evaluates rules written in DQDL, and in Glue ETL jobs it can identify the records that failed so you can quarantine them."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html
  - id: optimizers
    text: "Glue table optimizers for Iceberg run compaction of small files, snapshot retention and orphan file deletion."
    source: https://docs.aws.amazon.com/glue/latest/dg/table-optimizers.html
  - id: athena-iceberg
    text: "Athena can run read, time travel, write and DDL queries on Apache Iceberg tables."
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg.html
  - id: redshift-iceberg
    text: "Amazon Redshift can query tables in Apache Iceberg format."
    source: https://docs.aws.amazon.com/redshift/latest/dg/querying-iceberg.html
  - id: retry
    text: "Step Functions states can retry errors and catch them to run error handling instead of failing the execution."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
  - id: redrive
    text: "Redrive restarts an unsuccessful Standard workflow execution from the failed step, within 14 days, without rerunning successful steps."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html
  - id: glue-events
    text: "AWS Glue emits EventBridge events for job state changes, including failed and timed out runs."
    source: https://docs.aws.amazon.com/glue/latest/dg/automating-awsglue-with-cloudwatch-events.html
  - id: lake-formation
    text: "Lake Formation gives fine-grained access to data lake data in S3 and its Data Catalog metadata through grants and revokes."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html
  - id: s3-kms
    text: "With SSE-KMS, uploading an object needs kms:GenerateDataKey on the key and downloading it needs kms:Decrypt."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
  - id: workflows
    text: "Glue workflows chain multiple Glue jobs and crawlers and run on demand, on a schedule or from an EventBridge event."
    source: https://docs.aws.amazon.com/glue/latest/dg/orchestrate-using-workflows.html
  - id: mwaa
    text: "Amazon MWAA is managed Apache Airflow, for workflows written in Python."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html
  - id: emr-serverless
    text: "EMR Serverless runs open-source frameworks such as Spark and Hive without clusters to configure or operate."
    source: https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/emr-serverless.html
  - id: lambda-limit
    text: "A standard Lambda function runs for at most 1,800 seconds (30 minutes)."
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  - id: mviews
    text: "A Redshift materialized view stores the results of a query, to speed up complex queries on large tables."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-overview.html
diagrams:
  - id: orchestrated-batch-etl-to-a-lakehouse
    title: New files start a workflow that validates data, writes Iceberg tables and quarantines bad rows
    facts: [s3-events, sfn-glue, bookmarks, bookmark-reset, quality, optimizers, athena-iceberg, redshift-iceberg, retry, redrive, glue-events, lake-formation, s3-kms]
    width: 960
    height: 860
    groups:
      - { label: Orchestration, x: 20, y: 180, w: 920, h: 170, tone: integration }
      - { label: Data lake zones, x: 20, y: 380, w: 920, h: 150, tone: storage }
      - { label: Catalog and query, x: 280, y: 560, w: 660, h: 290, tone: database }
    nodes:
      - { id: sns, label: SNS topic, sub: failure alerts, x: 260, y: 60, w: 160, h: 86, tone: integration, icon: res-simple-notification-service-topic }
      - { id: operator, label: Operator, sub: fixes and redrives, x: 500, y: 60, w: 160, h: 86, tone: user, icon: res-users }
      - { id: events, label: EventBridge, sub: rule on new object, x: 40, y: 220, w: 160, h: 86, tone: integration, icon: eventbridge }
      - { id: sfn, label: Step Functions, sub: orchestrates, x: 260, y: 220, w: 160, h: 86, tone: integration, icon: step-functions, info: "An Airflow DAG on Amazon MWAA can fill this place when the team uses Airflow." }
      - { id: glue, label: Glue job, sub: bookmarks on, x: 540, y: 220, w: 160, h: 86, tone: compute, icon: glue }
      - { id: dq, label: Data Quality, sub: DQDL rules, x: 760, y: 220, w: 160, h: 86, tone: mgmt, icon: glue }
      - { id: raw, label: Raw bucket, sub: files as received, x: 40, y: 420, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: kms, label: KMS keys, sub: every zone, x: 280, y: 420, w: 160, h: 86, tone: security, icon: key-management-service }
      - { id: curated, label: Curated bucket, sub: Iceberg tables, x: 540, y: 420, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: quarantine, label: Quarantine, sub: failed rows, x: 760, y: 420, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: optimizer, label: Table optimizers, sub: compaction, x: 300, y: 600, w: 160, h: 86, tone: mgmt, icon: glue }
      - { id: catalog, label: Data Catalog, sub: table metadata, x: 540, y: 600, w: 160, h: 86, tone: database, icon: glue }
      - { id: athena, label: Athena, sub: SQL on the lake, x: 760, y: 600, w: 160, h: 86, tone: database, icon: athena }
      - { id: redshift, label: Redshift, sub: queries Iceberg, x: 540, y: 740, w: 160, h: 86, tone: database, icon: redshift }
      - { id: lake, label: Lake Formation, sub: permissions, x: 760, y: 740, w: 160, h: 86, tone: security, icon: lake-formation }
    edges:
      - { from: raw, to: events, step: 1 }
      - { from: events, to: sfn, step: 2 }
      - { from: sfn, to: glue, step: 3 }
      - { from: raw, to: glue, step: 4 }
      - { from: glue, to: dq, step: 5 }
      - { from: glue, to: curated, step: 6 }
      - { from: dq, to: quarantine, step: 7, dashed: true }
      - { from: kms, to: raw, step: 8 }
      - { from: kms, to: curated, step: 8 }
      - { from: curated, to: catalog, step: 9 }
      - { from: optimizer, to: catalog, step: 10 }
      - { from: catalog, to: athena, step: 11 }
      - { from: catalog, to: redshift, step: 11 }
      - { from: lake, to: catalog, step: 12 }
      - { from: sfn, to: sns, step: 13, dashed: true }
      - { from: operator, to: sfn, step: 14, dashed: true }
    steps:
      - "A file lands in the raw bucket, and S3 sends an event to EventBridge."
      - "A rule starts the state machine."
      - "Step Functions starts the Glue job, retries transient errors and catches the rest."
      - "The job reads only data that its bookmark has not marked as processed."
      - "Data Quality rules evaluate the rows and identify the ones that fail."
      - "Rows that pass are written to Iceberg tables in the curated zone."
      - "Failed rows go to the quarantine bucket with the raw file kept for reprocessing."
      - "Objects are encrypted with KMS keys, so readers and writers need key permissions."
      - "The tables are registered in the Data Catalog."
      - "Table optimizers compact small files and remove old snapshots and orphan files."
      - "Athena and Redshift query the same tables."
      - "Lake Formation grants decide who sees which tables and columns."
      - "A caught failure, or a failed Glue job event, sends an alert to SNS."
      - "After the fix, an operator redrives the execution from the failed step."
cards:
  - id: reference-architectures-469
    q: "A Glue job runs on each arrival in an S3 prefix and must not load old files again. What do you enable?"
    a: "**Job bookmarks**, which keep state about the data already processed."
    facts: [bookmarks]
  - id: reference-architectures-470
    q: "Bad rows in an AWS Glue ETL job must not reach the curated table, but good rows should still load. What do you use?"
    a: "**Glue Data Quality** rules that identify the failing records, with those rows written to a quarantine location."
    facts: [quality]
  - id: reference-architectures-471
    q: "Frequent small writes leave an Iceberg table in the Glue Data Catalog with many tiny files and old snapshots. What is the managed fix?"
    a: "**Table optimizers**: compaction, snapshot retention and orphan file deletion."
    facts: [optimizers]
  - id: reference-architectures-472
    q: "A Standard Step Functions pipeline fails at the last step after hours of work. How do you rerun only what failed?"
    a: "**Redrive** the execution within 14 days.\nSuccessful steps are not run again. A new execution would repeat everything."
    trap: true
    facts: [redrive]
  - id: reference-architectures-473
    q: "A nightly pipeline is only a few dependent AWS Glue jobs and crawlers, with no other services. What is the simplest orchestrator?"
    a: "**Glue workflows**.\nStep Functions or MWAA earn their place when other services or Airflow DAGs are involved."
    facts: [workflows]
  - id: reference-architectures-475
    q: "Existing Spark and Hive jobs must move to AWS without managing clusters. Which option fits?"
    a: "**EMR Serverless**."
    facts: [emr-serverless]
  - id: reference-architectures-476
    q: "An event must start a data pipeline when files land in S3. What connects the bucket to Step Functions?"
    a: "**EventBridge**: enable it on the bucket and add a rule that targets the state machine."
    facts: [s3-events]
  - id: reference-architectures-477
    q: "A transformation bug is fixed, and the same AWS Glue job with bookmarks must rebuild its tables from all the raw files. What do you do first?"
    a: "**Reset the job bookmark**.\nA plain rerun skips the data already marked as processed."
    trap: true
    facts: [bookmark-reset, bookmarks]
---
Files arrive in batches and must become trusted tables. This design keeps the raw copy, validates before publishing and can rerun from where it failed.

### How it works

1. A new object raises an event that starts the workflow.
2. A Glue job transforms new data and applies quality rules.
3. Good rows go to Iceberg tables; bad rows go to quarantine.
4. Optimizers maintain the tables, and Athena and Redshift query them under Lake Formation grants.
5. Failures retry, alert and can be redriven; the raw zone allows a full reprocess.

| Processing | Fits when |
|---|---|
| Glue | Managed Spark ETL with catalog, bookmarks and quality rules |
| EMR Serverless | Open-source Spark or Hive jobs without clusters |
| Lambda | Small, short per-file work, under 30 minutes |
| Redshift SQL | Data is already in the warehouse, with materialized views for repeated queries |

| Orchestration | Fits when |
|---|---|
| Glue workflows | Only Glue jobs and crawlers |
| Step Functions | Several AWS services, retries and branching |
| MWAA | Airflow DAGs in Python |

### Exam cues

- If the question says process only new files, think job bookmarks.
- If the question says stop bad records, think Data Quality with quarantine.
- If the question says many small files in Iceberg, think compaction.
- If the question says resume a failed workflow, think redrive.

### Remember

- Redrive: Standard workflows, within 14 days.
- Lambda: at most 30 minutes.
- Keep raw data so you can reprocess.

> **Trap:** A job bookmark stops reprocessing. To rebuild from raw on purpose, reset the bookmark instead of only rerunning the job.
