---
title: Evaluating retrieval and RAG
level: associate
order: 60
facts:
  - id: job-kinds
    text: A Bedrock RAG evaluation job is either retrieve only, reporting on the retrieved data, or retrieve and generate, reporting also on the generated answers.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html
  - id: retrieval-metrics
    text: Retrieve-only jobs offer context relevance, how relevant the retrieved text is to the question, and context coverage, how much of the ground truth it covers; only coverage needs ground truth.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html
  - id: citations
    text: Retrieve-and-generate jobs also offer citation precision, how many cited passages were cited correctly, and citation coverage, how well the cited passages support the answer.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html
  - id: reference-answer
    text: In a retrieve-only dataset, context coverage uses referenceResponses, the expected end-to-end answer; the optional referenceContexts, the expected passages, is not used by built-in metrics.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-prompt-retrieve.html
  - id: own-rag
    text: An external RAG system can be evaluated by putting its retrieved results, a knowledge base identifier and, for generation, its output in the dataset; Bedrock then skips the knowledge base call.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-prompt-retrieve-generate.html
  - id: turns
    text: Retrieve-and-generate datasets allow up to 5 turns per conversation, and retrieve-only datasets one turn.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-prompt.html
  - id: recall-precision
    text: Retriever recall is the share of all relevant chunks that were retrieved, and precision is the share of retrieved chunks that are relevant.
    source: https://aws.amazon.com/blogs/machine-learning/from-rag-to-fabric-lessons-learned-from-building-real-world-rags-at-genaiic-part-1/
  - id: mrr
    text: Mean reciprocal rank averages, over the queries, one divided by the position of the first relevant result.
    source: https://aws.amazon.com/blogs/machine-learning/from-rag-to-fabric-lessons-learned-from-building-real-world-rags-at-genaiic-part-1/
  - id: ndcg
    text: NDCG uses graded relevance judgments and discounts them by position, so a good result at the top counts more than one lower down.
    source: https://aws.amazon.com/blogs/big-data/measuring-and-improving-search-quality-with-amazon-opensearch-service/
  - id: low-recall
    text: When a relevant chunk is missed, options include retrieving more and reranking, hybrid search, query rewriting and a different chunking strategy.
    source: https://aws.amazon.com/blogs/machine-learning/from-rag-to-fabric-lessons-learned-from-building-real-world-rags-at-genaiic-part-1/
  - id: low-precision
    text: When too many irrelevant chunks are retrieved, options include keyword restriction, metadata filtering and reranking before the chunks reach the model.
    source: https://aws.amazon.com/blogs/machine-learning/from-rag-to-fabric-lessons-learned-from-building-real-world-rags-at-genaiic-part-1/
cards:
  - id: fm-evaluation-039
    q: A team wants to compare chunking strategies of an Amazon Bedrock knowledge base without the answer model affecting the result. Which evaluation job fits?
    a: "A **retrieve-only** job.\nIt reports on the retrieved data alone."
    facts: [job-kinds, retrieval-metrics]
  - id: fm-evaluation-040
    q: A team has no reference answers and wants to score retrieval in an Amazon Bedrock RAG evaluation. Which metric can it use?
    a: "**Context relevance**.\nContext coverage needs ground truth."
    facts: [retrieval-metrics]
  - id: fm-evaluation-041
    q: A retrieve-only dataset for Amazon Bedrock lists only the expected passages, and context coverage is selected. What is wrong?
    a: "Coverage needs **referenceResponses**, the expected answer.\nBuilt-in metrics do not use referenceContexts."
    trap: true
    facts: [reference-answer]
  - id: fm-evaluation-042
    q: A RAG system built without Amazon Bedrock Knowledge Bases must be scored with Bedrock RAG evaluation. Is that possible?
    a: "Yes. Put its **retrieved results and outputs** in the dataset.\nBedrock skips the knowledge base call."
    facts: [own-rag]
  - id: fm-evaluation-043
    q: Four chunks in a corpus answer a question. A retriever returns ten chunks, three of them relevant. What are its recall and precision?
    a: "Recall **75%** (3 of 4), precision **30%** (3 of 10)."
    facts: [recall-precision]
  - id: fm-evaluation-044
    q: A search returns the needed chunk for every query, but often far down the list. Which metric shows this?
    a: "**Mean reciprocal rank**.\nIt falls as the first relevant result moves down, even if recall stays high."
    facts: [mrr]
  - id: fm-evaluation-045
    q: Reviewers grade search results as highly, partly or not relevant, and the order matters. Which metric uses all of this?
    a: "**NDCG**.\nIt weighs relevance grades by position."
    facts: [ndcg]
  - id: fm-evaluation-046
    q: A RAG application misses relevant chunks when users ask about exact product codes. What is a first retrieval change to test?
    a: "**Hybrid search**, which adds keyword matching to semantic search.\nA new answer model cannot use a chunk it never got."
    trap: true
    facts: [low-recall]
  - id: fm-evaluation-047
    q: A retriever finds the right chunk but sends many unrelated ones to the model. Which changes target this?
    a: "**Reranking** to keep fewer chunks, or **metadata filtering** to narrow the search.\nRetrieving more would add noise."
    facts: [low-precision]
---
A RAG answer has two ways to fail: the right text was not retrieved, or the model did not use it well. Evaluating retrieval on its own separates the two.

### How it works

1. Build a set of questions, with expected answers or labeled relevant chunks.
2. Run a retrieve-only job, or compute ranking measures on your labels.
3. Change one setting, such as chunk size, search type or reranker.
4. Run the same questions again and compare quality, latency and cost.
5. Then evaluate retrieval with generation.

| Measure | Asks | Needs |
|---|---|---|
| Context relevance | Is the retrieved text on topic? | The question |
| Context coverage | Is the needed information there? | A reference answer |
| Recall at k | How many good chunks were found in the top k? | Labeled chunks |
| Precision at k | How many of the top k are good? | Labeled chunks |
| MRR | How high is the first good one? | Labeled chunks |
| NDCG | Is the graded order good? | Relevance grades |

The last four are computed from your own labels. They are not the Bedrock built-in metric names.

| Symptom | Look at |
|---|---|
| Needed chunk missing | Chunking, hybrid search, query rewriting, more results with reranking |
| Much irrelevant text | Metadata filters, reranking |
| Good retrieval, unfaithful answer | Prompt or model |

Irrelevant chunks still use input tokens, so precision also affects cost.

### Exam cues

- If the question says tune retrieval only, think a retrieve-only job.
- If the question says the answer invents facts although the right text was retrieved, think generation, because faithfulness is the failing check.
- If the question says an external RAG pipeline, think supplying its results in the dataset.

### Remember

- Relevance needs no ground truth; coverage does.
- Retrieve-only takes one turn; retrieve and generate up to 5.

> **Trap:** High context relevance does not mean complete context. Relevant chunks can still leave out part of the answer.
