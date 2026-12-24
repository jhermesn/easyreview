---
title: Curating sources and releasing a refresh
level: associate
order: 55
facts:
  - id: prefix
    text: "An S3 data source can have an inclusion prefix, an S3 path that limits the connector to a file or folder instead of the whole bucket."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
  - id: first-sync
    text: "The first sync of an S3 data source crawls all of its content, and later syncs crawl what changed."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
  - id: removed
    text: "A document deleted from the data source is removed from the vector store by the next sync."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html#kb-data-source-sync-ingest-resync
  - id: stale
    text: "AWS advises against uploading stale or duplicate documents to a knowledge base, because the answers are only as accurate and complete as the source documents."
    source: https://aws.amazon.com/blogs/publicsector/build-a-self-service-student-assistant-with-amazon-bedrock-knowledge-bases/
  - id: duplicates
    text: "Duplicate chunks have nearly identical embeddings, so they fill the top results together and push out other passages, and they raise storage cost and latency without adding information."
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/data-pipelines-and-lineage
  - id: dedupe
    text: "Exact duplicates are found by comparing content hashes; near duplicates are found with MinHash or SimHash fingerprints, keeping one document per group."
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/data-pipelines-and-lineage
  - id: rerank
    text: "A reranker model scores the chunks that were retrieved and reorders them."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html
  - id: fixed-settings
    text: "The chunking strategy and the type of parsing strategy can't be changed after the data source is connected; another type of parser needs a new data source."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-customize-ingestion.html
  - id: iac
    text: "AWS advises defining generative AI resources, such as those of Amazon Bedrock, as infrastructure as code in version control, which allows tracking changes and rolling back."
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genops04-bp01.html
  - id: job-status
    text: "An ingestion job has a status, such as IN_PROGRESS, COMPLETE or FAILED, and a separate statistics object."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_IngestionJob.html
  - id: job-failed-documents
    text: "The statistics of an ingestion job include numberOfDocumentsFailed, the count of source documents that could not be ingested."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_IngestionJobStatistics.html
  - id: compare
    text: "The results of a RAG evaluation job let you compare knowledge bases, and a retrieve-only job reports on the retrieved data alone."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html
cards:
  - id: bedrock-knowledge-bases-073
    q: "An Amazon Bedrock knowledge base should index only one folder of a large S3 bucket. What is the direct setting?"
    a: "An **inclusion prefix** on the S3 data source.\nOther files are never embedded. A metadata filter would hide them only at query time."
    facts: [prefix]
  - id: bedrock-knowledge-bases-074
    q: "Most files in the S3 source of an Amazon Bedrock knowledge base are never useful. What cuts vector storage cost and irrelevant matches together?"
    a: "**Remove them from the source and sync**, or narrow the inclusion prefix.\nA sync removes deleted documents from the vector store. A reranker would only reorder results."
    facts: [removed, prefix, rerank]
  - id: bedrock-knowledge-bases-075
    q: "The top results of an Amazon Bedrock knowledge base are copies of one passage. Is a reranker the right fix?"
    a: "No. It scores and reorders the copies but leaves them in the index.\n**Deduplicate the source**, then sync."
    trap: true
    facts: [duplicates, dedupe, rerank]
  - id: bedrock-knowledge-bases-076
    q: "Files for an Amazon Bedrock knowledge base include the same policy with small format changes. Does comparing file hashes find these copies?"
    a: "No. A hash finds only **exact** copies.\nUse similarity fingerprints such as MinHash, and keep the current version."
    trap: true
    facts: [dedupe, stale]
  - id: bedrock-knowledge-bases-077
    q: "A team built a second Amazon Bedrock knowledge base from the same files with another type of parser. What should it do before the application switches to it?"
    a: "Run a **retrieve-only evaluation** of both with the same questions.\nSwitch only if the new one scores at least as well."
    facts: [compare]
  - id: bedrock-knowledge-bases-078
    q: "Which Amazon Bedrock knowledge base settings belong in version control with the application?"
    a: "Those that define the resource, such as its **parser and chunking strategy**.\nAs infrastructure as code, changes are tracked and can be rolled back."
    facts: [iac, fixed-settings]
  - id: bedrock-knowledge-bases-079
    q: "A refresh pipeline for an Amazon Bedrock knowledge base sees the ingestion job end as COMPLETE. Can it release the new index?"
    a: "Not yet. Check the count of **failed documents**, then run a **retrieve-only evaluation** on fixed questions.\nA finished job says nothing about retrieval quality."
    trap: true
    facts: [job-status, job-failed-documents, compare]
---
A knowledge base can only return what it was given. Clean the source first, because filters and rerankers act later and leave the bad content in the index. Then treat each refresh like a software release: build, test, switch.

### How it works

1. Limit the source to useful files, with an inclusion prefix or a separate folder.
2. Remove duplicates and old versions, and keep only the current document.
3. Define the data source and its settings as code.
4. Start the ingestion job and wait until it ends. Check its status and the number of failed documents.
5. Run a retrieve-only evaluation with the same questions as last time.
6. Release if the scores hold. If they fall, keep the old index in use.

| Problem | Fix at the source | What a query setting does |
|---|---|---|
| Files nobody needs | Narrow the prefix or delete, then sync | A filter hides them, but they stay stored |
| Copies fill the top results | Deduplicate, then sync | A reranker only reorders them |
| Old versions are cited | Keep the current version | A filter works if each file has version metadata |
| Wrong parser or chunking | New data source, tested before the switch | None |

### Exam cues

- If the question says lower embedding and storage cost, think fewer files in the source, because query settings do not shrink the index.
- If the question says repeated passages in results, think deduplication, because copies have nearly the same embedding.
- If the question says change the parser or chunking, think a new data source, because both are fixed once connected.
- If the question says automate the refresh safely, think an evaluation step between ingestion and release.

### Remember

- Hash: exact copies. MinHash or SimHash: near copies.
- A deleted file leaves the vector store at the next sync.
- COMPLETE is about the job, not about quality.

> **Trap:** Reranking and filtering improve one query. They do not lower the cost of an index full of unused files.
