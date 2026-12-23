---
title: "Streaming ingestion"
level: associate
order: 970
facts:
  - id: direct
    text: "Streaming ingestion reads Kinesis Data Streams or Amazon MSK directly into a Redshift materialized view without an S3 landing area, on provisioned and Serverless warehouses."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html
  - id: refresh
    text: "A streaming view consumes stream records during refresh; manual refresh is the default and automatic refresh must be enabled explicitly."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html
  - id: parse
    text: "JSON_PARSE converts incoming JSON to SUPER once; PartiQL can then extract fields without repeatedly parsing the JSON for each column."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html
  - id: joins
    text: "A streaming materialized view must support incremental maintenance and cannot contain joins; another materialized view can join the ingested data to other relations."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html
  - id: kpl
    text: "Redshift ingests KPL-aggregated records as binary protocol buffers but does not parse the aggregation; producers may need to disable it."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html
  - id: one-consumer
    text: "AWS recommends one streaming materialized view per stream or topic because each additional view creates consumers, competes for throughput and ingests the same data again."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html
  - id: errors
    text: "Oversized streaming records are skipped and recorded in SYS_STREAM_SCAN_ERRORS; business-logic and type-conversion errors are not skipped."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html
  - id: retention
    text: "TRUNCATE and DELETE each remove all rows from a streaming materialized view, not selected rows, and both take exclusive locks."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html
  - id: firehose
    text: "Amazon Data Firehose delivery to Redshift first writes buffered records to S3 and then runs COPY into a provisioned cluster or Serverless workgroup."
    source: https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html
  - id: setup
    text: "Streaming setup uses an IAM role the warehouse can assume to read the stream, CREATE EXTERNAL SCHEMA mapping the stream source, and a materialized view over that schema."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion-getting-started.html
  - id: guard
    text: "A streaming view errors on a record it cannot parse; with CAN_JSON_PARSE, which returns true only for data JSON_PARSE can convert, unparseable records can be skipped."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion-getting-started.html
diagrams:
  - id: streaming-and-enrichment
    title: Ingest first, join downstream
    width: 800
    height: 160
    nodes:
      - { id: stream, label: Kinesis stream, x: 30, y: 40, w: 170, h: 72, tone: integration, icon: kinesis-data-streams }
      - { id: ingest, label: Streaming view, x: 310, y: 40, w: 170, h: 72, tone: database, icon: redshift }
      - { id: enriched, label: Joined view, x: 590, y: 40, w: 170, h: 72, tone: database, icon: redshift }
    edges:
      - { from: stream, to: ingest, step: 1 }
      - { from: ingest, to: enriched, step: 2 }
    steps:
      - A refresh reads records directly from Kinesis into the streaming materialized view.
      - A downstream materialized view can join the ingested records with other relations.
    facts: [direct, refresh, joins]
cards:
  - id: redshift-068
    q: "Must Amazon Redshift streaming ingestion land Kinesis or MSK records in S3 before reading them?"
    a: "No. Records flow directly into a streaming materialized view."
    facts: [direct]
    trap: true
  - id: redshift-069
    q: "An Amazon Redshift streaming materialized view is created without automatic refresh. Does ingestion keep refreshing automatically?"
    a: "No. Manual refresh is the default; enable automatic refresh explicitly for ongoing ingestion."
    facts: [refresh]
    trap: true
  - id: redshift-070
    q: "An Amazon Redshift streaming query extracts many JSON fields with repeated text parsing. Which approach does AWS recommend?"
    a: "Parse once with JSON_PARSE into SUPER, then extract fields with PartiQL."
    facts: [parse]
  - id: redshift-071
    q: "Amazon Redshift must enrich stream records with a dimension table. Where should the join run?"
    a: "In a downstream materialized view over the streaming view. The streaming view itself cannot contain joins."
    facts: [joins]
  - id: redshift-072
    q: "Amazon Redshift receives KPL-aggregated records as binary data. What producer change may be needed?"
    a: "Disable KPL aggregation. Redshift ingests the binary records but does not parse the aggregation format."
    facts: [kpl]
  - id: redshift-073
    q: "Should several Amazon Redshift materialized views independently ingest the same stream to simplify reporting?"
    a: "Prefer one ingestion view. Additional views create consumers, share throughput and duplicate ingestion costs."
    facts: [one-consumer]
    trap: true
  - id: redshift-074
    q: "Does a successful Amazon Redshift streaming refresh prove every oversized record was loaded?"
    a: "No. Oversized records can be skipped; inspect SYS_STREAM_SCAN_ERRORS. Business-logic errors are handled differently."
    facts: [errors]
    trap: true
  - id: redshift-075
    q: "A pipeline must buffer data in S3 before loading Amazon Redshift. Which ingestion route matches?"
    a: "Amazon Data Firehose delivery to Redshift. It writes to S3 and issues COPY, whereas direct streaming ingestion has no S3 landing step."
    facts: [firehose, direct]
  - id: redshift-125
    q: "What must be created, in order, before Amazon Redshift can stream records from Kinesis Data Streams into a table-like object?"
    a: "An IAM role with read access to the stream, then an external schema `FROM KINESIS`, then a materialized view over it."
    facts: [setup]
  - id: redshift-126
    q: "Occasional malformed JSON records break an Amazon Redshift streaming materialized view. What can let the other records load?"
    a: "Filter with `CAN_JSON_PARSE` before `JSON_PARSE`.\nBad records can then be skipped, so decide whether losing them is acceptable."
    facts: [guard, parse]
  - id: redshift-143
    q: "An Amazon Redshift streaming materialized view holds one wrong record. Can DELETE remove only that row?"
    a: "No. DELETE and TRUNCATE each remove **all** rows of a streaming materialized view.\nMove data that needs corrections into a regular table."
    trap: true
    facts: [retention]
revised:
  - date: 2026-12-23
    note: "TRUNCATE and DELETE each remove all rows of a streaming materialized view, not only selected records."
    cards: []
---
Amazon Redshift streaming ingestion brings records into materialized views without a temporary S3 landing area. Keep ingestion simple, then enrich the stored records in a downstream view.

### How it works

1. Give the warehouse an IAM role that can read the stream, then create an external schema that maps the source.
2. Create an incrementally maintainable streaming materialized view and enable automatic refresh when continuous ingestion is needed.
3. Guard against bad payloads with CAN_JSON_PARSE. Parse JSON once into SUPER, then use PartiQL for field access and a downstream materialized view for joins.
4. Monitor ingestion errors and consumer throughput. Plan explicit cleanup of stored records.

### Exam cues

- If the question says stream analytics with no S3 staging, think direct streaming ingestion, because the materialized view consumes stream records.
- If the question says S3 landing before warehouse loading, think Firehose, because it buffers to S3 and runs COPY.

### Remember

- Manual refresh is the default.
- Setup order: IAM role, external schema, materialized view.
- CAN_JSON_PARSE can skip records that cannot be parsed.
- Prefer one ingestion materialized view per stream or topic.
- TRUNCATE and DELETE on a streaming view remove every row and take exclusive locks.

> **Trap:** KPL aggregation is not parsed even though the binary record can be ingested. A successful refresh can also skip oversized records.
