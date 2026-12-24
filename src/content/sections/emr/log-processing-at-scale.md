---
title: Processing large log volumes
level: associate
order: 70
facts:
  - id: distributed-copy
    text: "S3DistCp uses MapReduce to copy in parallel between S3 and HDFS or between buckets; a failed copy returns a nonzero status and leaves partial files."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/UsingEMR_s3distcp.html
  - id: group-files
    text: "S3DistCp --groupBy combines files matching an expression with a capture group (unmatched files are not copied), and --targetSize sets an approximate output size in MiB."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/UsingEMR_s3distcp.html
  - id: compression
    text: "S3DistCp keeps the input compression unless --outputCodec changes it, and it cannot concatenate Parquet files (use PySpark)."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/UsingEMR_s3distcp.html
  - id: columnar
    text: "Parquet and ORC support column compression and block skipping in Athena, reducing storage and query I/O."
    source: https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html
  - id: filter-early
    text: "Filtering unneeded rows and columns before a Spark join reduces shuffle transfer, executor processing and data scans."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: partition-pruning
    text: "Date-partitioned S3 application logs let engines such as Athena filter by partition values without reading every underlying file."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-partitions.html
  - id: log-export
    text: "CloudWatch Logs can export a log group to S3; the destination bucket must be in the same Region as the logs."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/S3ExportTasks.html
  - id: archive-policy
    text: "S3 Lifecycle rules can transition stored logs to lower-cost classes or expire them; transitions and minimum storage durations can add costs."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html
  - id: previous-manifest
    text: "S3DistCp --previousManifest excludes files listed by an earlier --outputManifest from a later copy, unless --copyFromManifest reverses that selection."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/UsingEMR_s3distcp.html
  - id: emr-choice
    text: "AWS suggests Athena for interactive ad hoc SQL on S3 such as quick web log queries, and EMR for custom code on extremely large datasets with frameworks such as Spark."
    source: https://docs.aws.amazon.com/athena/latest/ug/when-should-i-use-ate.html
  - id: subscription-gzip
    text: "CloudWatch Logs subscription filters send events to Firehose gzip-compressed; Firehose can decompress them for its destinations."
    source: https://docs.aws.amazon.com/firehose/latest/dev/writing-with-cloudwatch-logs.html
  - id: opensearch-use
    text: "Amazon OpenSearch Service is used for search and log analytics and real-time application monitoring."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html
cards:
  - id: emr-060
    q: "An Amazon EMR pipeline must copy many S3 log objects into HDFS in parallel. Which bundled tool fits?"
    a: "S3DistCp. It distributes copying through MapReduce."
    facts: [distributed-copy]
  - id: emr-061
    q: "An Amazon EMR pipeline must combine matching small text logs into roughly sized files. Which S3DistCp options work together?"
    a: "--groupBy and --targetSize. Grouping selects files to combine; targetSize gives an approximate output size in MiB."
    facts: [group-files]
  - id: emr-062
    q: "An Amazon EMR S3DistCp job uses --groupBy. Are files that do not match the expression copied separately?"
    a: "No. Only matching files are copied, and the expression must contain a capture group."
    trap: true
    facts: [group-files]
  - id: emr-063
    q: "An Amazon EMR job needs to compact many small Parquet files. Can S3DistCp concatenate them?"
    a: "No. Use PySpark. S3DistCp does not support Parquet concatenation."
    trap: true
    facts: [compression]
  - id: emr-064
    q: "An Amazon EMR S3DistCp step fails after copying some log files. Are those partial outputs automatically removed?"
    a: "No. The step fails with a nonzero status, but partially copied files remain."
    trap: true
    facts: [distributed-copy]
  - id: emr-065
    q: "An Amazon EMR log pipeline copies compressed inputs with S3DistCp but specifies no output codec. Are the inputs decompressed?"
    a: "No. Existing compression is preserved unless --outputCodec changes it."
    facts: [compression]
  - id: emr-066
    q: "An Amazon EMR Spark log-enrichment job joins records before dropping irrelevant fields. What change reduces shuffle traffic?"
    a: "Filter unneeded rows and columns before the join. This reduces the data exchanged and processed."
    facts: [filter-early]
  - id: emr-067
    q: "A recurring Amazon EMR S3DistCp log copy should skip files listed in its last successful copy manifest. Which option fits?"
    a: "--previousManifest, using the prior --outputManifest file. Do not add --copyFromManifest, which reverses the selection."
    facts: [previous-manifest]
  - id: emr-078
    q: "Engineers need occasional ad hoc SQL on web logs already in S3, with no custom code. Is an Amazon EMR cluster the first choice?"
    a: "No. Athena suits interactive ad hoc SQL on S3; EMR fits custom code over extremely large datasets."
    facts: [emr-choice]
    trap: true
  - id: emr-079
    q: "An Amazon EMR job cannot read log records that CloudWatch Logs sent through a subscription filter to Firehose and on to S3 as received. What should be handled?"
    a: "Decompression. The events arrive gzip-compressed; enable Firehose decompression or decompress before parsing."
    facts: [subscription-gzip]
---
Large log pipelines combine distributed copying, parsing and query-friendly output. Amazon EMR supplies the processing runtime, while S3DistCp moves and groups files. Compaction means combining small files into larger ones to simplify downstream reads.

### How it works

1. Choose EMR for custom code on very large data and Athena for ad hoc SQL. Land raw logs in S3 through CloudWatch Logs export (bucket in the same Region) or a subscription to Firehose, which receives gzip data that it can decompress.
2. Use S3DistCp when parallel transfer or text-file grouping is needed. Select matching files with `--groupBy` and an approximate size with `--targetSize`.
3. Parse and enrich records with Spark. Before joins, remove unneeded rows and fields to reduce shuffle work.
4. Write date-partitioned Parquet or ORC for Athena. Use PySpark to compact Parquet, since S3DistCp cannot concatenate that format.
5. For recurring copies, record an output manifest and use it as the next copy's previous manifest to exclude files already listed. Inspect partial outputs after a failure.
6. Apply S3 Lifecycle rules to stored logs according to retention needs, accounting for transition and minimum-duration costs.

| Operation | Tool or format |
| --- | --- |
| Recent log search and monitoring | OpenSearch Service |
| Ad hoc SQL on logs in S3 | Athena |
| Parallel S3/HDFS copy | S3DistCp |
| Group matching text files | S3DistCp grouping and target size |
| Compact Parquet files | PySpark |
| Query selected dates and fields | Partitioned Parquet or ORC |

### Exam cues

- If the question says copy many log objects between S3 and HDFS, think S3DistCp, because it distributes the copy across MapReduce workers.
- If the question says compact Parquet, think PySpark, because S3DistCp does not support concatenating Parquet files.
- If the question says a join exchanges unnecessary log fields, think early projection and filtering, because they reduce shuffle input.

### Remember

- `--targetSize` is approximate and measured in MiB.
- `--groupBy` copies only matching files and requires a capture group.
- Compression stays unchanged unless an output codec is specified.

> **Trap:** A failed copy can leave partial destination files. Inspect them before deciding how to rerun the step.
