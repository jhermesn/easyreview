---
title: "Federated queries and zero-ETL"
level: associate
order: 980
facts:
  - id: federation
    text: "Federated queries combine live data in RDS or Aurora PostgreSQL and MySQL with Redshift and S3 data."
    source: https://docs.aws.amazon.com/redshift/latest/dg/federated-overview.html
  - id: source-work
    text: "Federation reads source metadata over a leader-node connection, pushes predicates and part of the computation into the operational database, and then compute nodes retrieve the result rows."
    source: https://docs.aws.amazon.com/redshift/latest/dg/federated-overview.html
  - id: zero-etl
    text: "Zero-ETL performs an initial load and then managed replication into Redshift rather than requiring a custom ETL pipeline."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html
  - id: sources
    text: "As of December 2026, Redshift zero-ETL sources include Aurora, RDS, DynamoDB and supported applications, with availability depending on the source and Region."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html
  - id: destination
    text: "A zero-ETL destination database is created from an integration inside the target provisioned warehouse or Serverless workgroup."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html
  - id: relational-latency
    text: "Aurora zero-ETL makes source data available for analytics in near real time."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.html
  - id: dynamo-latency
    text: "DynamoDB zero-ETL exports the table initially and then sends incremental exports every 15 to 30 minutes; it requires point-in-time recovery on the source."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/RedshiftforDynamoDB-zero-etl.html
  - id: dynamo-boundaries
    text: "DynamoDB zero-ETL requires source and Redshift target in the same Region and a resource policy granting replication access to the table."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/RedshiftforDynamoDB-zero-etl.html
  - id: glue
    text: "AWS Glue zero-ETL supports DynamoDB and supported SaaS applications as sources for analytics destinations including Redshift and a SageMaker lakehouse."
    source: https://docs.aws.amazon.com/glue/latest/dg/zero-etl-using.html
  - id: setup
    text: "Federation needs network access from Redshift to the database, database credentials in a Secrets Manager secret, and an IAM role attached to the warehouse that can use the secret, referenced by an external schema."
    source: https://docs.aws.amazon.com/redshift/latest/dg/getting-started-federated.html
  - id: replica
    text: "AWS advises pointing a federated external schema at a read-only replica endpoint to reduce the impact on the primary database."
    source: https://aws.amazon.com/blogs/big-data/amazon-redshift-federated-query-best-practices-and-performance-considerations/
  - id: target
    text: "A zero-ETL target must be Redshift Serverless or an RA3 or RG cluster, encrypted if provisioned, with case sensitivity enabled; the destination database is read-only, so tables and views cannot be created in it."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl.reqs-lims.html
  - id: rds-sources
    text: "Database sources for Redshift zero-ETL are Aurora MySQL and PostgreSQL, RDS for MySQL, PostgreSQL and Oracle, DynamoDB, Oracle Database@AWS, and self-managed MySQL, PostgreSQL, SQL Server and Oracle."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html
  - id: consolidate
    text: "Zero-ETL integrations from several RDS databases can share one target warehouse, so data of many applications is analyzed together."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/zero-etl.html
  - id: read-only
    text: "Federated queries only read the external database, and they do not let RDS or Aurora query Redshift; the source can charge for the I/O it serves, as Aurora does."
    source: https://docs.aws.amazon.com/redshift/latest/dg/federated-limitations.html
  - id: filtering
    text: "A data filter on an Aurora zero-ETL integration includes or excludes chosen databases and tables, so only relevant data is replicated; it cannot filter columns or rows."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.filtering.html
cards:
  - id: redshift-076
    q: "An Amazon Redshift report needs occasional access to live RDS PostgreSQL rows without a replicated analytical copy. Which feature fits?"
    a: "Federated queries, which read live operational data alongside warehouse data."
    facts: [federation]
  - id: redshift-077
    q: "Do Amazon Redshift federated queries leave all query computation inside Redshift?"
    a: "No. Predicates and some computation run in the source database, so consider its workload."
    facts: [source-work]
    trap: true
  - id: redshift-078
    q: "Analytics needs an ongoing operational-data copy in Amazon Redshift without a custom replication pipeline. What fits?"
    a: "A supported zero-ETL integration, which performs an initial load and replicates later changes."
    facts: [zero-etl]
  - id: redshift-079
    q: "An Amazon Redshift report needs DynamoDB changes within a few seconds. Does a DynamoDB zero-ETL integration deliver them that fast?"
    a: "No. It sends incremental exports every 15 to 30 minutes."
    trap: true
    facts: [dynamo-latency]
  - id: redshift-080
    q: "Which recovery feature must be enabled on a DynamoDB source for its Amazon Redshift zero-ETL integration?"
    a: "Point-in-time recovery on the source table."
    facts: [dynamo-latency]
  - id: redshift-081
    q: "Can a DynamoDB zero-ETL integration target Amazon Redshift in another Region?"
    a: "No. The source table and Redshift target must be in the same Region."
    facts: [dynamo-boundaries]
    trap: true
  - id: redshift-082
    q: "What database must be created inside an Amazon Redshift zero-ETL target to expose integrated data?"
    a: "A destination database created from the integration."
    facts: [destination]
  - id: redshift-083
    q: "A supported SaaS application must feed an Amazon Redshift or SageMaker lakehouse destination through managed ingestion. Which integration family should be checked?"
    a: "AWS Glue zero-ETL, checking support for the particular application and destination."
    facts: [glue]
  - id: redshift-127
    q: "An Amazon Redshift federated query to Aurora PostgreSQL needs database credentials and connectivity. What must be set up?"
    a: "A network path, a Secrets Manager secret, an IAM role that can use it and an external schema.\nReporting load can point at a read replica."
    facts: [setup, replica]
  - id: redshift-128
    q: "Can transformation views be created inside the destination database of an Amazon Redshift zero-ETL integration?"
    a: "No. The destination database is read-only.\nAlso check the target: Serverless, RA3 or RG, with case sensitivity enabled."
    facts: [target]
    trap: true
  - id: redshift-141
    q: "Orders are in RDS for PostgreSQL and billing is in RDS for Oracle. Both must be analyzed in Amazon Redshift without a custom pipeline. Does zero-ETL cover them?"
    a: "Yes. Both engines are supported zero-ETL sources, and several integrations can target the same Redshift warehouse."
    facts: [rds-sources, consolidate]
  - id: redshift-142
    q: "Can an Amazon RDS for SQL Server database be the source of an Amazon Redshift zero-ETL integration?"
    a: "**No**. SQL Server is a listed source only when it is self-managed.\nRDS for MySQL, PostgreSQL and Oracle are supported."
    trap: true
    facts: [rds-sources]
  - id: redshift-200
    q: "Can an Amazon Redshift federated query update rows in the Aurora database it reads?"
    a: "No. Federated queries are **read only**. Writes go to Aurora directly."
    trap: true
    facts: [read-only]
  - id: redshift-201
    q: "An Aurora zero-ETL integration copies every table to Amazon Redshift, but analysts query only a few of them. How can the integration replicate less?"
    a: "A **data filter** on the integration that includes only those tables.\nIt works on databases and tables, not on columns or rows."
    facts: [filtering]
---
Amazon Redshift federation reads live operational data during a query. Zero-ETL maintains an analytical copy through managed replication. Choose according to freshness needs and where query work should run.

### How it works

1. For federation, connect the network, store credentials in Secrets Manager, attach an IAM role and create an external schema for the RDS or Aurora source.
2. Account for pushed-down work on the source, and prefer a read replica for reporting load.
3. For zero-ETL, select a supported source and target, configure the integration, and create its destination database in Redshift.
4. Check source-specific cadence and prerequisites. DynamoDB needs point-in-time recovery and replicates incremental exports in batches.

| Approach | Data access | Check before choosing |
| --- | --- | --- |
| Federation | Live source query | Source workload and connectivity |
| Relational zero-ETL | Managed analytical copy | Source and Region support |
| DynamoDB zero-ETL | Initial and incremental exports | PITR and batch cadence |
| Glue zero-ETL | Supported operational or application source | Connector and destination support |

### Exam cues

- If the question says occasional queries on live operational rows, think federation, because rows are retrieved while the query runs.
- If the question says analytics over a managed replicated copy, think zero-ETL, because it handles the load and subsequent replication.
- If the question says replicate only some tables with zero-ETL, think a data filter on the integration, because it includes or excludes databases and tables.

### Remember

- Aurora zero-ETL provides near real-time analytics.
- RDS sources: MySQL, PostgreSQL and Oracle. Several integrations can feed one warehouse.
- A zero-ETL destination database is read-only; the target needs case sensitivity and, if provisioned, encryption.
- DynamoDB incremental replication runs every 15 to 30 minutes.
- DynamoDB requires point-in-time recovery and a same-Region target.
- Federated queries are read only and go one way, from Redshift to the source.

> **Trap:** Zero-ETL is not one latency guarantee. DynamoDB sends its changes in batches, every 15 to 30 minutes.
