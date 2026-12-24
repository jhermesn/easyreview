---
title: HNSW, IVF and exact search
level: associate
order: 30
facts:
  - id: exact
    text: A Flat index compares the query with every vector and returns exact answers, but its run time can be very high on large indexes.
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search-overview.html
  - id: recall
    text: Approximate search trades some accuracy for much lower run time, and recall measures how closely it matches an exact nearest neighbor search.
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search-overview.html
  - id: hnsw
    text: HNSW builds a graph that is searched partially, needs no training and gives a strong balance of latency and recall, but can use a lot of memory.
    source: https://aws.amazon.com/blogs/big-data/choose-the-k-nn-algorithm-for-your-billion-scale-use-case-with-opensearch/
  - id: hnsw-params
    text: In HNSW, m sets the links per vector, ef_construction the candidate list while building, and ef_search the candidate list while querying; larger values can improve accuracy at the cost of memory or time.
    source: https://aws.amazon.com/blogs/big-data/choose-the-k-nn-algorithm-for-your-billion-scale-use-case-with-opensearch/
  - id: ivf
    text: IVF groups vectors into buckets around centroids learned in a training step and searches only some of them; it generally needs less memory than HNSW, with a weaker trade-off between latency and accuracy.
    source: https://aws.amazon.com/blogs/big-data/choose-the-k-nn-algorithm-for-your-billion-scale-use-case-with-opensearch/
  - id: ivf-params
    text: An IVF index is tuned with lists, set at build time, and probes, the number of lists searched per query; more probes raise recall and lower speed.
    source: https://docs.aws.amazon.com/documentdb/latest/developerguide/vector-search.html
  - id: query-time
    text: "In MemoryDB, EF_RUNTIME sets how many vectors an HNSW query examines. Its default comes from index creation and each query can override it, while M and EF_CONSTRUCTION cannot be changed after creation."
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search-overview.html
  - id: metrics
    text: Cosine compares direction and ignores magnitude, Euclidean distance is sensitive to magnitude, and so is dot product unless the vectors are normalized.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearchBestPractices.html
  - id: metric-model
    text: Choose the distance metric that the embedding model recommends; in S3 Vectors it cannot be changed after the index is created.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-indexes.html
  - id: quantization
    text: OpenSearch quantization shrinks vectors, for example FP16 by about 2 times, byte by 4 times and binary by up to 32 times.
    source: https://aws.amazon.com/blogs/big-data/cost-optimized-vector-database-introduction-to-amazon-opensearch-service-quantization-techniques/
  - id: disk-rescore
    text: OpenSearch disk-based search keeps compressed vectors in memory and full-precision vectors on disk, and rescores candidates with the full vectors.
    source: https://aws.amazon.com/blogs/big-data/cost-optimized-vector-database-introduction-to-amazon-opensearch-service-quantization-techniques/
  - id: post-filter
    text: In OpenSearch, a filter applied after the k-NN search can return fewer results than the k requested.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html
cards:
  - id: vector-search-019
    q: "A small set of vectors on AWS must return the true nearest neighbors every time. Which search type fits?"
    a: "**Exact (flat) search**, which compares every vector.\n- It gets slow as the set grows."
    facts: [exact]
  - id: vector-search-020
    q: "A vector index on AWS needs fast queries with high recall, no training step, and memory is not the limit. Which algorithm fits?"
    a: "**HNSW**.\n- It searches a graph; the price is memory."
    facts: [hnsw]
  - id: vector-search-021
    q: "A billion-vector OpenSearch index on AWS does not fit in memory with HNSW, and some accuracy loss is acceptable. Which algorithm uses less?"
    a: "**IVF**.\n- It stores no graph, but needs data to train its buckets first."
    facts: [ivf]
  - id: vector-search-022
    q: "An HNSW index in Amazon MemoryDB has low recall. Which setting can be raised per query without rebuilding the index?"
    a: "**EF_RUNTIME** (`ef_search` elsewhere).\n- `M` and `EF_CONSTRUCTION` are fixed at creation."
    facts: [query-time]
  - id: vector-search-023
    q: "An IVFFlat index in Amazon DocumentDB misses relevant results. Which query setting should be raised?"
    a: "**probes**, so more lists are searched.\n- Queries get slower."
    facts: [ivf-params]
  - id: vector-search-024
    q: "How do you measure the recall of an approximate vector index on AWS?"
    a: "Compare its results with an **exact search** on the same queries, on a sample."
    facts: [recall, exact]
  - id: vector-search-025
    q: "An OpenSearch vector index on AWS uses too much memory, and recall must stay close to full precision. Which option compresses in memory and then checks candidates exactly?"
    a: "**Disk-based search with rescoring**.\n- Compressed vectors find candidates; full vectors on disk rank them."
    facts: [disk-rescore, quantization]
  - id: vector-search-026
    q: "An OpenSearch k-NN query on AWS asks for 10 results, then filters them by price, and gets only 2. Why?"
    a: "The filter ran **after** the search, so it removed neighbors and nothing replaced them.\n- Filter during the search instead."
    trap: true
    facts: [post-filter]
---
Comparing a query with every vector is exact but slow. Approximate indexes look at only part of the data and give up a little recall for speed.

### How it works

1. **Exact:** every vector is compared.
2. **HNSW:** the search walks a layered graph from coarse to fine.
3. **IVF:** the search picks the nearest buckets and looks only inside them.

| Index | Strength | Price |
|---|---|---|
| Exact (flat) | Perfect recall | Slow at scale |
| HNSW | Fast, high recall, no training | Memory and build time |
| IVF | Less memory | Lower recall, needs training data |

| Index | Build-time setting | Query-time setting |
|---|---|---|
| HNSW | `m`, `ef_construction` | `ef_search` |
| IVF | lists | probes |

Quantization stores smaller numbers to save memory. A second pass with full vectors can recover accuracy.

### Exam cues

- If the question says 100% recall or a tiny set, think exact search, because approximate indexes can miss.
- If the question says improve recall without rebuilding, think `ef_search` or probes, because they apply at query time.
- If the question says memory too high, think quantization, disk mode or IVF, because each shrinks what stays in memory.
- If the question says too few results with a filter, think post-filtering, because the filter ran too late.

### Remember

- HNSW: graph, no training. IVF: buckets, training.
- Raising `ef_search` or probes trades latency for recall.
- Match the metric to the embedding model.
- FP16 about 2x, byte 4x, binary up to 32x.

> **Trap:** Dot product on vectors that are not normalized rewards long vectors, so the ranking differs from cosine.
