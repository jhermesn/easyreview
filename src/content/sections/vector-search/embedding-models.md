---
title: Choosing an embedding model
level: associate
order: 10
facts:
  - id: same-model
    text: A query vector and the stored vectors must come from the same embedding model and have the same number of dimensions as the index; otherwise the results are meaningless or the request fails validation.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearchWorkingWith.html
  - id: upgrade-reembed
    text: When an organization moves to a newer embedding model, every vector has to be generated and indexed again.
    source: https://aws.amazon.com/blogs/big-data/how-gpu-acceleration-builds-billion-scale-vector-indexes-on-amazon-opensearch-service/
  - id: dimension-tradeoff
    text: Fewer dimensions lower search, write and storage cost, while more dimensions can capture more detail; choose the smallest size that meets your relevance needs.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearchBestPractices.html
  - id: normalized
    text: On vectors normalized to unit length, cosine similarity and inner product return the same ranking; Titan Text Embeddings V2 normalizes its output by default.
    source: https://aws.amazon.com/blogs/database/running-pgvector-in-production-on-amazon-aurora-postgresql/
  - id: binary
    text: Binary vectors use 1 bit per dimension instead of 32, so they cost less to store but represent text less precisely, and both the model and the vector store must support them.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html
  - id: binary-stores
    text: Among the vector stores of a Bedrock knowledge base, only OpenSearch Serverless and OpenSearch Service managed clusters store binary vectors.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
  - id: multimodal
    text: Amazon Nova Multimodal Embeddings maps text, documents, images, video and audio into one semantic space, with vectors of 3072, 1024, 384 or 256 dimensions.
    source: https://docs.aws.amazon.com/nova/latest/userguide/nova-embeddings.html
  - id: truncate
    text: A Cohere Embed v3 text holds up to 512 tokens; its truncate setting either returns an error for longer input (NONE) or drops the start or the end, and dropping the end is the default.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-embed-v3.html
  - id: input-type
    text: With Cohere Embed models for search, embed the corpus with the search_document input type and the queries with search_query.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-embed-v4.html
  - id: jumpstart
    text: The SageMaker JumpStart model list includes text embedding models, such as BGE and GTE models.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-latest.html
  - id: blazingtext
    text: The SageMaker AI BlazingText algorithm trains Word2vec on your own text and maps each word to a vector, so that words with similar meanings are close together.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/blazingtext.html
  - id: ingest-commitment
    text: Choices made at ingestion, such as parsing, chunking and the embedding model, can only be fixed by processing the corpus again, while query settings can be changed without touching storage.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: titan-size
    text: "Amazon Titan Text Embeddings V2 returns 1,024 dimensions by default and can return 512 or 256; it accepts up to 8,192 tokens or 50,000 characters of text."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
  - id: multilingual
    text: "Cohere Embed Multilingual on Amazon Bedrock is a text embedding model for more than 100 languages that supports search across languages."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-cohere-embed-multilingual.html
  - id: kb-models
    text: "The embedding models supported by Bedrock Knowledge Bases include Amazon Titan Text Embeddings V2, Cohere Embed English and Cohere Embed Multilingual."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-supported.html
  - id: embedding-cost
    text: "The on-demand cost of an Amazon Bedrock text embedding model depends on the number of input tokens. For the models that support it, batch inference costs 50% less than on-demand."
    source: https://aws.amazon.com/bedrock/pricing/
cards:
  - id: vector-search-001
    q: "An index on AWS holds 1,024-dimension vectors from one embedding model. A developer embeds queries with another model that also returns 1,024 dimensions. Will search work?"
    a: "No. Queries and stored vectors need the **same model**.\n- Equal size does not make two vector spaces comparable."
    trap: true
    facts: [same-model]
  - id: vector-search-002
    q: "A team uses a vector store on AWS and switches to a newer embedding model. Which work does the switch require?"
    a: "Embed the **whole corpus again** and index the new vectors."
    facts: [upgrade-reembed, same-model]
  - id: vector-search-003
    q: "How should a team choose the vector size of an embedding model when storage cost in an AWS vector store matters?"
    a: "Take the **smallest size that still meets relevance** in tests.\n- More dimensions can hold more detail but cost more to store, write and search."
    facts: [dimension-tradeoff]
  - id: vector-search-004
    q: "Embeddings in pgvector on AWS are normalized to unit length. Does switching from cosine similarity to inner product change the order of results?"
    a: "No. The **ranking is the same**.\n- Titan Text Embeddings V2 normalizes by default."
    facts: [normalized]
  - id: vector-search-005
    q: "An Amazon Bedrock knowledge base must cut vector storage with binary embeddings, and the team accepts some loss of precision. Which vector stores can hold them?"
    a: "**OpenSearch Serverless** or an **OpenSearch Service managed cluster**.\n- The embedding model must support binary output too."
    facts: [binary, binary-stores]
  - id: vector-search-006
    q: "One Amazon Bedrock embedding model must cover text, images, video and audio so that a text query finds any of them. What property makes this work?"
    a: "A **shared semantic space** for all types, as in Nova Multimodal Embeddings."
    facts: [multimodal]
  - id: vector-search-007
    q: "Chunks longer than 512 tokens are sent to Cohere Embed v3 on Amazon Bedrock with default settings. What happens?"
    a: "The **end of each text is dropped** without an error.\n- Set `truncate` to `NONE` to fail instead, or make chunks smaller."
    trap: true
    facts: [truncate]
  - id: vector-search-008
    q: "A search application on Amazon Bedrock embeds documents and queries with Cohere, both as search_document, and relevance is weak. What should change?"
    a: "Embed queries with **`search_query`** and keep `search_document` for the corpus."
    facts: [input-type]
  - id: vector-search-009
    q: "A team needs vectors for individual words, learned from its own specialist vocabulary, on Amazon SageMaker AI. Which built-in algorithm fits?"
    a: "**BlazingText** in Word2vec mode.\n- It trains word vectors on your text. It is not a passage embedding model."
    facts: [blazingtext]
  - id: vector-search-010
    q: "Retrieval in a RAG application on AWS is weak. A team wants to fine-tune or swap the embedding model first. What should it try before that?"
    a: "**Query-time changes** and retrieval tests, such as filters, hybrid search and reranking.\n- A new model means processing the whole corpus again."
    trap: true
    facts: [ingest-commitment, upgrade-reembed]
  - id: vector-search-044
    q: "Vectors from Amazon Titan Text Embeddings V2 take too much space in the vector store. Can the same model return smaller vectors?"
    a: "Yes. It returns 1,024 dimensions by default and can return **512 or 256**.\nThe index must use the same size, and the stored text must be embedded again."
    facts: [titan-size, same-model]
  - id: vector-search-045
    q: "An Amazon Bedrock knowledge base holds documents in several languages, and a question in one language must find passages in another. What should you choose?"
    a: "A **multilingual embedding model**, such as Cohere Embed Multilingual.\n- It covers more than 100 languages."
    facts: [multilingual, kb-models]
  - id: vector-search-046
    q: "The first embedding of a very large corpus with an Amazon Bedrock model is not urgent and must be cheap. What lowers its price?"
    a: "**Batch inference**, at 50% less than on-demand for supported models.\n- You pay by input token, so later embed only what changed."
    facts: [embedding-cost]
---
An embedding model decides what "similar" means in your search. Picking it is a choice about language, content type, input size and cost, and it is expensive to undo.

### How it works

1. The model turns each chunk into a vector of a fixed size.
2. The vectors are indexed with that size and a distance metric.
3. A query is embedded by the same model and compared with the stored vectors.

| Need | Look for |
|---|---|
| Text passages for RAG | A text embedding model, such as Titan Text Embeddings or Cohere Embed |
| Text in many languages | A multilingual text model, such as Cohere Embed Multilingual |
| Text, images, video, audio together | A multimodal embedding model |
| A model you host yourself | An embedding model from SageMaker JumpStart |
| Word vectors from your own vocabulary | BlazingText Word2vec |
| Less storage | Fewer dimensions or binary vectors |

Also compare language coverage, performance on your domain words, maximum input length and price per token. The chunk size must fit inside the input limit.

### Exam cues

- If the question says queries and documents, think one model and one dimension, because vector spaces differ between models.
- If the question says smaller or cheaper index, think fewer dimensions or binary vectors, because both cut storage.
- If the question says documents or users in several languages, think a multilingual embedding model, because one vector space then covers them all.
- If the question says embedding cost, think fewer tokens: embed only changed text, and use batch inference for a large corpus.
- If the question says Cohere and poor relevance, think input type, because documents and queries are marked differently.
- If the question says train vectors on our own words, think BlazingText, because it learns Word2vec from your text.

### Remember

- A new model means embedding everything again.
- Binary: 1 bit per dimension, against 32 for float32.
- Cohere Embed v3: 512 tokens per text, end truncated by default.
- Normalized vectors: cosine and inner product rank alike.
- Embeddings are priced by input token; batch is 50% cheaper where supported.
- Titan Text Embeddings V2: 1,024 dimensions by default, or 512 or 256.

> **Trap:** Two models with the same dimension are still not compatible. Nothing fails, and the results are simply wrong.
