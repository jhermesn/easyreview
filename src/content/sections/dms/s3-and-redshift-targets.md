---
title: S3 and Redshift targets
level: associate
order: 60
facts:
  - id: s3-columnar
    text: "DMS S3 targets accept DataFormat=parquet for columnar output with compression and dictionary encoding options; CSV remains the default."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: s3-load-cdc-files
    text: "DMS names S3 full-load files with a LOAD prefix and a hexadecimal counter, while CDC file names use timestamps."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: s3-operation-markers
    text: "By default, DMS S3 CDC records include I, U or D to identify source insert, update or delete operations."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: s3-full-load-operation
    text: "IncludeOpForFullLoad adds an I operation field to full-load CSV files; it does not add that field to full-load Parquet output."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: s3-time-column
    text: "TimestampColumnName adds a string timestamp column: full-load rows normally use transfer time, while CDC rows use source commit time."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: s3-date-partition
    text: "DatePartitionEnabled organizes S3 folders by transaction commit date and cannot be combined with PreserveTransactions or CdcPath."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: s3-file-flush
    text: "CdcMinFileSize and CdcMaxBatchInterval control CDC file output to S3; DMS writes when either configured threshold is reached first."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: s3-inserts-only
    text: "CdcInsertsOnly writes source inserts to S3 CDC output and omits updates and deletes."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: redshift-copy
    text: "For a Redshift target, DMS stages files in S3 and runs COPY; the Redshift cluster and replication instance must share an AWS account and Region."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Redshift.html
  - id: redshift-batch-keys
    text: "AWS recommends BatchApplyEnabled=true for Redshift CDC with primary keys on source and target; without a primary key, statement-by-statement application can hurt performance."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Redshift.html
  - id: s3-kms-role
    text: "DMS S3 output supports SSE_KMS with a specified KMS key ARN; the endpoint IAM role needs bucket access and permission to use that key."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: sct-extraction
    text: "AWS SCT extraction agents can move on-premises warehouse data through S3 into Redshift, with multiple agents working in parallel."
    source: https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/agents.html
cards:
  - id: dms-041
    q: "An AWS DMS S3 target needs columnar files for analytics. Which format setting fits?"
    a: "Set DataFormat to parquet. It offers columnar storage and compression and encoding options."
    facts: [s3-columnar]
  - id: dms-042
    q: "Does enabling IncludeOpForFullLoad on an AWS DMS S3 target annotate full-load Parquet rows?"
    a: "No. That setting adds the I annotation to full-load CSV output only."
    facts: [s3-full-load-operation]
    trap: true
  - id: dms-043
    q: "In AWS DMS S3 output, does TimestampColumnName always represent the original source commit time?"
    a: "No. CDC uses source commit time; full load normally uses the time DMS transferred the row."
    facts: [s3-time-column]
    trap: true
  - id: dms-044
    q: "An AWS DMS S3 target produces many small CDC files. Which controls trade output frequency against buffering?"
    a: "CdcMinFileSize and CdcMaxBatchInterval. The first threshold reached triggers a write, so the interval can still produce small files."
    facts: [s3-file-flush]
  - id: dms-045
    q: "Can an AWS DMS S3 consumer reconstruct source updates and deletes from output with CdcInsertsOnly enabled?"
    a: "No. Updates and deletes are omitted. Keep those change events when they are needed downstream."
    facts: [s3-inserts-only]
    trap: true
  - id: dms-046
    q: "An AWS DMS Redshift target has high CDC latency from individual statements. Which configuration should be reviewed?"
    a: "Enable batch apply and ensure primary keys exist on both source and target tables. Without a primary key DMS applies changes statement by statement."
    facts: [redshift-batch-keys]
  - id: dms-047
    q: "What must an AWS DMS endpoint role be allowed to access when S3 target output uses SSE_KMS?"
    a: "The target bucket and the specified KMS key. Setting the key ARN alone does not grant those permissions."
    facts: [s3-kms-role]
  - id: dms-048
    q: "A warehouse needs a parallel bulk transfer into Redshift rather than ongoing CDC. Which AWS SCT component fits?"
    a: "SCT extraction agents, which can extract in parallel and stage data in S3 before loading Redshift."
    facts: [sct-extraction]
---
AWS Database Migration Service can retain change events in Amazon S3 or apply them to Amazon Redshift. S3 output exposes file format, operation and buffering controls. Redshift ingestion uses staged S3 files and COPY.

### How it works

1. Choose Parquet for columnar analytics or CSV when its operation annotations and transaction-preservation options are needed. Full-load names start with `LOAD`; CDC names contain timestamps.
2. Retain CDC operation markers when downstream processing needs inserts, updates and deletes. `CdcInsertsOnly` deliberately removes the latter two kinds of event.
3. Add a timestamp column when needed, remembering that full-load transfer time differs from CDC source commit time. Use date partitioning for commit-date folders, subject to its transaction-setting restrictions.
4. Tune CDC file size and interval together. Either threshold can trigger output. Configure SSE-KMS and grant the endpoint role access to the bucket and key.
5. For Redshift, let DMS stage files and run COPY. Use batch apply with source and target primary keys for CDC performance. For parallel warehouse bulk extraction, consider AWS SCT agents.

| Target or setting | Choice |
| --- | --- |
| S3 Parquet | Columnar files with compression and encoding options. |
| S3 CSV with IncludeOpForFullLoad | Initial rows carry the I operation annotation. |
| Redshift | S3 staging followed by COPY; colocate the cluster and replication instance in account and Region. |

### Exam cues

- If the question says many tiny S3 CDC files, think size and interval thresholds together, because the first threshold reached flushes output.
- If the question says retain updates and deletes, reject inserts-only output, because those operations would be missing.
- If the question says Redshift change application is slow, think batch apply and primary keys, because statement-by-statement changes can increase latency.

### Remember

- CDC operation markers: I, U and D.
- `IncludeOpForFullLoad` applies to CSV only.
- `DatePartitionEnabled` cannot combine with `PreserveTransactions` or `CdcPath`.
- A KMS key ARN must be accompanied by the endpoint role's key permissions.

> **Trap:** A timestamp column does not have the same meaning in both phases. Full-load transfer time is not the source commit timestamp supplied for CDC.
