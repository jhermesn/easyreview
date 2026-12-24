---
title: Data characteristics and where data lives
level: associate
order: 10
facts:
  - id: shapes
    text: "Structured data fits a predefined data model or schema and can be modeled as rows and columns; unstructured data, such as audio, video and large text documents, does not fit that model."
    source: https://aws.amazon.com/compare/the-difference-between-structured-data-and-unstructured-data/
  - id: flexible-items
    text: "DynamoDB items can have different non-key attributes, including nested attributes, while the table primary key identifies each item."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html
  - id: document-store
    text: "Amazon DocumentDB supports MongoDB-compatible application code, drivers and tools."
    source: https://docs.aws.amazon.com/documentdb/latest/developerguide/what-is.html
  - id: nested-warehouse
    text: "Redshift SUPER stores semi-structured values such as JSON arrays and objects and accepts changing structures without a schema change; PartiQL queries them, while Redshift Spectrum needs a declared schema for nested data in S3."
    source: https://docs.aws.amazon.com/redshift/latest/dg/super-overview.html
  - id: lake-layout
    text: "AWS Glue can partition S3 output by date for selective scans; high-cardinality keys such as IDs can multiply partitions and small files."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/reduce-data-scan.html
  - id: three-vs
    text: "Big data challenges come from growing volume, velocity (how quickly data must move from creation to insight) and variety of sources and formats."
    source: https://aws.amazon.com/what-is/big-data/
  - id: athena-scan
    text: "Athena queries structured, semi-structured and unstructured data where it sits in S3, such as CSV, JSON and Parquet, without first loading it into Athena."
    source: https://docs.aws.amazon.com/athena/latest/ug/when-should-i-use-ate.html
  - id: lakehouse
    text: "A data warehouse stores structured data against predefined schemas, usually after transformation; a data lake keeps any data in its original format; a lakehouse combines them, adding ACID transactions and SQL analytics over object storage."
    source: https://aws.amazon.com/what-is/data-lakehouse/
  - id: etl-elt
    text: "ETL transforms data before loading it into the target; ELT loads the data as it is and transforms it inside the destination, such as a data warehouse."
    source: https://aws.amazon.com/compare/the-difference-between-etl-and-elt/
  - id: oltp-olap
    text: "OLTP is built for fast, short, write-heavy transactions in real time; OLAP is built to read large volumes of historical data for complex analysis, often with star or snowflake schemas."
    source: https://aws.amazon.com/compare/the-difference-between-olap-and-oltp/
  - id: zones
    text: "An AWS reference data lake uses raw, cleaned and curated zones in S3: source data lands as is, a permanent cleaned copy allows downstream replay, and curated datasets are partitioned and cataloged for consumers, with IAM access controlled by zone and dataset."
    source: https://aws.amazon.com/blogs/big-data/aws-serverless-data-analytics-pipeline-reference-architecture/
  - id: star-scd
    text: "In a star schema, fact-table measures join to descriptive dimension tables; a type 1 slowly changing dimension keeps only the latest value, and type 2 keeps every version with dates and flags."
    source: https://aws.amazon.com/blogs/big-data/implement-a-slowly-changing-dimension-in-amazon-redshift/
  - id: semi-structured
    text: "Semi-structured data sits between the two other shapes: tags or keys, such as a date or topic, describe content that has no fixed relational schema."
    source: https://aws.amazon.com/compare/the-difference-between-structured-data-and-unstructured-data/
  - id: schema-on-read
    text: "Athena uses schema-on-read: it applies the table schema when a query reads the data and does not change the files in S3."
    source: https://docs.aws.amazon.com/athena/latest/ug/creating-tables.html
  - id: stream-read
    text: "Records in Kinesis Data Streams are typically available to consumers in less than one second, so applications can process them in real time."
    source: https://docs.aws.amazon.com/streams/latest/dev/introduction.html
  - id: stream-load
    text: "Data Firehose buffers incoming records to a size or for a time before it delivers them to destinations such as S3."
    source: https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html
cards:
  - id: data-engineering-001
    q: "An Amazon Redshift pipeline receives JSON whose nested fields change. Which type allows SQL analysis without redefining each nested structure?"
    a: "SUPER, queried with PartiQL. It accepts changing nested values without a schema change."
    facts: [nested-warehouse]
  - id: data-engineering-002
    q: "An Amazon Redshift Spectrum table declares a nested JSON schema. Can it be treated as having the same schema flexibility as a SUPER column?"
    a: "No. Spectrum needs a declared schema for nested data; SUPER accepts changing structures without a schema change."
    trap: true
    facts: [nested-warehouse]
  - id: data-engineering-004
    q: "Amazon Redshift loads JSON into SUPER before SQL transforms its fields. Is this ETL or ELT?"
    a: "ELT: extract, load, then transform. The transformation runs inside the warehouse after the load."
    facts: [etl-elt, nested-warehouse]
  - id: data-engineering-006
    q: "Which AWS document store fits an application that needs MongoDB-compatible drivers and tools?"
    a: "Amazon DocumentDB."
    facts: [document-store]
  - id: data-engineering-081
    q: "A team wants to keep raw files in Amazon S3 and also needs ACID transactions and SQL analytics on them. Which architecture pattern is this?"
    a: "A data lakehouse. It adds warehouse-style transactions and analytics to lake storage."
    facts: [lakehouse]
  - id: data-engineering-061
    q: "An application writes many small orders per second, and analysts scan years of orders for trends. Should one Amazon RDS transactional schema be designed for both?"
    a: "Not as the same workload. OLTP handles short writes; OLAP reads large history for analysis."
    trap: true
    facts: [oltp-olap]
  - id: data-engineering-062
    q: "A transformation bug corrupted curated datasets in an Amazon S3 data lake built with raw, cleaned and curated zones. What allows rebuilding them?"
    a: "The permanent copy in the cleaned zone. Replay the downstream processing from it."
    facts: [zones]
  - id: data-engineering-063
    q: "Data of unknown future use arrives as logs and images. Should it go first into an Amazon Redshift warehouse schema or an Amazon S3 data lake?"
    a: "The data lake. It keeps any data in its original format; a warehouse expects structured data against predefined schemas."
    facts: [lakehouse]
  - id: data-engineering-064
    q: "An Amazon Redshift customer dimension must report old orders under the address the customer had then. Which slowly changing dimension type fits?"
    a: "Type 2. It adds a new version with dates and flags; type 1 keeps only the latest value."
    facts: [star-scd]
  - id: data-engineering-097
    q: "JSON events share some keys, but each event can carry extra ones. Is this structured, semi-structured or unstructured data?"
    a: "Semi-structured. Keys describe the values, yet no fixed relational schema applies. A text document or video alone is unstructured."
    facts: [semi-structured, shapes]
  - id: data-engineering-098
    q: "The columns of raw files in Amazon S3 are still being decided. Does schema-on-read in Amazon Athena or a predefined warehouse schema fit better?"
    a: "Schema-on-read. Athena applies the table definition at query time and leaves the files as they are, so a new definition needs no reload."
    facts: [schema-on-read, lakehouse]
  - id: data-engineering-099
    q: "Data must arrive in Amazon S3 within minutes and needs no custom consumer. Another application must react to each record within a second. Which streaming service fits each?"
    a: "Amazon Data Firehose for the S3 load, because it buffers and then delivers.\nKinesis Data Streams for the application, because consumers can read records in under a second."
    facts: [stream-load, stream-read]
---
Volume, velocity, variety and access pattern guide storage choices. Tables with fixed schemas are structured data. Large text documents, audio and video are unstructured. Semi-structured data, such as JSON, has keys that describe its values but no fixed relational schema, so fields can vary between records.

### How it works

1. Measure how much data arrives, how fast it must be usable and how varied it is. Then identify the operations: short transactions (OLTP) or large analytical reads (OLAP).
2. Choose flexible items in Amazon DynamoDB or MongoDB-compatible access through Amazon DocumentDB when those application interfaces fit.
3. Use Amazon Redshift SUPER when nested values need SQL analysis alongside relational columns. Redshift Spectrum accesses nested S3 data through a declared schema.
4. Choose when to transform: ETL before the load, or ELT inside the destination.
5. In a lake, separate zones: raw landing data, a permanent cleaned copy for replay and curated datasets for consumers. A star schema then models events as facts joined to dimensions.
6. Lay out S3 output for downstream filters. Date partitions can restrict scans; adding high-cardinality IDs can create excessive partitions and small files.

| Requirement | Storage or processing choice |
|---|---|
| Different nested attributes per keyed item | DynamoDB |
| MongoDB-compatible application interfaces | DocumentDB |
| Flexible JSON inside a SQL warehouse | Redshift SUPER with PartiQL |
| SQL directly over files in S3 | Athena |
| Fast SQL over modeled data, schema first | Data warehouse |
| Raw data of any shape, schema at analysis time | Data lake |
| Lake storage with ACID transactions | Lakehouse |

### Exam cues

- If the question says nested JSON changes without redefining warehouse columns, think SUPER, because its nested structure can vary.
- If the question says transform before writing to the target, think ETL, because processing precedes loading.
- If the question says load JSON and then reshape it with warehouse SQL, think ELT, because transformation follows loading.
- If the question says schema-on-read, think data lake with Athena, because the schema applies when the query runs. Schema-on-write means the warehouse schema is defined before the load.
- If the question says react to records as they arrive, think Kinesis Data Streams, because consumers read them within about a second.
- If the question says load a stream into S3 without writing a consumer, think Data Firehose, because it buffers and delivers.

### Remember

- SUPER stores nested values; PartiQL queries them.
- Spectrum requires schemas for nested data in S3.
- Type 1 overwrites dimension values; type 2 keeps history.

> **Trap:** Flexible JSON support does not mean every access path is schemaless. Spectrum's declared nested schema differs from SUPER's flexible values.
