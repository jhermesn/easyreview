---
title: Query rewriting and retrieval as a shared service
level: professional
order: 90
facts:
  - id: orchestration
    text: "Knowledge Bases has an orchestration prompt, which you can customize, that turns the user's prompt into a search query."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: rewrite
    text: "Rewriting a query with a model can remove words that don't help the search and extract values for metadata filters; AWS authors suggest a small model to limit latency."
    source: https://aws.amazon.com/blogs/machine-learning/from-rag-to-fabric-lessons-learned-from-building-real-world-rags-at-genaiic-part-1/
  - id: expand
    text: "Expanding one query into several raises recall when phrasing misses the terms in the corpus, at the cost of fan-out latency."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: scales
    text: "Different kinds of search score results on different scales, so scores need normalization before they are combined."
    source: https://aws.amazon.com/blogs/big-data/hybrid-search-with-amazon-opensearch-service/
  - id: rrf
    text: "Amazon OpenSearch Service 2.19 added reciprocal rank fusion to hybrid search to improve result ranking."
    source: https://aws.amazon.com/about-aws/whats-new/2025/04/amazon-opensearch-service-opensearch-version-2-19/
  - id: rerank
    text: "The Bedrock Rerank operation orders any list of documents you send by relevance to the query."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html
  - id: stepfunctions
    text: "A Step Functions workflow runs AI stages as separate steps that are each observable and can be retried."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/pattern-multi-stage-ai.html
  - id: tool
    text: "With client-side tool use in Converse, you describe a tool, the model asks to call it, your code runs it and returns the result to the model."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html
  - id: gateway
    text: "AgentCore Gateway can expose a managed knowledge base as MCP tools to any MCP client; the administrator controls which parameters the agent sees and which are preset."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-gateway-target.html
  - id: results
    text: "Each Retrieve result carries the text or image, its metadata, the source location and a relevance score."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html
  - id: score
    text: "The score of a retrieval result states how relevant the chunk is to the query."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_KnowledgeBaseRetrievalResult.html
  - id: drop-chunks
    text: "Sending raw top results to the model lets weak passages push out strong ones; reranking or a relevance filter first keeps the context smaller and more precise."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: duplicates
    text: "Duplicate chunks have nearly identical embeddings, so the copies arrive together in the top results and crowd out other content."
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/data-pipelines-and-lineage
  - id: vocabulary
    text: "Embedding a question as typed can miss documents that use other terms, so AWS advises reformulating the query before each retrieval."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: keywords
    text: "A rewriting prompt can also return a list of keywords for the keyword side of hybrid search and a product name for a filter."
    source: https://aws.amazon.com/blogs/machine-learning/from-rag-to-fabric-lessons-learned-from-building-real-world-rags-at-genaiic-part-1/
  - id: key-phrases
    text: "Amazon Comprehend returns the key phrases of a text, each with a confidence score, without a prompt."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-key-phrases.html
  - id: scope-check
    text: "ApplyGuardrail assesses text with policies such as denied topics without invoking a foundation model, so it can run before retrieval."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html
cards:
  - id: bedrock-knowledge-bases-064
    q: "A chat over an Amazon Bedrock knowledge base retrieves noise for follow-ups such as \"and for the other plan?\". What do you add before the search?"
    a: "A query rewriting step that turns the follow-up into a full question using the history.\nThe search only matches the words it is given."
    facts: [orchestration, rewrite]
  - id: bedrock-knowledge-bases-065
    q: "Users of an Amazon Bedrock retrieval application use different words from the documents and relevant passages are missed. Which query technique helps, and what does it cost?"
    a: "Query expansion into several variants.\nRecall improves, but the extra searches add latency."
    facts: [expand]
  - id: bedrock-knowledge-bases-066
    q: "You merge results from a keyword engine and a vector store for an Amazon Bedrock prompt. Can you sort them by raw score?"
    a: "No.\nThe scales differ. Normalize, fuse by rank or rerank the combined list."
    trap: true
    facts: [scales, rerank]
  - id: bedrock-knowledge-bases-067
    q: "A multi-step retrieval flow on Amazon Bedrock needs each step visible and retried on failure. Which service coordinates it?"
    a: "AWS Step Functions.\nEach stage is a separate, observable state."
    facts: [stepfunctions]
  - id: bedrock-knowledge-bases-068
    q: "An assistant using Amazon Bedrock Converse sometimes needs no search and sometimes several. How should retrieval be offered?"
    a: "As a tool that the model can call.\nSearching before every prompt would pay for lookups that aren't needed."
    facts: [tool]
  - id: bedrock-knowledge-bases-069
    q: "Many MCP-compatible agents must search one Amazon Bedrock managed knowledge base, with some parameters fixed by an administrator. What do you use?"
    a: "An AgentCore Gateway knowledge base target.\nIt publishes MCP tools and hides preset parameters."
    facts: [gateway]
  - id: bedrock-knowledge-bases-070
    q: "A retrieval API in front of an Amazon Bedrock knowledge base must let callers cite or discard passages. What should it pass through?"
    a: "The source location, metadata and score of each result."
    facts: [results]
  - id: bedrock-knowledge-bases-087
    q: "A passage from an Amazon Bedrock knowledge base has a very high retrieval score. Does that show its content is correct?"
    a: "No. The score is about **relevance to the query**.\nCheck truth with grounding checks, trusted sources or review."
    trap: true
    facts: [score]
  - id: bedrock-knowledge-bases-088
    q: "The top passages for an Amazon Bedrock prompt include near copies and weak matches. What should a custom pipeline do before it builds the prompt?"
    a: "**Remove copies and drop passages below a relevance threshold**, after reranking if needed.\nThe context gets smaller and the strong passages stay."
    facts: [drop-chunks, duplicates]
  - id: bedrock-knowledge-bases-089
    q: "Casual user questions use none of the terms in formal documents indexed for an Amazon Bedrock application. Which step helps vector search most directly?"
    a: "**Reformulate the question** in the vocabulary of the documents, then embed it.\nThe raw wording can miss passages that say the same thing differently."
    facts: [vocabulary]
  - id: bedrock-knowledge-bases-090
    q: "Hybrid search for an Amazon Bedrock application needs exact terms from long questions. How can the pipeline get them?"
    a: "Have the rewriting model return a **keyword list**, or call **Amazon Comprehend** key phrase detection.\nThe same step can return values for metadata filters."
    facts: [keywords, key-phrases, rewrite]
  - id: bedrock-knowledge-bases-091
    q: "Many questions to an Amazon Bedrock retrieval application have nothing to do with its documents. How can they be turned away before a search is paid for?"
    a: "Check the question first with **ApplyGuardrail** and a denied topic, or with a small classifier.\nRetrieval runs only for questions in scope."
    facts: [scope-check]
---
Some applications need more than one search call: they rewrite the question, search several places, merge the results or offer search to many agents.

| Design | Fits |
|---|---|
| Fixed retrieval before every prompt | Predictable cost; nearly every question needs documents |
| Retrieval as a tool | The model decides whether and how often to search |
| Step Functions workflow | Several visible steps with retries |
| One retrieval API or gateway | Many clients, several stores, one place for filters and logs |

### How it works

1. Turn away questions outside the scope of the documents.
2. Rewrite or expand the question in the words of the documents, and extract keywords and filter values.
3. Search each store, in parallel where possible.
4. Merge with normalization, rank fusion or one rerank pass, then drop copies and weak passages.
5. Return passages with source and score.

### Exam cues

- If the question says follow-up questions retrieve badly, think query rewriting, because it removes words that do not help the search.
- If the question says combine results of different engines, think rank fusion or reranking, because raw scores don't compare.
- If the question says agents share one search capability, think AgentCore Gateway, because it exposes the knowledge base as MCP tools to any client.
- If the question says keep latency low, think fewer steps, because each one adds time.
- If the question says repeated or weak passages fill the prompt, think a relevance filter and removal of copies, because raw top results let them push out better ones.
- If the question says irrelevant questions reach the search, think a scope check first, because ApplyGuardrail needs no model call.

### Remember

- Use a small model for rewriting.
- A retrieval score measures relevance, not truth.
- Put identity filters in your own service, never in the model's hands.
- Skip rewriting and expansion for short, clear lookups.

> **Trap:** Stacking rewriting, expansion, hybrid search and reranking does not add up linearly, while latency does. Add a step only when tests show a gain.
