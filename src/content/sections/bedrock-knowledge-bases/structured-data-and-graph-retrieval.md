---
title: Structured data, GraphRAG and managed options
level: associate
order: 70
facts:
  - id: structured
    text: "A knowledge base can connect to a structured data store and turn questions into queries for it, without converting the data to another format."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html
  - id: engine
    text: "Amazon Redshift is the query engine for structured knowledge bases; the data can be in Redshift or in the AWS Glue Data Catalog."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-prereq-structured.html
  - id: generate
    text: "GenerateQuery only converts a question into SQL, while Retrieve returns the result of running it and RetrieveAndGenerate writes an answer from that result."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-generate-query.html
  - id: graph
    text: "GraphRAG with Neptune Analytics identifies entities and relationships in ingested documents and traverses them, for answers that need several connected steps across documents."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-graphs.html
  - id: graph-limits
    text: "GraphRAG supports only S3 data sources and uses a foundation model that you choose to build the graph."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-graphs.html
  - id: graph-child
    text: "GraphRAG with hierarchical chunking returns child chunks and doesn't replace them with parent chunks."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-graphs.html
  - id: managed
    text: "In a managed knowledge base Bedrock runs ingestion, storage and retrieval, with service-managed embedding and reranking by default; in a customer-managed one you choose and operate the vector store."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html
  - id: kendra
    text: "A knowledge base can be built on an Amazon Kendra GenAI index, reusing content already indexed there."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-kendra-genai-index.html
  - id: kendra-closed
    text: "Amazon Kendra is closed to new customers since July 30, 2026, and AWS recommends an Amazon Bedrock managed knowledge base for new search applications."
    source: https://docs.aws.amazon.com/kendra/latest/dg/kendra-availability-change.html
  - id: apis
    text: "The Retrieve API returns source chunks that you can place in your own prompt, and RetrieveAndGenerate returns a generated answer with citations."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html
  - id: multi
    text: "One agentic retrieval request can use up to 5 managed knowledge bases, each with its own metadata filters."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-agentic-retrieve.html
cards:
  - id: bedrock-knowledge-bases-049
    q: "Users ask for exact totals from sales tables in Amazon Redshift. Should an Amazon Bedrock knowledge base embed the rows as text?"
    a: "No, connect it as a structured data store.\nThe question becomes SQL, so the database computes the total."
    trap: true
    facts: [structured, engine]
  - id: bedrock-knowledge-bases-050
    q: "Your application must inspect the SQL from an Amazon Bedrock structured knowledge base before anything runs. Which API?"
    a: "GenerateQuery.\nRetrieve and RetrieveAndGenerate already execute the query."
    facts: [generate]
  - id: bedrock-knowledge-bases-051
    q: "Answers need facts chained across several documents, such as supplier to part to product. Which Amazon Bedrock Knowledge Bases option fits?"
    a: "GraphRAG with Neptune Analytics.\nIt follows relationships between entities."
    facts: [graph]
  - id: bedrock-knowledge-bases-052
    q: "Can an Amazon Bedrock GraphRAG knowledge base ingest directly from a Confluence data source?"
    a: "No.\nGraphRAG supports S3 as its data source."
    trap: true
    facts: [graph-limits]
  - id: bedrock-knowledge-bases-053
    q: "A team wants RAG on Amazon Bedrock with no vector database to provision or scale. Which knowledge base type?"
    a: "A managed knowledge base.\nBedrock runs storage, embedding and reranking."
    facts: [managed]
  - id: bedrock-knowledge-bases-054
    q: "A company already has content in an Amazon Kendra GenAI index and wants it behind an Amazon Bedrock knowledge base. Must it ingest the documents again?"
    a: "No.\nThe knowledge base can be built on that index.\nThis helps existing Kendra customers only: Kendra closed to new customers on July 30, 2026."
    facts: [kendra, kendra-closed]
  - id: bedrock-knowledge-bases-055
    q: "Your application builds its own prompt from Amazon Bedrock knowledge base passages. Which API do you call?"
    a: "Retrieve.\nRetrieveAndGenerate writes the answer for you."
    facts: [apis]
---
Not every question is answered by similar text. Pick the retrieval pattern from the shape of the question.

| Question | Pattern |
|---|---|
| A fact written in a document | Vector retrieval |
| A total, count or filter over tables | Structured data store (text to SQL) |
| A chain of links across documents | GraphRAG |
| Several domains with their own rules | Several knowledge bases |

### How it works

1. **Vector:** documents are chunked and embedded, and similar chunks come back.
2. **Structured:** the question becomes SQL that Redshift runs.
3. **GraphRAG:** a vector search finds starting points, then the graph is followed.

### Exam cues

- If the question says aggregate over a warehouse, think structured knowledge base, because the question becomes SQL that runs over the tables.
- If the question says relationships between entities across documents, think GraphRAG, because it identifies entities and follows the links between them.
- If the question says least infrastructure, think managed knowledge base, because Bedrock runs ingestion, storage and retrieval.
- If the question says existing Kendra index, think Kendra GenAI index knowledge base, because it reuses content already indexed there.

### Remember

- GraphRAG: S3 only, a model builds the graph, no parent replacement with hierarchical chunking.
- Retrieve gives chunks; RetrieveAndGenerate gives an answer; GenerateQuery gives SQL.

> **Trap:** GraphRAG is not a general upgrade. Use it when answers must connect facts; it adds a graph and a model step at ingestion.
