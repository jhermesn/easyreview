---
title: Chunking strategies
level: associate
order: 10
facts:
  - id: default
    text: "Default chunking splits content into chunks of about 300 tokens and keeps whole sentences inside each chunk."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
  - id: fixed
    text: "Fixed-size chunking lets you set the maximum tokens per chunk and the overlap percentage between consecutive chunks."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
  - id: hierarchical
    text: "Hierarchical chunking has parent and child chunks: retrieval first finds child chunks, then replaces them with their broader parents, because small embeddings are more precise and large passages give more context."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
  - id: fewer
    text: "With hierarchical chunking, children that share a parent are replaced by that one parent, so fewer results than requested can come back."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: semantic
    text: "Semantic chunking splits text by meaning and is tuned with a maximum token count, a buffer size (surrounding sentences embedded together) and a breakpoint percentile threshold, where a higher threshold gives fewer and larger chunks."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
  - id: semantic-cost
    text: "Semantic chunking has an extra cost because it uses a foundation model, and the cost depends on the amount of data."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
  - id: none
    text: "With no chunking, each document is one chunk, so you may split files yourself first; page numbers then aren't available in citations or filters."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
  - id: fixed-at-creation
    text: "The chunking strategy of a data source can't be changed after the data source is connected."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
  - id: s3v
    text: "Hierarchical chunking isn't recommended with Amazon S3 Vectors as the vector store, where large chunks can run into metadata size limits."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
  - id: match
    text: "Fixed-size chunks can split tables and mix unrelated passages; AWS advises semantic chunking for flowing prose and hierarchical chunking for nested documents."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: evaluate
    text: "AWS advises keeping a fixed set of test queries labeled with the expected passages and running it after every significant change, including a chunking change."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: buffer
    text: "In semantic chunking, a buffer size of 1 embeds each sentence together with the one before and the one after; a larger buffer captures more context but can add noise, and a smaller one is more precise but can miss context."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
cards:
  - id: bedrock-knowledge-bases-001
    q: "You create an Amazon Bedrock knowledge base data source and set no chunking option. How is the text split?"
    a: "Into chunks of about 300 tokens that keep sentences whole.\nThis is default chunking."
    facts: [default]
  - id: bedrock-knowledge-bases-002
    q: "Retrieval in an Amazon Bedrock knowledge base finds the right sentence in long manuals, but the passage lacks the surrounding section. Which chunking strategy fits?"
    a: "Hierarchical chunking.\nSmall child chunks do the matching and the larger parent is what reaches the model."
    facts: [hierarchical, match]
  - id: bedrock-knowledge-bases-003
    q: "An Amazon Bedrock knowledge base with hierarchical chunking returns 3 results when you asked for 5. Is retrieval broken?"
    a: "No.\nChild chunks that share a parent are replaced by that single parent, so the count drops."
    trap: true
    facts: [fewer]
  - id: bedrock-knowledge-bases-004
    q: "One document in an Amazon Bedrock knowledge base moves between unrelated topics, and fixed-size chunks mix them. Which chunking strategy helps, and what is the price?"
    a: "Semantic chunking.\nIt splits where the meaning changes, but it uses a foundation model, so ingestion costs more."
    facts: [semantic, semantic-cost, match]
  - id: bedrock-knowledge-bases-005
    q: "Your files are already split into one passage each before an Amazon Bedrock knowledge base ingests them. Which chunking option fits, and what do you lose?"
    a: "No chunking.\nEach file is one chunk. Page numbers aren't available in citations or filters."
    facts: [none]
  - id: bedrock-knowledge-bases-006
    q: "Can you switch the chunking strategy of an existing Amazon Bedrock knowledge base data source and sync again?"
    a: "No.\nThe strategy is locked once the data source is connected, so a different one means setting up another data source and ingesting."
    trap: true
    facts: [fixed-at-creation]
  - id: bedrock-knowledge-bases-007
    q: "In Amazon Bedrock Knowledge Bases semantic chunking, what happens when you raise the breakpoint percentile threshold?"
    a: "You get fewer chunks that are larger on average.\nSentences must differ more before a split is made."
    facts: [semantic]
  - id: bedrock-knowledge-bases-008
    q: "A team wants to know whether a new chunking strategy in its Amazon Bedrock knowledge base is better. What should it do?"
    a: "Run the same labeled test queries before and after the change.\nThe labels show whether the expected passages still come back."
    facts: [evaluate]
  - id: bedrock-knowledge-bases-072
    q: "How many sentences does Amazon Bedrock Knowledge Bases semantic chunking embed together with a buffer size of 1, and what does a larger buffer change?"
    a: "**Three**: the current sentence, the previous one and the next one.\nA larger buffer adds context but also noise."
    facts: [buffer]
---
Chunking decides which piece of a document can be found and how much of it reaches the model. It is one of the few choices you make before any question arrives, and undoing it means ingesting again.

| Strategy | Fits | Watch out |
|---|---|---|
| Default | A quick start with plain text | About 300 tokens, whole sentences |
| Fixed-size | You want to set size and overlap | Can cut tables and mix topics |
| Hierarchical | Long, nested documents | Fewer results than requested; poor fit for S3 Vectors |
| Semantic | Prose whose topics shift | Extra model cost at ingestion |
| None | Files already split by you | No page numbers |

### How it works

1. You pick a strategy when you connect the data source.
2. Ingestion splits each document and embeds the chunks.
3. With hierarchical chunking, the search matches children and returns parents.
4. To change strategy, you set up a new data source and ingest again.

### Exam cues

- If the question says precise matching and wide context, think hierarchical chunking, because it matches a child and returns the parent.
- If the question says topics change inside one document, think semantic chunking, because it splits by meaning.
- If the question says documents are pre-split, or each record is already a short, complete statement, think no chunking with one file per record, because each file stays whole.
- If the question says change the chunking of existing data, think new data source, because the setting is locked.
- If the question says semantic chunks miss context between neighboring sentences, think a larger buffer size, because more surrounding sentences are embedded together.

### Remember

- Default: about 300 tokens on sentence boundaries.
- Semantic settings: maximum tokens, buffer size, breakpoint threshold.
- Judge a change with the same labeled queries.
- Buffer size 1: three sentences embedded together.

> **Trap:** A short result list with hierarchical chunking is expected. Several matching children can collapse into one parent.
