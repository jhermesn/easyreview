---
title: Keeping vector indexes current
level: professional
order: 60
facts:
  - id: hash
    text: An incremental refresh can store a hash of each source document, such as SHA-256 in DynamoDB, and re-embed only the documents whose hash changed, deleting their old vectors before loading the new ones.
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/data-pipelines-and-lineage
  - id: streams
    text: DynamoDB does not recompute embeddings when the source content changes; DynamoDB Streams can capture the change so a downstream process regenerates the vector with the same model.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearchBestPractices.html
  - id: events
    text: S3 event notifications are delivered at least once and can arrive more than once or out of order, so the consumer must handle repeats safely.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-metadata-filtering.html
  - id: lifecycle-events
    text: The s3:ObjectRemoved event family does not include expiration by S3 Lifecycle, which needs its own s3:LifecycleExpiration events.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-metadata-filtering.html
  - id: doc-id
    text: Linking each vector to its source through metadata such as a document ID, or through keys that name the document version and chunk, lets a delete remove every vector of a document.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-metadata-filtering.html
  - id: side-by-side
    text: Separate vector indexes on one DynamoDB table can be used to evaluate different embedding models or model versions side by side.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearchBestPractices.html
  - id: alias
    text: When an OpenSearch index must be reindexed, an index alias lets applications move to the new index without disruption.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/custom-packages.html
  - id: catch-up
    text: OpenSearch _reindex copies a snapshot taken when it starts, so after switching writers and readers it has to run again to catch up on changes made meanwhile.
    source: https://aws.amazon.com/blogs/big-data/patterns-for-updating-amazon-opensearch-service-index-settings-and-mappings/
  - id: batch
    text: For a large initial or full re-embedding, Bedrock batch inference processes records from S3 asynchronously at up to 50 percent lower cost than synchronous calls, while small changes fit synchronous calls better.
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/data-pipelines-and-lineage
  - id: churn
    text: In pgvector, deletes and updates leave invalid entries in an HNSW graph, which lowers recall and grows the index until it is rebuilt, for example with REINDEX CONCURRENTLY.
    source: https://aws.amazon.com/blogs/database/running-pgvector-in-production-on-amazon-aurora-postgresql/
  - id: freshness
    text: A CloudWatch metric for the age of the oldest chunk in each corpus, with an alarm above the refresh cadence plus a buffer, gives early warning of a missed refresh.
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/data-pipelines-and-lineage
  - id: orchestrate
    text: A Step Functions step can start a Bedrock batch embedding job, watch its status and continue to loading when it finishes.
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/data-pipelines-and-lineage
  - id: schedule
    text: EventBridge Scheduler can submit an AWS Batch job on a recurring schedule, and AWS recommends it over the older scheduled rules.
    source: https://docs.aws.amazon.com/batch/latest/userguide/scheduled-batch-job.html
cards:
  - id: vector-search-062
    q: "A nightly job on AWS re-embeds every document, although few change. How can it embed only the changed ones when the source sends no change events?"
    a: "Store a **content hash** per document and compare it on each run.\n- Only changed hashes are embedded."
    facts: [hash]
  - id: vector-search-063
    q: "Items in an Amazon DynamoDB table with a vector index get new descriptions, but search returns old matches. What is missing?"
    a: "A process that **re-embeds on change**, for example fed by DynamoDB Streams.\n- DynamoDB does not recompute vectors."
    trap: true
    facts: [streams]
  - id: vector-search-064
    q: "Documents in Amazon S3 are removed by a Lifecycle rule, yet their vectors stay searchable. The cleanup listens to s3:ObjectRemoved. Why?"
    a: "Lifecycle expiration is **not in that event family**.\n- Subscribe to `s3:LifecycleExpiration` events too."
    trap: true
    facts: [lifecycle-events]
  - id: vector-search-065
    q: "A document split into many chunks in a vector store on AWS is deleted at the source. What must exist to remove all its vectors?"
    a: "A **link from each vector to the document**, through metadata or a key mapping."
    facts: [doc-id]
  - id: vector-search-066
    q: "A rebuilt Amazon OpenSearch Service index must replace the old one without changing the application. What do you use?"
    a: "An **index alias** that the application reads.\n- Point it at the new index when it is ready."
    facts: [alias]
  - id: vector-search-049
    q: "An Amazon OpenSearch Service _reindex runs while producers keep writing to the old index. Is the new index complete when it finishes?"
    a: "No. It copied a snapshot from the start.\n- Switch the clients, then **run it again** to catch up."
    trap: true
    facts: [catch-up]
  - id: vector-search-050
    q: "Millions of documents must be embedded again on Amazon Bedrock, with no user waiting. Which inference option lowers cost?"
    a: "**Batch inference** from files in S3.\n- A Step Functions step can watch the job and load the results."
    facts: [batch, orchestrate]
  - id: vector-search-051
    q: "Recall of a pgvector HNSW index on Aurora slowly falls in a table with many updates, with no change in settings. What helps?"
    a: "**Rebuild the index**, for example with `REINDEX CONCURRENTLY`.\n- Updates and deletes leave invalid graph entries."
    facts: [churn]
  - id: vector-search-052
    q: "A daily vector refresh on AWS can run without errors and still add nothing. Which metric catches stale content?"
    a: "The **age of the oldest chunk** per corpus, with an alarm above 24 hours plus a buffer."
    facts: [freshness]
  - id: vector-search-094
    q: "A containerized job must rebuild a vector index on AWS every week. How do you start it without a server that waits?"
    a: "**EventBridge Scheduler submits an AWS Batch job**.\n- Move the alias only after the new index passes your test questions."
    facts: [schedule, alias]
---
An index is a copy of the source. It must follow every insert, change and delete, and it must be rebuilt when the model or the index design changes.

### How it works

1. Detect changes with S3 events, DynamoDB Streams or a hash comparison.
2. Delete the old vectors of a changed or removed document.
3. Embed and load the new chunks.
4. Measure freshness and alarm when it slips.

For a new embedding model, build a second index:

1. Create the new index with the new dimension.
2. Embed the whole corpus into it, in batch when nobody is waiting.
3. Compare both on test questions.
4. Switch readers, and keep the old index for rollback.

A periodic full rebuild follows the same steps. EventBridge Scheduler starts it as an AWS Batch job.

Keep one model version per index, and record the model ID and version with it.

### Exam cues

- If the question says only changed documents, think content hashes or change events, because unchanged text needs no new vector.
- If the question says deleted content still appears, think document IDs and delete events.
- If the question says no downtime during a rebuild, think a second index and an alias.
- If the question says recall falls after many updates, think reindex.

### Remember

- S3 events: at least once, possibly out of order.
- Batch inference: up to 50% cheaper for large re-embedding.
- `_reindex` needs a second run to catch up.
- A new model means a new index and every vector again.

> **Trap:** `_reindex` copies the stored vectors. It does not embed the text with a new model by itself.
