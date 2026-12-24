---
title: Vector index performance and monitoring
level: professional
order: 80
facts:
  - id: hnsw-memory
    text: "An HNSW graph of 32-bit floats needs about 1.1 x (4 x dimension + 8 x m) bytes per vector, multiplied by the number of vectors and by (1 + replicas)."
    source: https://aws.amazon.com/blogs/big-data/choose-the-k-nn-algorithm-for-your-billion-scale-use-case-with-opensearch/
  - id: graph-percent
    text: "KNNGraphMemoryUsagePercentage shows native memory used by graphs against the k-NN circuit breaker limit; at 100% the breaker triggers and new knn_vector indexing is rejected."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-cloudwatchmetrics.html
  - id: node-alarms
    text: "Recommended CloudWatch alarms include JVMMemoryPressure at 95% or more and sustained high CPU utilization on data nodes."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/cloudwatch-alarms.html
  - id: cache-metrics
    text: "KNNEvictionCount counts graphs evicted for memory limits or idle time, and KNNCacheCapacityReached and KNNCircuitBreakerTriggered report that cache capacity was reached."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-cloudwatchmetrics.html
  - id: quantization
    text: "Quantization cuts vector memory: FP16 halves it, byte vectors cut it by 75%, and binary quantization reaches up to 32x compression, usually with lower recall at higher compression."
    source: https://aws.amazon.com/blogs/big-data/cost-optimized-vector-database-introduction-to-amazon-opensearch-service-quantization-techniques/
  - id: disk-mode
    text: "Disk mode (OpenSearch 2.17 or later) keeps compressed vectors in memory and rescores candidates with full-precision vectors on disk, trading higher latency for lower cost."
    source: https://aws.amazon.com/blogs/big-data/opensearch-vector-engine-is-now-disk-optimized-for-low-cost-accurate-vector-search/
  - id: per-shard-k
    text: "A k-NN query without size returns k results for each shard and each segment."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html
  - id: force-merge
    text: "Too many segments or deleted documents can hurt search performance; AWS advises force merge on read-only indexes."
    source: https://aws.amazon.com/premiumsupport/knowledge-center/opensearch-latency-spikes/
  - id: warmup
    text: "After loading vectors, the k-NN warmup API prepares the cluster for the search workload."
    source: https://aws.amazon.com/blogs/big-data/choose-the-k-nn-algorithm-for-your-billion-scale-use-case-with-opensearch/
  - id: s3-engine
    text: "A domain can use S3 Vectors as a k-NN engine, keeping embeddings in S3 with sub-second search at low cost; it needs OpenSearch 2.19 or later and OpenSearch Optimized instances."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/s3-vector-opensearch-integration-engine.html
  - id: ocu-alarms
    text: "For Serverless, watch the SearchOCU and IndexingOCU CloudWatch metrics and alarm as they near your capacity thresholds; OCUs do not scale beyond the maximum you set."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-scaling.html
  - id: shard-spread
    text: AWS advises spreading an index evenly over all data nodes, with shards of 10 to 30 GiB when search latency matters, and deciding the primary shard count before the first document.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp-sharding.html
  - id: replica-search
    text: A search touches one copy, primary or replica, of every shard of the index, so replicas on more data nodes share the search load.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp.html
cards:
  - id: opensearch-093
    q: "Estimate HNSW memory in Amazon OpenSearch Service for 1 million 32-bit float vectors of 1,024 dimensions, m = 16, with one replica."
    a: "About **9.3 GB**.\n1.1 x (4 x 1024 + 8 x 16) x 1,000,000 x 2. The replica doubles the graph memory."
    facts: [hnsw-memory]
  - id: opensearch-086
    q: "New vector documents are rejected on an Amazon OpenSearch Service domain while disk space is free. Which CloudWatch metric confirms the usual k-NN cause?"
    a: "`KNNGraphMemoryUsagePercentage` at **100%**.\nThe k-NN circuit breaker has triggered, so graph memory is full."
    trap: true
    facts: [graph-percent]
  - id: opensearch-087
    q: "Vector search latency on an Amazon OpenSearch Service domain rises as `KNNEvictionCount` grows and `KNNCacheCapacityReached` is 1. What do you change?"
    a: "Give the graphs more room: **larger or more nodes**, or compress the vectors.\nGraphs no longer fit in the k-NN memory cache."
    facts: [cache-metrics, quantization]
  - id: opensearch-088
    q: "An Amazon OpenSearch Service vector index must use much less memory and can accept higher latency. Which mode fits?"
    a: "**Disk mode** (`on_disk`).\nCompressed vectors stay in memory, and full vectors on disk rescore the candidates."
    facts: [disk-mode]
  - id: opensearch-089
    q: "Which quantization in Amazon OpenSearch Service halves vector memory, and which compresses the most?"
    a: "**FP16** halves it. **Binary quantization** reaches up to 32x.\nMore compression usually means lower recall."
    facts: [quantization]
  - id: opensearch-090
    q: "After a one-time bulk load into a read-only vector index in Amazon OpenSearch Service, what do you run before sending traffic?"
    a: "A **force merge**, then the k-NN **warmup** API.\nFewer segments search better, and warmup prepares the graphs."
    facts: [force-merge, warmup]
  - id: opensearch-092
    q: "A launch will multiply traffic to an Amazon OpenSearch Serverless collection. Which capacity setting can hold it back?"
    a: "The **maximum OCUs**.\nRaise it before the launch and watch `SearchOCU` and `IndexingOCU`."
    facts: [ocu-alarms]
  - id: opensearch-101
    q: "Search latency on an Amazon OpenSearch Service vector index is high, and two of six data nodes do most of the work. What do you check about the shards?"
    a: "Whether the shard count **spreads evenly over the data nodes**, with 10 to 30 GiB per shard.\n- Another primary count needs a new index and a reindex."
    facts: [shard-spread]
  - id: opensearch-102
    q: "Every query on an Amazon OpenSearch Service vector index names one of a few categories. Which index design makes each search do less work?"
    a: "**One index per category**, with the application choosing the index.\n- A search touches every shard of its index, so a smaller index means less work."
    facts: [replica-search]
  - id: opensearch-103
    q: "An Amazon OpenSearch Service domain must serve more searches per second on the same data. Do replicas help, or do they only add redundancy?"
    a: "They **help**: a search can use a primary or a replica of each shard.\n- Add data nodes to hold them, since each copy needs its own memory."
    trap: true
    facts: [replica-search]
---
Vector search is fast while the index fits in memory. Sizing, compression and a few k-NN metrics keep it that way.

### How it works

1. Estimate graph memory from the vector count, dimension, `m` and replicas.
2. Compare it with the native memory the data nodes give to k-NN.
3. Alarm on the k-NN metrics, CPU and JVM memory pressure, and watch search latency.
4. When memory is short, add memory or nodes, quantize, use fewer dimensions, or use disk mode.
5. After bulk loads, merge segments and warm the index.

| Option | When it fits |
|---|---|
| In-memory HNSW | Lowest latency, memory budget available |
| Quantization | Less memory, some recall can be lost |
| Disk mode | Low cost, higher latency is fine |
| S3 Vectors engine | Infrequent queries, lowest storage cost |

Shards matter too. Plan the primary count so that shards are even across nodes, add replicas for more search throughput, and give each known category its own index when queries always name one.

### Exam cues

- If the question says vector capacity, think HNSW memory times the copies.
- If the question says k-NN indexing is rejected, think the circuit breaker and graph memory.
- If the question says latency spikes with graph evictions, think more memory or compression.
- If the question says cheaper vector search and latency can rise, think disk mode.
- If the question says many shards on a vector index, think more per-shard work, since each shard finds its own neighbors.

### Remember

- About 1.1 x (4 x dimension + 8 x m) bytes per float vector, times (1 + replicas).
- Graph memory percentage at 100% trips the breaker.
- Serverless stops scaling at the maximum OCUs.

> **Trap:** A replica adds read capacity and availability, and it also needs graph memory of its own.
