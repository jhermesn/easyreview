---
title: File formats and compression
level: associate
order: 20
facts:
  - id: column-blocks
    text: "Parquet and ORC organize columns into blocks that support selective reads, block-statistics filtering and parallel readers."
    source: https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html
  - id: avro-records
    text: "An Avro source file includes the schema that defines the structure of its data."
    source: https://docs.aws.amazon.com/redshift/latest/dg/copy-parameters-data-format.html
  - id: text-records
    text: "Athena's Hive and OpenX JSON SerDes expect one record per line, not formatted multi-line JSON."
    source: https://docs.aws.amazon.com/athena/latest/ug/json-serde.html
  - id: split-compression
    text: "For AWS Glue Spark, one worker must decompress a whole gzip text file, while bzip2 and indexed LZO allow parallel reads; gzip-compressed blocks inside Parquet can still be processed in parallel."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/reduce-data-scan.html
  - id: codec-tradeoffs
    text: "Athena describes Snappy as prioritizing compression and decompression speed, and ZSTD as combining fast compression with high compression ratios."
    source: https://docs.aws.amazon.com/athena/latest/ug/compression-formats.html
  - id: moderate-files
    text: "AWS Glue guidance gives 128 MB as an example moderate file size; small files increase S3 requests and driver tasks, while large unsplittable files serialize input reading."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/reduce-data-scan.html
  - id: redshift-load
    text: "Redshift COPY can split uncompressed CSV and Parquet or ORC input, with automatic splitting at 128 MB or larger; unsplittable input should use multiple similarly sized files."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-use-multiple-files.html
  - id: conversion
    text: "Athena CTAS and AWS Glue jobs can convert CSV or JSON input into Parquet or ORC."
    source: https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html
  - id: unload
    text: "Athena UNLOAD exports query results from worker nodes in parallel and can write compressed JSON or Parquet, unlike the ordinary single uncompressed CSV result file."
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html
  - id: avro-row
    text: "Avro is a row-based, performance-oriented data format that AWS Glue reads from S3 and from streaming sources."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format-avro-home.html
  - id: firehose-convert
    text: "Data Firehose can convert JSON input to Parquet or ORC before writing to S3; other input such as CSV must first be turned into JSON, for example by Lambda."
    source: https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html
  - id: orc-or-parquet
    text: "Athena guidance favors ORC for complex types such as structs, maps and lists and for smaller files, and Parquet for complex queries, because it supports more query types."
    source: https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html
  - id: glue-xml
    text: "AWS Glue for Spark can read XML from S3 but not write it, so a job reads XML and writes another format such as Parquet."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format-xml-home.html
cards:
  - id: data-engineering-009
    q: "An AWS Glue Spark job has one huge gzip text file and many idle workers. What input change enables more parallel reading?"
    a: "Use multiple input files or a splittable format. One worker must decompress the entire gzip text file."
    facts: [split-compression, moderate-files]
  - id: data-engineering-010
    q: "An AWS Glue Spark dataset uses gzip inside Parquet blocks. Does gzip force one task to read the entire Parquet file?"
    a: "No. Parquet blocks can still be processed in parallel when individually compressed with gzip."
    trap: true
    facts: [split-compression]
  - id: data-engineering-011
    q: "Amazon Redshift COPY receives one large gzip CSV file. How should input be arranged for parallel loading?"
    a: "Split the input into multiple similarly sized files. COPY cannot automatically split that compressed CSV file."
    facts: [redshift-load]
  - id: data-engineering-012
    q: "Does AWS Glue guidance make 128 MB a mandatory size for every Spark input file?"
    a: "No. It is an example moderate size. Balance request and task overhead against parallel reading."
    trap: true
    facts: [moderate-files]
  - id: data-engineering-015
    q: "Which Amazon Athena compression choice prioritizes speed, and which combines speed with a high compression ratio?"
    a: "Snappy prioritizes speed; ZSTD combines fast compression with high compression ratios."
    facts: [codec-tradeoffs]
  - id: data-engineering-080
    q: "An Amazon Redshift COPY source file must carry the schema of its own data. Is that CSV or Avro?"
    a: "Avro. An Avro source file includes the schema of its data."
    facts: [avro-records]
  - id: data-engineering-065
    q: "Amazon Data Firehose receives CSV records that must land in Amazon S3 as Parquet. Is enabling record format conversion enough?"
    a: "No. Conversion reads JSON. Turn the CSV into JSON first, for example with a Lambda transformation."
    trap: true
    facts: [firehose-convert]
  - id: data-engineering-066
    q: "A streaming pipeline writes whole records in AWS Glue, and analysts later read a few columns. Which formats fit each side: Avro or Parquet?"
    a: "Avro for the row-oriented record stream; Parquet for analytics, because it reads selected column blocks."
    facts: [avro-row, column-blocks]
  - id: data-engineering-067
    q: "Pretty-printed multi-line JSON returns errors with the Amazon Athena OpenX JSON SerDe. What layout does it expect?"
    a: "One record per line. Rewrite the files as line-delimited JSON."
    facts: [text-records]
  - id: data-engineering-102
    q: "Amazon Athena will query data with many nested structs and maps, and storage size matters. Is ORC or Parquet the better first choice?"
    a: "ORC. AWS points to it for complex types and smaller files, and to Parquet for a wider range of queries."
    facts: [orc-or-parquet]
  - id: data-engineering-103
    q: "A partner sends XML files to Amazon S3, and analysts need Parquet. Can one AWS Glue Spark job do the conversion? Could it also produce XML?"
    a: "Yes, Glue reads XML and can write Parquet. It does not write XML."
    facts: [glue-xml]
---
File layout controls how much work an engine can perform in parallel. Compression reduces bytes transferred, but a compressed text file can also become a single-reader bottleneck.

### How it works

1. Match the reader to the record representation. A SerDe is the serializer/deserializer that maps stored records to table values.
2. Use Parquet or ORC for selective analytical reads. These formats organize columns into blocks and expose statistics for skipping irrelevant blocks.
3. Check whether the engine can split the input. Gzip text and gzip-compressed Parquet blocks have different parallel-reading behavior.
4. Balance file sizes. AWS Glue guidance uses about 128 MB as an example, while Redshift COPY has its own splitting behavior.

| Representation | Reader consideration |
|---|---|
| CSV | Delimited text; large gzip files limit parallel reads |
| Line-oriented JSON | Hive and OpenX JSON SerDes read a record per line |
| Avro | Row-based with the schema in the file; suits whole-record streams |
| Parquet or ORC | Read column blocks selectively and in parallel |
| XML | Glue reads it but does not write it |

### Exam cues

- If the question says Firehose must store JSON as Parquet, think record format conversion, because no separate job is needed.
- If the question says a Glue job waits on one large gzip text input, think change the input layout, because one worker decompresses that file.
- If the question says gzip inside Parquet, think block parallelism, because compression is applied within independently readable blocks.
- If the question says columnar files with many structs, maps and lists, think ORC, because AWS names complex types and smaller files as its strengths.

### Remember

- A file format and its compression codec are separate choices.
- Snappy favors speed; ZSTD offers fast compression with high ratios.
- CTAS or Glue jobs can convert CSV and JSON into columnar files; Firehose converts JSON in flight.
- UNLOAD exports query results in parallel and supports compressed JSON or Parquet.

> **Trap:** A universal rule that all gzip data is unsplittable misses block-compressed Parquet. Check the container format and the engine.
