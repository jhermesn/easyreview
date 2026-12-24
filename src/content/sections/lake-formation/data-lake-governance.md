---
title: Data lake governance
level: foundational
order: 10
facts:
  - id: what
    text: AWS Lake Formation centrally governs, secures and shares data for analytics and ML, with fine-grained access control for data lake data in Amazon S3 and its metadata in the AWS Glue Data Catalog.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html#what-is-lake-formation
  - id: permissions
    text: Lake Formation has its own permissions model that augments IAM and grants fine-grained access with a simple grant or revoke, including to external sources such as Amazon Redshift and Amazon DynamoDB.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html#what-is-lake-formation
  - id: cross-account
    text: "Lake Formation shares Data Catalog resources with other AWS accounts, organizations or IAM principals in another account using AWS RAM, with fine-grained access to both metadata and the underlying data."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html#cross-account-permissions
  - id: athena-data-access
    text: Athena users querying data registered with Lake Formation need IAM permission for lakeformation:GetDataAccess and Lake Formation permissions on the queried resources.
    source: https://docs.aws.amazon.com/athena/latest/ug/lf-athena-user-permissions.html
  - id: no-charge
    text: "Lake Formation permissions and cross-account sharing have no charge; standard rates apply for integrated services such as Amazon S3 and the AWS Glue Data Catalog."
    source: https://aws.amazon.com/lake-formation/pricing/
  - id: governed-ended
    text: "Support for Lake Formation governed tables ended on December 31, 2024. AWS names Apache Iceberg, Apache Hudi and Delta Lake as the alternatives for ACID transactions."
    source: https://aws.amazon.com/blogs/big-data/deprecation-of-lake-formations-governed-tables-feature/
cards:
  - id: lake-formation-001
    q: A company must let its ML team read only certain columns of customer tables in an S3 data lake. Which AWS service fits?
    a: AWS Lake Formation, which grants fine-grained (table and column level) permissions on data lake data.
    facts: [what, permissions]
  - id: lake-formation-002
    q: Which service centrally governs who can access data cataloged in the AWS Glue Data Catalog?
    a: AWS Lake Formation.
    facts: [what]
  - id: lake-formation-003
    q: Does Lake Formation replace IAM?
    a: "No. Its permissions model augments IAM with fine-grained data access."
    trap: true
    facts: [permissions]
  - id: lake-formation-004
    q: "Which AWS service centrally governs and controls access to data in an Amazon S3 data lake for analytics and machine learning?"
    a: "AWS Lake Formation provides centralized governance and fine-grained access control for data lake data."
    facts: [what]
  - id: lake-formation-005
    q: "How can AWS Lake Formation share AWS Glue Data Catalog tables and underlying Amazon S3 data with another AWS account while keeping fine-grained access control?"
    a: "Use AWS Lake Formation with AWS RAM to share Data Catalog resources across accounts or organizations with fine-grained permissions."
    facts: [cross-account]
  - id: lake-formation-068
    q: "Does AWS Lake Formation charge for each permission grant or shared table?"
    a: "No. Permissions and cross-account sharing are free of charge. Integrated services such as Amazon S3 and the AWS Glue Data Catalog are billed at their own rates."
    facts: [no-charge]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [lake-formation-005]
---
AWS Lake Formation is the governance layer of a data lake: it decides who may see which databases, tables and columns in S3 and the Glue Data Catalog, and shares data safely for analytics and ML.

### How it works

1. Register S3 locations and catalog tables in the AWS Glue Data Catalog.
2. Grant or revoke Lake Formation permissions on databases, tables and columns.
3. Analytics and ML services read only what each principal is allowed to see.

Athena users querying registered data also need the IAM action `lakeformation:GetDataAccess` as well as Lake Formation grants.

### Exam cues

- If the question says fine-grained, centralized access control for a data lake used for ML, think AWS Lake Formation.
- If the question says an Athena user has Lake Formation grants but cannot query registered data, check IAM permission for `lakeformation:GetDataAccess`, because both permissions are required.

### Remember

- Permissions and cross-account sharing are not charged.
- Governs S3 data and Glue Data Catalog metadata.
- Augments IAM with grant and revoke permissions.
- Governed tables ended on December 31, 2024. Use an open table format, such as Apache Iceberg, for ACID transactions.

> **Trap:** The Glue Data Catalog stores metadata; Lake Formation governs access to it.
