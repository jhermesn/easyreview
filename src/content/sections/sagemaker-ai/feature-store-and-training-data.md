---
title: "Feature Store and access to training data"
level: associate
order: 85
facts:
  - id: feature-group
    text: "A Feature Store feature group is a logical table of features. The combination of a record identifier and an event time identifies each record."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html
  - id: online-store
    text: "The online store of a feature group keeps only the record with the latest event time and serves it with low latency through the GetRecord API."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html
  - id: offline-store
    text: "The offline store keeps all records in your S3 bucket as history, for data exploration, model training and batch inference."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html
  - id: put-record
    text: "The PutRecord API ingests records in batches or from streaming sources such as Kafka or Kinesis."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html
  - id: spark-ingestion
    text: "The Feature Store Spark connector loads Spark DataFrames in batch from Amazon EMR or an AWS Glue job. It can write straight to the offline store without updating the online store."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/batch-ingestion-spark-connector-setup.html
  - id: offline-format
    text: "Feature Store writes the offline store as Parquet files within 15 minutes of a PutRecord call, in the AWS Glue table format by default or in Apache Iceberg."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-offline.html
  - id: glue-catalog
    text: "By default Feature Store builds an AWS Glue Data Catalog table when you create a feature group, so Amazon Athena can query its data with SQL."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-athena-glue-integration.html
  - id: training-inputs
    text: "A SageMaker AI training job reads its dataset from Amazon S3, Amazon EFS or Amazon FSx for Lustre."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html
  - id: notebook-role
    text: "SageMaker AI calls the other services it needs through an IAM execution role. You can associate the role with a domain, a user profile or a notebook instance, and add permissions it lacks."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html
cards:
  - id: sagemaker-ai-111
    q: "A real-time model needs the current feature values in milliseconds, and training needs their full history. How does Amazon SageMaker Feature Store serve both?"
    a: "Use a feature group with an online store and an offline store. The online store returns the latest record, and the offline store keeps all records in Amazon S3."
    facts: [online-store, offline-store]
  - id: sagemaker-ai-112
    q: "Two records with the same identifier reach a feature group in Amazon SageMaker Feature Store, and the one that arrives last has the older event time. Which one does the online store return?"
    a: "The record with the latest event time, not the last one to arrive. The offline store keeps both."
    trap: true
    facts: [online-store, offline-store]
  - id: sagemaker-ai-113
    q: "Events from a Kinesis data stream must update features in Amazon SageMaker Feature Store within seconds. Which API writes them?"
    a: "`PutRecord`, called by the consumer of the stream. `GetRecord` then reads the latest value from the online store."
    facts: [put-record, online-store]
  - id: sagemaker-ai-114
    q: "Analysts want to join Amazon SageMaker Feature Store history with other tables in SQL. Must they copy the data or run a crawler first?"
    a: "No. The offline store is in Amazon S3 as Parquet, and by default Feature Store registers it in the AWS Glue Data Catalog. Query it with Amazon Athena."
    facts: [offline-format, glue-catalog]
  - id: sagemaker-ai-115
    q: "An Amazon EMR Spark job must backfill years of features into Amazon SageMaker Feature Store without touching the values used for live predictions. What fits?"
    a: "The Feature Store Spark connector, writing directly to the offline store. That path does not update the online store."
    facts: [spark-ingestion]
  - id: sagemaker-ai-116
    q: "Code in an Amazon SageMaker AI notebook gets access denied when it reads a DynamoDB table. What should change?"
    a: "Add the read permission for that table to the execution role of the notebook. No keys belong in the notebook code."
    facts: [notebook-role]
  - id: sagemaker-ai-117
    q: "Stream data should feed an Amazon SageMaker AI training job. Where is it usually landed first?"
    a: "In Amazon S3. Training jobs read from Amazon S3, Amazon EFS or Amazon FSx for Lustre, not from a stream."
    trap: true
    facts: [training-inputs]
---
A data engineer meets SageMaker AI at two points: loading features that models share, and preparing the files that training jobs read. Feature Store covers the first point.

### How it works

1. Create a feature group with a record identifier and an event time.
2. Turn on the online store, the offline store or both.
3. Write records with `PutRecord`, or load them in batch with the Spark connector from Amazon EMR or AWS Glue.
4. Applications read the latest record with `GetRecord`. Training and analysis read the history in Amazon S3, for example with Amazon Athena.

| | Online store | Offline store |
|---|---|---|
| Keeps | Latest record only | All records |
| Read with | `GetRecord`, low latency | Amazon Athena, Spark or training jobs |
| Used for | Real-time predictions | Training, exploration, batch predictions |
| Format | Managed by the service | Parquet in your S3 bucket |

A training job reads from Amazon S3, Amazon EFS or Amazon FSx for Lustre, so land stream data and database extracts in one of them first.

### Exam cues

- If the question says the same features for training and real-time prediction, think Feature Store with both stores, because one feature group serves the two.
- If the question says millisecond lookup of the latest feature, think the online store, because the offline store is for history.
- If the question says SQL over past feature values, think the offline store with Athena, because it is registered in the AWS Glue Data Catalog by default.
- If the question says a notebook cannot reach a data store, think its execution role, because SageMaker AI uses that role for other services.

### Remember

- Record key: record identifier plus event time.
- Offline store: Parquet in Amazon S3, written within 15 minutes.
- Table formats: AWS Glue by default, or Apache Iceberg.

> **Trap:** Writing straight to the offline store leaves the online store unchanged. Real-time predictions keep the old values.
