---
title: Feeding, sharing and protecting features
level: associate
order: 70
facts:
  - id: streams
    text: "Streaming sources such as Kafka or Kinesis can feed a feature group through the synchronous PutRecord API, which keeps feature values fresh."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html
  - id: spark
    text: "The Feature Store Spark connector ingests DataFrames in batch from EMR or AWS Glue jobs, and can write directly to the offline store, which leaves the online store unchanged."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/batch-ingestion-spark-connector-setup.html
  - id: processor
    text: "Feature Processing transforms batch data into features with an SDK, while Feature Store provides the compute and builds the SageMaker pipelines, which can run on a schedule and be traced with lineage."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-feature-processing.html
  - id: wrangler-schedule
    text: "A Data Wrangler job that exports to S3 or Feature Store can run on an EventBridge schedule; each scheduled processing job runs as a step in its own SageMaker pipeline."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-data-export.html#data-wrangler-data-export-schedule-job
  - id: older
    text: "PutRecord writes a record with a newer event time to both stores; a record with an older event time is historical and goes only to the offline store."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_PutRecord.html
  - id: ttl
    text: "A time to live (TTL), set on a group or a record, hard deletes records from the online store after the event time plus the duration; the actual removal can take a few days."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-time-to-live.html
  - id: delete
    text: "DeleteRecord soft deletes (the default) or hard deletes a record in the online store; in both cases the offline store gets a deletion marker appended."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-delete-records.html
  - id: add-features
    text: "UpdateFeatureGroup can add features to a feature group, and added features cannot be removed."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-update-feature-group.html
  - id: share
    text: "Across accounts, sharing the feature group catalog gives discovery of all groups or none, while access is granted per feature group as read-only, read-write or admin; online groups are shared with AWS RAM."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-cross-account.html
  - id: deny
    text: "In IAM evaluation an explicit deny overrides any allow."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html
  - id: group-arn
    text: "Feature groups are IAM resources with their own ARN, so SageMaker AI policies can allow or deny actions on one group."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonsagemaker.html
  - id: reuse
    text: "Feature Store indexes and catalogs feature groups so teams can discover and reuse features, and lineage shows the data sources of a feature and the models and endpoints that use it."
    source: https://aws.amazon.com/sagemaker/ai/feature-store/
cards:
  - id: sagemaker-ai-036
    q: "Clickstream events must update features in SageMaker Feature Store as they arrive. How are they written?"
    a: "Call `PutRecord` from the stream consumer.\nIt is synchronous and suits streaming sources such as Kinesis or Kafka."
    facts: [streams]
  - id: sagemaker-ai-037
    q: "A historical backfill from AWS Glue must load SageMaker Feature Store history without changing what the online store serves. How?"
    a: "Use the **Feature Store Spark connector** with the offline store as the only target.\nDirect offline ingestion does not update the online store."
    facts: [spark]
  - id: sagemaker-ai-038
    q: "A late record arrives in SageMaker Feature Store with an event time older than the one already online. What happens?"
    a: "The online value stays. The late record is added to the **offline store** only."
    trap: true
    facts: [older]
  - id: sagemaker-ai-039
    q: "Old entries should leave the SageMaker Feature Store online store by themselves after some days. What does this, and is the history lost?"
    a: "A **TTL** duration on the group or record.\nThe history stays in the offline store, and removal can lag by a few days."
    facts: [ttl, delete]
  - id: sagemaker-ai-040
    q: "After a hard `DeleteRecord` in SageMaker Feature Store, is the data gone from the offline store?"
    a: "No. The offline store appends a deletion marker and keeps earlier rows."
    trap: true
    facts: [delete]
  - id: sagemaker-ai-041
    q: "Another account must find feature groups in SageMaker Feature Store and read only two of them. What is granted?"
    a: "Discoverability on the **catalog** plus **read-only** access on those two groups.\nDiscovery is all or nothing; access is per group."
    facts: [share]
  - id: sagemaker-ai-042
    q: "A role has a broad SageMaker allow but must never read one sensitive SageMaker Feature Store group. What is the direct control?"
    a: "An explicit IAM **Deny** on that feature group's ARN.\nA deny overrides every allow."
    facts: [deny, group-arn]
  - id: sagemaker-ai-043
    q: "Data analysts repeat the same Data Wrangler preparation every night into SageMaker Feature Store. What automates it with little code?"
    a: "A **schedule** on the Data Wrangler export job.\nEventBridge starts it, and it runs as a SageMaker pipeline."
    facts: [wrangler-schedule]
---
Once feature groups exist, the work is to keep them fresh, let other teams reuse them and control who reads them.

### How it works

| Source and need | Way in |
|---|---|
| Events from a stream | `PutRecord` for each event |
| Large batch in existing Spark jobs | Feature Store Spark connector |
| Batch transforms with managed compute | Feature Processing SDK and its pipelines |
| Preparation built without code | Data Wrangler export, optionally on a schedule |

1. A record with a newer event time replaces the online value and is added to history.
2. TTL or `DeleteRecord` removes online records. The offline history remains in S3.
3. New features are added with `UpdateFeatureGroup`.
4. Other accounts get discovery on the catalog and access on chosen groups.

### Exam cues

- If the question says near real-time feature updates, think `PutRecord`, because a batch job would leave values stale.
- If the question says repeatable feature pipeline with lineage and little infrastructure, think Feature Processing.
- If the question says reuse features before building new ones, think search in the feature catalog.
- If the question says block one feature group, think an explicit deny on its ARN, because narrowing one allow leaves other allows in place.

### Remember

- Older event time: offline only.
- DeleteRecord: soft by default; offline history stays.
- Features can be added, not removed.
- Catalog sharing is all or nothing; access is per group.

> **Trap:** Sharing the catalog only lets another account see feature groups. Reading their data needs a separate access grant.
