---
title: "Redshift basics"
level: foundational
order: 5
facts:
  - id: warehouse
    text: "Amazon Redshift is a fully managed, petabyte-scale data warehouse service; Redshift Serverless runs it without managing capacity."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html#welcome
  - id: redshift-ml
    text: Redshift ML can train machine learning models with SQL and invoke them in SQL queries for predictions.
    source: https://docs.aws.amazon.com/redshift/latest/gsg/machine-learning.html
  - id: spectrum
    text: Redshift Spectrum can query files directly in Amazon S3.
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-getting-started-using-spectrum.html
  - id: super-json
    text: Amazon Redshift can load JSON data into columns of the SUPER data type.
    source: https://docs.aws.amazon.com/redshift/latest/dg/ingest-super.html
  - id: warehouse-purpose
    text: Amazon Redshift is a managed cloud data warehouse that supports SQL-based tools and business intelligence applications.
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html#welcome
  - id: encryption-default
    text: "Amazon Redshift encrypts databases at rest by default, including cluster snapshots."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html
  - id: transaction-block
    text: "Amazon Redshift can group multiple commands in a transaction opened with BEGIN and ended with COMMIT or ROLLBACK."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_BEGIN.html
  - id: stream-ingestion
    text: "Amazon Redshift can ingest data from Kinesis Data Streams into a materialized view for analysis."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion-getting-started.html
cards:
  - id: redshift-018
    q: "How can Amazon Redshift group SQL operations so their transaction can be committed or rolled back?"
    a: "Start a transaction with BEGIN and end it with COMMIT or ROLLBACK."
    facts: [transaction-block]
  - id: redshift-019
    q: "How can Amazon Redshift analyze data arriving in Kinesis Data Streams?"
    a: "Ingest the stream into a Redshift materialized view."
    facts: [stream-ingestion]
  - id: redshift-012
    q: "Which AWS analytics service provides a managed data warehouse for large datasets?"
    a: "Amazon Redshift is a fully managed data warehouse. Redshift Serverless runs it without managing capacity."
    facts: [warehouse]
  - id: redshift-014
    q: How can an Amazon Redshift analyst train a machine learning model and run predictions using SQL?
    a: Use Redshift ML to train the model and invoke it in SQL queries.
    facts: [redshift-ml]
  - id: redshift-015
    q: How can Amazon Redshift query files in S3 without loading them into warehouse tables?
    a: Use Redshift Spectrum to query the files directly.
    facts: [spectrum]
  - id: redshift-016
    q: "How does Amazon Redshift protect a database and its snapshots at rest by default?"
    a: "Amazon Redshift encrypts the database and its snapshots by default."
    facts: [encryption-default]
  - id: redshift-001
    q: Which AWS service provides a managed SQL data warehouse for analytics?
    a: Amazon Redshift provides a managed cloud warehouse for SQL and business intelligence tools.
    facts: [warehouse-purpose]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [redshift-016]
  - date: 2026-12-11
    note: "Flashcards that went beyond this section's depth were rewritten to test a different fact."
    cards: [redshift-016]
---
Amazon Redshift is AWS's data warehouse for analytics on large datasets.

### How it works

1. Load data into Redshift or run Redshift Serverless.
2. Run analytic SQL queries.
3. Connect BI tools for reports.

Redshift ML supports model training and prediction with SQL. Redshift Spectrum queries files in S3 directly. SUPER columns can hold JSON data.

### Exam cues

- If the question says apply or undo a group of Redshift statements together, think an explicit transaction, because COMMIT or ROLLBACK ends the block.
- If the question says analyze a Kinesis stream in Redshift, think streaming ingestion into a materialized view, because Redshift can ingest the stream.
- If the question says data warehouse or OLAP analytics, think Redshift.
- If the question says train a model and predict with SQL in Redshift, think Redshift ML, because it supports both operations.
- If the question says query S3 files from Redshift without loading them, think Redshift Spectrum, because it reads the files directly.

### Remember

- Petabyte-scale warehouse.

> **Trap:** Redshift is for analytics; transactional apps use RDS or Aurora.
