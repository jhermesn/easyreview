---
title: "Reading less: pushdown, grouping and parallel JDBC"
level: associate
order: 40
facts:
  - id: partition-filter
    text: "push_down_predicate filters catalog partition metadata before S3 file listing and reading, but after all catalog partitions have been listed."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-partitions.html
  - id: catalog-filter
    text: "catalogPartitionPredicate uses Data Catalog partition indexes for server-side pruning; its JSQL syntax differs from the Spark SQL syntax of push_down_predicate."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-partitions.html
  - id: index-leading-key
    text: "An optimized partition-index lookup needs the first index key in the filter; an unavailable index or unsupported expression can fall back to loading all partitions."
    source: https://docs.aws.amazon.com/glue/latest/dg/partition-indexes.html
  - id: columnar-filter
    text: "Parquet and ORC keep per-block statistics that let Spark skip blocks no filter value can match, and column projection reads only the requested columns."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/reduce-data-scan.html
  - id: grouping
    text: "groupFiles set to inPartition reads small files together within an S3 partition; groupSize sets target bytes and grouping is automatic above 50000 input files."
    source: https://docs.aws.amazon.com/glue/latest/dg/grouping-input-files.html
  - id: group-formats
    text: "DynamicFrame file grouping supports CSV, Ion, grokLog, JSON and XML, but not Avro, Parquet or ORC."
    source: https://docs.aws.amazon.com/glue/latest/dg/grouping-input-files.html
  - id: small-files
    text: "Many small S3 files increase requests and driver work; file grouping reduces task counts and the chance of driver out-of-memory errors."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/reduce-data-scan.html
  - id: jdbc-parallel
    text: "hashfield lets Glue hash a column, while hashexpression supplies a database SQL expression returning an integer; hashpartitions controls parallel reads and defaults to seven."
    source: https://docs.aws.amazon.com/glue/latest/dg/run-jdbc-parallel-read-job.html
  - id: jdbc-boundary
    text: "JDBC hash partitioning settings are ignored for Amazon Redshift and Amazon S3 tables."
    source: https://docs.aws.amazon.com/glue/latest/dg/run-jdbc-parallel-read-job.html
  - id: jdbc-default
    text: "Spark JDBC reads are not parallelized by default; parallel table reads require partitioning and multiple connections."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-profile-debug-oom-abnormalities.html
  - id: redshift-unload
    text: "Glue moves Redshift data through Amazon S3 with the COPY and UNLOAD commands, so the connection needs an S3 temporary directory."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect-redshift-home.html
  - id: source-throttle
    text: "More task parallelism adds memory and disk pressure and can throttle source and target systems, for example through more concurrent connections to Amazon RDS."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html
  - id: source-query
    text: "A Glue read from Teradata accepts a SELECT query in the query option, which filters the results returned to the DynamicFrame."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect-teradata-home.html
  - id: bigquery-query
    text: "Glue 4.0 or later can read from BigQuery with a Google SQL query."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect-bigquery-home.html
  - id: snowflake-pushdown
    text: "Reading only part of a Snowflake table with a query or autopushdown can be much more efficient than filtering after Spark has loaded the data."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect-snowflake-home.html
  - id: redshift-credentials
    text: "For Redshift, a Glue job by default passes temporary credentials made from the job role; they expire after one hour and AWS does not recommend them. Set aws_iam_role to a role associated with the cluster."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect-redshift-home.html
cards:
  - id: glue-030
    q: "An AWS Glue job needs one date partition. How can it avoid listing files in unrelated S3 partitions?"
    a: "Set push_down_predicate on the partition columns. It filters metadata before file listing."
    facts: ["partition-filter"]
  - id: glue-031
    q: "An AWS Glue job spends time listing millions of catalog partitions despite push_down_predicate. What helps?"
    a: "Use a partition index and catalogPartitionPredicate for server-side pruning."
    facts: ["partition-filter", "catalog-filter"]
  - id: glue-032
    q: "Can an AWS Glue catalogPartitionPredicate reuse any push_down_predicate expression unchanged?"
    a: "No. The catalog predicate uses JSQL syntax; push_down_predicate uses Spark SQL syntax."
    facts: ["catalog-filter"]
    trap: true
  - id: glue-033
    q: "An AWS Glue JSON read creates too many tasks from tiny S3 files. Which read options help?"
    a: "groupFiles set to inPartition, with groupSize if a target group size is needed."
    facts: ["grouping", "small-files"]
  - id: glue-034
    q: "Can AWS Glue groupFiles combine Parquet input into grouped DynamicFrame reads?"
    a: "No. groupFiles does not support Parquet, ORC or Avro."
    facts: ["group-formats"]
    trap: true
  - id: glue-035
    q: "An AWS Glue JDBC read needs parallel SQL queries. Which settings divide the input and control query count?"
    a: "hashfield or hashexpression divides input; hashpartitions controls parallel reads and defaults to seven."
    facts: ["jdbc-parallel"]
  - id: glue-036
    q: "Will increasing hashpartitions speed up an AWS Glue read of an Amazon Redshift table?"
    a: "No. Redshift reads ignore these JDBC hash partitioning settings."
    facts: ["jdbc-boundary"]
    trap: true
  - id: glue-037
    q: "Why can an AWS Glue Parquet filter reduce I/O without excluding an entire S3 partition?"
    a: "Block statistics can rule out data blocks, so Spark skips reading them."
    facts: ["columnar-filter"]
  - id: glue-102
    q: "An AWS Glue job reads an Amazon Redshift table. What path does the data take and what must be configured?"
    a: "It is unloaded through Amazon S3, so configure an S3 temporary directory."
    facts: ["redshift-unload"]
  - id: glue-103
    q: "An AWS Glue job raises its task parallelism and the Amazon RDS source starts to struggle. What is the likely cause?"
    a: "Too many concurrent connections. Extra parallelism can throttle the source, so lower it."
    facts: ["source-throttle"]
  - id: glue-136
    q: "An AWS Glue job needs a few rows from a very large Snowflake or Teradata table. How can it avoid loading the whole table?"
    a: "Pass a `SELECT` in the `query` option, so the source returns only the filtered rows.\nA filter in Spark runs after the data has been loaded."
    facts: [source-query, snowflake-pushdown]
  - id: glue-137
    q: "Long AWS Glue writes to Amazon Redshift fail after about an hour with expired credentials. What is the fix?"
    a: "Set `aws_iam_role` to a role associated with the cluster. The default temporary credentials from the job role expire after one hour."
    trap: true
    facts: [redshift-credentials]
---
Efficient AWS Glue reads remove work before transformations begin. Partition pruning selects paths, column projection selects fields, and grouping reduces the number of small-file tasks.

### How it works

1. Filter partition metadata with `push_down_predicate`. For expensive catalog partition listing, add an index and `catalogPartitionPredicate`.
2. Select needed columns and apply filters that columnar readers can use to skip blocks.
3. Spark JDBC reads are not parallelized by default. For supported small-file formats, group input within each partition. For JDBC tables, choose a well-distributed hash field or an integer hash expression.

More parallel reads are not free: each adds load on the source database. Redshift reads work differently, moving data through an S3 temporary directory. Set `aws_iam_role` so the cluster uses its own role for that step.

For warehouses such as Teradata, BigQuery and Snowflake, send a query instead of a table name. The source then does the filtering.

| Bottleneck | Control | Boundary |
|---|---|---|
| S3 file listing across unwanted partitions | push_down_predicate | Still lists catalog partitions |
| Catalog partition listing | catalogPartitionPredicate | Needs a suitable partition index |
| Tiny-file task overhead | groupFiles | Unsupported for Avro, Parquet and ORC |
| Too many rows from another warehouse | query option | `SELECT` statements |
| JDBC read parallelism | hashpartitions | Ignored for Redshift and S3 |

### Exam cues

- If the question says millions of catalog partitions, think indexed server-side pruning, because file pruning alone leaves catalog listing overhead.
- If the question says many tiny JSON files exhaust the driver, think grouping, because it reduces tasks and driver overhead.
- If the question says only a few Parquet columns are needed, think projection, because unused column blocks can be skipped.

- If the question says filter at the source before Glue loads the data, think the `query` option, because the source returns only the result.

### Remember

- Default Redshift temporary credentials expire after one hour.
- Grouping is automatic above 50000 input files for supported formats.
- `groupSize` is a target in bytes.
- `hashpartitions` defaults to seven parallel reads.
- Index lookup needs the first indexed key in the predicate.

> **Trap:** Filtering after a DynamicFrame has loaded input does not provide the same partition-listing savings as a source predicate. Columnar readers have a separate block-filtering mechanism.
