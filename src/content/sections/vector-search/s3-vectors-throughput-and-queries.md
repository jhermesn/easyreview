---
title: S3 Vectors writes, queries and throttling
level: professional
order: 55
facts:
  - id: batch
    text: PutVectors and DeleteVectors take up to 500 vectors per call, and AWS recommends large batches to lower cost.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-best-practices.html
  - id: write-limits
    text: One S3 vector index accepts up to 1,000 write or delete requests and 2,500 vectors per second, or 140 MBps, whichever limit comes first.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-best-practices.html
  - id: throttle
    text: Above the request rates S3 Vectors can return 429 TooManyRequestsException; AWS recommends a retry mechanism and sending fewer requests.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-best-practices.html
  - id: split
    text: Dividing vectors over several S3 vector indexes, when queries can be separated, improves the query performance of each index.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-best-practices.html
  - id: input
    text: PutVectors expects the finished embedding as 32-bit float values, so the application creates it with an embedding model first.
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_S3VectorBuckets_PutVectors.html
  - id: cli
    text: The S3 Vectors Embed CLI creates embeddings with Amazon Bedrock and stores or queries them in a vector index with single commands.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-getting-started.html
  - id: query-permission
    text: A QueryVectors request that uses a metadata filter, returns metadata or searches text needs s3vectors:GetVectors besides s3vectors:QueryVectors.
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_S3VectorBuckets_QueryVectors.html
  - id: filters
    text: "Filtered S3 Vectors queries are faster with few constraints: each value in a list counts as one, so one metadata key for the whole group beats a long list of IDs."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-best-practices.html
  - id: query-limits
    text: A QueryVectors request returns up to 10,000 nearest vectors and accepts up to 100 filter constraints on an ENHANCED index.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-limitations.html
  - id: optimize
    text: S3 Vectors optimizes stored vectors by itself as they are written, updated and deleted, to keep price and performance good as the set grows.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html
cards:
  - id: vector-search-084
    q: "A loader writes vectors to an Amazon S3 Vectors index one at a time. What change lowers its cost and request rate?"
    a: "Send **batches of up to 500 vectors** in each `PutVectors` call."
    facts: [batch]
  - id: vector-search-085
    q: "Writes to one Amazon S3 Vectors index fail with 429 TooManyRequestsException. What should the client do?"
    a: "**Retry with backoff and send fewer requests**, for example through larger batches.\n- The write limits apply to each index."
    facts: [throttle, batch, write-limits]
  - id: vector-search-086
    q: "A role can run a plain QueryVectors call in Amazon S3 Vectors, but gets access denied once a metadata filter is added. What is missing?"
    a: "The **`s3vectors:GetVectors`** permission.\n- Filters and returned metadata need it besides `s3vectors:QueryVectors`."
    trap: true
    facts: [query-permission]
  - id: vector-search-087
    q: "An application sends plain text to PutVectors in Amazon S3 Vectors and expects it to create the vector. What is wrong?"
    a: "S3 Vectors stores **finished embeddings**.\n- Call an embedding model first, or use the Embed CLI, which calls Amazon Bedrock."
    trap: true
    facts: [input, cli]
  - id: vector-search-088
    q: "Each query on an Amazon S3 Vectors index filters on 300 document IDs that belong to one case, and it is slow. How should the metadata change?"
    a: "Store a **case ID on every vector** and filter on that single key.\n- Each listed value counts as a constraint, and an ENHANCED index allows 100."
    facts: [filters, query-limits]
  - id: vector-search-089
    q: "How do you tune or rebuild an Amazon S3 Vectors index after many updates and deletes?"
    a: "You **do not have to**. The service optimizes the stored vectors by itself."
    facts: [optimize]
---
S3 Vectors has nothing to size, but each index has request limits. The design work is in how you batch writes, spread vectors over indexes and write filters.

### How it works

1. An embedding model turns the text into a vector. S3 Vectors stores vectors, it does not create them.
2. `PutVectors` writes the key, vector and metadata, in batches.
3. `QueryVectors` compares a query vector and applies the filter.
4. When an index reaches its rate, the API answers with a 429 error and the client retries later.

| Symptom | Response |
|---|---|
| 429 while loading | Larger batches, fewer requests, retry with backoff |
| 429 while querying | Fewer requests, or vectors divided over several indexes |
| Access denied only when a filter is added | Grant `s3vectors:GetVectors` too |
| Slow filtered queries | One grouping key instead of a long value list |

### Exam cues

- If the question says load many vectors at the lowest cost, think batches of 500, because requests are what you save.
- If the question says TooManyRequestsException, think retry and several indexes, because the limit is per index.
- If the question says test embeddings from a terminal with no code, think the S3 Vectors Embed CLI.

### Remember

- Per index: 1,000 write requests, 2,500 vectors and 140 MBps each second.
- Per call: 500 vectors in `PutVectors` and `DeleteVectors`.
- Up to 10,000 results per query and 100 filter constraints on an ENHANCED index.

> **Trap:** More parallel writers do not raise the limit of an index. Only bigger batches or more indexes do.
