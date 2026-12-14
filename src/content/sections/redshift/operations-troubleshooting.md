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
cards:
  - id: redshift-017
    q: "An operator needs occasional SQL queries on CloudTrail logs in Amazon S3 and runs no Amazon Redshift warehouse. Why is Athena a better fit than Redshift Spectrum?"
    a: "Athena is serverless: the operator creates a table over the logs in S3 and queries it, with no warehouse to provision. Redshift Spectrum tables are queried from Amazon Redshift, so the operator would first need a Redshift warehouse."
    facts: [athena-serverless, athena-cloudtrail-table, spectrum-from-redshift]
---
Amazon Redshift is a managed data warehouse. Redshift Spectrum extends its SQL to files in Amazon S3, but those queries still run from Redshift. Amazon Athena queries S3 directly with no infrastructure to manage.

### How it works

1. Load data into Amazon Redshift when a team needs a managed warehouse for SQL analysis.
2. Query S3 files from Redshift through Redshift Spectrum external tables, joined like any other Redshift table.
3. For occasional SQL on logs in S3 without a warehouse, use Athena, which is serverless and charges for the queries run.

### Exam cues

- If the question says ad hoc SQL on CloudTrail or other logs in S3 with no infrastructure to manage, think Athena, because it is serverless.
- If the question says query S3 data from an existing Redshift warehouse, think Redshift Spectrum, because its external tables are queried from Redshift.

### Remember

- Redshift: managed data warehouse.
- Spectrum: S3 data queried from Redshift.
- Athena: serverless, pay for the queries run.

> **Trap:** Redshift Spectrum is not a standalone query service. Without a Redshift warehouse, Athena is the simpler choice.
