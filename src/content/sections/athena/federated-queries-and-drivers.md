---
title: Federated queries and drivers
level: associate
order: 40
facts:
  - id: source-query
    text: "Athena Federated Query runs SQL across S3, relational, nonrelational and custom sources, reading them in place (DynamoDB, Redshift, DocumentDB, OpenSearch, CloudWatch Logs and more) or extracting into S3; writes such as INSERT INTO to the source are not supported."
    source: https://docs.aws.amazon.com/athena/latest/ug/federated-queries.html
  - id: connector-choice
    text: From April 21, 2026, certain new Glue Data Catalog connectors need no Lambda function in the customer account; Athena data catalog connectors, including custom SDK connectors, still require one.
    source: https://docs.aws.amazon.com/athena/latest/ug/federated-queries.html
  - id: connection-name
    text: A Glue connection stores source connection information, and its data source name is used to reference the source in SQL.
    source: https://docs.aws.amazon.com/athena/latest/ug/connect-to-a-data-source.html
  - id: predicate-support
    text: "The DynamoDB connector pushes supported predicates and LIMIT to DynamoDB; hash-key predicates can use Query calls, other cases use Scan calls that can consume substantial read capacity."
    source: https://docs.aws.amazon.com/athena/latest/ug/connectors-dynamodb.html
  - id: federated-views
    text: Athena can create and query views over federated sources; their definitions are stored in Glue rather than in the source database.
    source: https://docs.aws.amazon.com/athena/latest/ug/federated-queries.html
  - id: hive-metadata
    text: The external Hive metastore connector uses Lambda to reach a private VPC metastore and lets Athena query S3 datasets without migrating their metadata into Glue.
    source: https://docs.aws.amazon.com/athena/latest/ug/connect-to-data-source-hive.html
  - id: spill-files
    text: The external Hive metastore connector writes responses too large for Lambda to an S3 spill location; Athena reads them there and does not remove the files automatically.
    source: https://docs.aws.amazon.com/athena/latest/ug/connect-to-data-source-hive.html
  - id: proxy-metadata
    text: Athena JDBC connections for federated sources or an external Hive metastore must include MetadataRetrievalMethod=ProxyAPI.
    source: https://docs.aws.amazon.com/athena/latest/ug/federated-queries.html
  - id: driver-selection
    text: Athena JDBC 3.x can read query results directly from S3; JDBC 4.x supports both engine version 3 and DuckDB workgroups.
    source: https://docs.aws.amazon.com/athena/latest/ug/connect-with-jdbc.html
  - id: lambda-setup
    text: "A Lambda connector such as MySQL needs a VPC and security group set up for the database, an S3 spill bucket, and Secrets Manager (recommended for credentials), reached from the VPC by internet access or an endpoint."
    source: https://docs.aws.amazon.com/athena/latest/ug/connectors-mysql.html
  - id: driver-access
    text: "JDBC and ODBC driver credentials need IAM permissions for Athena and its S3 buckets, and the drivers support SAML 2.0 federation through identity providers such as Okta or AD FS."
    source: https://docs.aws.amazon.com/athena/latest/ug/policy-actions.html
  - id: driver-idc
    text: "Athena JDBC and ODBC drivers support single sign-on through IAM Identity Center, propagating the user's identity and permissions to Athena from tools such as Power BI or Tableau."
    source: https://docs.aws.amazon.com/athena/latest/ug/jdbc-v3-driver.html
  - id: jdbc-java
    text: "The Athena JDBC driver is a set of Java .jar files that a custom Java application needs on its classpath."
    source: https://docs.aws.amazon.com/athena/latest/ug/jdbc-v3-driver-getting-started.html
  - id: odbc-dsn
    text: "The Athena ODBC driver is installed on the client computer, where SQL tools connect through a configured data source name (DSN)."
    source: https://docs.aws.amazon.com/athena/latest/ug/odbc-v2-driver-getting-started-windows.html
  - id: fine-grained
    text: "Connectors registered as a Glue Data Catalog, such as Redshift, DynamoDB, MySQL and Snowflake, can use Lake Formation fine-grained access control."
    source: https://docs.aws.amazon.com/athena/latest/ug/register-connection-as-gdc.html
  - id: cross-account
    text: "A Lambda connector can be shared with another account, whose users need permission to invoke the function and read the spill bucket; sources registered in the Glue Data Catalog use its cross-account features instead."
    source: https://docs.aws.amazon.com/athena/latest/ug/xacct-fed-query-enable.html
  - id: passthrough
    text: "A passthrough query sends a full query in the language of the source to run there; it is read only and works neither with sources registered as a Glue Data Catalog nor with Lake Formation fine-grained control."
    source: https://docs.aws.amazon.com/athena/latest/ug/federated-query-passthrough.html
cards:
  - id: athena-037
    q: An Athena analyst wants to combine S3 data with a supported relational source without first loading all source records into S3. Which capability fits?
    a: Athena Federated Query. A data source connector lets the SQL query read the external source in place.
    facts: [source-query]
  - id: athena-038
    q: Does every new Amazon Athena federated connector require a Lambda function in the customer's account?
    a: No. Certain Glue Data Catalog connectors created from April 21, 2026 need none; Athena data catalog connectors still require one.
    trap: true
    facts: [connector-choice]
  - id: athena-039
    q: An Athena DynamoDB query uses a selective hash-key predicate. Why can that help the source as well as Athena?
    a: The connector can use DynamoDB Query calls for hash-key values. Other predicate scenarios use Scan calls, which can consume substantial read capacity.
    facts: [predicate-support]
  - id: athena-040
    q: An Amazon Athena team wants to keep its external Hive metastore for S3 datasets. Must it copy the metadata into Glue first?
    a: No. Use the external Hive metastore connector with Lambda connectivity into the metastore's private VPC.
    trap: true
    facts: [hive-metadata]
  - id: athena-041
    q: An Athena external Hive metastore connector leaves response files in its S3 spill bucket. What cleanup should be configured?
    a: A retention policy for spill files. Athena reads oversized Lambda responses from S3 but does not delete them automatically.
    facts: [spill-files]
  - id: athena-042
    q: Which JDBC connection setting does Amazon Athena require when querying federated sources or an external Hive metastore?
    a: MetadataRetrievalMethod=ProxyAPI.
    facts: [proxy-metadata]
  - id: athena-043
    q: Where is the definition of an Amazon Athena view over a federated source stored?
    a: In AWS Glue, rather than the underlying source database.
    facts: [federated-views]
  - id: athena-044
    q: An Amazon Athena JDBC client must support both engine version 3 and DuckDB workgroups. Which driver generation covers both?
    a: JDBC 4.x.
    facts: [driver-selection]
  - id: athena-073
    q: "An Athena Lambda connector must reach a private MySQL database with its password kept out of the connection string. What has to be in place?"
    a: "A VPC and security group that reach the database, a Secrets Manager secret reachable from that VPC, and an S3 spill bucket."
    facts: [lambda-setup]
  - id: athena-074
    q: "Users of a BI tool must query Athena through JDBC with their own corporate identities and permissions. Which sign-in option avoids shared access keys?"
    a: "IAM Identity Center single sign-on in the driver, which propagates the user's identity to Athena. SAML 2.0 federation is also supported."
    facts: [driver-idc, driver-access]
  - id: athena-097
    q: "A desktop reporting tool that is not written in Java must connect to Amazon Athena. JDBC or ODBC, and what is configured?"
    a: "**ODBC**. Install the driver on the computer and configure a data source name (DSN) that the tool uses.\nJDBC is for Java applications."
    facts: [odbc-dsn, jdbc-java]
  - id: athena-098
    q: "Column and row permissions must also apply to a DynamoDB table queried through Amazon Athena federation. What is needed?"
    a: "Register the connector as a **Glue Data Catalog** and manage access with Lake Formation."
    facts: [fine-grained]
  - id: athena-099
    q: "An Amazon Athena federated aggregation on MySQL is slow because too many rows leave the source. How can the whole query run in MySQL?"
    a: "Use a **passthrough query**. It sends the query in the language of the source to run there."
    facts: [passthrough]
  - id: athena-100
    q: "Analysts in another account must use a Lambda-based Amazon Athena connector. Which two permissions do they need from its owner?"
    a: "To **invoke the Lambda function** and to read its **spill bucket**."
    facts: [cross-account]
---
Athena Federated Query reads supported sources where they live. A connector translates Athena's requests into source operations, while JDBC drivers let applications submit queries and retrieve results.

### How it works

1. Create a named source connection. A Glue connection holds the connection information; reference the source name in SQL. One statement can join S3 tables with DynamoDB, Redshift, DocumentDB, OpenSearch, CloudWatch Logs and other sources. Sources are read, not written.
2. Choose the connector type. From April 21, 2026, certain newly created Glue Data Catalog connectors need no Lambda function in your account. Athena data catalog connectors still use one. A Lambda connector to a private database needs VPC and security group setup, an S3 spill bucket and, preferably, a Secrets Manager secret.
3. Filter at the source where supported. For DynamoDB, supported predicates and LIMIT can reduce work, but non-key access can still use scans and consume read capacity.
4. For existing Hive metadata, connect Lambda to the private metastore. Large responses use an S3 spill location; configure retention for those files.
5. Give driver users IAM permissions for Athena and S3. Sign them in with SAML 2.0 or IAM Identity Center, and set `MetadataRetrievalMethod=ProxyAPI` in JDBC for federation or external Hive metadata.

| Need | Choice | Distinction |
|---|---|---|
| Query external records in place | Federated source connector | Source reads still consume resources |
| Keep Hive metadata for S3 datasets | External Hive metastore connector | Metadata migration to Glue is unnecessary |
| Reuse a federated query definition | Federated view | Definition lives in Glue |
| Connect an application to both engine types | JDBC 4.x | Covers engine version 3 and DuckDB workgroups |

### Exam cues

- If the question says SQL across supported external sources without first copying all records, think federation, because connectors read those sources in place.
- If the question says DynamoDB costs rise during Athena exploration, think source read capacity, because connector scans consume DynamoDB resources.
- If the question says preserve Hive metadata, think external Hive connector, because it accesses the existing metastore through Lambda.
- If the question says JDBC federation metadata configuration, think ProxyAPI, because the driver needs that retrieval method.
- If the question says run the complete query in the source database from Athena, think a passthrough query, because it pushes the full query down.
- If the question says fine-grained permissions on federated sources, think a connector registered in the Glue Data Catalog with Lake Formation, because passthrough does not support them.

### Remember

- Federated queries cannot INSERT INTO the source.
- A Glue connection name identifies the source used in SQL.
- Federated view definitions live in Glue.
- JDBC 3.x supports reading results directly from S3.
- JDBC 4.x covers engine version 3 and DuckDB workgroups.
- JDBC: Java classpath. ODBC: driver and DSN on the client.
- Passthrough queries are read only.

> **Trap:** A selective SQL filter does not guarantee a DynamoDB key lookup. The connector uses scans for predicate scenarios that do not qualify for hash-key Query calls.

> **Trap:** Lambda spill storage and query results are separate concerns. Athena does not automatically clean up the Hive connector's response files.
