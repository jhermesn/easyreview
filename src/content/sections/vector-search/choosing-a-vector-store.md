---
title: Choosing a vector store
level: associate
order: 20
facts:
  - id: opensearch
    text: OpenSearch Service is a distributed search and analytics engine for high-frequency, low-latency queries, with full-text search next to vector search, and it scales by adding nodes.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-an-aws-vector-database-for-rag-use-cases/vector-db-comparison.html
  - id: pgvector
    text: PostgreSQL with pgvector suits mixed SQL and vector work, with SQL queries and ACID transactions, and is priced by instance hours and storage.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-an-aws-vector-database-for-rag-use-cases/vector-db-comparison.html
  - id: s3-vectors
    text: Amazon S3 Vectors is cost-optimized vector storage with nothing to provision, suited to workloads that query less often, and priced by storage, queries and data transfer.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-an-aws-vector-database-for-rag-use-cases/vector-db-comparison.html
  - id: memorydb
    text: MemoryDB vector search is an in-memory option with a Valkey or Redis OSS API, meant for cases where peak performance and scale matter most.
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search.html
  - id: neptune
    text: Neptune Analytics stores embeddings on graph nodes, so one service answers similarity and relationship questions; a graph has one vector index, which can only be created together with the graph.
    source: https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vector-index.html
  - id: documentdb
    text: Amazon DocumentDB 5.0 instance-based clusters offer vector search with HNSW or IVFFlat indexes on the documents they already hold.
    source: https://docs.aws.amazon.com/documentdb/latest/developerguide/vector-search.html
  - id: dynamodb
    text: "DynamoDB has vector indexes that search embeddings stored in table items, so no separate vector database or replication pipeline is needed."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.html
  - id: dynamodb-date
    text: "DynamoDB vector search became generally available in August 2026."
    source: https://aws.amazon.com/about-aws/whats-new/2026/08/amazon-dynamodb-vector-search/
  - id: dynamodb-mode
    text: A DynamoDB vector index and its table must both use on-demand capacity mode.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.Requirements.html
  - id: kb-stores
    text: A customer-managed Bedrock knowledge base can use OpenSearch Serverless, OpenSearch managed clusters, S3 Vectors, Aurora, Neptune Analytics, Pinecone, Redis Enterprise Cloud or MongoDB Atlas.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
  - id: quick-create
    text: The Bedrock console can create the store of a knowledge base for you in OpenSearch Serverless, Aurora PostgreSQL Serverless or S3 Vectors, among its quick-create options.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-create.html
  - id: decision
    text: AWS guidance favors an individual vector database when you already run it or need custom retrieval logic, and Bedrock Knowledge Bases when you start fresh and want less to operate.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-an-aws-vector-database-for-rag-use-cases/vector-db-comparison.html
  - id: elasticache
    text: ElastiCache for Valkey searches vectors in memory at microsecond latency, which suits semantic caching and real-time use, while MemoryDB adds durability to in-memory vector search.
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/vector-database-guide.html
  - id: acl
    text: A managed Bedrock knowledge base can filter results by document-level permissions with access control lists; a customer-managed one does not offer that.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html
cards:
  - id: vector-search-011
    q: "Semantic search on AWS must serve frequent queries at low latency, mixed with full-text search and analytics over a very large set. Which store fits?"
    a: "**Amazon OpenSearch Service**.\n- It is built for frequent search and grows by adding nodes."
    facts: [opensearch]
  - id: vector-search-012
    q: "An application keeps orders in PostgreSQL on AWS and must filter similar products with SQL joins, in the same transactions. Where should the vectors go?"
    a: "In the same PostgreSQL database with **pgvector**.\n- A second store would add copying and lose the joins."
    facts: [pgvector]
  - id: vector-search-013
    q: "A large embedding archive on AWS is queried a few times a day, and an idle search cluster costs too much. Which store fits?"
    a: "**Amazon S3 Vectors**.\n- There is no cluster; you pay for what is stored, queried and transferred."
    facts: [s3-vectors]
  - id: vector-search-014
    q: "Real-time matching on AWS needs vector search at the highest performance, and the team already uses the Valkey API. Which store fits?"
    a: "**Amazon MemoryDB**.\n- It searches in memory, and you pay a memory price for it."
    facts: [memorydb]
  - id: vector-search-015
    q: "A team has a Neptune Analytics graph built without a vector index and now wants similarity search on it. Can it add the index?"
    a: "No. It must create a **new graph** with the vector index defined."
    trap: true
    facts: [neptune]
  - id: vector-search-016
    q: "Product data lives in Amazon DynamoDB, and the team wants similarity search without copying it elsewhere. Is a separate vector database required?"
    a: "No. Add a DynamoDB **vector index** (since August 2026).\n- The table must use on-demand capacity."
    trap: true
    facts: [dynamodb, dynamodb-date, dynamodb-mode]
  - id: vector-search-017
    q: "JSON documents already live in an Amazon DocumentDB 5.0 instance-based cluster and need semantic search. What is the smallest change?"
    a: "Create a **vector index in DocumentDB** (HNSW or IVFFlat) on the embedding field."
    facts: [documentdb]
  - id: vector-search-018
    q: "A team starts a new RAG application on AWS, needs no custom retrieval logic and wants the least to operate. Which approach fits?"
    a: "**Bedrock Knowledge Bases** with a quick-created store.\n- Run your own database when you need control or already have one."
    facts: [decision, quick-create]
  - id: vector-search-090
    q: "Many employees ask questions over the same documents on AWS, and each person may see only the files they have access to. Which retrieval option has this filtering built in?"
    a: "An **Amazon Bedrock managed knowledge base** with access control lists.\n- With your own vector store, the application must apply the permissions."
    facts: [acl]
  - id: vector-search-091
    q: "Vector lookups on AWS need microsecond latency for entries that can be recreated. Amazon ElastiCache for Valkey or Amazon MemoryDB?"
    a: "**ElastiCache for Valkey**.\n- MemoryDB is the choice when the in-memory data must also be durable."
    facts: [elasticache]
---
Several AWS services can hold vectors. The right one usually follows the data you already have and the way it is queried.

### How it works

1. Ask where the source data already lives.
2. Set the query rate and latency target.
3. Ask whether you need keyword search, joins or graph relations.
4. Estimate the number of vectors.
5. Decide what you can afford to pay while nothing is querying.

| Store | Fits | Main cost driver |
|---|---|---|
| OpenSearch Service | Frequent, low-latency, keyword plus vector | Nodes, or serverless compute and storage |
| Aurora or RDS for PostgreSQL | Vectors beside relational rows | Instance hours and storage |
| S3 Vectors | Large or rarely searched sets | Storage, queries, transfer |
| MemoryDB | Durable data searched in memory | Memory on nodes |
| ElastiCache for Valkey | Semantic cache, microsecond lookups | Memory on nodes |
| Neptune Analytics | Vectors with graph relations | Capacity units and storage |
| DocumentDB | Documents already there | Instances and storage |
| DynamoDB | Items already there | On-demand table and index usage |

A store can also sit beside the business database: keep the record in one place, the vector in another, and join them by ID. That is a choice, not a requirement, since DocumentDB and DynamoDB search vectors themselves. A Bedrock knowledge base accepts only its own list of stores.

### Exam cues

- If the question says SQL, joins or transactions, think pgvector, because vectors sit with the rows.
- If the question says rarely queried and lowest cost, think S3 Vectors, because nothing runs while idle.
- If the question says relationships between entities, think Neptune Analytics, because it combines graph and similarity.
- If the question says results filtered by document permissions, think a managed Bedrock knowledge base with ACLs, because the filter is built in.
- If the question says data already in DynamoDB or DocumentDB, think their own vector indexes, because nothing needs copying.

### Remember

- Start from where the data is, then latency, search features, size and idle cost.
- Neptune Analytics: one vector index, set when the graph is created.
- DynamoDB vector indexes: August 2026, on-demand only.
- Quick-create stores: OpenSearch Serverless, Aurora PostgreSQL Serverless, S3 Vectors among them.

> **Trap:** A service that supports vector search is not always a supported store for a Bedrock knowledge base. MemoryDB, ElastiCache, DocumentDB and DynamoDB are not on that list.
