---
title: "Neural, sparse and hybrid search"
level: associate
order: 55
facts:
  - id: neural-ingest
    text: "With a text embedding processor in an ingest pipeline, OpenSearch calls a model while it indexes a document and stores the vector, so the application sends plain text."
    source: https://aws.amazon.com/blogs/big-data/hybrid-search-with-amazon-opensearch-service/
  - id: neural-query
    text: "A neural query takes the query text and a model ID, so OpenSearch creates the query vector itself."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-configure-neural-search.html
  - id: connectors
    text: "OpenSearch Service machine learning connectors reach models hosted in Amazon Bedrock or SageMaker AI and use an IAM role for the access."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ml-amazon-connector.html
  - id: auto-enrich
    text: "From version 2.19, a domain can use automatic semantic enrichment, which creates sparse encodings for text fields with no ingest pipeline to set up."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/semantic-search.html
  - id: auto-serverless
    text: "OpenSearch Serverless also has automatic semantic enrichment; it uses a sparse model that the service manages."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-semantic-enrichment.html
  - id: hybrid
    text: "A hybrid query runs keyword and semantic queries together, and a normalization processor in a search pipeline puts their scores on one scale and combines them."
    source: https://aws.amazon.com/blogs/big-data/hybrid-search-with-amazon-opensearch-service/
  - id: keyword-default
    text: "By default OpenSearch scores documents with BM25, a keyword algorithm that matches the exact words of the query."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-configure-neural-search.html
  - id: semantic-tradeoff
    text: "Keyword search suits exact matches but ignores meaning; semantic search understands meaning but needs more memory and a model that fits the domain."
    source: https://aws.amazon.com/blogs/big-data/hybrid-search-with-amazon-opensearch-service/
  - id: sparse-dense
    text: "A dense model stores its embedding in a knn_vector field, while a sparse model stores terms with weights in a rank_features field."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-configure-neural-search.html
  - id: sparse-inverted
    text: "Sparse vector retrieval works on an inverted index and adds related terms to the text, whereas dense vectors can miss specialized terms."
    source: https://aws.amazon.com/blogs/big-data/integrate-sparse-and-dense-vectors-to-enhance-knowledge-retrieval-in-rag-using-amazon-opensearch-service/
  - id: field-dimension
    text: "Each knn_vector field has one fixed dimension, and one index can hold several knn_vector fields with different dimensions."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html
  - id: weights
    text: The normalization processor of an OpenSearch search pipeline accepts a weight for each part of a hybrid query, and the weights add up to 1.0.
    source: https://aws.amazon.com/blogs/big-data/hybrid-search-with-amazon-opensearch-service/
cards:
  - id: opensearch-072
    q: "An application sends plain text to Amazon OpenSearch Service and must not call an embedding model itself. What creates the vectors at indexing time?"
    a: "A **text embedding processor** in an ingest pipeline.\nIt calls the model for each document and stores the vector. A neural query does the same for the search text."
    facts: [neural-ingest, neural-query]
  - id: opensearch-073
    q: "The embedding model for a search index in Amazon OpenSearch Service runs in Amazon Bedrock. How does OpenSearch call it?"
    a: "Through a **machine learning connector** that uses an IAM role.\nA connector can also reach a model endpoint in Amazon SageMaker AI."
    facts: [connectors]
  - id: opensearch-074
    q: "Vector search in Amazon OpenSearch Service understands questions but misses exact part numbers. Which query type keeps both strengths?"
    a: "A **hybrid query**.\nThe keyword part finds the exact number, the semantic part finds related text, and a search pipeline combines the scores."
    facts: [hybrid, semantic-tradeoff]
  - id: opensearch-075
    q: "In an Amazon OpenSearch Service hybrid search, why can the keyword score and the vector score not simply be added?"
    a: "They are on **different scales**.\nA normalization processor in the search pipeline first puts them on one scale and then combines them."
    trap: true
    facts: [hybrid]
  - id: opensearch-076
    q: "A team wants semantic search on a text field in Amazon OpenSearch Serverless but has no model and does not want to host one. Which feature fits?"
    a: "**Automatic semantic enrichment**.\nThe service runs a managed sparse model for the fields you name."
    facts: [auto-serverless]
  - id: opensearch-077
    q: "What is the difference between a dense and a sparse vector in Amazon OpenSearch Service?"
    a: "A **dense** vector is a list of numbers of fixed length that serves semantic search. It uses `knn_vector`.\nA **sparse** vector keeps only terms with weights. It uses `rank_features` and an inverted index."
    facts: [sparse-dense, sparse-inverted, field-dimension, semantic-tradeoff]
  - id: opensearch-078
    q: "Two data sets for Amazon OpenSearch Service use embedding models with 1,024 and 384 dimensions. Can one `knn_vector` field hold both?"
    a: "No. A field has **one dimension**.\nGive each model its own vector field or its own index, and send each query to the matching one."
    trap: true
    facts: [field-dimension]
  - id: opensearch-104
    q: "A hybrid search in Amazon OpenSearch Service ranks exact product codes too low. How can the keyword part count more?"
    a: "Raise the **keyword weight** in the normalization processor of the search pipeline.\n- The weights of the parts add up to 1.0."
    facts: [weights]
---
OpenSearch can search by exact words, by meaning, or by both at once. It can also call the embedding model for you, so that the application works only with text.

### How it works

1. A connector gives OpenSearch access to a model in Amazon Bedrock or SageMaker AI.
2. An ingest pipeline sends each text field to that model and stores the vector next to the text.
3. A neural query sends the search text to the same model and compares the vectors.
4. A hybrid query also runs a keyword query, and a search pipeline normalizes and combines the two scores.

| Search type | How it matches | When it fits |
|---|---|---|
| Keyword (BM25) | The same words | Codes, names, exact phrases |
| Dense vector (k-NN) | Close meaning in a vector space | Questions in natural language, images |
| Neural sparse | Weighted terms, with related terms added | Meaning with an inverted index |
| Hybrid | Keyword and semantic together | Mixed queries that need both |

### Exam cues

- If the question says product codes and natural language in one search, think hybrid search, because vectors alone can miss exact terms.
- If the question says generate embeddings inside OpenSearch, think an ingest pipeline with a text embedding processor, because it calls the model at indexing time.
- If the question says use a Bedrock model from OpenSearch, think a machine learning connector, because it links the domain to the model through an IAM role.
- If the question says semantic search with no model to manage, think automatic semantic enrichment, because the service runs the sparse model.
- If the question says data sets with different embedding sizes, think separate vector fields or indexes, because each field has one dimension.

### Remember

- Keyword search uses BM25 by default.
- Dense: `knn_vector`. Sparse: `rank_features`.
- Hybrid weights are set in the search pipeline and add up to 1.0.
- Automatic semantic enrichment on a domain needs version 2.19 or later.

> **Trap:** Do not add raw keyword and vector scores. They are on different scales, so the search pipeline must normalize them before it combines them.
