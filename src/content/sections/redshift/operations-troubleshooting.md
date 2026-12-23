---
title: Amazon Redshift operations and troubleshooting
level: associate
order: 900
facts:
  - id: warehouse
    text: "Amazon Redshift is a managed cloud data warehouse."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html
  - id: spectrum-from-redshift
    text: "You query Redshift Spectrum external tables from Amazon Redshift and can join them like any other Redshift table."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-overview.html
  - id: athena-serverless
    text: "Athena SQL is serverless, so nothing needs provisioning, and charges follow the queries that run."
    source: https://docs.aws.amazon.com/athena/latest/ug/what-is.html
  - id: athena-cloudtrail-table
    text: "To query CloudTrail logs in S3 with Athena, create a table over the log location and run SQL against it."
    source: https://docs.aws.amazon.com/athena/latest/ug/cloudtrail-logs.html
  - id: copy-dynamodb
    text: "COPY can load a Redshift table from one DynamoDB table, reading it in parallel and using the read throughput of that table."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Loading-data-from-dynamodb.html
  - id: copy-readratio
    text: "The READRATIO option of COPY sets how much of the provisioned throughput of a DynamoDB table the load may use; AWS recommends not loading from production tables, or using a low ratio."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Loading-data-from-dynamodb.html
cards:
  - id: redshift-017
    q: "An operator needs occasional SQL queries on CloudTrail logs in Amazon S3 and runs no Amazon Redshift warehouse. Why is Athena a better fit than Redshift Spectrum?"
    a: "Athena is serverless: the operator creates a table over the logs in S3 and queries it, with no warehouse to provision. Redshift Spectrum tables are queried from Amazon Redshift, so the operator would first need a Redshift warehouse."
    facts: [athena-serverless, athena-cloudtrail-table, spectrum-from-redshift]
  - id: redshift-140
    q: "An application on DynamoDB is throttled while Redshift runs COPY from its table. What do you change?"
    a: "Lower **READRATIO**, because COPY uses the read throughput of the table.\nAWS recommends not loading from production tables."
    trap: true
    facts: [copy-dynamodb, copy-readratio]
---
Amazon Redshift is a managed data warehouse. Redshift Spectrum extends its SQL to files in Amazon S3, but those queries still run from Redshift. Amazon Athena queries S3 directly with no infrastructure to manage.

### How it works

1. Load data into Amazon Redshift when a team needs a managed warehouse for SQL analysis.
2. Query S3 files from Redshift through Redshift Spectrum external tables, joined like any other Redshift table.
3. For occasional SQL on logs in S3 without a warehouse, use Athena, which is serverless and charges for the queries run.

### Exam cues

- If the question says ad hoc SQL on CloudTrail or other logs in S3 with no infrastructure to manage, think Athena, because it is serverless.
- If the question says query S3 data from an existing Redshift warehouse, think Redshift Spectrum, because its external tables are queried from Redshift.
- If the question says a DynamoDB table is throttled during a Redshift COPY, think a lower READRATIO, because it sets how much of the provisioned throughput the load may use.

### Remember

- Redshift: managed data warehouse.
- Spectrum: S3 data queried from Redshift.
- Athena: serverless, pay for the queries run.
- COPY from DynamoDB: avoid production tables, or use a low READRATIO.

> **Trap:** Redshift Spectrum is not a standalone query service. Without a Redshift warehouse, Athena is the simpler choice.
