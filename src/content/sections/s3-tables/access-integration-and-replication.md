---
title: Access, integration and replication
level: associate
order: 20
facts:
  - id: actions
    text: S3 Tables authorization uses s3tables actions, including GetTableData and PutTableData, even when clients perform supported S3 object API operations.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-setting-up.html
  - id: policies
    text: Resource policies can grant access at table bucket or table scope, including access for principals in other accounts.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-resource-based-policies.html
  - id: catalog
    text: Analytics integration creates s3tablescatalog in Glue Data Catalog and populates objects for table buckets, namespaces and tables.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-integrating-aws.html
  - id: authorization
    text: As of December 2026, S3 Tables analytics integration uses IAM by default; choosing Lake Formation adds Lake Formation grants alongside IAM access controls.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-integrating-aws.html
  - id: lowercase
    text: Capital letters in table names or column definitions prevent Glue Data Catalog and Lake Formation support, making the table unavailable to integrated engines such as Athena.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-integrating-aws.html
  - id: external
    text: Open-source engines can access S3 Tables through the S3 Tables Iceberg REST endpoint or the S3 Tables catalog integration for Iceberg.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-buckets.html
  - id: kms
    text: An SSE-KMS key used for an S3 table must authorize S3 Tables maintenance.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-create.html
  - id: kms-read
    text: A role accessing SSE-KMS encrypted tables through integrated analytics services needs permission to use the KMS key.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-integrating-aws.html
  - id: replicas
    text: "S3 Tables replication creates read-only copies across table buckets, Regions or accounts and commits snapshots, metadata and data in source order; a disassociated replica becomes a standalone writable table."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-replication-tables.html
  - id: independent
    text: Replica snapshot retention is independent of source retention, so a replica can retain historical snapshots longer than the source.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-replication-tables.html
  - id: encryption
    text: "Table buckets use SSE-S3 by default; SSE-KMS is available with customer managed keys, not AWS managed keys."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-encryption.html
  - id: firehose
    text: "Data Firehose can stream records into S3 tables after the analytics integration is set up and its service role is granted permissions on the tables."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-integrating-firehose.html
  - id: replica-uses
    text: "AWS lists lower read latency near users, compliance copies in chosen Regions or accounts, analytics gathered in one Region, and test copies as uses for S3 Tables replication."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-replication-tables.html
  - id: two-endpoints
    text: "For access to S3 Tables from a VPC, AWS recommends two endpoints: a gateway or interface endpoint for S3, which carries reads and writes of data and metadata files, and an interface endpoint for S3 Tables, which carries bucket and table operations."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-VPC.html
cards:
  - id: s3-tables-009
    q: An IAM policy allows s3 object actions but an Amazon S3 Tables client cannot read table data. Which permission namespace should be checked?
    a: s3tables. Reading table objects uses s3tables:GetTableData authorization.
    facts: [actions]
  - id: s3-tables-010
    q: How can an Amazon S3 table owner grant another account access to a table resource?
    a: Use a table or table bucket resource policy for the intended scope and principal.
    facts: [policies]
  - id: s3-tables-011
    q: What catalog does Amazon S3 Tables analytics integration create in AWS Glue Data Catalog?
    a: s3tablescatalog, containing catalog objects for buckets, namespaces and tables.
    facts: [catalog]
  - id: s3-tables-012
    q: Does every Amazon S3 Tables analytics integration require Lake Formation grants?
    a: No. IAM is the default access model. Lake Formation grants apply when that integration mode is selected.
    trap: true
    facts: [authorization]
  - id: s3-tables-013
    q: An integrated Amazon S3 table contains uppercase column names and is unavailable in Athena. What should be corrected?
    a: Use lowercase table and column names. Uppercase definitions are unsupported by Glue Data Catalog and Lake Formation.
    facts: [lowercase]
  - id: s3-tables-014
    q: An SSE-KMS encrypted Amazon S3 table allows user queries but needs automatic maintenance. What key permission must also exist?
    a: Permission for S3 Tables to use the key for automatic maintenance.
    facts: [kms]
  - id: s3-tables-015
    q: Can applications write directly to an Amazon S3 Tables replica while replication remains attached?
    a: No. Replicas are read-only. Disassociate a replica to make it a standalone writable table.
    trap: true
    facts: [replicas]
  - id: s3-tables-016
    q: Can an Amazon S3 Tables replica keep historical snapshots longer than its source?
    a: Yes. Replica snapshot retention is independent of the source's retention.
    facts: [independent]
  - id: s3-tables-019
    q: "A policy requires a KMS key for an Amazon S3 table bucket. Can the AWS managed key be used?"
    a: "No. Use a customer managed key.\nSSE-S3 is the default, and AWS managed keys are not supported."
    facts: [encryption]
    trap: true
  - id: s3-tables-020
    q: "Events must stream into an Amazon S3 table without custom consumer code. What fits, and what must be in place?"
    a: "Amazon Data Firehose.\nIntegrate the table bucket with analytics services and grant the Firehose role access to the table."
    facts: [firehose]
  - id: s3-tables-024
    q: "Instances in a private subnet reach Amazon S3 through a gateway endpoint, but creating tables in Amazon S3 Tables fails. What is missing?"
    a: "An interface endpoint for S3 Tables. The S3 endpoint carries only the file reads and writes; table operations use the S3 Tables endpoint."
    facts: [two-endpoints]
  - id: s3-tables-025
    q: "Each Region writes to its own Amazon S3 table, and analysts need one report over all of them. What avoids queries across Regions?"
    a: "S3 Tables replication into one central Region. The replicas are read-only and keep the order of source updates."
    facts: [replica-uses, replicas]
---
S3 Tables access combines table permissions with the catalog and query engine integration. Replication distributes read-only tables while preserving the order of table updates.

### How it works

1. Grant the required s3tables actions with identity and resource policies.
2. Integrate the table buckets into Glue Data Catalog for analytics discovery.
3. Use IAM access controls, or add Lake Formation grants when that mode is selected. Ensure encrypted-table access also has KMS permissions.
4. Configure replication when readers need copies in other buckets, Regions or accounts.

| Access path | What to check | Boundary |
|---|---|---|
| Integrated analytics engine | s3tablescatalog and engine permissions | IAM by default; Lake Formation is optional |
| External Iceberg engine | REST endpoint or catalog integration | Table permissions still apply |
| Replicated table | Destination access and retention | Read-only until disassociated |
| Private access from a VPC | Endpoints for both S3 and S3 Tables | A gateway endpoint serves only S3 |

### Exam cues

- If the question says an S3 table is missing from Athena, think integration and lowercase definitions, because the catalog must discover a supported table.
- If the question says access denied with Lake Formation integration, think both IAM permissions and Lake Formation grants, because both determine access in that mode.
- If the question says distribute consistent read copies across Regions, think S3 Tables replication, because metadata, data and snapshots are committed in source order.
- If the question says stream records into a table bucket, think Data Firehose with the analytics integration enabled.
- If the question says private access to S3 Tables from a VPC, think two endpoints, because file traffic goes to S3 and table operations go to S3 Tables.

### Remember

- Permission actions use the s3tables namespace.
- A KMS key must allow maintenance as well as the intended user access.
- Replica history retention can differ from source retention.
- Default encryption is SSE-S3; SSE-KMS needs a customer managed key.

> **Trap:** Replication does not create a second concurrent writer. Disassociating a replica makes it independently writable and removes it from replication.
