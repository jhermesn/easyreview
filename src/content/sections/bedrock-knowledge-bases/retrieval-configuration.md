---
title: Hybrid search, reranking and query decomposition
level: associate
order: 40
facts:
  - id: default-n
    text: "A knowledge base query returns up to 5 results by default, and numberOfResults sets the maximum."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: search-type
    text: "Semantic search uses only the vector embeddings, hybrid search also searches the raw text, and overrideSearchType selects HYBRID or SEMANTIC."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: hybrid-stores
    text: "Hybrid search works with Amazon RDS, OpenSearch Serverless and MongoDB vector stores that have a filterable text field; otherwise the query uses semantic search."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: managed
    text: "A managed knowledge base always uses hybrid search and applies a service-managed reranking model by default."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html
  - id: exact
    text: "Hybrid retrieval recovers exact matches, such as identifiers and numeric values, that vector similarity alone can miss."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: rerank
    text: "A reranker model scores retrieved chunks against the query and reorders them, so you can keep fewer and more relevant results."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html
  - id: rerank-api
    text: "You can rerank inside Retrieve or RetrieveAndGenerate, or call the Rerank operation on your own list of documents."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html
  - id: rerank-cost
    text: "Reranking runs a second model over a wide first result set, which adds latency."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: decompose
    text: "Query decomposition, set in the orchestration configuration of RetrieveAndGenerate, breaks a complex question into sub-queries and can run several searches."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: agentic
    text: "Agentic retrieval, for managed knowledge bases only, uses a model to plan sub-queries, retrieve in several rounds and check whether the results are enough."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-agentic-retrieve.html
  - id: generation
    text: "RetrieveAndGenerate accepts custom prompt templates, inference parameters and a guardrail; the guardrail checks the input and the answer, not the retrieved references."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html
  - id: order
    text: "Query settings can be changed without touching storage, while choices made at ingestion can only be changed by ingesting the corpus again."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: single-kb
    text: "The knowledge base configuration of a RetrieveAndGenerate request takes one knowledge base ID."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_KnowledgeBaseRetrieveAndGenerateConfiguration.html
  - id: rewrite
    text: "Rewriting the user's question with a model before the search can drop words that distract the retriever and extract keywords for hybrid search or values for filters; AWS authors suggest a small model to limit latency."
    source: https://aws.amazon.com/blogs/machine-learning/from-rag-to-fabric-lessons-learned-from-building-real-world-rags-at-genaiic-part-1/
  - id: agent-driven
    text: "When retrieval is a tool of an agent, the agent decides when and what to retrieve and whether the result is enough; each round adds overhead, so the loop needs a limit."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp05.html
  - id: managed-api
    text: "RetrieveAndGenerate does not work with a managed knowledge base; use Retrieve or AgenticRetrieveStream with it."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_RetrieveAndGenerate.html
  - id: agentic-answer
    text: "AgenticRetrieveStream also writes an answer unless you set generateResponse to false, because the default is true."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-agentic-retrieve.html
cards:
  - id: bedrock-knowledge-bases-025
    q: "Searches for exact part numbers fail in an Amazon Bedrock knowledge base on OpenSearch Serverless, although descriptive questions work. What do you change?"
    a: "Set the search type to HYBRID.\nIt adds raw text search to vector search."
    facts: [search-type, hybrid-stores, exact]
  - id: bedrock-knowledge-bases-026
    q: "You request HYBRID search on an Amazon Bedrock knowledge base whose vector store does not support it. What happens?"
    a: "The query uses semantic search.\nHybrid needs a supported store with a filterable text field."
    trap: true
    facts: [hybrid-stores]
  - id: bedrock-knowledge-bases-027
    q: "The right passage is among an Amazon Bedrock knowledge base's results but ranks low and gets cut. What helps most directly?"
    a: "Add a reranker model: retrieve more, then keep the best.\nRe-chunking would mean ingesting again."
    facts: [rerank, rerank-cost, order]
  - id: bedrock-knowledge-bases-028
    q: "You search your own index, not an Amazon Bedrock knowledge base, and want the results reordered by relevance. What can you call?"
    a: "The Amazon Bedrock Rerank operation.\nYou send the query and your documents."
    facts: [rerank-api]
  - id: bedrock-knowledge-bases-029
    q: "One question to an Amazon Bedrock knowledge base compares two products, and a single search retrieves facts about only one. Which RetrieveAndGenerate option helps?"
    a: "Query decomposition.\nIt searches with smaller sub-queries."
    facts: [decompose]
  - id: bedrock-knowledge-bases-030
    q: "Can you use agentic retrieval with a customer-managed Amazon Bedrock knowledge base?"
    a: "No.\nIt supports managed knowledge bases only."
    trap: true
    facts: [agentic]
  - id: bedrock-knowledge-bases-031
    q: "Does a guardrail on an Amazon Bedrock RetrieveAndGenerate request filter the passages that were retrieved?"
    a: "No.\nIt checks the input and the model's answer, not the retrieved references."
    trap: true
    facts: [generation]
  - id: bedrock-knowledge-bases-032
    q: "Can you choose semantic-only search on a managed Amazon Bedrock knowledge base?"
    a: "No.\nIt always uses hybrid search."
    facts: [managed]
  - id: bedrock-knowledge-bases-081
    q: "One answer must draw on two customer-managed Amazon Bedrock knowledge bases. Can a single RetrieveAndGenerate request cover both?"
    a: "No. It takes **one** knowledge base ID.\nCall Retrieve on each, merge and **rerank** the passages, then generate one answer."
    trap: true
    facts: [single-kb, rerank-api]
  - id: bedrock-knowledge-bases-082
    q: "Users ask an Amazon Bedrock knowledge base long questions that also describe the format they want, and results are off topic. What helps before the search?"
    a: "**Query rewriting**: a small model keeps only what to search for.\nReranking comes later and can only order what was found."
    facts: [rewrite, rerank]
  - id: bedrock-knowledge-bases-083
    q: "What is the risk of giving an agent an Amazon Bedrock knowledge base as a tool, compared with one search for each question?"
    a: "**Unbounded retrieval loops** that add tokens and latency. Set a limit on rounds.\nThe gain is that the agent can skip the search or repeat it."
    facts: [agent-driven]
  - id: bedrock-knowledge-bases-086
    q: "An application calls RetrieveAndGenerate and is moved to an Amazon Bedrock managed knowledge base. Can it keep the call?"
    a: "No. Managed knowledge bases use **Retrieve** or **AgenticRetrieveStream**.\nAgenticRetrieveStream also generates an answer by default."
    trap: true
    facts: [managed-api, agentic-answer]
---
These settings change what a query brings back without touching the stored data. Try them before rebuilding an index.

| Symptom | Setting |
|---|---|
| Wrong scope or old documents | Metadata filter |
| Exact codes or names missed | Hybrid search |
| Right passage cut off | More results, or reranking |
| Right passage ranked low | Reranking |
| Question has several parts | Query decomposition |
| Needs several lookups in turn | Agentic retrieval |
| Extra words in the question distract the search | Query rewriting |
| Some questions need no search, others several | Retrieval as an agent's tool, with a limit |
| Answer spans several knowledge bases | Retrieve on each, merge, rerank, generate |

### How it works

1. The query is optionally rewritten or split into sub-queries.
2. The store is searched, by vectors alone or also by text.
3. A reranker may reorder the results.
4. Retrieve returns the chunks; RetrieveAndGenerate also writes the answer.

### Exam cues

- If the question says product codes or exact terms, think hybrid search, because it also searches the raw text and finds matches that vectors can miss.
- If the question says improve relevance without ingesting again, think reranking or filters, because query settings change without touching storage.
- If the question says multi-part question, think query decomposition, because each sub-query can run its own search.
- If the question says noisy or wordy questions, think query rewriting, because the search uses the words it receives.
- If the question says multi-step reasoning over a managed knowledge base, think agentic retrieval, because a model plans sub-queries and retrieves in several rounds.

### Remember

- Default: up to 5 results.
- RetrieveAndGenerate takes one knowledge base.
- Managed knowledge base: Retrieve or AgenticRetrieveStream, not RetrieveAndGenerate.
- Hybrid on customer-managed: RDS, OpenSearch Serverless or MongoDB with a filterable text field.
- Change query settings first: filters, search type, result count, reranking. Change chunking or embeddings last, since that means ingesting again.

> **Trap:** More results is not always better. Extra chunks use tokens and can add noise; reranking lets you keep fewer and better ones.
