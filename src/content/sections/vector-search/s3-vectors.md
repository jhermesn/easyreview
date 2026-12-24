---
title: Amazon S3 Vectors
level: associate
order: 50
facts:
  - id: api
    text: S3 Vectors stores vectors in indexes inside vector buckets, with its own API and the s3vectors IAM namespace, and needs no provisioned infrastructure.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html
  - id: immutable
    text: The dimension, distance metric (cosine or Euclidean) and non-filterable metadata keys of a vector index cannot be changed after creation.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-indexes.html
  - id: latency
    text: S3 Vectors answers infrequent queries in under a second and frequent ones in as little as 100 ms, and AWS positions it for workloads with less frequent queries.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html
  - id: filterable
    text: All metadata is filterable unless declared non-filterable at index creation, and non-filterable keys suit large values such as the source text.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-metadata-filtering.html
  - id: index-mode
    text: Vector buckets created on or after September 30, 2026 use ENHANCED indexes, which filter before searching and allow 40 KB of filterable metadata per vector; CLASSIC indexes allow 2 KB.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-metadata-filtering.html
  - id: hybrid
    text: ENHANCED vector indexes can run full-text (BM25) and hybrid queries over string metadata keys enabled for full-text search.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-indexes.html
  - id: kb-limit
    text: As a Bedrock knowledge base store, S3 Vectors accepts up to 1 KB of custom metadata and 35 metadata keys per vector.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
  - id: export
    text: A vector index can be exported to OpenSearch Serverless for high query rates and low latency; it is a one-time copy that does not stay in sync, and both services are billed while both hold the data.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-opensearch.html
  - id: engine
    text: OpenSearch Service managed domains can also use S3 Vectors as the engine of a vector field, to lower storage cost while keeping the OpenSearch API.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-opensearch.html
  - id: tenants
    text: Dividing vectors over several indexes, such as one per tenant, improves query performance per index, and IAM can restrict each tenant to its own index.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-best-practices.html
  - id: encryption
    text: Encryption is set on the vector bucket and can be overridden per index at creation, and neither setting can be changed later.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-data-encryption.html
  - id: public
    text: S3 Block Public Access is always enabled for vector buckets and cannot be turned off.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html
  - id: consistency
    text: Writes to S3 Vectors are strongly consistent, so newly added vectors can be accessed immediately.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html
  - id: limits
    text: An S3 vector bucket holds up to 10,000 indexes, an index up to 2 billion vectors of 1 to 4,096 dimensions, and one index accepts up to 2,500 inserted and deleted vectors per second.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-limitations.html
cards:
  - id: vector-search-035
    q: "A role on AWS has full s3:* permissions but cannot query an S3 vector index. Why?"
    a: "S3 Vectors uses the separate **`s3vectors`** namespace.\n- Grant `s3vectors` actions."
    trap: true
    facts: [api]
  - id: vector-search-036
    q: "A team wants to change an existing Amazon S3 Vectors index from Euclidean to cosine distance. How?"
    a: "Create a **new index** and write the vectors again.\n- Metric and dimension are fixed at creation."
    facts: [immutable]
  - id: vector-search-037
    q: "A chat feature on AWS sends a high, steady rate of vector queries and needs millisecond responses, and the vectors sit in Amazon S3 Vectors. What should change?"
    a: "Serve them from **OpenSearch**, for example by exporting to OpenSearch Serverless.\n- S3 Vectors is aimed at less frequent queries."
    facts: [latency, export]
  - id: vector-search-038
    q: "An index in Amazon S3 Vectors must return each chunk's text with results but never filter on it. How should that key be declared?"
    a: "As **non-filterable metadata**, when the index is created."
    facts: [filterable, immutable]
  - id: vector-search-039
    q: "A team exports an Amazon S3 Vectors index to OpenSearch Serverless and keeps writing to S3 Vectors. Will OpenSearch see the new vectors?"
    a: "No. The export is a **one-time, point-in-time copy**.\n- Export again, or write to both."
    trap: true
    facts: [export]
  - id: vector-search-040
    q: "Each customer of a SaaS application on AWS searches only its own vectors in Amazon S3 Vectors. How do you get isolation and more throughput?"
    a: "**One index per tenant**, with IAM limiting each role to its index.\n- A metadata filter alone does not authorize."
    facts: [tenants]
  - id: vector-search-041
    q: "Queries on an Amazon S3 Vectors index must match both meaning and exact terms, outside a Bedrock knowledge base. What is needed?"
    a: "An **ENHANCED index** with full-text search enabled on a string metadata key, then a hybrid query."
    facts: [hybrid]
  - id: vector-search-042
    q: "A security rule now requires an AWS KMS key for an existing SSE-S3 vector index in Amazon S3 Vectors. Can you change its setting?"
    a: "No. Create a **new index or bucket** with SSE-KMS and move the vectors."
    trap: true
    facts: [encryption]
  - id: vector-search-043
    q: "An application keeps using the OpenSearch API on AWS, but vector storage is its main cost and query volume is low. What helps?"
    a: "Use **S3 Vectors as the engine** of the vector field in a managed domain."
    facts: [engine]
  - id: vector-search-047
    q: "An application writes a vector to Amazon S3 Vectors and queries the index right away. Can the new vector be missing because of eventual consistency?"
    a: "No. Writes are **strongly consistent**, so new vectors are available immediately."
    trap: true
    facts: [consistency]
  - id: vector-search-048
    q: "A workload must insert 10,000 new vectors per second into one Amazon S3 Vectors index. Does it fit?"
    a: "No. One index accepts up to **2,500 vectors per second**.\n- Spread the vectors over several indexes, or use another vector store."
    facts: [limits, tenants]
---
Amazon S3 Vectors is S3 storage built for vectors. You write vectors and query them through an API, with no cluster or capacity to size.

### How it works

1. Create a vector bucket.
2. Create an index with its dimension, distance metric and metadata settings.
3. Write vectors with a key and metadata.
4. Query with a vector, and add a metadata filter when needed.

| Use | When |
|---|---|
| S3 Vectors alone | Large sets, sporadic queries, low cost |
| S3 Vectors engine in OpenSearch | OpenSearch features with cheaper vector storage |
| Export to OpenSearch Serverless | A set that now needs high query rates and low latency |

A common tiering design keeps the full set in S3 Vectors and puts only the busy part in OpenSearch.

### Exam cues

- If the question says rarely queried and no infrastructure, think S3 Vectors, because there is nothing running.
- If the question says high query rate or milliseconds, think OpenSearch or MemoryDB, because S3 Vectors is slower.
- If the question says tenant isolation, think one index per tenant, because IAM can scope to an index.
- If the question says large text stored with vectors, think non-filterable metadata.

### Remember

- Fixed at creation: dimension, metric, non-filterable keys, encryption.
- ENHANCED: 40 KB filterable metadata. CLASSIC: 2 KB.
- As a knowledge base store: 1 KB custom metadata, 35 keys.
- Block Public Access is always on.
- Up to 2 billion vectors per index, 1 to 4,096 dimensions, 2,500 vectors written per second.
- Writes are strongly consistent.

> **Trap:** An export to OpenSearch Serverless is not replication. Later writes reach S3 Vectors only.
