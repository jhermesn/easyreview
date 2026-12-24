---
title: "Crawlers and classifiers"
level: associate
order: 80
facts:
  - id: classifier-order
    text: "A crawler tries custom classifiers in order before built-ins; certainty 1.0 decides, otherwise the highest positive one wins or the result is UNKNOWN. Changing a classifier does not reclassify data already crawled."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-classifier.html
  - id: classifier-types
    text: "Custom classifiers support grok patterns for line-oriented text, XML row tags, JSON paths and CSV properties such as delimiters, headers and datatypes."
    source: https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html
  - id: schema-policy
    text: "Crawlers normally update catalog schemas to match the source; configuration can instead merge only new columns or ignore schema changes with LOG."
    source: https://docs.aws.amazon.com/glue/latest/dg/crawler-schema-changes-prevent.html
  - id: partition-schema
    text: "InheritFromTable configures crawler partition schemas to inherit metadata from the table."
    source: https://docs.aws.amazon.com/glue/latest/dg/crawler-schema-changes-prevent.html
  - id: incremental
    text: "Crawl new sub-folders only performs an initial full crawl and later adds new partitions; it does not detect changes or deletions in existing partitions and suits stable schemas."
    source: https://docs.aws.amazon.com/glue/latest/dg/incremental-crawls.html
  - id: events
    text: "An S3 event crawler lists the whole target once, then reads an SQS queue to crawl only changed folders; it supports one target and no S3 sampling."
    source: https://docs.aws.amazon.com/glue/latest/dg/crawler-s3-event-notifications.html
  - id: grouping
    text: "Crawler configuration can combine compatible data under an S3 include path into one schema and set the table location and partitioning level."
    source: https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html
  - id: job-alternative
    text: "A supported Glue ETL sink can add catalog partitions and update schemas directly with enableUpdateCatalog, avoiding another crawler run."
    source: https://docs.aws.amazon.com/glue/latest/dg/update-from-job.html
  - id: delete-behavior
    text: "When a crawler finds a deleted object, DeleteBehavior can be LOG, DELETE_FROM_DATABASE or DEPRECATE_IN_DATABASE."
    source: https://docs.aws.amazon.com/glue/latest/webapi/API_SchemaChangePolicy.html
  - id: exclude-sample
    text: "Exclude patterns keep matching files or tables out of a crawl, and an S3 sample size crawls only a random selection of files in each leaf folder."
    source: https://docs.aws.amazon.com/glue/latest/dg/define-crawler-choose-data-sources.html
  - id: mismatch
    text: "Athena raises HIVE_PARTITION_SCHEMA_MISMATCH when a partition schema is not compatible with the table schema."
    source: https://docs.aws.amazon.com/athena/latest/ug/updates-and-partitions.html
  - id: projection
    text: "Athena partition projection computes partition values from table properties instead of looking them up in the Data Catalog, which can speed up queries on highly partitioned tables."
    source: https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html
cards:
  - id: glue-064
    q: "An AWS Glue crawler has a custom classifier that returns certainty 1.0. Does a built-in classifier replace that result?"
    a: "No. Glue uses the fully certain custom result."
    facts: ["classifier-order"]
    trap: true
  - id: glue-065
    q: "An AWS Glue crawler should treat each object inside a JSON array as a record. Which classifier setting fits?"
    a: "A custom JSON classifier with a JSON path selecting the record objects."
    facts: ["classifier-types"]
  - id: glue-066
    q: "An AWS Glue classifier definition changes. Does the crawler automatically reclassify old input?"
    a: "No. Previously crawled data is not reclassified just because the classifier changed."
    facts: ["classifier-order"]
    trap: true
  - id: glue-067
    q: "An AWS Glue crawler should discover new columns while preserving existing column definitions. Which policy fits?"
    a: "Add new columns only, using the MergeNewColumns crawler configuration."
    facts: ["schema-policy"]
  - id: glue-068
    q: "Athena reports HIVE_PARTITION_SCHEMA_MISMATCH on a table that an AWS Glue crawler maintains. Which crawler setting helps?"
    a: "Set partition AddOrUpdateBehavior to InheritFromTable, so partitions take the table's metadata."
    facts: ["partition-schema", "mismatch"]
  - id: glue-069
    q: "An AWS Glue source edits existing partitions. Is Crawl new sub-folders only sufficient to detect those edits?"
    a: "No. It detects newly added partitions, not modifications or deletions in existing ones."
    facts: ["incremental"]
    trap: true
  - id: glue-070
    q: "An AWS Glue S3 event crawler is created for a large prefix. Will its first run inspect only queued event paths?"
    a: "No. The first run performs a full listing; later runs use queued S3 events."
    facts: ["events"]
    trap: true
  - id: glue-071
    q: "An AWS Glue job knows its output schema and must register new partitions immediately. Is another crawler run required?"
    a: "No. A supported sink can update the Data Catalog using enableUpdateCatalog."
    facts: ["job-alternative"]
  - id: glue-109
    q: "Files were removed from a source, and the AWS Glue crawler must keep the catalog entry but flag it. Which delete behavior fits?"
    a: "DEPRECATE_IN_DATABASE. LOG only records it, and DELETE_FROM_DATABASE removes it."
    facts: ["delete-behavior"]
  - id: glue-110
    q: "An AWS Glue crawler picks up temporary files under its include path. What keeps them out?"
    a: "An exclude pattern. Sampling only reduces how many files are read."
    facts: ["exclude-sample"]
---
AWS Glue crawler configuration determines how inferred metadata changes over time. Classifiers control recognition; recrawl and schema policies control which discoveries reach the catalog.

### How it works

1. Use built-in classifiers for recognized formats or configure custom classifiers for the required record shape.
2. Choose whether new discoveries may replace schema, add columns only or leave schema unchanged. Set partition inheritance when table metadata should govern partitions.
3. Choose full recrawls, new-folder-only crawling or S3 event crawling according to how the source changes.
4. Configure compatible-schema grouping and table level to match the desired table boundaries. Use exclude patterns for files that are not data, a sample size to shorten large S3 crawls, and a delete behavior for removed objects.

| Crawl mode | Fits | Boundary |
|---|---|---|
| Full crawl | Source-wide discovery | Lists the target |
| New sub-folders only | Stable schema with added partitions | Misses edits and deletions in existing partitions |
| S3 event mode | Recrawls focused on changed folders | First run still performs full listing |

An ETL job that already knows its supported output schema can update the catalog directly. A crawler is useful when schema must be inferred from the source. For highly partitioned Athena tables with a predictable layout, partition projection avoids partition lookups in the catalog.

### Exam cues

- If the question says preserve curated column definitions, think new-columns-only or LOG, because normal crawler behavior updates the schema.
- If the question says append-only partitions with stable schema, think incremental crawling, because only new folders need discovery.
- If the question says large-target recrawls should inspect changed folders, think S3 events through SQS, because later crawls avoid listing the whole target.

### Remember

- Custom classifiers run before built-ins; certainty 1.0 selects the result.
- Grok classifiers process text one line at a time.
- `InheritFromTable` aligns partition metadata with the table.
- Deleted objects: log, delete from the catalog or mark deprecated.
- S3 event crawlers support one target and do not support S3 sampling.

> **Trap:** Updating a classifier definition does not apply it retroactively to already crawled data.
