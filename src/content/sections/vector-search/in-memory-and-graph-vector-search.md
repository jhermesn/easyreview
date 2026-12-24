---
title: In-memory, graph and SQL Server vector search
level: professional
order: 46
facts:
  - id: elasticache
    text: ElastiCache for Valkey has native vector search since version 8.2, with latency as low as microseconds and a recall of 95 percent or more.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/engine-versions.html
  - id: elasticache-fit
    text: AWS suggests ElastiCache for Valkey vector search for semantic caching, real-time inference and session personalization, and MemoryDB for low-latency search that also needs durable data.
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/vector-database-guide.html
  - id: elasticache-index
    text: ElastiCache vector search supports HNSW and FLAT indexes with cosine, Euclidean and inner product distance, and entries can expire through TTL and eviction policies.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-why-elasticache.html
  - id: mdb-shard
    text: MemoryDB vector search is limited to a single shard, so it scales with larger nodes and more replicas and not with more shards.
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search-limits.html
  - id: mdb-enable
    text: An existing MemoryDB cluster cannot be modified to enable vector search, but a search-enabled cluster can be created from its snapshot.
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search-limits.html
  - id: mdb-backfill
    text: MemoryDB does not synchronize the end of an index backfill between primary and replicas, so AWS recommends checking it on the primary and every replica before searching.
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search-limits.html
  - id: mdb-restart
    text: A restarted MemoryDB node can serve data before its vector index is rebuilt, and searches on an index that is still backfilling may be rejected.
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search-limits.html
  - id: neptune-topk
    text: In Neptune Analytics, the openCypher call neptune.algo.vectors.topK.byEmbedding takes an embedding and a topK (default 10) and returns the nearest nodes, each with a distance score.
    source: https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vectors.topK.byEmbedding.html
  - id: neptune-filter
    text: The vertexFilter parameter of vectors.topK.byEmbedding limits a Neptune Analytics similarity search to nodes whose labels or properties match, and conditions can be combined with andAll and orAll.
    source: https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vectors.topK.byEmbedding.html
  - id: sqlserver
    text: RDS for SQL Server supports SQL Server 2025 since July 2026, whose native vector data type stores and queries embeddings inside the database.
    source: https://aws.amazon.com/about-aws/whats-new/2026/07/rds-sqlserver-supports-sqlserver-2025/
  - id: kb-stores
    text: The vector stores of a customer-managed Bedrock knowledge base include Aurora, Neptune Analytics, S3 Vectors and OpenSearch, but not ElastiCache, MemoryDB or RDS for SQL Server.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
cards:
  - id: vector-search-078
    q: "Vector search on an Amazon MemoryDB cluster runs out of capacity, and the team wants to add shards. Will that work?"
    a: "No. MemoryDB vector search uses a **single shard**.\n- Use a larger node type, or add replicas for more reads."
    trap: true
    facts: [mdb-shard]
  - id: vector-search-079
    q: "A team wants to turn on vector search for an existing Amazon MemoryDB cluster. How?"
    a: "**Create a search-enabled cluster from a snapshot**.\n- The setting cannot be changed on the existing cluster."
    facts: [mdb-enable]
  - id: vector-search-080
    q: "After an Amazon MemoryDB failover, some vector searches are rejected although the nodes answer other commands. Why?"
    a: "The **index backfill is not finished** on every node.\n- Check it on the primary and on each replica before sending searches."
    facts: [mdb-restart, mdb-backfill]
  - id: vector-search-081
    q: "An Amazon Neptune Analytics query must return the 5 nodes closest to an embedding, but only nodes with a given label. Which feature limits the candidates?"
    a: "The **`vertexFilter`** parameter of `vectors.topK.byEmbedding`, with `topK` set to 5."
    facts: [neptune-topk, neptune-filter]
  - id: vector-search-082
    q: "Application data lives in Amazon RDS for SQL Server, and the team wants similarity search without moving it. What is needed?"
    a: "**SQL Server 2025**, whose vector data type holds the embeddings beside the rows.\n- Upgrade the engine version of the instance."
    facts: [sqlserver]
  - id: vector-search-083
    q: "Can Amazon ElastiCache or Amazon RDS for SQL Server be the vector store of a customer-managed Amazon Bedrock knowledge base?"
    a: "No. Neither is on the **list of supported stores**.\n- Query them from your own retrieval code, or use a listed store such as Aurora PostgreSQL."
    trap: true
    facts: [kb-stores]
---
Some data stores add vector search to a job they already do: a cache, a durable in-memory database, a graph or a SQL Server database. Pick one of them for that job, not because it can hold vectors.

### How it works

1. Decide whether losing the vectors is acceptable. A cache can be filled again, a system of record cannot.
2. Decide what must join with the similarity result: nothing, a graph relation or SQL rows.
3. Check how the store grows, since vector search can have tighter scaling limits than the rest of the service.
4. After a restart or an index change, wait for the index to be complete before you send traffic.

| Store | Strong point | Weak point |
|---|---|---|
| ElastiCache for Valkey | Lowest latency, eviction and TTL for short-lived entries | Memory price, a cache by design |
| MemoryDB | In-memory speed with durability | One shard for vector search |
| Neptune Analytics | Similarity plus graph relations and vertex filters | Index defined with the graph |
| RDS for SQL Server 2025 | Vectors beside existing SQL Server data | Not a Bedrock knowledge base store |

### Exam cues

- If the question says semantic cache or microsecond lookups, think ElastiCache for Valkey, because entries are short-lived and latency decides.
- If the question says in memory and durable, think MemoryDB, because it adds Multi-AZ durability.
- If the question says more shards for MemoryDB vectors, think larger nodes or replicas, because vector search uses a single shard.
- If the question says nearest nodes with a property condition, think a vertex filter in Neptune Analytics.

### Remember

- ElastiCache vector search: Valkey 8.2 or later, 95% or higher recall.
- MemoryDB: single shard, vertical and replica scaling, search is chosen when the cluster is created.
- Neptune Analytics: `vectors.topK.byEmbedding` returns 10 nodes by default.
- SQL Server 2025 on RDS: July 2026.

> **Trap:** A MemoryDB node that accepts reads again is not always ready for vector search. The index may still be backfilling, and replicas finish at their own pace.
