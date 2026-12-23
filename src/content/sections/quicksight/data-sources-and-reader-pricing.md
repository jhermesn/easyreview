---
title: Data sources and reader pricing
level: associate
order: 30
facts:
  - id: relational
    text: "Quick Sight connects to relational and query engines such as Aurora, MySQL, PostgreSQL, SQL Server, Oracle, Snowflake, Teradata, Presto, Spark and Google BigQuery, besides AWS services such as Athena and Redshift."
    source: https://docs.aws.amazon.com/quick/latest/userguide/supported-data-sources.html
  - id: saas
    text: "Quick Sight connects to SaaS sources: Jira and ServiceNow directly, and Salesforce, GitHub and Adobe Analytics through OAuth."
    source: https://docs.aws.amazon.com/quick/latest/userguide/supported-data-sources.html
  - id: files
    text: "Quick Sight reads CSV, TSV, JSON, log format and Excel files from Amazon S3 or a local network."
    source: https://docs.aws.amazon.com/quick/latest/userguide/supported-data-sources.html
  - id: on-premises
    text: "To reach a database on premises, Quick Sight uses its own network interface in your Amazon VPC."
    source: https://docs.aws.amazon.com/quick/latest/userguide/supported-data-sources.html
  - id: per-user
    text: "Per-user pricing charges a monthly price for each provisioned reader and suits a known group of users inside an organization."
    source: https://aws.amazon.com/quick/quicksight/pricing/
  - id: capacity
    text: "Capacity pricing sells reader sessions in bulk without provisioning each user, and suits embedded dashboards and audiences that are large or hard to predict."
    source: https://aws.amazon.com/quick/quicksight/pricing/
  - id: session
    text: "A reader session is a 30-minute period; plans are monthly or annual."
    source: https://aws.amazon.com/quick/quicksight/pricing/
cards:
  - id: quicksight-037
    q: "A company embeds Quick Sight dashboards in its public application, and visitors are not known in advance. Which reader pricing fits?"
    a: "**Capacity pricing**. It sells sessions in bulk with no need to provision each reader."
    facts: [capacity]
  - id: quicksight-038
    q: "Fifty employees open Quick Sight dashboards every working day. Which reader pricing is the simpler choice?"
    a: "**Per-user** pricing. The group is known and the monthly cost is predictable."
    facts: [per-user]
  - id: quicksight-039
    q: "Dashboards must combine Salesforce reports with tables in SQL Server. Does Quick Sight need a separate pipeline to read them?"
    a: "Not for access. Quick Sight connects to SQL Server and, through OAuth, to Salesforce."
    facts: [relational, saas]
  - id: quicksight-040
    q: "How long is one reader session in Quick Sight capacity pricing?"
    a: "**30 minutes**."
    facts: [session]
  - id: quicksight-041
    q: "Quick Sight must query a database in a company data center that is not open to the internet. What does it use?"
    a: "A Quick Sight **network interface in your Amazon VPC**, which must be able to reach the data center."
    facts: [on-premises]
---
Quick Sight reads data from many places, not only AWS services, and it has two ways to pay for people who only view dashboards.

### How it works

1. Connect a data source: a database, a query engine, a SaaS application or files.
2. For a private database, connect through a network interface in your VPC.
3. Choose how readers are paid for: a monthly price per reader or sessions bought in bulk.

| Readers | Pricing |
|---|---|
| Known employees | Per user |
| Embedded dashboards, large or unpredictable audience | Capacity |

### Exam cues

- If the question says embed dashboards for many unknown users, think capacity pricing, because readers are not provisioned one by one.
- If the question says analyze Salesforce or Jira data in dashboards, think a Quick Sight SaaS connector, because it reads those sources itself.

### Remember

- One session is 30 minutes.
- Salesforce and GitHub use OAuth. Jira and ServiceNow connect directly.

> **Trap:** Per-user pricing needs a provisioned reader for each viewer. That does not fit anonymous visitors of an embedded dashboard.
