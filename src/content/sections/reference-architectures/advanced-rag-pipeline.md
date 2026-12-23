---
title: RAG with controlled ingestion, access and freshness
level: professional
order: 230
facts:
  - id: s3-events
    text: Amazon S3 can send bucket events, such as object creation and removal, to Amazon EventBridge, where rules route them to targets.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html
  - id: parsers
    text: Knowledge Bases can parse figures, charts and tables with Bedrock Data Automation, priced per page, or with a foundation model, priced by tokens, while the default parser only outputs text.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html
  - id: redact
    text: An Amazon Comprehend asynchronous job can return a copy of input documents with the PII entities redacted.
    source: https://docs.aws.amazon.com/comprehend/latest/dg/redact-api-pii.html
  - id: chunking
    text: Hierarchical chunking retrieves small child chunks and replaces them with their broader parent chunks, to give the model more context.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
  - id: sync
    text: A knowledge base data source sync is incremental and processes only the documents added, modified or deleted since the last sync.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html
  - id: job-stats
    text: An ingestion job reports statistics that include the number of documents that failed and that were deleted.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_IngestionJobStatistics.html
  - id: immutable
    text: An update to a knowledge base cannot change its knowledge base configuration or its storage configuration.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_UpdateKnowledgeBase.html
  - id: acl
    text: A Managed Knowledge Base can filter results by document ACLs from connected sources, but it does not authenticate users and is not a security boundary.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-acl.html
  - id: hybrid
    text: Knowledge Bases run hybrid search only on RDS, OpenSearch Serverless or MongoDB stores that have a filterable text field, and fall back to semantic search elsewhere.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: decompose
    text: Query decomposition breaks a complex query into smaller sub-queries before retrieval.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: rerank
    text: A reranker model scores the relevance of retrieved chunks to the query and reorders them, for text data.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html
  - id: semantic-cache
    text: A semantic cache uses vector similarity to reuse responses for identical or similar requests, which cuts cost and latency.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching.html
  - id: grounding
    text: Contextual grounding checks give each response a grounding score and a relevance score, and block responses below the thresholds you set.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: s3-vectors
    text: Amazon S3 Vectors is cost-optimized vector storage with sub-second latency, with no infrastructure to provision.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html
  - id: stores
    text: A customer-managed knowledge base can store vectors in OpenSearch Serverless, Aurora, S3 Vectors or Neptune Analytics (for GraphRAG), among other stores.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html#knowledge-base-setup
diagrams:
  - id: advanced-rag
    title: Documents are checked and redacted before indexing, and every question is filtered, cached and verified
    facts: [s3-events, parsers, redact, chunking, sync, job-stats, immutable, acl, hybrid, rerank, semantic-cache, grounding]
    width: 1440
    height: 870
    groups:
      - { label: VPC, x: 1050, y: 400, w: 380, h: 290, tone: network, icon: group-virtual-private-cloud-vpc }
    nodes:
      - { id: src, label: Source documents, sub: Amazon S3, x: 20, y: 60, w: 170, h: 86, tone: storage, icon: simple-storage-service }
      - { id: bus, label: EventBridge, sub: object events, x: 220, y: 60, w: 160, h: 86, tone: integration, icon: eventbridge }
      - { id: sfn, label: Step Functions, sub: ingestion flow, x: 420, y: 60, w: 180, h: 86, tone: integration, icon: step-functions }
      - { id: bda, label: Data Automation, sub: parses, x: 640, y: 60, w: 180, h: 86, tone: integration, icon: bedrock }
      - { id: pii, label: Comprehend, sub: redacts PII, x: 860, y: 60, w: 180, h: 86, tone: security, icon: comprehend }
      - { id: clean, label: Clean documents, sub: with metadata, x: 1080, y: 60, w: 180, h: 86, tone: storage, icon: simple-storage-service }
      - { id: quar, label: Quarantine, sub: rejected files, x: 420, y: 230, w: 180, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: alarm, label: Alarm, sub: failed documents, x: 660, y: 230, w: 160, h: 86, tone: mgmt, icon: res-cloudwatch-alarm }
      - { id: kb, label: Knowledge base, sub: chunk and embed, x: 1070, y: 240, w: 170, h: 86, tone: database, icon: bedrock }
      - { id: newkb, label: New base, sub: new embeddings, x: 1270, y: 240, w: 160, h: 86, tone: database, icon: bedrock }
      - { id: idp, label: Cognito, sub: identity and groups, x: 20, y: 270, w: 180, h: 86, tone: security, icon: cognito }
      - { id: user, label: User, x: 40, y: 450, w: 140, h: 86, tone: user, icon: res-users }
      - { id: app, label: Query function, sub: builds the filter, x: 480, y: 450, w: 180, h: 86, tone: compute, icon: lambda }
      - { id: cache, label: Semantic cache, sub: per tenant, x: 1070, y: 450, w: 160, h: 86, tone: database, icon: elasticache }
      - { id: store, label: Vector store, sub: Aurora pgvector, x: 1250, y: 580, w: 160, h: 86, tone: database, icon: aurora }
      - { id: rank, label: Reranker, sub: orders chunks, x: 640, y: 610, w: 180, h: 86, tone: integration, icon: bedrock }
      - { id: model, label: Foundation model, sub: answer with sources, x: 860, y: 610, w: 180, h: 86, tone: integration, icon: bedrock }
      - { id: guard, label: Guardrail, sub: grounding check, x: 860, y: 760, w: 180, h: 86, tone: security, icon: bedrock }
    edges:
      - { from: src, to: bus, step: 1 }
      - { from: bus, to: sfn, step: 1 }
      - { from: sfn, to: bda, step: 2 }
      - { from: bda, to: pii, step: 3 }
      - { from: pii, to: clean, step: 3 }
      - { from: sfn, to: quar, step: 4, dashed: true }
      - { from: clean, to: kb, step: 5 }
      - { from: kb, to: store, step: 5 }
      - { from: sfn, to: alarm, step: 6, dashed: true }
      - { from: user, to: idp, step: 7 }
      - { from: user, to: app, step: 8 }
      - { from: app, to: cache, step: 9 }
      - { from: app, to: kb, step: 10 }
      - { from: app, to: rank, step: 11 }
      - { from: app, to: model, step: 12 }
      - { from: model, to: guard, step: 13, dashed: true }
      - { from: clean, to: newkb, step: 14, dashed: true }
    steps:
      - "A new, changed or removed document raises an event that starts the ingestion workflow."
      - "The workflow has the document parsed, including tables and figures."
      - "Personal data is redacted, and the clean copy is written with its metadata."
      - "A file that fails parsing or checks goes to quarantine and is not indexed."
      - "A sync chunks and embeds what changed, and removes what was deleted, in the vector store."
      - "Failed documents in the workflow or the ingestion job raise an alarm."
      - "The user signs in, and the token carries identity and groups."
      - "The question reaches the query function, which builds the metadata filter from the verified identity."
      - "The function first looks for a similar answered question in the cache of that tenant."
      - "On a miss it retrieves with the filter, using hybrid search, with complex questions split into sub-queries."
      - "A reranker orders the chunks by relevance to the question."
      - "The model answers from the best chunks and cites them."
      - "The grounding check blocks an answer below the threshold, and the user gets a no-answer reply."
      - "To change the embedding model, a second knowledge base is filled and tested, then the application switches to it."
cards:
  - id: reference-architectures-400
    q: "Documents in Amazon S3 change all day, and a RAG application must pick up changes and deletions without re-embedding everything. What design fits?"
    a: "**S3 events through EventBridge** that start the workflow and a **data source sync**.\n- A sync processes only added, modified and deleted documents."
    facts: [s3-events, sync]
  - id: reference-architectures-401
    q: "A team wants to move an Amazon Bedrock knowledge base to a new embedding model with no gap in answers. Can it update the existing knowledge base?"
    a: "No. Build a **second knowledge base**, fill and test it, then switch the application.\n- The model and storage configuration cannot be changed."
    trap: true
    facts: [immutable]
  - id: reference-architectures-403
    q: "Support tickets contain names and card numbers that must never enter a RAG index on AWS. Is an output guardrail enough?"
    a: "No. **Redact before ingestion**, for example with an Amazon Comprehend redaction job.\n- A guardrail acts on the answer, while the index would already hold the data."
    trap: true
    facts: [redact]
  - id: reference-architectures-404
    q: "A team relies on ACL filtering in a Bedrock Managed Knowledge Base and lets the browser send the user's email with each query. What is wrong?"
    a: "The service **does not authenticate** users and filters on whatever it is given.\n- The backend must take identity from a verified sign-in."
    trap: true
    facts: [acl]
  - id: reference-architectures-405
    q: "A RAG knowledge base on Amazon Bedrock stores vectors in S3 Vectors, and searches for exact product codes miss. The team sets hybrid search. What stands in the way?"
    a: "Hybrid search in Knowledge Bases covers **RDS, OpenSearch Serverless and MongoDB** stores.\n- Use one of those with a filterable text field."
    trap: true
    facts: [hybrid]
  - id: reference-architectures-406
    q: "Questions to a RAG application on Amazon Bedrock often ask to compare two things in one sentence, and retrieval finds only one. What helps?"
    a: "**Query decomposition**.\n- The question is split into sub-queries, and each one retrieves its own passages."
    facts: [decompose]
  - id: reference-architectures-407
    q: "Many users of a RAG assistant on AWS ask the same questions in different words, and model cost is high. What avoids the repeated calls?"
    a: "A **semantic cache** that matches by vector similarity, for example in ElastiCache for Valkey.\n- Keep each tenant's entries apart."
    facts: [semantic-cache]
  - id: reference-architectures-408
    q: "A RAG assistant on Amazon Bedrock must say it cannot answer when the retrieved text does not support a reply. What enforces it?"
    a: "A guardrail with **contextual grounding** thresholds.\n- Answers scoring below them are blocked, and the application returns a no-answer message."
    facts: [grounding]
  - id: reference-architectures-409
    q: "A RAG archive on AWS is large and rarely queried, and sub-second latency is enough. Which vector store keeps cost low without servers to manage?"
    a: "**Amazon S3 Vectors**.\n- It is cost-optimized vector storage with nothing to provision."
    facts: [s3-vectors]
---
A production RAG system is two pipelines. One decides what enters the index and keeps it current. The other decides what each user may retrieve and whether the answer is good enough to send.

### How it works

1. A change in the source starts a workflow that parses, redacts and tags the document.
2. A sync indexes what changed and reports failures.
3. A question is filtered by the verified identity and checked against the cache.
4. Retrieval, reranking and the model produce an answer with citations.
5. A grounding check blocks weak answers.
6. A new embedding model means a new knowledge base.

| Vector store | When it fits |
|---|---|
| OpenSearch Serverless | Hybrid search with no cluster to manage |
| Aurora PostgreSQL | Vectors next to relational data, hybrid search |
| S3 Vectors | Lowest cost, sub-second latency is enough |
| Neptune Analytics | GraphRAG over connected entities |

| Chunking | When it fits |
|---|---|
| Fixed size | Simple, predictable text |
| Semantic | Boundaries should follow meaning |
| Hierarchical | Precise match, wider context to the model |
| None | Files already split the way you want |

| Orchestration | When it fits |
|---|---|
| Managed knowledge base | Managed ingestion, connectors and ACL-aware filtering |
| Own workflow | Custom parsing, redaction, caching or routing |

### Exam cues

- If the question says tables and charts are lost, think an advanced parser.
- If the question says new embedding model, think a second index and a switch.
- If the question says users see documents they should not, think a filter built from verified identity.
- If the question says same questions cost money again, think semantic cache.
- If the question says answer when unsupported, think grounding thresholds.

### Remember

- Sync is incremental, including deletions.
- ACL-aware filtering is not authentication.
- Hybrid search depends on the vector store.

> **Trap:** A semantic cache can leak across users. If answers depend on permissions, the cache key must carry the same tenant or access scope as the retrieval filter.
