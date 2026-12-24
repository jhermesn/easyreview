---
title: "Query results, encryption and bucket access"
level: associate
order: 15
facts:
  - id: result-location
    text: "Before the first query in a Region, Athena needs a query result location in S3 or a workgroup that sets it, because Athena no longer creates a default location."
    source: https://docs.aws.amazon.com/athena/latest/ug/query-results-specify-location.html
  - id: own-history
    text: "Each Athena workgroup has its own query history and list of saved queries, and it can enforce the result location and encryption for all its queries."
    source: https://docs.aws.amazon.com/athena/latest/ug/workgroups-manage-queries-control-costs.html
  - id: supported
    text: "Athena supports SSE-S3, SSE-KMS and CSE-KMS for datasets and for query results in S3, and AWS recommends SSE-KMS."
    source: https://docs.aws.amazon.com/athena/latest/ug/encryption.html
  - id: unsupported
    text: "Athena does not support SSE-C, client-side encryption with a client-managed key, or asymmetric keys."
    source: https://docs.aws.amazon.com/athena/latest/ug/encryption.html
  - id: inserts
    text: "Data that Athena inserts into a table with encrypted data is encrypted with the settings of the query results, not with those of the table."
    source: https://docs.aws.amazon.com/athena/latest/ug/encryption.html
  - id: tls
    text: "Athena uses TLS between itself and S3 and between itself and client applications, including results that stream to JDBC and ODBC clients."
    source: https://docs.aws.amazon.com/athena/latest/ug/encryption-in-transit.html
  - id: secure-transport
    text: "AWS advises allowing only HTTPS connections to the buckets with the `aws:SecureTransport` condition in their policies."
    source: https://docs.aws.amazon.com/athena/latest/ug/encryption-in-transit.html
  - id: other-account
    text: "When Athena users belong to a different account than the S3 bucket, the bucket owner grants them access with a bucket policy; access to a Glue Data Catalog of another account is set up separately."
    source: https://docs.aws.amazon.com/athena/latest/ug/cross-account-permissions.html
  - id: duckdb-results
    text: "Query results that a DuckDB workgroup writes to your S3 bucket can be encrypted with SSE-S3 or SSE-KMS only, not with CSE-KMS."
    source: https://docs.aws.amazon.com/athena/latest/ug/encryption.html
cards:
  - id: athena-087
    q: "The first Amazon Athena query in a new Region fails before it runs. Which setting is usually missing?"
    a: "A **query result location** in S3, or a workgroup that sets one. Athena does not create a default location anymore."
    facts: [result-location]
  - id: athena-088
    q: "S3 objects are encrypted with customer-provided keys (SSE-C). Can Amazon Athena query them?"
    a: "No. Athena supports SSE-S3, SSE-KMS and CSE-KMS, not SSE-C."
    trap: true
    facts: [unsupported, supported]
  - id: athena-089
    q: "Every Amazon Athena user of a team must store results encrypted with SSE-KMS, whatever the client sets. How is that enforced?"
    a: "With the settings of their **workgroup**, enforced over client settings. The workgroup fixes both result location and encryption."
    facts: [own-history, supported]
  - id: athena-090
    q: "Analysts in account A query a bucket of account B with Amazon Athena. What must account B do?"
    a: "Allow account A or its role in the **bucket policy**. A shared Glue Data Catalog needs its own cross-account access."
    facts: [other-account]
  - id: athena-091
    q: "How can a bucket owner make sure that nobody reads the data behind Amazon Athena over an unencrypted connection?"
    a: "Allow only HTTPS with the `aws:SecureTransport` condition in the bucket policy. Athena itself already uses TLS to S3."
    facts: [secure-transport, tls]
  - id: athena-092
    q: "Does Amazon Athena INSERT INTO encrypt the new files with the same key as the existing table data?"
    a: "Not necessarily. It uses the encryption settings of the **query results**."
    trap: true
    facts: [inserts]
---
Every Athena query reads from a bucket and leaves a result somewhere. Three questions decide the setup: where the results go, how data and results are encrypted, and who owns the bucket that is read.

### How it works

1. Before the first query, choose a result location in S3, or a workgroup that sets one. A workgroup with managed results needs no bucket of yours.
2. Choose the encryption of the results, and enforce it for everyone with the settings of the workgroup.
3. For data in a bucket of another account, the bucket owner allows your account or role in the bucket policy.
4. Require encrypted connections with a bucket policy condition on `aws:SecureTransport`.

| Encryption option | Works with Athena |
| --- | --- |
| SSE-S3 | Yes, for data and results |
| SSE-KMS | Yes, for data and results, and the one AWS recommends |
| CSE-KMS | Yes, but not for results of DuckDB workgroups |
| SSE-C | No |
| Client-side with your own key outside KMS | No |

### Exam cues

- If the question says Athena cannot run any query in a new account or Region, think the query result location, because Athena needs one before the first query.
- If the question says an Athena user of one account reads a bucket of another, think a bucket policy, because the bucket owner must grant the access.
- If the question says enforce encryption of Athena results for a team, think workgroup settings, because they can override client settings.
- If the question says encryption in transit for Athena, think TLS plus `aws:SecureTransport`, because the condition blocks requests without it.

### Remember

- Supported: SSE-S3, SSE-KMS and CSE-KMS. Not SSE-C.
- DuckDB workgroups: SSE-S3 or SSE-KMS only for results.
- Each workgroup has its own query history.

> **Trap:** The encryption of the results and the encryption of the source data are separate settings. Encrypted results do not mean encrypted source data.
