---
title: Memory strategies and agent state
level: associate
order: 40
facts:
  - id: short-long
    text: "Short-term memory keeps raw interactions as events within a session; long-term records are extracted and consolidated from them asynchronously, in the background."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html
  - id: strategies
    text: "With no strategy a memory extracts no long-term records; a strategy is built-in, built-in with overrides (your prompts and Bedrock model in the managed pipeline) or self-managed (your own pipeline)."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-strategies.html
  - id: semantic
    text: "The semantic strategy extracts factual information and contextual knowledge from conversations."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/semantic-memory-strategy.html
  - id: preference
    text: "The user preference strategy extracts user preferences, choices and styles."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/user-preference-memory-strategy.html
  - id: summary
    text: "The summary strategy condenses the conversation of a single session, capturing key topics, tasks and decisions."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/summary-strategy.html
  - id: episodic
    text: "The episodic strategy records meaningful episodes of interactions and generates reflections across them, including what worked, failure modes and lessons learned."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/episodic-memory-strategy.html
  - id: retrieve
    text: "RetrieveMemoryRecords runs a semantic search and returns the records most relevant to a query."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html
  - id: namespace
    text: "Namespaces such as /actors/{actorId}/ group long-term records, and IAM condition keys such as bedrock-agentcore:namespace can restrict access to them."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/specify-long-term-memory-organization.html
  - id: delete
    text: "Deleting an event does not remove the long-term information derived from it; those records are removed with DeleteMemoryRecord."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/short-term-delete-event.html
  - id: ddb
    text: "DynamoDB TTL deletes expired items automatically, typically within a few days of expiry, without consuming write throughput."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html
  - id: cache
    text: "Amazon ElastiCache is a managed in-memory data store and cache."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html
  - id: workflow
    text: "AWS Step Functions runs workflows as state machines made of a series of event-driven steps."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
  - id: state-ddb
    text: "DynamoDB fits agent state that must survive failures: an agent can save a checkpoint after each step, resume from it, and let TTL clean up old checkpoints."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ddb-langgraph-checkpoint.html
  - id: state-cache
    text: "ElastiCache fits session state that needs sub-millisecond reads and can be rebuilt if lost, with TTL to expire idle sessions."
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/agent-memory-systems
  - id: managed
    text: "AgentCore Memory is a fully managed service, so you build and run no memory store yourself."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html
  - id: harness-session
    text: "With memory enabled, the AgentCore harness loads the stored conversation before it reasons when a call uses the same session ID."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-memory.html
  - id: harness-default
    text: "A harness created with the service API without a memory setting gets managed memory. To avoid its charges, disable memory at creation."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-memory.html
cards:
  - id: bedrock-agentcore-029
    q: "An agent sends an event to AgentCore Memory and searches long-term memory one moment later, but finds nothing new. Why?"
    a: "Long-term records are extracted in the background, so they are not available at once.\nRead recent turns from short-term memory."
    trap: true
    facts: [short-long]
  - id: bedrock-agentcore-030
    q: "An AgentCore Memory resource stores events correctly, but long-term memory records never appear. What is the likely cause?"
    a: "No memory strategy is configured, so nothing is extracted."
    facts: [strategies]
  - id: bedrock-agentcore-031
    q: "An agent must remember that a user likes short answers in a formal tone, across sessions. Which AgentCore Memory strategy fits?"
    a: "The user preference strategy, which extracts preferences, choices and styles."
    facts: [preference]
  - id: bedrock-agentcore-032
    q: "A troubleshooting agent should learn from earlier cases which approaches worked and which failed. Which AgentCore Memory strategy fits?"
    a: "The episodic strategy, which records episodes and reflects across them."
    facts: [episodic]
  - id: bedrock-agentcore-033
    q: "A company needs AgentCore Memory to extract only certain kinds of information, with its own prompt, and without building a pipeline. Which strategy type fits?"
    a: "A built-in strategy with overrides.\nSelf-managed would make the team run the whole pipeline."
    facts: [strategies]
  - id: bedrock-agentcore-034
    q: "Many tenants share one AgentCore Memory resource. How can IAM keep a role from reading another tenant's long-term records?"
    a: "Put each tenant under its own namespace and restrict the role with namespace condition keys such as `bedrock-agentcore:namespace`."
    facts: [namespace]
  - id: bedrock-agentcore-035
    q: "A user asks for their data to be erased from AgentCore Memory, and the team deletes their short-term events. Is that enough?"
    a: "No. Long-term records derived from those events stay.\nDelete them with `DeleteMemoryRecord`."
    trap: true
    facts: [delete]
  - id: bedrock-agentcore-036
    q: "A process behind an agent must track which approval step each case has reached and continue from there. Should that state live in AgentCore Memory?"
    a: "Prefer a workflow such as AWS Step Functions or a table you control.\nMemory holds extracted conversation knowledge, not an exact state machine."
    facts: [workflow, semantic]
  - id: bedrock-agentcore-037
    q: "An agent's history is long, and only the facts related to the current question should reach the prompt. How does AgentCore Memory help?"
    a: "`RetrieveMemoryRecords` searches long-term records by meaning and returns the most relevant ones."
    facts: [retrieve]
  - id: bedrock-agentcore-095
    q: "A self-built agent runs a long multi-step task and must continue from the last completed step after a crash. Should its state live in Amazon ElastiCache or DynamoDB?"
    a: "**DynamoDB**, with a checkpoint after each step.\nA cache fits state that can be rebuilt if it is lost."
    facts: [state-ddb, state-cache]
  - id: bedrock-agentcore-096
    q: "A chat agent needs session state with sub-millisecond reads, and a lost session can simply be rebuilt. Which AWS store fits?"
    a: "**Amazon ElastiCache**, with a TTL for idle sessions.\nDynamoDB is the choice when the state must survive failures."
    facts: [state-cache, state-ddb]
  - id: bedrock-agentcore-106
    q: "A chat application sends a new session ID with every message to an AgentCore harness with memory on. The agent forgets the previous turn. Why?"
    a: "The harness loads the stored conversation only for the **same session ID**.\nLong-term memory keeps extracted insights, not the dialogue."
    trap: true
    facts: [harness-session, short-long]
  - id: bedrock-agentcore-107
    q: "A team creates an AgentCore harness through the API, sets nothing about memory and later sees Memory charges. Why?"
    a: "A harness gets **managed memory by default**.\nDisable memory when you create the harness if you do not need it."
    trap: true
    facts: [harness-default]
  - id: bedrock-agentcore-108
    q: "An agent on AWS keeps its conversations in a local database file and must now run on many instances. What replaces the file with the least to operate?"
    a: "**AgentCore Memory**. It is fully managed and keeps the sessions outside the instances."
    facts: [managed, short-long]
---
A model keeps nothing between calls, so an agent needs somewhere to store what was said and what it learned. AgentCore Memory keeps the raw conversation (short-term) and distills lasting knowledge from it (long-term).

### How it works

1. The agent writes each turn as an event, with an actor ID and a session ID.
2. Strategies process the events in the background and write records under namespaces.
3. On a later turn, the agent searches the records and adds only the relevant ones to the prompt.

| Strategy | Keeps |
|---|---|
| Semantic | Facts and knowledge |
| User preference | Choices and styles |
| Summary | A condensed view of one session |
| Episodic | What happened and lessons across episodes |

Other stores are for other jobs.

| Need | Use |
|---|---|
| Conversation and knowledge about a user | AgentCore Memory |
| Exact state that must survive a failure, such as checkpoints | DynamoDB with TTL |
| Sub-millisecond session state that can be rebuilt | ElastiCache |
| Steps and approvals of a process | Step Functions or a table |

### Exam cues

- If the question says extract facts or preferences from chats with no pipeline, think built-in strategies, because the managed pipeline extracts them in the background.
- If the question says custom extraction logic on your own infrastructure, think self-managed, because you run your own pipeline.
- If the question says isolate users or tenants, think namespaces plus IAM conditions, because condition keys can limit access to one namespace.
- If the question says exact key and value state that expires, think DynamoDB, because you control what is written.
- If the question says fastest reads and the state can be lost, think ElastiCache; if it says resume after a failure, think DynamoDB.

### Remember

- Long-term extraction is asynchronous and needs a strategy.
- Deleting events does not delete the records made from them.
- A harness has managed memory unless you turn it off. Keep the same session ID within a conversation.

> **Trap:** DynamoDB TTL is not an exact timer. Expired items can stay for days, so filter them on read.
