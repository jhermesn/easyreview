---
title: Governed data access for models
level: professional
order: 160
facts:
  - id: synced-all
    text: Everything a Bedrock knowledge base syncs from an S3 data source becomes available to anyone with bedrock:Retrieve permission.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
  - id: lf-filters
    text: Lake Formation data filters restrict columns, rows and cells in query results from engines integrated with Lake Formation.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
  - id: lf-tags
    text: LF-Tags are attached to Data Catalog resources, and principals are granted access by matching tag values.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: metadata-file
    text: For an S3 data source, attributes for a document are supplied in a metadata file named after it with .metadata.json appended.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
  - id: filter-not-auth
    text: A metadata filter shapes query results and does not authorize a request.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-metadata-filtering.html
  - id: kb-lf-role
    text: A Bedrock knowledge base that queries Lake Formation governed data does so with its service role, which needs lakeformation:GetDataAccess.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-prereq-structured.html
  - id: tip
    text: With trusted identity propagation in SageMaker Unified Studio, Lake Formation and S3 Access Grants authorize the individual user, and CloudTrail records that user.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/trusted-identity-propagation.html
  - id: session-tags
    text: Session tags passed when a role is assumed appear as aws:PrincipalTag in requests, where policy conditions can use them.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html
  - id: catalog
    text: The AWS Glue Data Catalog records technical metadata such as location and schema, and links it to business context that you define.
    source: https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html
  - id: lineage
    text: The Data Catalog captures lineage for jobs in SageMaker AI and supported versions of Amazon EMR and AWS Glue, recording the datasets each job read and wrote.
    source: https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html
  - id: catalog-assets
    text: "The Data Catalog can hold metadata from participating AWS services and from external catalogs as assets, enriched with glossary terms, forms and links."
    source: https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html
  - id: object-tags
    text: "S3 object tags are key-value pairs that categorize objects in S3, up to 10 for each object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-tagging.html
  - id: lf-permissions
    text: Lake Formation has its own permissions model that augments IAM and grants fine-grained access with a simple grant or revoke, including to external sources such as Amazon Redshift and Amazon DynamoDB.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html#what-is-lake-formation
  - id: governed-ended
    text: "Support for Lake Formation governed tables ended on December 31, 2024. AWS names Apache Iceberg, Apache Hudi and Delta Lake as the alternatives for ACID transactions."
    source: https://aws.amazon.com/blogs/big-data/deprecation-of-lake-formations-governed-tables-feature/
  - id: open-table-formats
    text: "Lake Formation manages access permissions for open table formats: Apache Iceberg, Apache Hudi and Linux Foundation Delta Lake."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/otf-tutorial.html
cards:
  - id: ai-security-governance-159
    q: A table has Lake Formation row filters. Its rows are exported to S3 text files and indexed into an Amazon Bedrock knowledge base. Do the filters still protect them?
    a: "No. The filters act on **queries through integrated engines**, not on copied text.\nRebuild the rule on the index side."
    trap: true
    facts: [lf-filters, synced-all]
  - id: ai-security-governance-160
    q: Data owners classify tables with LF-Tags. Documents derived from them are indexed for a model. How does the classification reach retrieval?
    a: "Copy it into each document's **metadata** at ingestion and filter on it.\nLF-Tags sit on Data Catalog resources only."
    facts: [lf-tags, metadata-file]
  - id: ai-security-governance-161
    q: An application filters Amazon Bedrock knowledge base results by a department attribute sent by the browser. Is that access control?
    a: "No. A filter **does not authorize**.\nThe server must derive the value from the verified user, and IAM must limit who can call Retrieve."
    trap: true
    facts: [filter-not-auth, synced-all]
  - id: ai-security-governance-162
    q: A text-to-SQL assistant on Amazon Bedrock Knowledge Bases queries Lake Formation tables. All users see the same rows despite different personal rights. Why?
    a: "The query runs with the **knowledge base service role**.\nGrants apply to that role, not to the person asking."
    facts: [kb-lf-role]
  - id: ai-security-governance-163
    q: Analysts use AI tools in SageMaker Unified Studio, and audit must show which person read each Lake Formation table. What fits?
    a: "**Trusted identity propagation**.\nGrants apply to the user, and CloudTrail records that user."
    facts: [tip]
  - id: ai-security-governance-164
    q: An application assumes one IAM role for all users of an AI assistant. How can IAM policies still tell which tenant a request belongs to?
    a: "Pass **session tags** when assuming the role, and condition on `aws:PrincipalTag`."
    facts: [session-tags]
  - id: ai-security-governance-165
    q: A reviewer needs to trace an AI result back to the datasets that an AWS Glue job used to build its source table. What provides this?
    a: "**Lineage in the Glue Data Catalog**, for supported job versions.\nStore the dataset reference with the result."
    facts: [lineage, catalog]
  - id: ai-security-governance-170
    q: "Sources for an AI application include S3 files, databases and an external catalog, and each needs an owner and a license recorded in one place. S3 object tags or the AWS Glue Data Catalog?"
    a: "The **Data Catalog**, with business context on each asset.\nObject tags describe only objects in S3."
    facts: [catalog-assets, object-tags]
  - id: lake-formation-069
    q: "Tables in an Amazon S3 data lake need ACID updates and column-level permissions. What gives each one?"
    a: "An open table format such as **Apache Iceberg** gives the ACID updates.\n**AWS Lake Formation** gives the permissions on the tables."
    trap: true
    facts: [open-table-formats, governed-ended, lf-permissions]
---
A model has no permissions of its own. It can reveal whatever the retrieval or query step was allowed to read, so the user's rights must be enforced at that step.

### How it works

1. Register sources in the Data Catalog with their classification.
2. For live queries, run them as an identity that carries the user, or as a narrow role per tenant.
3. For copied text, carry the classification as metadata and filter on the server.
4. Keep the source reference with each result for lineage.
5. Ask the same question as two users with different rights and compare.

| Retrieval path | Where the rule applies |
|---|---|
| SQL through Lake Formation | Grants and data filters on the querying identity |
| Vector index built from copies | Metadata filter set by the server, plus IAM |
| Assumed role per request | Session tags in policy conditions |

### Exam cues

- If the question says the table permissions do not appear in RAG answers, think the copy lost them, because synced data is open to anyone who can call Retrieve.
- If the question says audit shows only the application role, think identity propagation, because CloudTrail then records the individual user.
- If the question says one role, many tenants, think session tags, because they appear as principal tags that policy conditions can match to the tenant.
- If the question says trace a result to its sources, think Data Catalog lineage, because it records the datasets each job read and wrote.
- If the question says attribution for databases as well as files, think Data Catalog, because object tags exist only in S3.

### Remember

- A metadata filter narrows results and does not authorize.
- Synced S3 data is visible to anyone allowed to call Retrieve.
- LF-Tags attach to Data Catalog resources.

> **Trap:** One broad service role for queries removes the user from both grants and audit.
