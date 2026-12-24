---
title: k-NN indexes and queries
level: associate
order: 50
facts:
  - id: knn-index
    text: "For k-NN search, create the index with the index.knn setting and one or more knn_vector fields, each with a required dimension. In a query, size is needed besides k, or you get k results for each shard and segment."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html
  - id: dimension-model
    text: "The number of dimensions of a vector index depends on the embedding model that produces the vectors."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
  - id: metrics
    text: "Vector search in OpenSearch Service supports Euclidean distance, cosine similarity and dot product."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/vector-search.html
  - id: metric-model
    text: "AWS advises choosing the distance metric that your embedding model recommends, for more accurate results."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-indexes.html
  - id: engines
    text: "Faiss offers HNSW and IVF and suits large-scale use; Lucene offers HNSW, suits smaller deployments and picks a filtering strategy automatically."
    source: https://aws.amazon.com/blogs/big-data/amazon-opensearch-services-vector-database-capabilities-explained/
  - id: nmslib
    text: "When AWS's Migration Assistant moves indexes to OpenSearch 3.x, it converts the nmslib engine to faiss."
    source: https://docs.aws.amazon.com/solutions/latest/migration-assistant-for-amazon-opensearch-service/tdvk-builtin-behavior.html
  - id: efficient-filter
    text: "Efficient k-NN filtering, for the Lucene engine and for Faiss from OpenSearch 2.9, chooses between filtered approximate search and exact k-NN, whereas post-filtering can return fewer than k results."
    source: https://aws.amazon.com/about-aws/whats-new/2023/10/amazon-opensearch-service-vector-query-filters-faiss/
  - id: filter-clause
    text: "A k-NN query can carry a filter inside the knn clause, next to the query vector and k."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html
  - id: graph-memory
    text: "k-NN graphs use memory outside the Java heap: the heap takes half of instance RAM (up to 32 GiB), and by default k-NN uses up to 50% of the rest."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html
  - id: static-mapping
    text: "Field mappings and shard count cannot be changed during the life of an index; reindex into a new index and use an alias so applications need no index name change."
    source: https://aws.amazon.com/blogs/big-data/patterns-for-updating-amazon-opensearch-service-index-settings-and-mappings/
  - id: bulk-replicas
    text: "For a large reindex, AWS recommends number_of_replicas 0 on the destination and restoring replicas when it finishes."
    source: https://aws.amazon.com/blogs/big-data/patterns-for-updating-amazon-opensearch-service-index-settings-and-mappings/
  - id: gpu
    text: "GPU acceleration speeds up vector index builds by offloading them to GPU instances that OpenSearch Service manages; it needs OpenSearch 3.1 or later on domains and supports Faiss, not Lucene or IVF."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/gpu-acceleration-vector-index.html
  - id: kb-faiss
    text: "The vector field of an OpenSearch Serverless index for a Bedrock knowledge base must use the faiss engine."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
  - id: max-dimension
    text: "OpenSearch managed clusters and OpenSearch Serverless both accept vectors of up to 16,000 dimensions."
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/vector-database-guide.html
cards:
  - id: opensearch-031
    q: "What two things must an Amazon OpenSearch Service index definition have for k-NN search?"
    a: "The `index.knn` setting and a `knn_vector` field with a `dimension`.\nThe dimension follows from the embedding model."
    facts: [knn-index, dimension-model]
  - id: opensearch-032
    q: "You must pick the space type for an Amazon OpenSearch Service vector field. What should decide it?"
    a: "The distance metric your **embedding model recommends**.\nOpenSearch offers Euclidean, cosine and dot product."
    facts: [metrics, metric-model]
  - id: opensearch-033
    q: "Which Amazon OpenSearch Service vector engine offers both HNSW and IVF for very large data sets?"
    a: "**Faiss**.\nLucene offers HNSW and suits smaller deployments, with automatic filtering strategy."
    facts: [engines]
  - id: opensearch-034
    q: "An Amazon OpenSearch Service k-NN query sets `k` to 5 and no `size` on an index with several shards. Does it return 5 results in total?"
    a: "No. You get `k` results for each shard and segment.\nAdd `size` to limit the whole query."
    trap: true
    facts: [knn-index]
  - id: opensearch-035
    q: "A k-NN search in Amazon OpenSearch Service with a `post_filter` on tenant returns fewer hits than requested. What is the fix?"
    a: "Filter **inside the k-NN clause** (efficient filtering).\nA filter applied afterwards only removes neighbors already chosen."
    facts: [filter-clause, efficient-filter]
  - id: opensearch-036
    q: "An Amazon OpenSearch Service domain has spare disk, but HNSW vector search slows as data grows. Which resource sets the limit?"
    a: "**Instance memory** outside the Java heap.\nk-NN graphs load there, so add memory or nodes."
    trap: true
    facts: [graph-memory]
  - id: opensearch-037
    q: "A new embedding model has a different dimension from the vectors in an Amazon OpenSearch Service index. Can you edit the mapping?"
    a: "No. Build a **new index**, load vectors from the new model, then point the alias to it.\nMappings cannot change on an existing index."
    trap: true
    facts: [static-mapping, dimension-model]
  - id: opensearch-038
    q: "A large reindex into a new Amazon OpenSearch Service index is slow. Which replica setting helps during the load?"
    a: "Set `number_of_replicas` to **0** on the destination.\nAdd the replicas back when the reindex finishes."
    facts: [bulk-replicas]
  - id: opensearch-039
    q: "Building a very large Faiss vector index in Amazon OpenSearch Service takes too long. Which feature speeds up the build without you running GPU servers?"
    a: "**GPU acceleration** for vector indexing.\nThe service assigns GPU instances to the index build."
    facts: [gpu]
  - id: opensearch-085
    q: "An Amazon Bedrock knowledge base will use your own Amazon OpenSearch Serverless index. Which vector engine must the field use, and what if it was created with another?"
    a: "**faiss**.\nA mapping cannot change, so create a new index with faiss and load the vectors again."
    trap: true
    facts: [kb-faiss, static-mapping]
---
A k-NN index stores embeddings, which are lists of numbers that capture meaning, and finds the nearest ones to a query vector. The engine, the distance metric and the memory available decide how well it works.

### How it works

1. Create the index with `index.knn` and a `knn_vector` field that matches the embedding model.
2. Load documents with their vectors.
3. Query with a vector, `k` and `size`, and put metadata filters inside the k-NN clause.
4. To change the model or mapping, build a new index, reindex or re-embed, and switch an alias.

| Engine | Algorithms | When it fits |
|---|---|---|
| Faiss | HNSW, IVF | Large scale, quantization, GPU builds |
| Lucene | HNSW | Smaller sets |
| nmslib | HNSW | Older indexes, converted to Faiss when migrating to 3.x |

HNSW walks a graph of neighboring vectors. IVF groups vectors into buckets and searches only some of them.

### Exam cues

- If the question says fewer results than asked after filtering, think efficient filtering inside the k-NN clause.
- If the question says more results than `k`, think the missing `size`.
- If the question says new embedding model or dimension, think a new index and an alias switch.
- If the question says vector capacity, think instance memory, not only disk.
- If the question says slow index builds at large scale, think GPU acceleration.

### Remember

- The k-NN graphs share the RAM left after the Java heap, up to 50% of it by default.
- Dimensions per vector: up to 16,000, on managed clusters and in Serverless.
- Use the distance metric that the embedding model recommends.
- Replicas 0 during a big reindex, then restore them.
- GPU acceleration: Faiss, not Lucene or IVF.
- Bedrock knowledge base on OpenSearch Serverless: faiss engine.

> **Trap:** `k` alone does not limit the total hits. Set `size` as well.
