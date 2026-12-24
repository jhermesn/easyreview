---
title: DynamoDB vector indexes
level: professional
order: 45
facts:
  - id: read-api
    text: Vector indexes in DynamoDB are read with the SearchVectors API, not with Query, Scan or PartiQL, and results come from an approximate nearest neighbor search.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.Requirements.html
  - id: dax
    text: DynamoDB Accelerator (DAX) does not support SearchVectors, so an application that wants cached search results must manage its own external cache, such as ElastiCache for Valkey.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.html
  - id: fixed
    text: The dimensions and distance function of a DynamoDB vector index cannot change after creation, and a different set of included attributes needs the index to be deleted and created again.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.html
  - id: partition-key
    text: An optional partition key of a DynamoDB vector index limits each search to one key value, which lowers cost and scales throughput across key values; once defined, every search must supply it.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearchBestPractices.html
  - id: cardinality
    text: "A vector index partition key should have low to medium cardinality: a unique ID leaves no neighbors to compare and hurts recall, and a boolean puts most items in one partition."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearchBestPractices.html
  - id: inline-filter
    text: Inline filter attributes are stored next to each vector, so DynamoDB skips the vectors that do not match while it searches, and each search may use or omit them.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.html
  - id: projection
    text: SearchVectors can return only attributes projected into the vector index; AWS advises projecting what the application reads from results and fetching the rest with GetItem or BatchGetItem.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearchBestPractices.html
  - id: response
    text: A SearchVectors response is limited to 16 MB with no pagination, so large items call for a narrower projection or a lower TopK.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.Requirements.html
  - id: precision
    text: A DynamoDB vector index stores embeddings as 32-bit floats, and higher-precision values lose precision there.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.Requirements.html
  - id: fgac
    text: Fine-grained access control is not supported for the SearchVectors API.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.Requirements.html
  - id: topk
    text: TopK in a SearchVectors request can be at most 100.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ServiceQuotas.html
  - id: async
    text: DynamoDB indexes a vector asynchronously after the table write, in every Region of a global table, even when the table itself uses multi-Region strong consistency.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.html
  - id: features
    text: Streams, TTL and global tables work on a table with a vector index; a table restored from a backup or point-in-time recovery must rebuild the index before it can be searched.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.html
  - id: billing
    text: DynamoDB bills vector writes and searches by the data they process, plus index storage, on top of the charges for the table.
    source: https://aws.amazon.com/dynamodb/pricing/on-demand/
  - id: zero-etl
    text: For vector search on DynamoDB data AWS points to native vector indexes, and to the zero-ETL integration with OpenSearch Service when full-text search, hybrid search or analytics are needed too.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ddb-and-amazon-bedrock.html
  - id: zero-etl-needs
    text: The DynamoDB zero-ETL pipeline to OpenSearch loads a first snapshot that needs point-in-time recovery, then follows changes through DynamoDB Streams.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/OpenSearchIngestionForDynamoDB.html
cards:
  - id: vector-search-067
    q: "An application calls Query on an Amazon DynamoDB vector index and gets an error. Which operation should it use?"
    a: "**`SearchVectors`**.\n- Query, Scan and PartiQL do not read vector indexes."
    facts: [read-api]
  - id: vector-search-068
    q: "Every similarity search on a large Amazon DynamoDB vector index is limited to one country. How do you lower the cost and raise the throughput?"
    a: "Define country as the **partition key of the vector index**.\n- Each search then examines one part of the index, and it must always supply the value."
    facts: [partition-key]
  - id: vector-search-069
    q: "Only some searches on an Amazon DynamoDB vector index restrict the language. Should language be the index partition key or an inline filter?"
    a: "An **inline filter**.\n- It is optional in each search; a partition key value is mandatory."
    facts: [inline-filter, partition-key]
  - id: vector-search-070
    q: "A team picks the unique item ID as the partition key of an Amazon DynamoDB vector index to spread the load. What goes wrong?"
    a: "**Recall is poor**, because each partition holds one vector and there are no neighbors to compare.\n- Choose a key with low to medium cardinality."
    trap: true
    facts: [cardinality]
  - id: vector-search-071
    q: "SearchVectors on an Amazon DynamoDB vector index does not return the price attribute, which exists in the table. Why, and what are the options?"
    a: "The attribute is **not projected** into the index.\n- Read it with `GetItem` or `BatchGetItem`, or re-create the index with a wider projection."
    facts: [projection, fixed]
  - id: vector-search-072
    q: "SearchVectors responses in Amazon DynamoDB approach the 16 MB limit. Can the application ask for the next page?"
    a: "No, there is **no pagination**.\n- Project fewer attributes or lower TopK."
    trap: true
    facts: [response]
  - id: vector-search-073
    q: "Data in Amazon DynamoDB now needs keyword search combined with vector search. Is a DynamoDB vector index enough?"
    a: "No. Use the **zero-ETL integration with OpenSearch Service**.\n- Native vector indexes cover similarity search alone."
    trap: true
    facts: [zero-etl]
  - id: vector-search-074
    q: "What must be enabled on an Amazon DynamoDB table so that a zero-ETL pipeline loads existing items into OpenSearch and then follows changes?"
    a: "**Point-in-time recovery** for the first snapshot and **DynamoDB Streams** for the changes."
    facts: [zero-etl-needs]
  - id: vector-search-075
    q: "An Amazon DynamoDB table with a vector index is restored from point-in-time recovery. Can the application search vectors at once?"
    a: "No. DynamoDB **rebuilds the index** from the restored items first.\n- Wait until the index is active and no longer backfilling."
    facts: [features]
  - id: vector-search-076
    q: "Several tenants share an Amazon DynamoDB table, and IAM fine-grained access control limits each role to its own items. Does it also protect similarity searches?"
    a: "No. **`SearchVectors` does not support fine-grained access control**.\n- Enforce the tenant in the application, or separate the tables."
    trap: true
    facts: [fgac]
---
A DynamoDB vector index searches embeddings that sit in the items of a table. Think of it as a secondary index that answers "most similar" instead of "equal to", with its own read API and its own bill.

### How it works

1. The application writes the item and its embedding to the table.
2. DynamoDB copies the vector, the filter attributes and the projected attributes to the index, asynchronously.
3. `SearchVectors` compares the query vector with the index and returns the nearest items.
4. `GetItem` or `BatchGetItem` reads whatever was not projected.

| Setting | What it decides | When it is used |
|---|---|---|
| Partition key | Which part of the index a search examines | Mandatory in every search once defined |
| Inline filter | Which vectors are skipped during the search | Optional per search |
| Projection | Which attributes a search can return | Fixed for included attributes |
| Distance function | How similarity is scored | Fixed at creation |

| Need | Store |
|---|---|
| Similar items, data already in DynamoDB, low latency | DynamoDB vector index |
| Keyword, hybrid search or analytics on the same data | Zero-ETL to OpenSearch Service |
| A large set searched now and then at the lowest cost | S3 Vectors |

### Exam cues

- If the question says every search targets one category or tenant, think index partition key, because each search then examines less data.
- If the question says some searches filter and others do not, think inline filter, because a partition key would be mandatory.
- If the question says a full-text or hybrid query on DynamoDB data, think zero-ETL to OpenSearch Service, because `SearchVectors` only ranks by similarity.
- If the question says the search result misses an attribute, think projection, then a read of the base table.
- If the question says per-item IAM conditions on a search, think again, because fine-grained access control does not cover `SearchVectors`.

### Remember

- Reads: `SearchVectors` only, approximate results, no pagination, 16 MB per response, TopK up to 100.
- Not available: `Query`, `Scan`, PartiQL, DAX.
- One partition key per index, with low to medium cardinality.
- Indexing is asynchronous, and a restored table rebuilds its index first.

> **Trap:** A partition key on a unique ID leaves one vector per partition. Each search then has no neighbors to compare, and recall is poor.
