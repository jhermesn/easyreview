---
title: "Load formats, credentials and the Spark connector"
level: associate
order: 925
facts:
  - id: compressed
    text: "COPY loads compressed files when the matching parameter GZIP, BZIP2, LZOP or ZSTD is given; ZSTD works only for COPY from Amazon S3."
    source: https://docs.aws.amazon.com/redshift/latest/dg/copy-parameters-file-compression.html
  - id: encrypted-input
    text: "COPY recognizes S3 files encrypted with SSE-S3 or SSE-KMS by itself; files encrypted on the client with a symmetric key need the ENCRYPTED option and the key, and SSE-C is not supported."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_loading-encrypted-files.html
  - id: compupdate
    text: "With COMPUPDATE ON, COPY samples the input and sets column encodings on an empty target table; automatic compression cannot be applied to a table that already contains data."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_Loading_tables_auto_compress.html
  - id: narrow
    text: "Every Redshift table has three hidden metadata columns, which take a large share of a table with few columns and very many rows; load it in a single COPY, because several COPY commands make one of them compress badly."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_load_compression_hidden_cols.html
  - id: ssh
    text: "COPY can load text output from EC2 instances and other Linux or Unix hosts over SSH; a manifest file in S3 holds the connection details and the commands to run."
    source: https://docs.aws.amazon.com/redshift/latest/dg/copy-parameters-data-source-ssh.html
  - id: emr
    text: "COPY can load text, CSV, JSON or Avro files in parallel from the Hadoop Distributed File System (HDFS) of an Amazon EMR cluster, named by its cluster ID."
    source: https://docs.aws.amazon.com/redshift/latest/dg/copy-parameters-data-source-emr.html
  - id: unload-auth
    text: "UNLOAD needs authorization to write to S3 and takes the same authorization parameters as COPY, such as an IAM role."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_UNLOAD.html
  - id: role-or-keys
    text: "COPY can authorize with an IAM role that Redshift assumes temporarily or with the access keys of a user; AWS strongly recommends the role over plain-text keys."
    source: https://docs.aws.amazon.com/redshift/latest/dg/loading-data-access-permissions.html
  - id: unload-parquet
    text: "UNLOAD to Parquet is up to twice as fast and uses up to six times less S3 storage than text formats, and services such as Athena, EMR and Redshift Spectrum can analyze the files."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_UNLOAD.html
  - id: spark
    text: "The Redshift integration for Apache Spark comes with Amazon EMR and AWS Glue and lets Spark jobs read and write Redshift data, with IAM authentication and pushdown of predicates and queries."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/spark-redshift-connector.html
  - id: spark-temp
    text: "The Spark connector of Redshift uses a temporary S3 directory that is not cleaned up automatically; AWS recommends S3 Lifecycle rules for it."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/spark-redshift-connector.html
cards:
  - id: redshift-163
    q: "An Amazon Redshift COPY of `.gz` files from S3 loads garbage or fails. Which parameter is likely missing?"
    a: "`GZIP`. COPY reads compressed files when the parameter for their format is given."
    facts: [compressed]
  - id: redshift-164
    q: "S3 files are encrypted with SSE-KMS. Which encryption option does Amazon Redshift COPY need to load them?"
    a: "None. COPY recognizes SSE-S3 and SSE-KMS files by itself.\n`ENCRYPTED` is for files encrypted on the client side."
    trap: true
    facts: [encrypted-input]
  - id: redshift-165
    q: "Can Amazon Redshift COPY with COMPUPDATE ON improve the encodings of a table that already holds data?"
    a: "No. Automatic compression applies only to an **empty** target table."
    trap: true
    facts: [compupdate]
  - id: redshift-166
    q: "An Amazon Redshift table has two columns and billions of rows, and takes more disk space than expected. How should it be loaded?"
    a: "In a **single COPY**. Hidden metadata columns take much of the space of a narrow table, and one compresses badly after several COPY commands."
    facts: [narrow]
  - id: redshift-167
    q: "Output of a command on EC2 Linux hosts must load into Amazon Redshift without first storing files in S3. What does COPY need?"
    a: "An **SSH manifest** in S3. COPY connects to the hosts, runs the commands and loads their text output."
    facts: [ssh]
  - id: redshift-168
    q: "An Amazon Redshift user has SELECT on a table, but UNLOAD cannot write to the bucket. Where is the S3 permission missing?"
    a: "On the **IAM role** named in the UNLOAD command. Database grants do not give access to S3."
    facts: [unload-auth]
  - id: redshift-169
    q: "Why does AWS recommend an IAM role over access keys for Amazon Redshift COPY?"
    a: "Keys appear as plain text in the command. Redshift assumes a role temporarily, with no long-term keys in the SQL."
    facts: [role-or-keys]
  - id: redshift-170
    q: "Amazon Redshift results must go to S3 for analysis in Athena, with little storage and a fast export. Which UNLOAD format fits?"
    a: "**Parquet**. It unloads faster and takes less space than text, and Athena reads it."
    facts: [unload-parquet]
  - id: redshift-171
    q: "Spark jobs on Amazon EMR and AWS Glue must read and write Amazon Redshift tables without custom export code. What fits?"
    a: "The **Redshift integration for Apache Spark**, included in both services. It pushes predicates and queries down to Redshift."
    facts: [spark]
  - id: redshift-172
    q: "S3 storage grows after every Spark job that writes to Amazon Redshift through the Redshift connector. What is the fix?"
    a: "An S3 Lifecycle rule on the temporary directory. The connector does not clean it up."
    facts: [spark-temp]
---
COPY and UNLOAD also have to deal with how files are compressed and encrypted, which identity opens the bucket, and which program moves the data. The defaults handle server-side encryption alone, but compression and client-side encryption need a parameter.

### How it works

1. Give the warehouse an IAM role that can read or write the bucket, and name it in the COPY or UNLOAD command.
2. Name the compression of the input files in COPY. Server-side encrypted files need no option.
3. For the first load of an empty table, COMPUPDATE ON can choose the column encodings from a sample.
4. To export for other engines, UNLOAD in Parquet. For Spark jobs, use the Redshift integration for Apache Spark.

| Data is in | How it gets into Redshift |
| --- | --- |
| Compressed files in S3 | COPY with GZIP, BZIP2, LZOP or ZSTD |
| HDFS of an EMR cluster | COPY from `emr://` and the cluster ID |
| A Linux host | COPY over SSH with a manifest in S3 |
| A Spark job on EMR or Glue | Redshift integration for Apache Spark |

### Exam cues

- If the question says Redshift data must feed Athena or EMR at low storage cost, think UNLOAD to Parquet, because it is smaller than text and other engines can read it.
- If the question says a Spark job reads and writes Redshift, think the Redshift integration for Apache Spark, because EMR and Glue include it.
- If the question says credentials must not appear in the SQL, think an IAM role for COPY and UNLOAD, because access keys would be plain text in the command.
- If the question says the first load should choose column encodings, think COPY with COMPUPDATE ON, because it samples the data for an empty table.

### Remember

- ZSTD: only for COPY from S3.
- SSE-S3 and SSE-KMS input needs no option. SSE-C is not supported.
- Automatic compression needs an empty table.
- The temporary S3 directory of the Spark connector needs a Lifecycle rule.

> **Trap:** COMPUPDATE does not repair the encodings of a table that already holds rows. Automatic compression works only on an empty table.
