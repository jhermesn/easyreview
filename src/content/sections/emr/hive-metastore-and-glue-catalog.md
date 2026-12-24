---
title: Hive metastore and the Glue Data Catalog
level: associate
order: 40
facts:
  - id: metadata
    text: "The Hive metastore records table descriptions and partition metadata; Hive on EMR keeps it by default in MySQL on the primary node, so terminating the cluster loses it."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-metastore-external-hive.html
  - id: external
    text: "EMR supports persistent external Hive metadata in the AWS Glue Data Catalog or a database on Amazon RDS or Aurora."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-metastore-external-hive.html
  - id: shared-catalog
    text: "The Glue Data Catalog provides shared metadata for EMR, Athena and Redshift Spectrum across clusters, applications and accounts."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html
  - id: hive-config
    text: "For Hive on EMR, hive-site selects the Glue metastore client through hive.metastore.client.factory.class."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html
  - id: glue-iam
    text: "An EMR cluster's EC2 instance profile needs permissions for the Glue actions used by its metastore client."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html
  - id: catalog-kms
    text: "An EMR instance profile accessing a Glue catalog encrypted with a customer managed KMS key needs the relevant encrypt, decrypt and data-key permissions."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html
  - id: cross-account
    text: "Hive on EMR selects another account's catalog with hive.metastore.glue.catalogid; a Glue resource policy can grant the cluster instance-profile role access."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html
  - id: hive-limit
    text: "The EMR Hive integration with the Glue Data Catalog does not support Hive transactions."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html
  - id: table-location
    text: "Using the Glue Data Catalog does not move Hive table data out of HDFS; AWS recommends an S3 table LOCATION or S3 warehouse directory for data that must survive the cluster."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html
  - id: athena-connector
    text: "Athena can query S3 data using an existing external Hive metastore through a Lambda connector, without migrating that metadata to Glue."
    source: https://docs.aws.amazon.com/athena/latest/ug/connect-to-data-source-hive.html
  - id: spark-config
    text: "Spark on EMR uses the Glue Data Catalog when the spark-hive-site classification sets hive.metastore.client.factory.class to the Glue client factory."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-glue.html
  - id: lf-share
    text: "Lake Formation shares Data Catalog databases and tables across accounts, keeping table and column level protection."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html
  - id: import-metastore
    text: "An existing Hive metastore can move to the Glue Data Catalog with an ETL job that exports the metadata to S3 and then imports it into the catalog."
    source: https://aws.amazon.com/glue/faqs/
cards:
  - id: emr-036
    q: "An Amazon EMR cluster's S3 files survive termination, but Hive no longer knows their table definitions. What default explains this?"
    a: "The default metastore was on the primary node. Use an external metastore so metadata survives cluster termination."
    facts: [metadata, external]
  - id: emr-037
    q: "A Hive workload on Amazon EMR requires Hive transactions. Is the Glue Data Catalog integration a compatible metastore choice?"
    a: "No. The integration does not support Hive transactions. Check feature compatibility before replacing an external database metastore."
    facts: [hive-limit, external]
    trap: true
  - id: emr-038
    q: "Which Amazon EMR configuration classification selects the Glue Data Catalog client for Hive?"
    a: "hive-site, through hive.metastore.client.factory.class."
    facts: [hive-config]
  - id: emr-039
    q: "Hive on Amazon EMR receives access denied from the Glue Data Catalog. Which cluster identity needs Glue permissions?"
    a: "The role in the cluster's EC2 instance profile. The Hive metastore client uses its Glue permissions."
    facts: [glue-iam]
  - id: emr-040
    q: "An Amazon EMR cluster has Glue API access but cannot use a catalog encrypted with a customer managed KMS key. What additional permissions should be checked?"
    a: "The instance-profile role's KMS permissions, including encrypt, decrypt and data-key operations for that key."
    facts: [catalog-kms]
  - id: emr-041
    q: "Hive on Amazon EMR must use another account's Glue Data Catalog. Is setting the catalog ID sufficient authorization?"
    a: "No. Set the catalog ID and authorize the instance-profile role, for example through the catalog's resource policy."
    trap: true
    facts: [cross-account, glue-iam]
  - id: emr-042
    q: "A Hive table on Amazon EMR uses the Glue Data Catalog but still stores its data in HDFS. Will the catalog preserve the table data when the cluster ends?"
    a: "No. Set the table LOCATION or warehouse directory to S3 for data that must survive. The catalog preserves metadata, not HDFS files."
    trap: true
    facts: [table-location]
  - id: emr-072
    q: "Spark SQL on Amazon EMR, set up through the CLI, must use the AWS Glue Data Catalog. Which configuration classification sets the metastore client?"
    a: "spark-hive-site, with hive.metastore.client.factory.class. Hive uses hive-site for the same property."
    facts: [spark-config, hive-config]
  - id: emr-098
    q: "A company wants to retire its Apache Hive metastore and keep the table definitions for Amazon EMR and Amazon Athena. How can the metadata move to AWS Glue?"
    a: "Run an ETL job that exports the metastore through Amazon S3 and imports it into the Glue Data Catalog.\nThe Athena connector for Hive uses the metastore where it is and moves nothing."
    facts: [import-metastore, athena-connector]
---
A Hive metastore describes tables, types and partitions. Persisting it outside Amazon EMR lets later clusters find the same definitions. Metadata persistence and data persistence are separate decisions.

### How it works

1. Choose where metadata lives. Hive's default MySQL database lives on the primary node and ends with the cluster.
2. For shared metadata, select the AWS Glue Data Catalog. RDS or Aurora provides an external database alternative.
3. Configure the metastore client in `hive-site` for Hive and `spark-hive-site` for Spark. Give the EC2 instance-profile role Glue access and any required KMS permissions.
4. For another account's catalog, specify its catalog ID and authorize the role in a resource policy, or share tables through Lake Formation.
5. Put durable table data in S3 with a table `LOCATION` or warehouse directory setting. A persistent catalog does not preserve files in HDFS.

| Need | Choice |
| --- | --- |
| Metadata shared with Athena and Spectrum | Glue Data Catalog |
| External database-backed Hive metastore | RDS or Aurora |
| Athena queries with existing Hive metadata | External metastore Lambda connector |

### Exam cues

- If the question says files remain but tables disappear after EMR termination, think local metastore loss, because S3 durability does not preserve local definitions.
- If the question says several analytics engines need one catalog, think Glue Data Catalog, because it shares metadata across those engines.
- If the question says query existing Hive metadata without migration, think Athena's connector, because it retrieves the metadata through Lambda.
- If the question says replace the Hive metastore, think an import into the Glue Data Catalog, because EMR, Athena and Redshift Spectrum can then share it.

### Remember

- The default metastore is MySQL on the primary node.
- A catalog ID selects a catalog; it does not grant permission.
- Lake Formation shares catalog tables across accounts with column-level protection.
- Hive transactions are unsupported by this Glue integration. Check compatibility before replacing a database-backed metastore.

> **Trap:** Persistent metadata can still point to temporary HDFS data. Choose the data location explicitly.
