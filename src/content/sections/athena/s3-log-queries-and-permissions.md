---
title: S3 log queries and permissions
level: associate
order: 10
revised:
  - date: 2026-12-17
    note: Log query coverage includes Classic Load Balancer and Network Load Balancer datasets.
    cards: []
  - date: 2026-12-03
    note: DuckDB preview workgroups use compute-based pricing and GetQueryResultStream, while engine version 3 retains scan or capacity pricing and GetQueryResultsStream.
    cards: [athena-002]
facts:
  - id: sql
    text: Athena SQL queries data directly in S3 without requiring users to manage query servers.
    source: https://docs.aws.amazon.com/athena/latest/ug/what-is.html
  - id: logs
    text: Athena can query AWS service log datasets including CloudTrail, CloudFront, VPC flow logs,
      and Classic, Application, and Network Load Balancer logs.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-aws-service-logs.html
  - id: catalog
    text: Athena uses the Glue Data Catalog for S3 table metadata such as column and table names.
    source: https://docs.aws.amazon.com/athena/latest/ug/data-sources-glue.html
  - id: schema
    text: Athena table definitions can be created with CREATE TABLE or inferred from S3 data by a Glue
      crawler.
    source: https://docs.aws.amazon.com/athena/latest/ug/data-sources-glue.html
  - id: cloudtrail
    text: A CloudTrail external table defines log fields and an S3 LOCATION pointing at the log files.
    source: https://docs.aws.amazon.com/athena/latest/ug/create-cloudtrail-table.html
  - id: athena-access
    text: Running queries requires permissions for the Athena API actions.
    source: https://docs.aws.amazon.com/athena/latest/ug/security-iam-athena.html
  - id: source-access
    text: Running queries over S3 requires access to the underlying S3 data locations.
    source: https://docs.aws.amazon.com/athena/latest/ug/security-iam-athena.html
  - id: catalog-access
    text: Running queries with Glue catalog resources requires access to the relevant metadata and
      resources.
    source: https://docs.aws.amazon.com/athena/latest/ug/security-iam-athena.html
  - id: s3-output
    text: With a customer-owned results bucket, Athena stores result files in S3 and users need
      permissions to write and retrieve them.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying.html
  - id: override
    text: Enabling Override client-side settings makes Athena workgroup result settings take precedence
      over client settings.
    source: https://docs.aws.amazon.com/athena/latest/ug/query-results-specify-location.html
  - id: managed
    text: Athena managed query results removes the need to provide a customer-owned S3 results bucket.
    source: https://docs.aws.amazon.com/athena/latest/ug/managed-results.html
  - id: managed-date
    text: Athena introduced managed query results in June 2025.
    source: https://docs.aws.amazon.com/athena/latest/ug/release-notes.html
  - id: managed-retention
    text: Athena managed query results remain available for 24 hours.
    source: https://docs.aws.amazon.com/athena/latest/ug/managed-results.html
  - id: managed-deletion
    text: Athena automatically deletes managed query results after their retention period.
    source: https://docs.aws.amazon.com/athena/latest/ug/managed-results.html
  - id: managed-access
    text: Managed result access requires workgroup permissions for GetQueryResults or the engine's
      streaming action. DuckDB workgroups use GetQueryResultStream
      (singular Result); GetQueryResultsStream (plural Results) is unsupported there and is used
      for engine version 3 result streaming.
    source: https://docs.aws.amazon.com/athena/latest/ug/managed-results.html
  - id: kms-source
    text: Reading a KMS-encrypted S3 dataset requires kms:Decrypt permission in addition to Athena and
      S3 access.
    source: https://docs.aws.amazon.com/athena/latest/ug/encryption.html#permissions-for-encrypting-and-decrypting-data
  - id: kms-output
    text: For KMS-encrypted S3 query results, Athena users need kms:GenerateDataKey and kms:Decrypt.
    source: https://docs.aws.amazon.com/athena/latest/ug/encryption.html#permissions-for-encrypting-and-decrypting-data
  - id: encryption-separate
    text: Athena reads encrypted table data using its data encryption settings, independently of the
      result encryption settings.
    source: https://docs.aws.amazon.com/athena/latest/ug/encryption.html
  - id: per-query
    text: An Athena per-query data scan limit cancels a query that exceeds it.
    source: https://docs.aws.amazon.com/athena/latest/ug/workgroups-setting-control-limits-cloudwatch.html
  - id: canceled-charge
    text: Athena canceled queries are charged according to its pricing.
    source: https://docs.aws.amazon.com/athena/latest/ug/workgroups-setting-control-limits-cloudwatch.html
  - id: aggregate
    text: Athena workgroup-wide data scan alerts use CloudWatch alarms and SNS; reaching the threshold
      does not automatically cancel queries.
    source: https://docs.aws.amazon.com/athena/latest/ug/workgroups-setting-control-limits-cloudwatch.html
  - id: s3-bypass
    text: A user with S3 GetObject access to customer-owned result files can read them directly even if
      Athena GetQueryResults is denied.
    source: https://docs.aws.amazon.com/athena/latest/APIReference/API_GetQueryResults.html
  - id: federated
    text: Athena Federated Query uses connectors to query relational, non-relational, object, and custom
      sources outside S3 in place.
    source: https://docs.aws.amazon.com/athena/latest/ug/federated-queries.html
  - id: new-connectors
    text: Starting April 21, 2026, certain newly created Glue Data Catalog federated connectors are
      automatically registered and do not use a Lambda function in the customer account.
    source: https://docs.aws.amazon.com/athena/latest/ug/federated-queries.html
  - id: athena-connectors
    text: Athena data catalog federated connectors, including custom Query Federation SDK connectors,
      require a Lambda function in the customer account.
    source: https://docs.aws.amazon.com/athena/latest/ug/federated-queries.html
  - id: lake
    text: CloudTrail Lake event data store federation exposes metadata through Glue and manages access
      through Lake Formation so Athena can query the events.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-federation.html
  - id: lake-date
    text: CloudTrail Lake closed to new customers starting May 31, 2026; existing customers can continue
      using it.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-federation.html
  - id: on-demand
    text: Athena engine version 3 SQL queries use data-scanned pricing or Capacity Reservations.
      The DuckDB engine preview charges for compute time per query,
      billed per millisecond with a 100-millisecond minimum.
    source: https://aws.amazon.com/athena/pricing/
  - id: schema-fields
    text: A CloudTrail external table declares log field names and data types.
    source: https://docs.aws.amazon.com/athena/latest/ug/create-cloudtrail-table.html
  - id: s3-access-logs
    text: Athena can query S3 server access logs through an external table defined over the log bucket, for example to rank objects by number of requests.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-s3-access-logs.html
  - id: ctas
    text: "Amazon Athena CREATE TABLE AS SELECT (CTAS) writes query output as data files in a specified Amazon S3 location while creating a new table."
    source: https://docs.aws.amazon.com/athena/latest/ug/ctas.html
  - id: quicksight-encrypted-data
    text: "For an Athena dataset used by Amazon QuickSight, authorize access to the S3 bucket and grant the QuickSight IAM role KMS Decrypt permission when the data files use a KMS key."
    source: https://docs.aws.amazon.com/quicksight/latest/user/athena.html#configuring-access-to-amazon-athena
  - id: redshift-spectrum
    text: Amazon Redshift Spectrum runs Redshift SQL queries on external data in S3.
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-external-tables.html
  - id: redshift-serverless-lake
    text: Amazon Redshift Serverless can query data in an S3 data lake without a provisioned Redshift cluster.
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-whatis.html
  - id: error-fields
    text: "CloudTrail fills errorCode and errorMessage only when the request returns an error, and some services put the error in responseElements instead."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html
  - id: workgroup-iam
    text: "An Athena workgroup is a resource with an ARN, so an IAM policy can limit users to running queries in chosen workgroups."
    source: https://docs.aws.amazon.com/athena/latest/ug/workgroups-access.html
  - id: no-transactions
    text: "Athena SQL does not support the statements START TRANSACTION, COMMIT and ROLLBACK."
    source: https://docs.aws.amazon.com/athena/latest/ug/unsupported-ddl.html
  - id: interactive-service
    text: "Athena is an interactive query service that uses standard SQL to analyze data directly in Amazon S3."
    source: https://docs.aws.amazon.com/athena/latest/ug/what-is.html
diagrams:
  - id: athena-s3-query-results
    title: S3 log query with a customer-owned results bucket
    width: 1000
    height: 230
    nodes:
      - id: logs
        label: S3 log objects
        icon: simple-storage-service
        sub: source read permissions
        x: 30
        y: 75
        w: 270
        h: 86
        tone: storage
      - id: athena
        label: Athena SQL
        icon: athena
        sub: catalog table definition
        x: 360
        y: 75
        w: 270
        h: 86
        tone: database
      - id: results
        label: S3 query results
        icon: simple-storage-service
        sub: result write permissions
        x: 690
        y: 75
        w: 270
        h: 86
        tone: storage
    edges:
      - from: logs
        to: athena
        step: 1
      - from: athena
        to: results
        step: 2
    steps:
      - Athena reads log objects using the catalog table definition.
      - Athena writes output to the configured customer-owned S3 result location.
cards:
  - id: athena-027
    q: "An operator needs SQL analysis of VPC flow logs stored in Amazon S3 without managing query servers or a data warehouse. Which AWS service should the operator use?"
    a: "Use Amazon Athena to query the VPC flow log dataset in S3."
    facts: ["sql", "logs"]
  - id: athena-001
    q: A team needs SQL analysis of CloudTrail trail logs stored in S3. How can it use Athena?
    a: Define an external table with the CloudTrail fields and the S3 log location, then run SQL
      queries. Existing CloudTrail Lake customers can also federate an event data store through Glue
      and Lake Formation.
    facts:
      - sql
      - cloudtrail
      - lake
      - lake-date
  - id: athena-002
    q: A team needs ad hoc SQL queries over ALB, CloudTrail, or VPC flow logs in S3 without managing
      servers. Which service fits?
    a: Athena SQL, with log table definitions in the Glue Data Catalog. Engine version 3 offers
      data-scanned pricing or Capacity Reservations; the DuckDB preview charges for compute time.
    facts:
      - sql
      - logs
      - catalog
      - on-demand
  - id: athena-004
    q: An Athena user can start queries but cannot read S3 logs or write S3 query results. Which
      permissions should the team review?
    a: Review source S3 access, result-bucket write and read permissions, Glue catalog access, and
      relevant KMS permissions. Athena API permission alone does not grant data access.
    facts:
      - athena-access
      - source-access
      - catalog-access
      - s3-output
      - kms-source
      - kms-output
  - id: athena-005
    q: "A security team needs SQL analysis of CloudTrail logs stored in Amazon S3 without managing query servers. Which service fits?"
    a: "Use Amazon Athena to query the logs directly in S3."
    facts:
      - sql
      - logs
  - id: athena-006
    q: "How can a team prepare CloudTrail logs in Amazon S3 for analysis with Amazon Athena?"
    a: "Create an external table with the log fields and an S3 LOCATION pointing to the log files."
    facts:
      - cloudtrail
      - schema-fields
  - id: athena-007
    q: "A team wants to rank S3 objects by request count using server access logs. How can Amazon Athena help?"
    a: "Create an external table over the log bucket and query the logs with Athena."
    facts:
      - s3-access-logs
  - id: athena-008
    q: A team denies Athena GetQueryResults but users can still retrieve files from its S3 results
      bucket. Why?
    a: Their S3 GetObject access still allows direct file retrieval. Restrict the S3 result location as
      well as Athena API access.
    facts:
      - s3-bypass
    trap: true
  - id: athena-009
    q: "An Athena user can call the query API but cannot analyze encrypted logs in Amazon S3. What access should the team check?"
    a: "Check access to the S3 data and relevant Glue catalog resources, plus kms:Decrypt for the encrypted dataset."
    facts:
      - source-access
      - catalog-access
      - kms-source
  - id: athena-010
    q: An Athena query reads data encrypted with one KMS key and writes results encrypted with another.
      Which keys must be authorized?
    a: Authorize decrypt access to the data key and the required GenerateDataKey and Decrypt access for
      the result key. Data and output encryption settings are separate.
    facts:
      - kms-source
      - kms-output
      - encryption-separate
  - id: athena-018
    q: A team wants the cheapest way to find which S3 objects get the most requests, using the bucket's server access logs. What fits?
    a: Athena with an external table over the access log bucket, then a SQL query that counts requests per object key.
    facts: [s3-access-logs]
  - id: athena-025
    q: "A security team uses Amazon Athena CREATE TABLE AS SELECT to prepare a derived log dataset. Does this operation only create metadata?"
    a: "No. CTAS creates a table and writes query output as data files in the specified S3 location."
    trap: true
    facts: [ctas]
  - id: athena-026
    q: "Amazon QuickSight cannot read a KMS-encrypted Amazon Athena dataset in S3. Which access should the team check?"
    a: "S3 bucket access and KMS Decrypt permission for the QuickSight IAM role. The encrypted files require key authorization as well as data access."
    facts: [quicksight-encrypted-data]
  - id: athena-028
    q: Can Amazon Redshift Serverless query an Amazon S3 data lake without a provisioned cluster?
    a: Yes. Redshift Serverless can query S3 data lake data without a provisioned cluster.
    facts: [redshift-serverless-lake]
  - id: athena-029
    q: "A developer needs to investigate requests recorded in Classic Load Balancer and Network Load Balancer logs stored in Amazon S3. Which Amazon Athena capability fits?"
    a: "Query the load balancer log datasets with Athena. AWS documents queries for both Classic Load Balancer and Network Load Balancer logs."
    facts: [logs]
  - id: athena-101
    q: "An Amazon Athena query must list only the failed API calls in a CloudTrail log table. Which filter fits?"
    a: "Rows where `errorCode` is not null. The field is filled only when the request returned an error."
    facts: [error-fields]
  - id: athena-102
    q: "Two teams use Amazon Athena in one account, and each must run queries only with its own settings and result location. What enforces this?"
    a: "One workgroup for each team, plus IAM policies that allow query actions only on the ARN of the team's workgroup."
    facts: [workgroup-iam]
  - id: athena-103
    q: "Does Amazon Athena SQL support transactions with `COMMIT` and `ROLLBACK`?"
    a: "No. Athena analyzes data in Amazon S3 and has no such statements.\nUse a relational database such as Amazon Aurora for transactions."
    trap: true
    facts: [no-transactions, interactive-service]
---
Athena runs SQL, the language used to select and aggregate table data, directly over logs stored in S3. It is serverless: you do not manage the query servers. A table supplies the schema, meaning field names and types, while the log objects stay in S3.

### How it works

1. Store supported logs in S3. Athena documentation covers CloudTrail, CloudFront, VPC flow logs, and Classic, Application, and Network Load Balancer logs.
2. Define a table in the Glue Data Catalog, the metadata store for table definitions. Create it with SQL or use a Glue crawler, which infers the schema from data. For CloudTrail, point the external table LOCATION at the log files.
3. Authorize Athena API calls, the source data, and catalog resources. Identity and Access Management (IAM) policies govern these permissions. If keys from KMS, AWS's encryption-key service, protect the data, authorize the keys too.
4. When preparing a derived dataset with CREATE TABLE AS SELECT (CTAS), account for the query output data files it writes to S3 as well as the new table. For a QuickSight dataset, authorize its S3 bucket and grant the QuickSight IAM role KMS Decrypt permission for encrypted files.
5. Select result storage through a workgroup, the query configuration and access boundary. Use a customer-owned S3 result location or Athena managed results.
6. Run SQL and choose the engine's pricing model. Engine version 3 offers data-scanned pricing or Capacity Reservations. The DuckDB preview charges for compute time per query, billed per millisecond with a 100-millisecond minimum.

| Access boundary | What to authorize |
|---|---|
| Athena | Query actions and workgroup access |
| Source S3 objects | Read access to the log data |
| Glue Data Catalog | Access to the database and table metadata |
| Customer-owned results bucket | Write and read access to result files |
| KMS-encrypted data and S3 results | Decrypt for data; GenerateDataKey and Decrypt for results |

Workgroup Override client-side settings enforces its result configuration. A per-query scan limit cancels an oversized query, which still incurs charges. A workgroup-wide scan alert uses CloudWatch and SNS without automatically canceling queries.

Managed query results became available in June 2025. This option needs no customer-owned results bucket and deletes results after 24 hours. Authorize GetQueryResults on the workgroup for paginated retrieval. For streaming, engine version 3 uses GetQueryResultsStream (plural Results); DuckDB workgroups use GetQueryResultStream (singular Result) and do not support the plural action.

Federated queries use connectors to read supported sources outside S3 in place. Since April 21, 2026, certain newly created Glue Data Catalog connectors use no Lambda function in your account. Athena data catalog connectors, including custom connectors, still require one. For existing CloudTrail Lake customers, event data store federation uses Glue metadata and Lake Formation access control. CloudTrail Lake closed to new customers on May 31, 2026.

### Exam cues

- If the question says query an S3 data lake with Amazon Redshift without provisioning a cluster, think Redshift Serverless, because it provides serverless warehouse capacity.
- If the question says query S3 data from Amazon Redshift, think Redshift Spectrum, because Redshift SQL can query external tables.
- If the question says occasional SQL over S3 service logs without servers, think Athena, because it queries those objects through table definitions.
- If the question says access denied despite Athena permissions, think source data, catalog, results, and KMS permissions, because query permission alone does not grant those other accesses.
- If the question says query supported databases outside S3 in place, think Federated Query, because its connectors access external sources.
- If the question says cancel a query that scans too much, think per-query limit, because aggregate workgroup alerts only notify.
- If the question says find failed or denied API calls in CloudTrail logs with Athena, think a filter on errorCode, because it is empty for successful calls.

### Remember

- CTAS creates a new table and writes data files to S3.
- KMS-encrypted source data requires kms:Decrypt.
- KMS-encrypted S3 results require kms:GenerateDataKey and kms:Decrypt.
- Managed results expire after 24 hours.
- DuckDB preview SQL is billed by compute time; engine version 3 offers data-scanned pricing or Capacity Reservations.
- DuckDB streaming uses GetQueryResultStream (singular Result), not GetQueryResultsStream.
- Workgroup result settings override clients only when Override client-side settings is enabled.
- Athena has no `START TRANSACTION`, `COMMIT` or `ROLLBACK`.

> **Trap:** Denying GetQueryResults does not block direct access to customer-owned S3 result files. A user with S3 GetObject can still read those files.
