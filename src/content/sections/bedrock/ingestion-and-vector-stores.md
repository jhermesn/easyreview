---
title: Ingestion and vector stores for knowledge bases
level: foundational
order: 35
facts:
  - id: ingestion
    text: To prepare unstructured data for RAG, documents are converted to text, split into chunks, turned into embeddings by an embedding model and written to a vector index that keeps a link to the original document.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html#kb-how-it-works
  - id: runtime
    text: At query time an embedding model turns the user's question into a vector, the vector index returns semantically similar chunks, and those chunks are added to the prompt.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html#kb-how-it-works
  - id: apis
    text: The Retrieve API returns the most relevant source chunks, and RetrieveAndGenerate retrieves chunks and calls the model to generate an answer in one step.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html#kb-how-retrieval
  - id: kb-types
    text: Amazon Bedrock offers a Managed Knowledge Base, where Bedrock runs ingestion, indexing, storage and retrieval, and a customer-managed knowledge base, where you manage your own vector store such as OpenSearch Serverless, Aurora or Neptune.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html#knowledge-base
  - id: vector-stores
    text: Amazon OpenSearch Service is the recommended vector database for Amazon Bedrock; Amazon Aurora PostgreSQL and Amazon RDS for PostgreSQL store embeddings with the pgvector extension, and Amazon DocumentDB and Amazon MemoryDB also support vector search.
    source: https://aws.amazon.com/what-is/vector-databases/
  - id: kb-vector-stores
    text: "A customer-managed Bedrock knowledge base can store its vectors in Amazon OpenSearch Serverless, OpenSearch Service managed clusters, Amazon S3 Vectors, Amazon Aurora, Amazon Neptune Analytics (for GraphRAG), Pinecone, Redis Enterprise Cloud or MongoDB Atlas."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html#knowledge-base-setup
  - id: kb-data-sources
    text: "Knowledge base data sources include Amazon S3, Confluence, Microsoft SharePoint, Salesforce, a web crawler and custom sources; images, audio and video are ingested only from Amazon S3 and custom sources."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-source-connectors.html#data-source-connectors
  - id: kb-connector-change
    text: "Starting September 30, 2026, new Confluence, SharePoint, Salesforce and web crawler connectors can no longer be created on customer-managed knowledge bases; existing ones keep working, and AWS recommends Bedrock Managed Knowledge Base for these sources."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-source-connectors.html#data-source-connectors
  - id: s3-vectors
    text: "Amazon S3 Vectors is cost-optimized vector storage in vector buckets, with S3 durability and availability, no infrastructure to provision, and subsecond query latency (as low as 100 ms for frequent queries)."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html#s3-vectors-what-is
  - id: kb-quick-create
    text: "When you create a knowledge base, Bedrock can quick-create the vector store for you in Amazon OpenSearch Serverless, Amazon Aurora PostgreSQL Serverless or Amazon S3 Vectors, or you can connect a vector store you set up."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-create.html#knowledge-base-create-console
  - id: dynamodb-vectors
    text: "In August 2026 Amazon DynamoDB gained vector search: vector indexes on table items for similarity searches, including for retrieval augmented generation."
    source: https://aws.amazon.com/about-aws/whats-new/2026/08/amazon-dynamodb-vector-search/
cards:
  - id: bedrock-021
    q: What is the order of the document ingestion steps for an Amazon Bedrock Knowledge Base?
    a: Parse documents to text, split into chunks, create embeddings, store them in a vector index.
    facts: [ingestion]
  - id: bedrock-023
    q: Which AWS services can store vector embeddings for a RAG application?
    a: "Amazon OpenSearch Service (recommended for Bedrock), Aurora PostgreSQL and RDS for PostgreSQL (pgvector), Amazon Neptune, Amazon DocumentDB, Amazon MemoryDB and Amazon DynamoDB (vector indexes, August 2026)."
    facts: [vector-stores, kb-types, dynamodb-vectors]
  - id: bedrock-024
    q: Which Amazon Bedrock Knowledge Bases API retrieves relevant chunks and generates the answer in a single call?
    a: RetrieveAndGenerate. Retrieve alone returns only the chunks.
    facts: [apis]
  - id: bedrock-056
    q: "A RAG application on Amazon Bedrock Knowledge Bases needs cost-optimized, durable vector storage with subsecond queries and no infrastructure to provision. Which vector store fits?"
    a: "Amazon S3 Vectors, one of the supported knowledge base vector stores. OpenSearch suits high-performance search, Aurora suits relational data, and Neptune Analytics suits GraphRAG."
    facts: [kb-vector-stores, s3-vectors]
  - id: bedrock-057
    q: "Which vector store do you pick for a Bedrock knowledge base that should use GraphRAG over connected entities?"
    a: "Amazon Neptune Analytics, the graph option among the supported knowledge base vector stores."
    facts: [kb-vector-stores]
  - id: bedrock-066
    q: "Which AWS databases can store embeddings for an Amazon Bedrock knowledge base?"
    a: "Amazon Aurora and Amazon OpenSearch Service are among the supported options."
    facts: [vector-stores, kb-vector-stores]
revised:
  - date: 2026-12-22
    note: "Amazon DynamoDB supports vector search since August 2026."
    cards: [bedrock-023]
---
A knowledge base prepares documents once and searches them on every question. The vector store holds the prepared pieces as embeddings, which are lists of numbers that place similar meanings close together.

### How it works

1. **Parse:** each document is converted to text.
2. **Chunk:** the text is split into small pieces.
3. **Embed:** an embedding model turns each piece into a vector.
4. **Index:** the vectors go into a vector store, with a link to the original document.
5. **Query:** the question is embedded with an embedding model, and the store returns the pieces with the closest meaning.

| Vector store | When it fits |
|---|---|
| Amazon OpenSearch Service or OpenSearch Serverless | Recommended vector database for Bedrock |
| Amazon Aurora PostgreSQL, Amazon RDS for PostgreSQL | Embeddings next to relational data, with pgvector |
| Amazon Neptune Analytics | GraphRAG over connected entities |
| Amazon S3 Vectors | Low-cost, durable storage with subsecond queries |
| Amazon DocumentDB, Amazon MemoryDB | Vector search on data already stored there |

### Exam cues

- If the question says store embeddings or vector search, think OpenSearch Service, Aurora or RDS for PostgreSQL with pgvector, or Neptune, because each supports vectors.
- If the question says cost-optimized durable vector storage for a knowledge base, think Amazon S3 Vectors, because it needs no infrastructure.
- If the question says GraphRAG, think Neptune Analytics, because it is the graph option.
- If the question says retrieve and answer in one call, think RetrieveAndGenerate, because Retrieve returns only the chunks.

### Remember

- Parse, chunk, embed, index at ingestion; embed the question and search at query time.
- A Managed Knowledge Base runs storage and retrieval for you; a customer-managed one uses your own vector store.
- Bedrock can create the vector store for you in OpenSearch Serverless, Aurora PostgreSQL Serverless or S3 Vectors.

> **Trap:** Amazon DocumentDB, Amazon MemoryDB and Amazon DynamoDB support vector search, but they are not in the list of vector stores for a customer-managed Bedrock knowledge base.
