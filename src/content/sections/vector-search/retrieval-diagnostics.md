---
title: Diagnosing poor retrieval
level: professional
order: 70
facts:
  - id: retrieve
    text: The Retrieve API returns the source chunks of a knowledge base without generating an answer, so retrieval can be tested on its own.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html
  - id: retrieve-eval
    text: A retrieve-only RAG evaluation in Bedrock measures context relevance, and context coverage when you supply ground truth.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html
  - id: model-mismatch
    text: The query must be embedded with the same model and version as the documents, or similarity between the two sets of vectors has no meaning.
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/data-pipelines-and-lineage
  - id: exact-terms
    text: Pure vector search can miss exact identifiers, code and numbers that keyword search finds more reliably, which hybrid search addresses.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: rerank
    text: A reranker model reorders retrieved text chunks by their relevance to the query, so you can keep fewer but more relevant results.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html
  - id: chunking
    text: Fixed-size chunks can fragment tables and mix unrelated passages, and fixing a chunking mistake means embedding the whole corpus again.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: metadata-name
    text: A knowledge base metadata file is named after its source file, extension included, followed by .metadata.json, and is otherwise ignored.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html
  - id: parser
    text: The default knowledge base parser outputs only text, so AWS recommends another parser for documents with tables, charts or images.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html
  - id: ingest-logs
    text: Knowledge base application logs show the status of each file during ingestion, including ignored files and embedding or indexing failures.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-bases-logging.html
  - id: memory
    text: On OpenSearch Service, k-NN performance can suffer when graph memory on a node exceeds what the instance type leaves for it.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html
  - id: hit-rate
    text: A sudden drop in the share of queries that find a highly relevant chunk, tracked with average similarity scores, signals a freshness lag, a chunking problem or a content gap.
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/data-pipelines-and-lineage
  - id: eval-set
    text: Retrieval drift is detected by running a fixed query set, labeled with the expected passages, after each significant change and tracking measures such as Recall@k.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
cards:
  - id: vector-search-053
    q: "A RAG assistant on Amazon Bedrock gives a wrong answer. What is the quickest way to tell whether retrieval or generation failed?"
    a: "Call **Retrieve** for the same question and read the chunks.\n- Passage missing: fix retrieval. Passage there: look at the prompt and model."
    facts: [retrieve]
  - id: vector-search-054
    q: "Right after a release, a vector search on AWS returns irrelevant results for every query, with no errors. The dimension is unchanged. What do you check?"
    a: "That queries use the **same embedding model and version** as the indexed documents.\n- A same-size mismatch can fail silently."
    facts: [model-mismatch]
  - id: vector-search-055
    q: "A support search on AWS finds paraphrased problems well but misses exact error codes. Which change helps?"
    a: "**Hybrid search**, which adds keyword matching to vector similarity."
    facts: [exact-terms]
  - id: vector-search-056
    q: "Retrieve on Amazon Bedrock returns the right passage, but in position 18, and only the first 5 reach the model. What helps?"
    a: "Fetch more results and apply a **reranker model**.\n- It reorders chunks by relevance to the question."
    facts: [rerank]
  - id: vector-search-057
    q: "A filter on a Bedrock knowledge base returns nothing. The file policy.pdf has its attributes in policy.metadata.json. What is wrong?"
    a: "The name must be **`policy.pdf.metadata.json`**.\n- Rename it and sync again."
    trap: true
    facts: [metadata-name]
  - id: vector-search-058
    q: "Some documents never appear in search results of an Amazon Bedrock knowledge base. Where do you see the reason for each file?"
    a: "In the knowledge base **application logs**, which give the ingestion status of each file."
    facts: [ingest-logs]
  - id: vector-search-059
    q: "OpenSearch Service k-NN queries slow down as vectors are added, although the query rate is flat. What is a likely cause?"
    a: "**Graph memory** has outgrown what the nodes can hold.\n- Add memory or nodes, or shrink the vectors."
    facts: [memory]
  - id: vector-search-060
    q: "In a RAG system on AWS, the share of queries with a highly relevant chunk drops over some weeks. What could explain it?"
    a: "A **freshness lag, chunking problem or content gap**.\n- Check which topics the failing queries ask about."
    facts: [hit-rate]
  - id: vector-search-061
    q: "A team tunes chunking and index settings of a RAG application on AWS. How does it know that a change did not reduce retrieval quality?"
    a: "Run a **labeled query set** with expected passages before and after, and compare Recall@k."
    facts: [eval-set, retrieve-eval]
---
When a RAG answer is wrong, first find which half failed. If the right passage never arrived, changing the prompt will not help.

### How it works

1. Retrieve alone and look for the expected passage.
2. If it is missing, check ingestion, filters, the embedding model and the search settings.
3. If it is there but ranked low, look at ranking.
4. If it is there and ranked well, look at the prompt and the model.
5. Run the labeled queries again after each fix.

| Symptom | First suspect |
|---|---|
| Everything irrelevant, no errors | Query and documents use different models |
| Exact codes or names missed | No keyword search |
| Right passage ranked low | No reranking |
| Answer cut in half or mixed topics | Chunking |
| Nothing with a filter | Metadata file misnamed, so it was ignored |
| Table values missing | Parser |
| Recall low after tuning | Index parameters; compare with exact search |
| Slow OpenSearch vector queries | Graph memory |

### Exam cues

- If the question says is it retrieval or the model, think Retrieve, because it shows the chunks alone.
- If the question says exact identifiers, think hybrid search, because vectors blur exact terms.
- If the question says right passage but low rank, think reranking.
- If the question says quality declined over time, think hit rate, scores and a labeled query set.

### Remember

- Same model and version for documents and queries.
- Metadata file: source file name plus `.metadata.json`.
- Default parser: text only.
- Chunking and model changes need re-embedding; query settings do not.

> **Trap:** A better prompt cannot add a passage that retrieval did not return.
