---
title: Syncing data and finding ingestion failures
level: associate
order: 50
facts:
  - id: incremental
    text: "After files are added, changed or removed you must sync the data source; a sync is incremental and processes only what changed since the last one."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html#kb-data-source-sync-ingest-resync
  - id: direct
    text: "Direct ingestion adds, updates or deletes documents in one step without a sync, for S3 and custom data sources."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-direct-ingestion.html
  - id: overwrite
    text: "Direct changes aren't written to the S3 bucket, so the next sync can overwrite them unless you make the same changes in S3."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-direct-ingestion.html
  - id: one-job
    text: "Only one ingestion job can run at a time for a data source, and one per knowledge base."
    source: https://docs.aws.amazon.com/general/latest/gr/bedrock.html
  - id: s3-events
    text: "S3 event notifications are delivered at least once and can go to Amazon SQS, AWS Lambda, Amazon SNS or Amazon EventBridge."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html
  - id: sqs-partial
    text: "A Lambda function reading from SQS can return partial batch responses so that only failed messages become visible again."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html
  - id: scheduler
    text: "An EventBridge Scheduler universal target can call AWS API operations on a schedule, except read-only ones."
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/managing-targets-universal.html
  - id: deletion-policy
    text: "A data source's deletion policy is Delete (removes its data when the data source is deleted) or Retain; the vector store itself is never deleted."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-ds-delete.html
  - id: stats
    text: "Ingestion job statistics count documents scanned, newly indexed, modified, deleted, skipped and failed."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_IngestionJobStatistics.html
  - id: logs
    text: "Knowledge base APPLICATION_LOGS, delivered to CloudWatch Logs, S3 or Firehose, record each file's status and reasons during ingestion and can be queried with Logs Insights."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-bases-logging.html
  - id: files
    text: "A source document must be in a supported format and no larger than 50 MB."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-ds.html
  - id: invocation
    text: "Model invocation logging collects the request and response data of model calls."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: domain-capacity
    text: "With an OpenSearch Service managed cluster as the vector store, ingestion failures can mean that the domain lacks capacity; AWS advises higher IOPS and throughput settings. The Easy create option gives a domain with low throughput."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
  - id: delete-store
    text: "Deleting a knowledge base does not delete its vector store; to remove everything, delete the store with its own console or SDK."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-delete.html
cards:
  - id: bedrock-knowledge-bases-033
    q: "You upload a file to the S3 data source of an Amazon Bedrock knowledge base, but answers ignore it. What is missing?"
    a: "A sync or a direct ingestion.\nNew files are not indexed just by landing in the bucket."
    trap: true
    facts: [incremental, direct]
  - id: bedrock-knowledge-bases-034
    q: "Does syncing an Amazon Bedrock knowledge base data source embed every document again?"
    a: "No, the sync is incremental.\nIt processes only added, changed and deleted documents."
    facts: [incremental]
  - id: bedrock-knowledge-bases-035
    q: "You removed a document from an Amazon Bedrock knowledge base with a direct delete, and it came back after the next sync. Why?"
    a: "The file is still in S3.\nDirect changes don't touch the bucket, so delete it there too."
    trap: true
    facts: [overwrite]
  - id: bedrock-knowledge-bases-036
    q: "Changes to S3 files must reach an Amazon Bedrock knowledge base quickly, with retries for failures. Which design fits?"
    a: "S3 events to SQS, then a Lambda function that calls direct ingestion and reports partial batch failures.\nA daily schedule would be too slow."
    facts: [s3-events, sqs-partial, direct]
  - id: bedrock-knowledge-bases-037
    q: "An Amazon Bedrock knowledge base only needs a nightly refresh. What is a low-code way to start it?"
    a: "An EventBridge Scheduler universal target that calls StartIngestionJob."
    facts: [scheduler, incremental]
  - id: bedrock-knowledge-bases-038
    q: "Every S3 upload starts an ingestion job on the same Amazon Bedrock knowledge base data source, and many fail to start. Why?"
    a: "Only one ingestion job runs at a time per data source.\nBatch the changes, or use direct ingestion."
    facts: [one-job, direct]
  - id: bedrock-knowledge-bases-039
    q: "An Amazon Bedrock knowledge base ingestion job reports failed documents. How do you find which file failed and why?"
    a: "Turn on knowledge base log delivery and query the file status in CloudWatch Logs Insights.\nThe job statistics give only counts."
    facts: [stats, logs]
  - id: bedrock-knowledge-bases-040
    q: "Will Amazon Bedrock model invocation logging tell you which document a knowledge base failed to ingest?"
    a: "No.\nIt records model requests and responses. Per-file status is in the knowledge base application logs."
    trap: true
    facts: [invocation, logs]
  - id: bedrock-knowledge-bases-080
    q: "Ingestion into an Amazon Bedrock knowledge base fails at higher volume, and the vector store is an OpenSearch Service domain made with Easy create. What is the likely fix?"
    a: "**More domain capacity**: higher IOPS and throughput.\nEasy create gives a low throughput domain."
    facts: [domain-capacity]
  - id: bedrock-knowledge-bases-094
    q: "A team deleted an Amazon Bedrock knowledge base it no longer uses, but its vector store still appears on the bill. What was missed?"
    a: "**Delete the vector store itself**, in its own service.\nDeleting the knowledge base or a data source leaves the store in place."
    trap: true
    facts: [delete-store, deletion-policy]
---
A knowledge base is a copy of your sources. It is only as fresh as the last sync or direct ingestion, and a job can succeed while some files fail.

| Need | Use |
|---|---|
| Regular refresh of a whole source | Sync, started by a schedule |
| A few documents, right away | Direct ingestion |
| Which file failed | Application logs |
| How many changed or failed | Ingestion job statistics |

### How it works

1. A sync compares the source with what was indexed.
2. Changed documents are parsed, chunked, embedded and indexed again; removed ones are dropped.
3. The job reports counts, and log delivery reports each file.
4. An event pipeline can instead send single changes to the direct APIs.

### Exam cues

- If the question says near real-time updates, think S3 events, a queue, Lambda and direct ingestion, because a queue keeps and retries work.
- If the question says daily refresh, think a scheduled sync.
- If the question says ingestion fails on an OpenSearch Service managed cluster, think domain capacity, because writing the vectors needs IOPS and throughput.
- If the question says diagnose failed documents, think knowledge base logs.

### Remember

- One ingestion job at a time per data source.
- File limit: 50 MB, supported formats only.
- Deleting a knowledge base or data source never deletes the vector store; Retain also keeps the data.

> **Trap:** For an S3 source, the bucket stays the source of truth. Make direct changes there too.
