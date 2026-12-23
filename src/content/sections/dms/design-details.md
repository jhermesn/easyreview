---
title: Schema and endpoint choices
level: associate
order: 30
facts:
  - id: s3-target-default-format
    text: "An AWS DMS task writing to Amazon S3 uses CSV by default for both full load and change data capture."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html
  - id: dms-schema
    text: DMS Schema Conversion assesses and converts schemas and code for a different target engine; objects it cannot convert automatically require manual conversion.
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.HighLevelView.html
  - id: dms-sct
    text: AWS Schema Conversion Tool is an alternative to DMS Schema Conversion for converting source schemas.
    source: https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html
  - id: s3-source
    text: "AWS DMS can use Amazon S3 as a source, reading CSV or Parquet files for a full load and new files for ongoing changes."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.S3.html#CHAP_Source.S3
  - id: kinesis-target
    text: "AWS DMS can use Amazon Kinesis Data Streams as a target."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis
  - id: endpoint-ssl
    text: "AWS DMS can encrypt source and target endpoint connections with SSL by assigning a certificate, such as an imported certificate authority (CA) certificate, to the endpoint."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.SSL.html#CHAP_Security.SSL
  - id: dynamodb-target
    text: "AWS DMS can migrate data into a DynamoDB table, with a relational database or MongoDB as the source."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB
  - id: assessment
    text: DMS Schema Conversion can run an assessment showing what converts automatically and what needs manual work, then apply the converted code to the target or export it as SQL scripts.
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_SchemaConversion.html#CHAP_SchemaConversion
  - id: sct-babelfish-assessment
    text: AWS SCT supports Babelfish for Aurora PostgreSQL as an assessment-only target for Microsoft SQL Server.
    source: https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html
  - id: endpoint-secret
    text: "A DMS endpoint can read its database credentials from an AWS Secrets Manager secret through an IAM role, and the secret can rotate during a migration. With some database engine configurations the task must be restarted to pick up the new credentials."
    source: https://docs.aws.amazon.com/dms/latest/userguide/security_iam_secretsmanager.html
  - id: sct-report
    text: "The AWS SCT assessment report lists action items for schema that cannot be converted automatically and estimates the effort to write the equivalent code for the target."
    source: https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_AssessmentReport.html
  - id: same-engine
    text: "When source and target use the same database engine, native tools such as MySQL Workbench or pgAdmin can move the schema. Schema conversion is for a change of engine."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html#CHAP_BestPractices.SchemaConversion
cards:
  - id: dms-022
    q: "What format does AWS DMS use by default for full load and change data capture files in an S3 target?"
    a: "CSV."
    facts: [s3-target-default-format]
  - id: dms-012
    q: A team is migrating to a different database engine with AWS DMS. How can it convert the source schema?
    a: Use DMS Schema Conversion or AWS Schema Conversion Tool. Manually convert objects that automatic conversion cannot handle.
    facts: [dms-schema, dms-sct]
  - id: dms-016
    q: "Existing S3 data files and every later change to them must stream into Kinesis Data Streams quickly, with little code. What can bridge them?"
    a: "AWS DMS, with S3 as the source endpoint and Kinesis Data Streams as the target endpoint, running a full load plus ongoing changes."
    facts: [s3-source, kinesis-target]
  - id: dms-017
    q: "A DMS replication from an on-premises MySQL database must encrypt the connection to the source. What do you configure?"
    a: "An SSL connection on the DMS endpoint, with the database CA certificate imported into DMS and assigned to it."
    facts: [endpoint-ssl]
  - id: dms-018
    q: "An application embedded NoSQL data on its servers and now needs a managed NoSQL store. Can AWS DMS move MongoDB data into DynamoDB?"
    a: "Yes. DMS supports DynamoDB as a target, with a relational database or MongoDB as the source."
    facts: [dynamodb-target]
  - id: dms-015
    q: Before converting a database schema with DMS Schema Conversion, how can a team see how much manual work the conversion needs?
    a: Run an assessment. It shows what converts automatically and what needs manual work.
    facts: [assessment]
  - id: dms-023
    q: Can AWS SCT convert a Microsoft SQL Server schema to a Babelfish target?
    a: No. Babelfish is an assessment-only target for SQL Server in AWS SCT.
    trap: true
    facts: [sct-babelfish-assessment]
  - id: dms-082
    q: "A security rule forbids storing database passwords in AWS DMS endpoints. How can an endpoint authenticate?"
    a: "With an **AWS Secrets Manager** secret. The endpoint names the secret and an IAM role that may read it, and the secret can rotate during the migration.\nIf the task does not pick up the new credentials, restart it."
    facts: [endpoint-secret]
  - id: dms-083
    q: "A database moves from MySQL on a server to Amazon RDS for MySQL. Does it need AWS SCT or DMS Schema Conversion?"
    a: "No. The engine stays the same, so native tools can move the schema and AWS DMS or native replication moves the data.\nSchema conversion is for a different target engine."
    trap: true
    facts: [same-engine]
  - id: dms-084
    q: "Before changing engines, a team must estimate the work for stored procedures that will not convert. What does the AWS Schema Conversion Tool offer?"
    a: "The **assessment report**. It lists action items for objects that need manual conversion and estimates the effort."
    facts: [sct-report]
---
AWS Database Migration Service (AWS DMS) offers schema conversion and endpoint options for different migration needs. A schema describes the structure of a database; converting it helps when the target uses a different engine.

### How it works

1. For a different target engine, use DMS Schema Conversion or AWS Schema Conversion Tool to convert the source schema. With DMS Schema Conversion, run an assessment to see which objects need manual work.
2. Convert the schema and code, manually handle objects that cannot be converted automatically, then apply the converted code to the target or export it as SQL scripts.
3. Choose source and target endpoints for the data. For example, DMS can read CSV or Parquet files from Amazon S3 for a full load and new files for ongoing changes, with Amazon Kinesis Data Streams as the target.
4. To encrypt a source or target endpoint connection with SSL, assign a certificate to the endpoint, such as an imported certificate authority (CA) certificate.

### Exam cues

- If the question says an S3 target needs the default AWS DMS format, think CSV, because both full load and change data capture use it by default.
- If the question says estimate manual schema conversion work, think DMS Schema Conversion assessment, because it shows what converts automatically and what needs manual work.
- If the question says load S3 files and ongoing changes into a stream, think S3 source and Kinesis Data Streams target, because DMS supports both endpoints.
- If the question says move MongoDB data to Amazon DynamoDB, think DMS, because DynamoDB can be a target for a MongoDB or relational source.
- If the question says encrypt a database endpoint connection, think SSL and a certificate assigned to the endpoint.
- If the question says assess SQL Server compatibility with Babelfish, think an AWS SCT assessment, because Babelfish is an assessment-only target.

### Remember

- AWS Schema Conversion Tool is an alternative to DMS Schema Conversion.
- An assessment identifies conversion work that needs manual attention.
- Same engine on both sides: no schema conversion.

> **Trap:** Schema conversion does not automatically handle every object. Review the assessment and convert unsupported objects manually.
