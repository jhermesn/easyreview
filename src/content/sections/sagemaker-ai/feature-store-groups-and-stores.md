---
title: Feature groups, online and offline stores
level: associate
order: 60
facts:
  - id: group
    text: "A Feature Store feature group is a logical grouping of features that describe records; every group names one feature as the record identifier, and every record must carry an event time."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html
  - id: types
    text: "Feature types are String, Integral and Fractional; the event time feature is a String or a Fractional, and only a String for groups in the Iceberg table format."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-quotas.html
  - id: online
    text: "The online store is a low latency, high availability store for real-time lookup; it holds only the record with the latest event time for each identifier, read with GetRecord or BatchGetRecord."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html
  - id: offline
    text: "The offline store keeps all historical records in an S3 bucket in your account, for uses that need no sub-second reads, such as exploration, model training and batch inference."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html
  - id: format
    text: "Offline store files are Parquet; the table format is AWS Glue (the default) or Apache Iceberg, which AWS recommends and which can compact small files for faster queries."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations-offline-store.html
  - id: glue-catalog
    text: "By default Feature Store builds an AWS Glue Data Catalog table when you create a feature group, so Amazon Athena can query its data with SQL."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-athena-glue-integration.html
  - id: sync
    text: "With both stores enabled, they sync to avoid differences between training data and serving data; an InMemory online store does not support an offline store."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations-offline-store.html
  - id: tiers
    text: "Online storage types are Standard (the default), Standard_V2, which can update single features with UpdateRecord, and InMemory, for very low latency and high throughput."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations-online-store.html
  - id: delay
    text: "Data written with PutRecord is buffered and written to the offline store in S3 within 15 minutes."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-offline.html
  - id: pit
    text: "The Feature Store SDK builds training datasets from offline groups, with a point-in-time accurate join that takes feature values no later than each event's time; Athena SQL queries can also build datasets."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-create-a-dataset.html
  - id: leakage
    text: "Point-in-time queries return the state of each feature at a past moment, so that training does not include data from after it (feature leakage)."
    source: https://aws.amazon.com/sagemaker/ai/feature-store/
  - id: kms
    text: "Each store can use its own symmetric customer managed KMS key; without one, the online store uses an AWS owned key and the offline store an AWS managed key."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-security.html
  - id: capacity
    text: "On-demand throughput (the default) suits unpredictable traffic; provisioned throughput suits predictable traffic, works with offline-only or Standard groups, is charged even when unused and has no auto scaling."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-throughput-mode.html
cards:
  - id: sagemaker-ai-028
    q: "What two things must every record in a SageMaker Feature Store feature group have, besides its other features?"
    a: "A **record identifier** and an **event time**.\nTogether they identify a record within the group."
    facts: [group]
  - id: sagemaker-ai-029
    q: "A model must read the current features of one customer in milliseconds during a prediction. Which SageMaker Feature Store store and API apply?"
    a: "The **online store**, read with `GetRecord`.\nIt holds the latest record for each identifier."
    facts: [online]
  - id: sagemaker-ai-030
    q: "A team needs every past value of its features in SageMaker Feature Store to train models. Where is that history?"
    a: "In the **offline store**, in S3.\nThe online store keeps only the latest record per identifier."
    facts: [offline, online]
  - id: sagemaker-ai-031
    q: "Features computed one way for training and another way for real-time prediction cause skew. How is SageMaker Feature Store set up to avoid it?"
    a: "One feature group with **both** the online and offline stores.\nThe stores sync, so training and serving use the same data."
    facts: [sync]
  - id: sagemaker-ai-032
    q: "A training set in SageMaker Feature Store joins past labels with features. Why not simply take each feature's latest value?"
    a: "The latest value may be newer than the label, which leaks the future.\nUse a **point-in-time join**: values no later than each event's time."
    trap: true
    facts: [pit, leakage]
  - id: sagemaker-ai-033
    q: "A record was written to SageMaker Feature Store a minute ago and an Athena query on the offline store does not return it. Is it lost?"
    a: "Not necessarily. Offline data is buffered and written to S3 within 15 minutes.\nRead recent values from the online store."
    trap: true
    facts: [delay, online]
  - id: sagemaker-ai-034
    q: "An application needs the lowest online read latency from SageMaker Feature Store and also a full history for training in the same group. Does the InMemory tier fit?"
    a: "No. An InMemory online store does not support an offline store.\nA group that needs both uses a Standard tier."
    trap: true
    facts: [sync, tiers]
  - id: sagemaker-ai-035
    q: "Traffic to a SageMaker Feature Store feature group is new and cannot be forecast. Which throughput mode fits?"
    a: "**On-demand**, the default.\nProvisioned suits predictable traffic, charges for unused capacity and does not auto scale."
    facts: [capacity]
---
Amazon SageMaker Feature Store keeps features, the prepared inputs of a model, so that training and prediction read the same values. Think of one table with two copies: a fast one with the newest row per key, and a full history in S3.

### How it works

1. Create a feature group: the list of features and their types, the record identifier and the event time.
2. Turn on the online store, the offline store or both.
3. Write records. The record with the latest event time is the one the online store serves.
4. Build training datasets from the offline history with the SDK or Athena.

| Store | Holds | Used for |
|---|---|---|
| Online, Standard | Latest record per identifier | Real-time prediction |
| Online, Standard_V2 | Same, with single-feature updates | Records where a few features change often |
| Online, InMemory | Same, very low latency, no offline store | High throughput serving |
| Offline | All history, Parquet in S3 | Training, batch inference, exploration |

### Exam cues

- If the question says look up features in real time, think online store, because it keeps the newest record ready.
- If the question says features as they were at a past moment, think offline store with a point-in-time join.
- If the question says the same features for training and inference, think one group with both stores.
- If the question says queries on the offline store must get faster as small files pile up, think the Iceberg table format.

### Remember

- Record identifier and event time are required.
- Types: String, Integral, Fractional.
- Offline data lands within 15 minutes.
- The offline store gets an AWS Glue Data Catalog table by default, so Athena needs no crawler.
- Customer managed KMS keys can differ per store.

> **Trap:** The event time, not the moment a record arrives, decides which record is the latest.
